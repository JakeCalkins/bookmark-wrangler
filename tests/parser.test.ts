import { describe, it, expect } from 'vitest';
import { parseBookmarkFile, mergeBookmarkTrees, flattenBookmarks } from '../src/core/parser.js';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe('parser', () => {
  it('should parse a simple bookmark file', async () => {
    const tree = await parseBookmarkFile(join(__dirname, 'fixtures', 'safari-bookmarks.html'));
    expect(tree.type).toBe('root');
    expect(tree.children.length).toBeGreaterThan(0);
  });

  it('should parse bookmarks with URLs and titles', async () => {
    const tree = await parseBookmarkFile(join(__dirname, 'fixtures', 'safari-bookmarks.html'));
    const bookmarks = flattenBookmarks(tree);
    expect(bookmarks.length).toBeGreaterThan(0);
    expect(bookmarks[0].type).toBe('bookmark');
    expect(bookmarks[0].url).toBeTruthy();
    expect(bookmarks[0].title).toBeTruthy();
  });

  it('should parse folders', async () => {
    const tree = await parseBookmarkFile(join(__dirname, 'fixtures', 'safari-bookmarks.html'));
    expect(tree.children.filter(c => c.type === 'folder').length).toBeGreaterThan(0);
  });

  it('should extract domain from URLs', async () => {
    const tree = await parseBookmarkFile(join(__dirname, 'fixtures', 'safari-bookmarks.html'));
    const bookmarks = flattenBookmarks(tree);
    expect(bookmarks[0].domain).toBeTruthy();
    expect(bookmarks[0].domain).not.toContain('www.');
  });

  it('should merge multiple bookmark trees', () => {
    const tree1 = { type: 'root' as const, children: [{ type: 'bookmark' as const, url: 'https://example.com', title: 'Example', domain: 'example.com' }] };
    const tree2 = { type: 'root' as const, children: [{ type: 'bookmark' as const, url: 'https://test.com', title: 'Test', domain: 'test.com' }] };
    expect(mergeBookmarkTrees([tree1, tree2]).children.length).toBe(2);
  });

  it('should flatten bookmark tree', async () => {
    const tree = await parseBookmarkFile(join(__dirname, 'fixtures', 'safari-bookmarks.html'));
    expect(flattenBookmarks(tree).every(b => b.type === 'bookmark')).toBe(true);
  });

  it('should parse Firefox JSON format', async () => {
    const tree = await parseBookmarkFile(join(__dirname, 'fixtures', 'firefox-bookmarks.json'));
    expect(tree.type).toBe('root');
    expect(tree.children.length).toBeGreaterThan(0);
  });

  it('should extract bookmarklets correctly', async () => {
    const tree = await parseBookmarkFile(join(__dirname, 'fixtures', 'bookmarklets.html'));
    const bookmarks = flattenBookmarks(tree);
    const bookmarklets = bookmarks.filter(b => b.domain === 'bookmarklet');
    const regular = bookmarks.filter(b => b.domain !== 'bookmarklet');
    expect(bookmarklets.length).toBe(2);
    expect(regular.length).toBe(1);
    expect(bookmarklets.every(b => b.url.startsWith('javascript:'))).toBe(true);
  });
});
