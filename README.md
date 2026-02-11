# Bookmarks Organizer

A TypeScript CLI tool that processes bookmark exports from Safari, Brave, Firefox, and other browsers. Organizes, validates, and cleans bookmarks using AI-powered categorization.

## Things I Want to Add

1. Create json import files for Firefox-based browsers
2. Customize the tool with arguments to alter output
3. Model picker on install
4. Add a basic GUI
5. Build an auto-import/export workflow
6. Chrome extension? Firefox? Web Extension?

## Requirements

**Ollama is required.** The tool uses locally downloaded Ollama models for AI-powered categorization. Models run entirely on your machine - no internet connection needed for categorization.

1. Install [Ollama](https://ollama.ai/)
2. Download a model locally: `ollama pull llama3.2:3b` (or set `OLLAMA_MODEL` env var)
3. Ensure Ollama is running: `ollama serve` (usually runs automatically)
4. Verify your model is downloaded: `ollama list`

## Quick Start

```bash
npm install
npm run build
npm start <directory>
```

Example:
```bash
npm start ./my-bookmarks
```

## What It Does

1. Scans directory for bookmark files (HTML, JSON, ZIP)
2. Parses and merges all bookmarks
3. Removes duplicates and invalid URLs
4. Validates URLs (checks for broken links)
5. **AI categorizes** bookmarks into hierarchical taxonomies (3-4 levels)
6. Outputs organized HTML file and taxonomy JSON

## Output

```
<directory>/
├── output/
│   ├── organized-bookmarks-YYYY-MM-DD.html
│   ├── archived-bookmarks-YYYY-MM-DD.html
│   └── taxonomy-tree-YYYY-MM-DDTHH-MM-SS.json
└── finished/
    └── (processed files moved here)
```

## Development

```bash
npm install
npm test        # Run tests
npm run build   # Build (runs tests)
npm run dev <directory>  # Run in dev mode
```
