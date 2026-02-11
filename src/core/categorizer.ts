// Domain-based categorization (groups bookmarks by domain)

import { Bookmark, Folder, BookmarkTree, CategorizationStrategy } from '../types.js';

export class DomainCategorizationStrategy implements CategorizationStrategy {
  categorize(bookmarks: Bookmark[]): BookmarkTree {
    const bookmarklets: Bookmark[] = [];
    const regular: Bookmark[] = [];

    for (const bm of bookmarks) {
      (bm.domain === 'bookmarklet' ? bookmarklets : regular).push(bm);
    }

    const domainMap = new Map<string, Bookmark[]>();
    for (const bm of regular) {
      const d = bm.domain || 'uncategorized';
      if (!domainMap.has(d)) domainMap.set(d, []);
      domainMap.get(d)!.push(bm);
    }

    const folders: Folder[] = [];

    if (bookmarklets.length > 0) {
      bookmarklets.sort((a, b) => a.title.localeCompare(b.title));
      folders.push({ type: 'folder', name: 'bookmarklets', children: bookmarklets });
    }

    for (const domain of Array.from(domainMap.keys()).sort()) {
      const items = domainMap.get(domain)!;
      items.sort((a, b) => a.title.localeCompare(b.title));
      folders.push({ type: 'folder', name: domain, children: items });
    }

    return { type: 'root', children: folders };
  }
}
