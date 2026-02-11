import { describe, it, expect } from 'vitest';
import { serializeBookmarkTree, validateBookmarkHTML, writeBookmarkFile } from '../src/core/serializer.js';
import { BookmarkTree } from '../src/types.js';
import { join } from 'path';
import { readFile, rm, mkdtemp } from 'fs/promises';
import { tmpdir } from 'os';

describe('serializer', () => {
  it('should serialize a bookmark tree to HTML', () => {
    const tree: BookmarkTree = {
      type: 'root',
      children: [{ type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' }],
    };

    const html = serializeBookmarkTree(tree);
    expect(html).toContain('<!DOCTYPE NETSCAPE-Bookmark-file-1>');
    expect(html).toContain('<H1>Bookmarks</H1>');
    expect(html).toContain('https://example.com');
    expect(html).toContain('Example');
  });

  it('should serialize folders', () => {
    const tree: BookmarkTree = {
      type: 'root',
      children: [{
        type: 'folder', name: 'Test Folder',
        children: [{ type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' }],
      }],
    };

    const html = serializeBookmarkTree(tree);
    expect(html).toContain('<H3>Test Folder</H3>');
    expect(html).toContain('<DL>');
  });

  it('should validate generated HTML', () => {
    const tree: BookmarkTree = {
      type: 'root',
      children: [{ type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' }],
    };
    expect(validateBookmarkHTML(serializeBookmarkTree(tree))).toBe(true);
  });

  it('should write bookmark file', async () => {
    const tempDir = await mkdtemp(join(tmpdir(), 'bookmarks-test-'));
    const filePath = join(tempDir, 'test.html');

    const tree: BookmarkTree = {
      type: 'root',
      children: [{ type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' }],
    };

    await writeBookmarkFile(filePath, tree);
    const content = await readFile(filePath, 'utf-8');
    expect(content).toContain('<!DOCTYPE NETSCAPE-Bookmark-file-1>');
    expect(content).toContain('https://example.com');

    await rm(tempDir, { recursive: true, force: true });
  });

  it('should escape HTML entities', () => {
    const tree: BookmarkTree = {
      type: 'root',
      children: [{ type: 'bookmark', url: 'https://example.com?q=test&value=1', title: 'Test & Example <Title>', domain: 'example.com' }],
    };

    const html = serializeBookmarkTree(tree);
    expect(html).toContain('&amp;');
    expect(html).toContain('&lt;');
    expect(html).toContain('&gt;');
  });
});
