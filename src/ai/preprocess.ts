// Preprocessing pipeline: domain DB lookup → classifier → pre-classification output
// Runs before AI categorization to give the model better context

import { Bookmark, PreClassification } from '../types.js';
import { lookupDomain } from './domain-db.js';
import { BookmarkClassifier } from './classifier.js';

// Run both stages and produce pre-classification data for every bookmark
export async function preprocessBookmarks(
  bookmarks: Bookmark[],
  onProgress?: (current: number, total: number) => void
): Promise<PreClassification[]> {
  const results: PreClassification[] = [];
  const needsClassifier: { index: number; bookmark: Bookmark }[] = [];

  // Stage 1: Domain DB lookup (instant)
  for (let i = 0; i < bookmarks.length; i++) {
    const bm = bookmarks[i];

    // Skip bookmarklets
    if (bm.domain === 'bookmarklet') {
      results.push({ url: bm.url, category: 'Bookmarklets', subcategories: [] });
      continue;
    }

    const entry = lookupDomain(bm.domain);
    if (entry) {
      results.push({
        url: bm.url,
        category: entry.category,
        subcategories: entry.subcategories,
      });
    } else {
      // Mark for classifier
      results.push({ url: bm.url, category: '', subcategories: [] });
      needsClassifier.push({ index: i, bookmark: bm });
    }
  }

  const dbMatched = bookmarks.length - needsClassifier.length;
  onProgress?.(dbMatched, bookmarks.length);

  // Stage 2: Classifier for unmatched domains
  if (needsClassifier.length > 0) {
    const classifier = new BookmarkClassifier();
    const initialized = await classifier.initialize();

    if (initialized) {
      const items = needsClassifier.map(n => ({
        title: n.bookmark.title,
        domain: n.bookmark.domain,
      }));

      const classified = await classifier.classifyBatch(items, (current, _total) => {
        onProgress?.(dbMatched + current, bookmarks.length);
      });

      for (let i = 0; i < needsClassifier.length; i++) {
        const result = classified[i];
        if (result) {
          results[needsClassifier[i].index] = {
            url: needsClassifier[i].bookmark.url,
            category: result.category,
            subcategories: result.subcategories,
          };
        }
      }
    }
  }

  onProgress?.(bookmarks.length, bookmarks.length);
  return results;
}
