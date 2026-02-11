// Deduplication, sorting, and basic URL validation

import { Bookmark, ProcessingResult } from '../types.js';

function isBookmarklet(url: string): boolean {
  return url.toLowerCase().startsWith('javascript:');
}

function isValidURL(url: string): boolean {
  if (isBookmarklet(url)) return true;
  try {
    const { protocol } = new URL(url);
    return ['http:', 'https:', 'ftp:', 'file:'].includes(protocol);
  } catch {
    return false;
  }
}

function deduplicateBookmarks(bookmarks: Bookmark[]): { unique: Bookmark[]; duplicates: Bookmark[] } {
  const urlMap = new Map<string, Bookmark>();
  const duplicates: Bookmark[] = [];

  for (const bm of bookmarks) {
    const existing = urlMap.get(bm.url);
    if (!existing) {
      urlMap.set(bm.url, bm);
    } else {
      const existingDate = existing.dateAdded || existing.lastModified || 0;
      const currentDate = bm.dateAdded || bm.lastModified || 0;
      if (currentDate > existingDate) {
        duplicates.push(existing);
        urlMap.set(bm.url, bm);
      } else {
        duplicates.push(bm);
      }
    }
  }

  return { unique: Array.from(urlMap.values()), duplicates };
}

function sortByDomain(bookmarks: Bookmark[]): Bookmark[] {
  return [...bookmarks].sort((a, b) => a.domain.localeCompare(b.domain) || a.title.localeCompare(b.title));
}

export function cleanBookmarks(bookmarks: Bookmark[]): ProcessingResult & { duplicates: Bookmark[] } {
  const rejects: Bookmark[] = [];
  const validURLs: Bookmark[] = [];

  for (const bm of bookmarks) {
    (isValidURL(bm.url) ? validURLs : rejects).push(bm);
  }

  const { unique, duplicates } = deduplicateBookmarks(validURLs);
  rejects.push(...duplicates);

  return {
    valid: sortByDomain(unique),
    rejects,
    broken: [],
    duplicates,
  };
}
