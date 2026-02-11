// Finds bookmark files in a directory (HTML, JSON, Safari ZIP)

import { readdir, readFile, mkdir, rm } from 'fs/promises';
import { join, basename } from 'path';
import { existsSync } from 'fs';
import AdmZip from 'adm-zip';

async function isBookmarkFile(filePath: string): Promise<boolean> {
  try {
    const content = await readFile(filePath, 'utf-8');
    const hasDoctype = content.includes('<!DOCTYPE NETSCAPE-Bookmark-file-1>');
    const hasHeader = /<H1>Bookmarks<\/H1>/i.test(content);
    const hasStructure = /<DL>/i.test(content) && /<DT>/i.test(content);
    return hasDoctype || (hasHeader && hasStructure);
  } catch {
    return false;
  }
}

async function isFirefoxJSONFile(filePath: string): Promise<boolean> {
  try {
    const content = await readFile(filePath, 'utf-8');
    const json = JSON.parse(content);
    if (typeof json !== 'object' || json === null || Array.isArray(json)) return false;

    const hasFirefox =
      json.type === 'text/x-moz-place-container' ||
      json.type === 'text/x-moz-place' ||
      json.typeCode === 1 ||
      json.typeCode === 2 ||
      (typeof json.guid === 'string' && Array.isArray(json.children));

    return hasFirefox || json.roots !== undefined;
  } catch {
    return false;
  }
}

async function extractSafariExport(
  zipPath: string,
  directory: string
): Promise<{ bookmarkFile: string | null; extractedDir: string | null }> {
  const zip = new AdmZip(zipPath);
  const extractedDir = join(directory, `.extracted-${basename(zipPath)}`);
  await mkdir(extractedDir, { recursive: true });
  zip.extractAllTo(extractedDir, true);

  // Look for Bookmarks.html in root and one level deep (case-insensitive)
  let found: string | null = null;
  const entries = await readdir(extractedDir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isFile() && entry.name.toLowerCase() === 'bookmarks.html') {
      found = join(extractedDir, entry.name);
      break;
    }
  }

  if (!found) {
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const subEntries = await readdir(join(extractedDir, entry.name), { withFileTypes: true });
      for (const sub of subEntries) {
        if (sub.isFile() && sub.name.toLowerCase() === 'bookmarks.html') {
          found = join(extractedDir, entry.name, sub.name);
          break;
        }
      }
      if (found) break;
    }
  }

  if (found && existsSync(found) && (await isBookmarkFile(found))) {
    return { bookmarkFile: found, extractedDir };
  }

  await rm(extractedDir, { recursive: true, force: true });
  return { bookmarkFile: null, extractedDir: null };
}

export async function detectBookmarkFiles(directory: string): Promise<{
  files: string[];
  filesToMove: string[];
  extractedDirsToClean: string[];
}> {
  const entries = await readdir(directory, { withFileTypes: true });
  const files: string[] = [];
  const filesToMove: string[] = [];
  const extractedDirsToClean: string[] = [];

  for (const entry of entries) {
    const entryPath = join(directory, entry.name);
    const name = entry.name.toLowerCase();

    if (entry.isDirectory()) continue;
    if (name === 'bookmarks.html' && entryPath.includes('.extracted-')) continue;

    // Safari ZIP export
    if (entry.isFile() && name.endsWith('.zip') && name.includes('safari') && name.includes('export')) {
      try {
        const result = await extractSafariExport(entryPath, directory);
        if (result.bookmarkFile && result.extractedDir) {
          files.push(result.bookmarkFile);
          filesToMove.push(entryPath, result.bookmarkFile);
          extractedDirsToClean.push(result.extractedDir);
        }
      } catch {
        continue;
      }
    }
    // Firefox JSON
    else if (entry.isFile() && name.endsWith('.json') && name.includes('bookmarks')) {
      if (await isFirefoxJSONFile(entryPath)) {
        files.push(entryPath);
        filesToMove.push(entryPath);
      }
    }
    // HTML bookmark files
    else if (entry.isFile() && (name.endsWith('.html') || name.endsWith('.htm')) && name.includes('bookmarks')) {
      if (await isBookmarkFile(entryPath)) {
        files.push(entryPath);
        filesToMove.push(entryPath);
      }
    }
  }

  return { files, filesToMove, extractedDirsToClean };
}
