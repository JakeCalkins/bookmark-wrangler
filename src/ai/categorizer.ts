// AI categorization using Ollama with structured JSON output

import { Bookmark, Folder, BookmarkTree, CategorizationStrategy, PreClassification } from '../types.js';
import pLimit from 'p-limit';
import { CategoryTag, tagBatch, BATCH_SIZE } from './batch.js';
import { client, DEFAULT_MODEL, isOllamaAvailable } from './ollama.js';
import { CATEGORY_NAMES } from './taxonomy.js';

const BATCH_CONCURRENCY = 6;

// Min items per top-level category — scales down for smaller bookmark sets
function getMinCategorySize(total: number): number {
  if (total < 30) return 1;
  if (total < 100) return 2;
  return 3;
}

type CategoryMap = Map<string, Map<string, Bookmark[]>>;

function addToCategory(cats: CategoryMap, tag: CategoryTag, bm: Bookmark): void {
  if (!cats.has(tag.category)) cats.set(tag.category, new Map());
  const sub = cats.get(tag.category)!;
  if (!sub.has(tag.subcategory)) sub.set(tag.subcategory, []);
  sub.get(tag.subcategory)!.push(bm);
}

function createBatches<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}

// JSON schema for orphan reassignment — constrained to existing categories only
function buildReassignSchema(cats: CategoryMap): object {
  const existingCats = Array.from(cats.keys()).filter(k => k !== 'Bookmarklets');
  return {
    type: 'object',
    properties: {
      results: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            index: { type: 'integer' },
            category: { type: 'string', enum: existingCats.length ? existingCats : CATEGORY_NAMES },
            subcategory: { type: 'string' },
          },
          required: ['index', 'category', 'subcategory'],
        },
      },
    },
    required: ['results'],
  };
}

// Re-categorize orphaned bookmarks using structured AI output
async function reassignOrphans(orphans: Bookmark[], cats: CategoryMap, model: string): Promise<void> {
  if (!orphans.length) return;

  const catList = Array.from(cats.entries())
    .filter(([k]) => k !== 'Bookmarklets')
    .map(([cat, subMap]) => {
      const subs = Array.from(subMap.keys()).filter(s => s !== 'General');
      return subs.length ? `${cat}: ${subs.join(', ')}` : cat;
    })
    .join('\n');

  const schema = buildReassignSchema(cats);
  const limit = pLimit(BATCH_CONCURRENCY);
  const unassigned: Bookmark[] = [];

  await Promise.all(
    createBatches(orphans, BATCH_SIZE).map(batch =>
      limit(async () => {
        const lines = batch.map((b, i) => `${i + 1}. [${b.title.slice(0, 80)}] ${b.domain}`);

        try {
          const res = await Promise.race([
            client.chat({
              model,
              messages: [
                {
                  role: 'system',
                  content: `Pick the best category for each bookmark from the list below. Return JSON with a "results" array.\n\nAvailable categories:\n${catList}`,
                },
                {
                  role: 'user',
                  content: `Categorize:\n${lines.join('\n')}`,
                },
              ],
              format: schema,
              stream: false,
              options: { temperature: 0.3, num_predict: 256 },
            }),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error('timeout')), 45000)
            ),
          ]);

          const parsed = JSON.parse(res.message.content);
          const items = parsed.results || parsed;

          if (Array.isArray(items)) {
            const assigned = new Set<number>();
            for (const item of items) {
              const idx = (item.index ?? item.idx) - 1;
              if (idx < 0 || idx >= batch.length || !item.category) continue;
              addToCategory(cats, { category: item.category, subcategory: item.subcategory || 'General' }, batch[idx]);
              assigned.add(idx);
            }
            // Collect unassigned for addToLargest later (no more Uncategorized creation)
            for (let i = 0; i < batch.length; i++) {
              if (!assigned.has(i)) unassigned.push(batch[i]);
            }
          } else {
            unassigned.push(...batch);
          }
        } catch {
          unassigned.push(...batch);
        }
      })
    )
  );

  // Anything the AI couldn't place goes to the largest bucket — never create Uncategorized
  if (unassigned.length) addToLargest(unassigned, cats);
}

// Roll up small subcategories, drop small top-level categories
function enforceMinimumSizes(cats: CategoryMap, minSize: number): Bookmark[] {
  const orphans: Bookmark[] = [];

  for (const [cat, subMap] of cats) {
    if (cat === 'Bookmarklets') continue;
    const small: string[] = [];
    for (const [sub, bms] of subMap) {
      if (sub !== 'General' && bms.length < minSize) small.push(sub);
    }
    if (small.length) {
      if (!subMap.has('General')) subMap.set('General', []);
      for (const sub of small) {
        subMap.get('General')!.push(...subMap.get(sub)!);
        subMap.delete(sub);
      }
    }
  }

  const toRemove: string[] = [];
  for (const [cat, subMap] of cats) {
    if (cat === 'Bookmarklets') continue;
    let total = 0;
    for (const bms of subMap.values()) total += bms.length;
    if (total < minSize) toRemove.push(cat);
  }

  for (const cat of toRemove) {
    for (const bms of cats.get(cat)!.values()) orphans.push(...bms);
    cats.delete(cat);
  }

  return orphans;
}

// Dissolve junk/catch-all categories, returning their bookmarks
const BAD_CATEGORY_NAMES = ['Other', 'Misc', 'Miscellaneous', 'Uncategorized', 'General'];
function dissolveJunkCategories(cats: CategoryMap): Bookmark[] {
  const orphans: Bookmark[] = [];
  for (const name of BAD_CATEGORY_NAMES) {
    if (cats.has(name) && cats.size > 1) {
      for (const bms of cats.get(name)!.values()) orphans.push(...bms);
      cats.delete(name);
    }
  }
  return orphans;
}

// Convert category map to BookmarkTree
function buildTree(cats: CategoryMap): BookmarkTree {
  const folders: Folder[] = [];

  for (const [catName, subMap] of cats) {
    const folder: Folder = { type: 'folder', name: catName, children: [] };

    for (const [subName, bookmarks] of subMap) {
      if (!bookmarks.length) continue;
      if (subName === 'General') {
        folder.children.push(...bookmarks);
      } else {
        folder.children.push({
          type: 'folder',
          name: subName,
          children: [...bookmarks].sort((a, b) => (a as Bookmark).title.localeCompare((b as Bookmark).title)),
        });
      }
    }

    if (!folder.children.length) continue;

    // Subfolders first, then loose bookmarks
    folder.children.sort((a, b) => {
      if (a.type === 'folder' && b.type !== 'folder') return -1;
      if (a.type !== 'folder' && b.type === 'folder') return 1;
      if (a.type === 'folder' && b.type === 'folder') return a.name.localeCompare(b.name);
      return (a as Bookmark).title.localeCompare((b as Bookmark).title);
    });

    folders.push(folder);
  }

  folders.sort((a, b) => a.name.localeCompare(b.name));
  return { type: 'root', children: folders };
}

// Dump leftover bookmarks into the largest category
function addToLargest(bookmarks: Bookmark[], cats: CategoryMap): void {
  if (!bookmarks.length) return;

  let best = '';
  let bestSize = 0;

  for (const [cat, subMap] of cats) {
    if (cat === 'Bookmarklets') continue;
    let size = 0;
    for (const bms of subMap.values()) size += bms.length;
    if (size > bestSize) { bestSize = size; best = cat; }
  }

  if (best) {
    const sub = cats.get(best)!;
    if (!sub.has('General')) sub.set('General', []);
    sub.get('General')!.push(...bookmarks);
  } else {
    cats.set('Uncategorized', new Map([['General', bookmarks]]));
  }
}

export class AICategorizationStrategy implements CategorizationStrategy {
  private model: string;
  private available = false;

  constructor(model?: string) {
    this.model = model || DEFAULT_MODEL;
  }

  async initialize(): Promise<boolean> {
    const result = await isOllamaAvailable(this.model);
    this.available = result.available;
    if (!this.available) console.error(`Ollama: ${result.error || 'unavailable'}`);
    return this.available;
  }

  async categorize(
    bookmarks: Bookmark[],
    onProgress?: (current: number, total: number) => void,
    preClassifications?: PreClassification[]
  ): Promise<BookmarkTree> {
    if (!this.available) {
      const r = await isOllamaAvailable(this.model);
      throw new Error(
        `Ollama unavailable: ${r.error || 'unknown'}\n` +
        `Install from https://ollama.ai/ then run: ollama pull ${this.model}`
      );
    }

    const minSize = getMinCategorySize(bookmarks.length);

    // Separate bookmarklets
    const bookmarklets: Bookmark[] = [];
    const regular: Bookmark[] = [];
    for (const bm of bookmarks) {
      (bm.domain === 'bookmarklet' ? bookmarklets : regular).push(bm);
    }

    // Build URL → pre-classification lookup
    const hintsByUrl = new Map<string, PreClassification>();
    if (preClassifications) {
      for (const pc of preClassifications) {
        if (pc.category) hintsByUrl.set(pc.url, pc);
      }
    }

    // Split bookmarks: pre-classified (trust directly) vs needs-AI
    const cats: CategoryMap = new Map();
    const needsAI: Bookmark[] = [];
    let preClassifiedCount = 0;

    for (const bm of regular) {
      const hint = hintsByUrl.get(bm.url);
      if (hint && hint.category) {
        // Trust the pre-classification — domain DB and classifier are reliable
        const subcategory = hint.subcategories.length ? hint.subcategories[0] : 'General';
        addToCategory(cats, { category: hint.category, subcategory }, bm);
        preClassifiedCount++;
      } else {
        needsAI.push(bm);
      }
    }

    const total = regular.length;
    onProgress?.(preClassifiedCount, total);

    // Only send unclassified bookmarks to AI
    if (needsAI.length > 0) {
      // Sort by domain so related bookmarks end up in the same batch
      const sorted = [...needsAI].sort((a, b) =>
        a.domain.toLowerCase().localeCompare(b.domain.toLowerCase()) || a.title.localeCompare(b.title)
      );
      const batches = createBatches(sorted, BATCH_SIZE);

      const deadLetter: Bookmark[] = [];
      let aiProcessed = 0;
      const limit = pLimit(BATCH_CONCURRENCY);

      await Promise.all(
        batches.map(batch =>
          limit(async () => {
            const tags = await tagBatch(batch, this.model, 2);
            for (let i = 0; i < batch.length; i++) {
              if (tags[i]) addToCategory(cats, tags[i]!, batch[i]);
              else deadLetter.push(batch[i]);
            }
            aiProcessed += batch.length;
            onProgress?.(preClassifiedCount + aiProcessed, total);
          })
        )
      );

      // Retry failures
      if (deadLetter.length) {
        const stillFailed: Bookmark[] = [];
        const retryLimit = pLimit(BATCH_CONCURRENCY);

        await Promise.all(
          createBatches(deadLetter, BATCH_SIZE).map(batch =>
            retryLimit(async () => {
              const tags = await tagBatch(batch, this.model, 1);
              for (let i = 0; i < batch.length; i++) {
                if (tags[i]) addToCategory(cats, tags[i]!, batch[i]);
                else stillFailed.push(batch[i]);
              }
            })
          )
        );

        // Anything that still failed gets added to largest existing category
        if (stillFailed.length) addToLargest(stillFailed, cats);
      }
    }

    onProgress?.(total, total);

    // Add bookmarklets
    if (bookmarklets.length) {
      bookmarklets.sort((a, b) => a.title.localeCompare(b.title));
      cats.set('Bookmarklets', new Map([['General', bookmarklets]]));
    }

    // Enforce minimum category sizes
    let orphans = enforceMinimumSizes(cats, minSize);

    // Dissolve junk categories
    orphans.push(...dissolveJunkCategories(cats));

    // Reassign orphans
    if (orphans.length) {
      if (orphans.length < minSize) {
        addToLargest(orphans, cats);
      } else {
        await reassignOrphans(orphans, cats, this.model);

        // Clean up again after reassignment (reassign may have created small categories)
        const remaining = enforceMinimumSizes(cats, minSize);
        remaining.push(...dissolveJunkCategories(cats));
        if (remaining.length) addToLargest(remaining, cats);
      }
    }

    return buildTree(cats);
  }
}
