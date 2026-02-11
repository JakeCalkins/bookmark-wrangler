// Parses Netscape HTML and Firefox JSON bookmark files into a BookmarkTree

import { readFile } from 'fs/promises';
import { Bookmark, Folder, BookmarkNode, BookmarkTree } from '../types.js';

function extractDomain(url: string): string {
  if (url.toLowerCase().startsWith('javascript:')) return 'bookmarklet';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

// Firefox JSON parsing

function parseFirefoxChildren(children: any[]): BookmarkNode[] {
  if (!Array.isArray(children)) return [];
  const nodes: BookmarkNode[] = [];

  for (const item of children) {
    if (item.type === 'text/x-moz-place-container' || item.typeCode === 2) {
      nodes.push({
        type: 'folder',
        name: item.title || 'Untitled',
        dateAdded: item.dateAdded ? Math.floor(item.dateAdded / 1000) : undefined,
        lastModified: item.lastModified ? Math.floor(item.lastModified / 1000) : undefined,
        children: item.children ? parseFirefoxChildren(item.children) : [],
      });
    } else if (item.type === 'text/x-moz-place' || item.typeCode === 1 || item.uri) {
      const url = item.uri || item.url || '';
      nodes.push({
        type: 'bookmark',
        url,
        title: item.title || 'Untitled',
        description: item.annos?.find((a: any) => a.name === 'bookmarkProperties/description')?.value,
        dateAdded: item.dateAdded ? Math.floor(item.dateAdded / 1000) : undefined,
        lastModified: item.lastModified ? Math.floor(item.lastModified / 1000) : undefined,
        icon: item.iconuri,
        tags: item.tags ? (Array.isArray(item.tags) ? item.tags : [item.tags]) : undefined,
        domain: extractDomain(url),
      });
    }
  }

  return nodes;
}

function parseFirefoxJSON(content: string): BookmarkTree {
  const json = JSON.parse(content);
  const children: BookmarkNode[] = [];

  if (json.roots) {
    for (const rootData of Object.values(json.roots)) {
      if (rootData && typeof rootData === 'object' && 'children' in rootData) {
        children.push(...parseFirefoxChildren((rootData as any).children));
      }
    }
  } else if (Array.isArray(json)) {
    children.push(...parseFirefoxChildren(json));
  }

  return { type: 'root', children };
}

// HTML parsing

function parseTimestamp(value: string | null): number | undefined {
  if (!value) return undefined;
  const n = parseInt(value, 10);
  return isNaN(n) ? undefined : n;
}

function parseBookmarkFromString(content: string): Bookmark | null {
  const aMatch = content.match(/<A[^>]*>([\s\S]*?)<\/A>/i);
  if (!aMatch) return null;

  const tag = aMatch[0];
  const href = tag.match(/HREF="([^"]+)"/i)?.[1] || tag.match(/HREF='([^']+)'/i)?.[1];
  if (!href) return null;

  const tagsStr = tag.match(/TAGS="([^"]+)"/i)?.[1];
  const ddMatch = content.match(/<DD>([\s\S]*?)(?=<DT|<\/DL|$)/i);

  return {
    type: 'bookmark',
    url: href,
    title: aMatch[1].trim(),
    description: ddMatch?.[1]?.trim() || undefined,
    dateAdded: parseTimestamp(tag.match(/ADD_DATE="?(\d+)"?/i)?.[1] || null),
    lastModified: parseTimestamp(tag.match(/LAST_MODIFIED="?(\d+)"?/i)?.[1] || null),
    icon: tag.match(/ICON="([^"]+)"/i)?.[1],
    tags: tagsStr ? tagsStr.split(',') : undefined,
    domain: extractDomain(href),
  };
}

function parseFolderFromString(content: string): Folder | null {
  const h3Match = content.match(/<H3[^>]*>([\s\S]*?)<\/H3>/i);
  if (!h3Match) return null;

  const h3Tag = h3Match[0];
  const dlMatch = content.match(/<DL[^>]*>([\s\S]*)<\/DL>/i);

  return {
    type: 'folder',
    name: h3Match[1].trim(),
    dateAdded: parseTimestamp(h3Tag.match(/ADD_DATE="?(\d+)"?/i)?.[1] || null),
    lastModified: parseTimestamp(h3Tag.match(/LAST_MODIFIED="?(\d+)"?/i)?.[1] || null),
    children: dlMatch ? parseDLContent(dlMatch[1]) : [],
  };
}

function parseDLContent(content: string): BookmarkNode[] {
  const nodes: BookmarkNode[] = [];
  const dtRegex = /<DT[^>]*>([\s\S]*?)(?=<DT|<\/DL|$)/gi;
  let match;

  while ((match = dtRegex.exec(content)) !== null) {
    const dt = match[1];
    if (/<H3[^>]*>/i.test(dt)) {
      const folder = parseFolderFromString(dt);
      if (folder) nodes.push(folder);
    } else {
      const bookmark = parseBookmarkFromString(dt);
      if (bookmark) nodes.push(bookmark);
    }
  }

  return nodes;
}

function parseBookmarkHTML(html: string): BookmarkTree {
  const dlMatch = html.match(/<DL[^>]*>([\s\S]*)<\/DL>/i);
  return { type: 'root', children: dlMatch ? parseDLContent(dlMatch[1]) : [] };
}

// Public API

export async function parseBookmarkFile(filePath: string): Promise<BookmarkTree> {
  const content = await readFile(filePath, 'utf-8');

  if (filePath.toLowerCase().endsWith('.json') || content.trim().startsWith('{')) {
    try {
      return parseFirefoxJSON(content);
    } catch {
      // Fall through to HTML parser
    }
  }

  return parseBookmarkHTML(content);
}

export function mergeBookmarkTrees(trees: BookmarkTree[]): BookmarkTree {
  return { type: 'root', children: trees.flatMap(t => t.children) };
}

export function flattenBookmarks(tree: BookmarkTree): Bookmark[] {
  const result: Bookmark[] = [];
  function walk(nodes: BookmarkNode[]) {
    for (const n of nodes) {
      if (n.type === 'bookmark') result.push(n);
      else if (n.type === 'folder') walk(n.children);
    }
  }
  walk(tree.children);
  return result;
}
