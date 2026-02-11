import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { detectBookmarkFiles } from '../src/core/detector.js';
import { join } from 'path';
import { mkdir, writeFile, rm } from 'fs/promises';

describe('detector', () => {
  const testDir = join(process.cwd(), 'test-temp');

  beforeEach(async () => {
    await mkdir(testDir, { recursive: true });
  });

  afterEach(async () => {
    await rm(testDir, { recursive: true, force: true });
  });

  it('should detect valid bookmark HTML files', async () => {
    const validFile = join(testDir, 'bookmarks.html');
    await writeFile(validFile, '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');

    const { files } = await detectBookmarkFiles(testDir);
    expect(files).toContain(validFile);
  });

  it('should detect Firefox JSON bookmark files', async () => {
    const jsonFile = join(testDir, 'bookmarks.json');
    await writeFile(jsonFile, JSON.stringify({
      roots: {
        bookmark_bar: {
          children: [{ type: 'text/x-moz-place', uri: 'https://example.com', title: 'Example' }]
        }
      }
    }));

    const { files } = await detectBookmarkFiles(testDir);
    expect(files).toContain(jsonFile);
  });

  it('should not detect invalid HTML files even with "bookmarks" in name', async () => {
    const invalidFile = join(testDir, 'bookmarks-invalid.html');
    await writeFile(invalidFile, '<html><body>Not a bookmark file</body></html>');

    const { files } = await detectBookmarkFiles(testDir);
    expect(files).not.toContain(invalidFile);
  });

  it('should not detect invalid JSON files even with "bookmarks" in name', async () => {
    const invalidFile = join(testDir, 'bookmarks-invalid.json');
    await writeFile(invalidFile, JSON.stringify({ not: 'bookmarks' }));

    const { files } = await detectBookmarkFiles(testDir);
    expect(files).not.toContain(invalidFile);
  });

  it('should ignore files without "bookmarks" in name', async () => {
    const invalidFile = join(testDir, 'other.html');
    await writeFile(invalidFile, '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');

    const { files } = await detectBookmarkFiles(testDir);
    expect(files).not.toContain(invalidFile);
  });

  it('should detect multiple bookmark files', async () => {
    await writeFile(join(testDir, 'bookmarks1.html'), '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');
    await writeFile(join(testDir, 'bookmarks2.html'), '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');

    const { files } = await detectBookmarkFiles(testDir);
    expect(files.length).toBe(2);
  });

  it('should ignore non-HTML/JSON files', async () => {
    await writeFile(join(testDir, 'file.txt'), 'Not HTML');
    await writeFile(join(testDir, 'file.html'), '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');

    const { files } = await detectBookmarkFiles(testDir);
    expect(files.length).toBe(0);
  });

  it('should ignore HTML files without "bookmarks" in name', async () => {
    await writeFile(join(testDir, 'my-bookmarks.html'), '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');
    await writeFile(join(testDir, 'other.html'), '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');

    const { files } = await detectBookmarkFiles(testDir);
    expect(files.length).toBe(1);
    expect(files[0]).toContain('my-bookmarks.html');
  });

  it('should ignore JSON files without "bookmarks" in name', async () => {
    await writeFile(join(testDir, 'data.json'), JSON.stringify({
      roots: {
        bookmark_bar: {
          children: [{ type: 'text/x-moz-place', uri: 'https://example.com', title: 'Example' }]
        }
      }
    }));

    const { files } = await detectBookmarkFiles(testDir);
    expect(files.length).toBe(0);
  });

  it('should return extractedDirsToClean', async () => {
    const validFile = join(testDir, 'bookmarks.html');
    await writeFile(validFile, '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');

    const { extractedDirsToClean } = await detectBookmarkFiles(testDir);
    expect(extractedDirsToClean).toBeDefined();
    expect(Array.isArray(extractedDirsToClean)).toBe(true);
  });

  it('should return files to move', async () => {
    const validFile = join(testDir, 'bookmarks.html');
    await writeFile(validFile, '<!DOCTYPE NETSCAPE-Bookmark-file-1>\n<H1>Bookmarks</H1>\n<DL><p></DL><p>');

    const { filesToMove } = await detectBookmarkFiles(testDir);
    expect(filesToMove).toContain(validFile);
    expect(filesToMove.length).toBe(1);
  });
});
