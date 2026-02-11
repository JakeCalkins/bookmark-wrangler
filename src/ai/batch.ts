// Batch tagging: sends bookmarks to Ollama with structured JSON output

import { Bookmark } from '../types.js';
import { GUIDED_TAXONOMY, CATEGORY_NAMES, formatTaxonomyForPrompt } from './taxonomy.js';
import { client } from './ollama.js';

export const BATCH_SIZE = 8;

// JSON schema that constrains Ollama's output — category MUST be from our taxonomy
const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    results: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          index: { type: 'integer' },
          category: { type: 'string', enum: CATEGORY_NAMES },
          subcategory: { type: 'string' },
        },
        required: ['index', 'category', 'subcategory'],
      },
    },
  },
  required: ['results'],
};

const TAXONOMY_TEXT = formatTaxonomyForPrompt();

const SYSTEM_PROMPT = `You categorize bookmarks. Given a numbered list, assign each one a category and subcategory.

Rules:
- category MUST be one of the provided categories
- subcategory should be from the provided list, or a new 1-2 word subcategory if none fit
- Use the bookmark title as the primary signal, then the domain and path
- Return JSON with a "results" array

Taxonomy:
${TAXONOMY_TEXT}

Example input:
1. [React Tutorial] reactjs.org /docs
2. [Best Running Shoes 2026] runnersworld.com /gear
3. [Build a CLI Tool in Rust] unknown-blog.io /posts/rust-cli

Example output:
{"results":[{"index":1,"category":"Technology","subcategory":"Web Dev"},{"index":2,"category":"Sports","subcategory":"Running"},{"index":3,"category":"Technology","subcategory":"Programming"}]}`;

// Subcategory matching — map AI output to known subcategories

const SUB_LOOKUP = new Map<string, Map<string, string>>();
for (const [cat, subs] of Object.entries(GUIDED_TAXONOMY)) {
  const map = new Map<string, string>();
  for (const sub of subs) {
    map.set(sub.toLowerCase(), sub);
    map.set(sub.toLowerCase().replace(/[^a-z0-9]/g, ''), sub);
  }
  SUB_LOOKUP.set(cat, map);
}

const KEEP_UPPER = new Set(['ai', 'ml', 'ui', 'ux', 'css', 'pc', 'tv', 'vpn', 'diy', 'api', 'cli']);

function capitalizeWords(text: string): string {
  return text.split(' ').map(w => {
    const l = w.toLowerCase();
    if (KEEP_UPPER.has(l)) return w.toUpperCase();
    if (l === '&' || l === 'and' || l === 'or') return l;
    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  }).join(' ');
}

function normalizeSubcategory(category: string, raw: string): string {
  const lower = raw.toLowerCase().trim();
  const lookup = SUB_LOOKUP.get(category);
  if (lookup) {
    const exact = lookup.get(lower);
    if (exact) return exact;
    const norm = lookup.get(lower.replace(/[^a-z0-9]/g, ''));
    if (norm) return norm;
  }
  return capitalizeWords(raw.trim()) || 'General';
}

export interface CategoryTag {
  category: string;
  subcategory: string;
}

function formatBookmark(bm: Bookmark, index: number): string {
  let path = '';
  try {
    path = new URL(bm.url).pathname;
    if (path.length > 60) path = path.slice(0, 60);
    if (path === '/') path = '';
  } catch { /* skip */ }

  return `${index}. [${bm.title.slice(0, 80)}] ${bm.domain}${path ? ' ' + path : ''}`;
}

// Parse structured JSON response into category tags
function parseResponse(json: string, count: number): (CategoryTag | null)[] {
  const results: (CategoryTag | null)[] = new Array(count).fill(null);

  try {
    const parsed = JSON.parse(json);
    const items = parsed.results || parsed;

    if (!Array.isArray(items)) return results;

    for (const item of items) {
      const idx = (item.index ?? item.idx) - 1;
      if (idx < 0 || idx >= count) continue;
      if (!item.category) continue;

      // Category is guaranteed valid by the schema enum, but double-check
      const category = CATEGORY_NAMES.includes(item.category) ? item.category : null;
      if (!category) continue;

      const subcategory = normalizeSubcategory(category, item.subcategory || 'General');
      results[idx] = { category, subcategory };
    }
  } catch {
    // JSON parse failed — return nulls (will go to dead letter)
  }

  return results;
}

export async function tagBatch(
  bookmarks: Bookmark[],
  model: string,
  retries = 2,
): Promise<(CategoryTag | null)[]> {
  const lines = bookmarks.map((b, i) => formatBookmark(b, i + 1));

  const userPrompt = `Categorize these bookmarks:\n${lines.join('\n')}`;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await Promise.race([
        client.chat({
          model,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: userPrompt },
          ],
          format: RESPONSE_SCHEMA,
          stream: false,
          options: { temperature: 0.3, num_predict: 512 },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('timeout')), 60000)
        ),
      ]);

      return parseResponse(res.message.content, bookmarks.length);
    } catch (err) {
      const isTimeout = err instanceof Error && err.message.includes('timeout');
      if (isTimeout && attempt < retries) {
        await new Promise(r => setTimeout(r, 1500 * (attempt + 1)));
        continue;
      }
      if (attempt === retries) return new Array(bookmarks.length).fill(null);
      throw err;
    }
  }

  return new Array(bookmarks.length).fill(null);
}
