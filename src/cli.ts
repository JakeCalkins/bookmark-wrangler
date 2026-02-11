#!/usr/bin/env node

import { join } from 'path';
import { mkdir, rename, rm } from 'fs/promises';
import { existsSync } from 'fs';
import { detectBookmarkFiles } from './core/detector.js';
import { parseBookmarkFile, mergeBookmarkTrees, flattenBookmarks } from './core/parser.js';
import { cleanBookmarks } from './core/cleaner.js';
import { validateURLs, updateProcessingResultWithValidation } from './core/validator.js';
import { AICategorizationStrategy } from './ai/categorizer.js';
import { preprocessBookmarks } from './ai/preprocess.js';
import { writeBookmarkFile, validateBookmarkHTML, serializeBookmarkTree } from './core/serializer.js';
import { BookmarkTree, Folder, Bookmark, ProcessingResult, PreClassification } from './types.js';
import { ProgressBar, bold, green, cyan, yellow, dim, red } from './utils/progress.js';

async function moveFilesToFinished(files: string[], finishedDir: string): Promise<void> {
  await mkdir(finishedDir, { recursive: true });

  for (const file of files) {
    try {
      const fileName = file.split(/[/\\]/).pop() || 'unknown';
      let dest = join(finishedDir, fileName);

      if (existsSync(dest)) {
        const ext = fileName.lastIndexOf('.');
        const name = ext > 0 ? fileName.substring(0, ext) : fileName;
        const extension = ext > 0 ? fileName.substring(ext) : '';
        dest = join(finishedDir, `${name}-${Date.now()}${extension}`);
      }

      await rename(file, dest);
    } catch { /* skip */ }
  }
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length > 1) {
    console.error('Usage: bookmark-wrangler [directory]');
    process.exit(1);
  }

  const directory = args[0] || process.cwd();
  const startTime = Date.now();
  const outputDir = join(directory, 'output');
  const finishedDir = join(directory, 'finished');

  try {
    console.log(`${bold(cyan('\nWrangling Your Bookmarks'))} - ${dim(directory)}\n`);

    if (existsSync(outputDir)) await rm(outputDir, { recursive: true, force: true });
    await mkdir(outputDir, { recursive: true });

    // Detect
    console.log(bold('Detecting bookmark files...'));
    const { files: bookmarkFiles, filesToMove, extractedDirsToClean } = await detectBookmarkFiles(directory);

    if (!bookmarkFiles.length) {
      console.error(red('✗ No valid bookmark files found'));
      process.exit(1);
    }
    console.log(green(`✓ Found ${bookmarkFiles.length} file(s)`));

    // Parse
    const parseProgress = new ProgressBar(bookmarkFiles.length, 'Parsing');
    const trees = await Promise.all(
      bookmarkFiles.map(async file => {
        const tree = await parseBookmarkFile(file);
        parseProgress.increment();
        return tree;
      })
    );
    parseProgress.finish();

    const allBookmarks = flattenBookmarks(mergeBookmarkTrees(trees));
    console.log(green(`✓ Parsed ${allBookmarks.length} bookmarks`));

    // Clean
    console.log(bold('\nCleaning bookmarks...'));
    const cleanResult = cleanBookmarks(allBookmarks);
    let result: ProcessingResult = cleanResult;
    const duplicateBookmarks: Bookmark[] = (cleanResult as any).duplicates || [];
    console.log(green(`✓ Valid: ${result.valid.length} | Rejected: ${result.rejects.length}`));

    // Start Ollama init early so the model loads while we validate URLs
    const ai = new AICategorizationStrategy();
    const aiReady = ai.initialize();

    // Validate URLs
    if (result.valid.length) {
      const valProgress = new ProgressBar(result.valid.length, 'Validating');
      const { valid, broken } = await validateURLs(result.valid, 75, 10000, c => valProgress.update(c));
      valProgress.finish();
      console.log(green(`✓ Valid: ${valid.length} | Broken: ${broken.length}`));
      result = updateProcessingResultWithValidation(result, valid, broken);
    }

    // Pre-classify (domain DB + embedding classifier)
    let preClassifications: PreClassification[] | undefined;
    if (result.valid.length) {
      const preProgress = new ProgressBar(result.valid.length, 'Pre-classifying');
      preClassifications = await preprocessBookmarks(result.valid, (c) => preProgress.update(c));
      preProgress.finish();
      const matched = preClassifications.filter(p => p.category).length;
      console.log(green(`✓ Pre-classified: ${matched}/${result.valid.length} bookmarks`));
    }

    // Categorize
    if (!(await aiReady)) {
      throw new Error('Ollama is required. Install from https://ollama.ai/ and run: ollama pull llama3.2:3b');
    }

    const catProgress = new ProgressBar(result.valid.length, 'Categorizing');
    const categorizedTree = await ai.categorize(result.valid, (c) => catProgress.update(c), preClassifications);
    catProgress.finish();
    console.log(green(`✓ Created ${categorizedTree.children.length} categories`));

    // Output
    console.log(bold('\nGenerating output files...'));
    const html = serializeBookmarkTree(categorizedTree);
    if (!validateBookmarkHTML(html)) throw new Error('Generated HTML is invalid');

    const dateStr = new Date().toISOString().split('T')[0];
    const organizedPath = join(outputDir, `organized-bookmarks-${dateStr}.html`);
    await writeBookmarkFile(organizedPath, categorizedTree);
    console.log(green(`✓ ${organizedPath}`));

    if (result.broken.length || duplicateBookmarks.length) {
      const archivedPath = join(outputDir, `archived-bookmarks-${dateStr}.html`);
      const archivedTree: BookmarkTree = {
        type: 'root',
        children: [
          ...(result.broken.length ? [{
            type: 'folder' as const,
            name: 'Broken Links',
            children: result.broken.sort((a, b) => a.title.localeCompare(b.title)),
          }] : []),
          ...(duplicateBookmarks.length ? [{
            type: 'folder' as const,
            name: 'Duplicates',
            children: duplicateBookmarks.sort((a, b) => a.title.localeCompare(b.title)),
          }] : []),
        ],
      };
      await writeBookmarkFile(archivedPath, archivedTree);
      console.log(green(`✓ ${archivedPath}`));
    }
    console.log();

    // Cleanup
    if (filesToMove.length) await moveFilesToFinished(filesToMove, finishedDir);
    for (const dir of extractedDirsToClean) {
      try { await rm(dir, { recursive: true, force: true }); } catch { /* skip */ }
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(bold(green('\n✓ Complete!')));
    console.log(`  ${bold('Organized:')} ${result.valid.length} bookmarks`);
    console.log(`  ${bold('Rejected:')} ${result.rejects.length} bookmarks`);
    console.log(`  ${bold('Broken:')} ${result.broken.length} bookmarks`);
    console.log(dim(`  Duration: ${duration}s\n`));
  } catch (error) {
    console.error(red(`\n✗ Error: ${error instanceof Error ? error.message : String(error)}\n`));
    process.exit(1);
  }
}

main();
