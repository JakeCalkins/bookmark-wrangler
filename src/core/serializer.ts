// Converts a BookmarkTree to importable Netscape HTML

import { writeFile } from 'fs/promises';
import { Bookmark, Folder, BookmarkNode, BookmarkTree } from '../types.js';

function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function serializeBookmark(bm: Bookmark, indent: string): string {
  const attrs = [`HREF="${esc(bm.url)}"`];
  if (bm.dateAdded) attrs.push(`ADD_DATE="${bm.dateAdded}"`);
  if (bm.lastModified) attrs.push(`LAST_MODIFIED="${bm.lastModified}"`);
  if (bm.icon) attrs.push(`ICON="${esc(bm.icon)}"`);
  if (bm.tags?.length) attrs.push(`TAGS="${bm.tags.join(',')}"`);

  let html = `${indent}<DT><A ${attrs.join(' ')}>${esc(bm.title)}</A>`;
  if (bm.description) html += `\n${indent}<DD>${esc(bm.description)}`;
  return html;
}

function serializeFolder(folder: Folder, indent: string): string {
  const attrs: string[] = [];
  if (folder.dateAdded) attrs.push(`ADD_DATE="${folder.dateAdded}"`);
  if (folder.lastModified) attrs.push(`LAST_MODIFIED="${folder.lastModified}"`);

  const attrStr = attrs.length ? ` ${attrs.join(' ')}` : '';
  let html = `${indent}<DT><H3${attrStr}>${esc(folder.name)}</H3>\n${indent}<DL><p>\n`;

  const childIndent = indent + '    ';
  for (const child of folder.children) {
    html += (child.type === 'bookmark'
      ? serializeBookmark(child, childIndent)
      : serializeFolder(child as Folder, childIndent)) + '\n';
  }

  html += `${indent}</DL><p>`;
  return html;
}

export function serializeBookmarkTree(tree: BookmarkTree): string {
  const header = [
    '<!DOCTYPE NETSCAPE-Bookmark-file-1>',
    '<!-- This is an automatically generated file.',
    '     It will be read and overwritten.',
    '     DO NOT EDIT! -->',
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    '<TITLE>Bookmarks</TITLE>',
    '<H1>Bookmarks</H1>',
    '<DL><p>',
  ].join('\n');

  const body = tree.children
    .map(n =>
      n.type === 'bookmark'
        ? serializeBookmark(n, '    ')
        : serializeFolder(n as Folder, '    ')
    )
    .filter(Boolean)
    .join('\n');

  return `${header}\n${body}\n</DL><p>`;
}

export async function writeBookmarkFile(filePath: string, tree: BookmarkTree): Promise<void> {
  await writeFile(filePath, serializeBookmarkTree(tree), 'utf-8');
}

export function validateBookmarkHTML(html: string): boolean {
  const has = (s: string) => html.includes(s);
  const ok = has('<!DOCTYPE NETSCAPE-Bookmark-file-1>') && has('<TITLE>') && has('<H1>') && has('<DL>') && has('</DL>');
  const opens = (html.match(/<DL>/gi) || []).length;
  const closes = (html.match(/<\/DL>/gi) || []).length;
  return ok && opens === closes;
}
