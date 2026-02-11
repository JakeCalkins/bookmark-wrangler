import { describe, it, expect } from 'vitest';
import { cleanBookmarks } from '../src/core/cleaner.js';
import { Bookmark } from '../src/types.js';

describe('cleaner', () => {
  it('should deduplicate bookmarks by URL', () => {
    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'https://example.com', title: 'Example 1', domain: 'example.com', dateAdded: 1000 },
      { type: 'bookmark', url: 'https://example.com', title: 'Example 2', domain: 'example.com', dateAdded: 2000 },
    ];

    const result = cleanBookmarks(bookmarks);
    expect(result.valid.length).toBe(1);
    expect(result.valid[0].title).toBe('Example 2');
    expect(result.rejects.length).toBe(1);
  });

  it('should not reject bookmarklets', () => {
    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'javascript:alert("test")', title: 'Test Bookmarklet', domain: 'bookmarklet' },
      { type: 'bookmark', url: 'https://example.com', title: 'Valid', domain: 'example.com' },
      { type: 'bookmark', url: 'not-a-url', title: 'Invalid', domain: '' },
    ];

    const result = cleanBookmarks(bookmarks);
    expect(result.valid.length).toBe(2);
    expect(result.valid.some(b => b.domain === 'bookmarklet')).toBe(true);
    expect(result.rejects.length).toBe(1);
  });

  it('should remove invalid URLs', () => {
    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'https://example.com', title: 'Valid', domain: 'example.com' },
      { type: 'bookmark', url: 'not-a-url', title: 'Invalid', domain: '' },
    ];

    const result = cleanBookmarks(bookmarks);
    expect(result.valid.length).toBe(1);
    expect(result.valid[0].url).toBe('https://example.com');
    expect(result.rejects.length).toBe(1);
  });

  it('should sort bookmarks by domain', () => {
    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'https://zebra.com', title: 'Zebra', domain: 'zebra.com' },
      { type: 'bookmark', url: 'https://apple.com', title: 'Apple', domain: 'apple.com' },
    ];

    const result = cleanBookmarks(bookmarks);
    expect(result.valid[0].domain).toBe('apple.com');
    expect(result.valid[1].domain).toBe('zebra.com');
  });

  it('should handle empty input', () => {
    const result = cleanBookmarks([]);
    expect(result.valid.length).toBe(0);
    expect(result.rejects.length).toBe(0);
  });
});
