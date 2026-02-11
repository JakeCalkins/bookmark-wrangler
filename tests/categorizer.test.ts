import { describe, it, expect } from 'vitest';
import { DomainCategorizationStrategy } from '../src/core/categorizer.js';
import { Bookmark } from '../src/types.js';

describe('categorizer', () => {
  it('should categorize bookmarks by domain', () => {
    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'https://github.com/repo1', title: 'Repo 1', domain: 'github.com' },
      { type: 'bookmark', url: 'https://github.com/repo2', title: 'Repo 2', domain: 'github.com' },
      { type: 'bookmark', url: 'https://stackoverflow.com/question', title: 'Question', domain: 'stackoverflow.com' },
    ];

    const tree = new DomainCategorizationStrategy().categorize(bookmarks);
    expect(tree.children.length).toBe(2);
    expect(tree.children[0].type).toBe('folder');
    if (tree.children[0].type === 'folder') {
      expect(['github.com', 'stackoverflow.com']).toContain(tree.children[0].name);
    }
  });

  it('should separate bookmarklets into bookmarklets folder', () => {
    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'javascript:alert("test")', title: 'Test Bookmarklet', domain: 'bookmarklet' },
      { type: 'bookmark', url: 'https://example.com', title: 'Regular Bookmark', domain: 'example.com' },
    ];

    const tree = new DomainCategorizationStrategy().categorize(bookmarks);
    expect(tree.children.length).toBe(2);
    if (tree.children[0].type === 'folder') {
      expect(tree.children[0].name).toBe('bookmarklets');
      expect(tree.children[0].children.length).toBe(1);
    }
  });

  it('should sort domains alphabetically', () => {
    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'https://zebra.com', title: 'Zebra', domain: 'zebra.com' },
      { type: 'bookmark', url: 'https://apple.com', title: 'Apple', domain: 'apple.com' },
    ];

    const tree = new DomainCategorizationStrategy().categorize(bookmarks);
    if (tree.children[0].type === 'folder') {
      expect(tree.children[0].name).toBe('apple.com');
    }
  });

  it('should handle empty bookmarks', () => {
    const tree = new DomainCategorizationStrategy().categorize([]);
    expect(tree.children.length).toBe(0);
  });
});
