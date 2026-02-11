// Embedding-based bookmark classifier using Transformers.js
// Uses sentence embeddings to match bookmarks to taxonomy categories

import { pipeline, type FeatureExtractionPipeline } from '@huggingface/transformers';
import { GUIDED_TAXONOMY, CATEGORY_NAMES } from './taxonomy.js';

// Small, fast sentence embedding model (~80MB, cached after first download)
const MODEL_ID = 'Xenova/all-MiniLM-L6-v2';

interface CategoryEmbedding {
  category: string;
  subcategory: string;
  vector: Float32Array;
}

function dotProduct(a: Float32Array, b: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
  return sum;
}

export class BookmarkClassifier {
  private extractor: FeatureExtractionPipeline | null = null;
  private categoryEmbeddings: CategoryEmbedding[] = [];
  private ready = false;

  // Load model and pre-compute category embeddings
  async initialize(): Promise<boolean> {
    try {
      this.extractor = await pipeline('feature-extraction', MODEL_ID, {
        // @ts-ignore - quantized option for smaller/faster model
        dtype: 'fp32',
      }) as FeatureExtractionPipeline;

      // Build descriptive text for each category + subcategory
      const labels: { category: string; subcategory: string; text: string }[] = [];

      for (const [cat, subs] of Object.entries(GUIDED_TAXONOMY)) {
        // Category-level embedding (broad)
        labels.push({
          category: cat,
          subcategory: 'General',
          text: `${cat}: ${subs.join(', ')}`,
        });

        // Subcategory-level embeddings (specific)
        for (const sub of subs) {
          labels.push({
            category: cat,
            subcategory: sub,
            text: `${cat} - ${sub}`,
          });
        }
      }

      // Embed all category labels
      for (const label of labels) {
        const output = await this.extractor(label.text, { pooling: 'mean', normalize: true });
        this.categoryEmbeddings.push({
          category: label.category,
          subcategory: label.subcategory,
          vector: new Float32Array(output.data as Float64Array),
        });
      }

      this.ready = true;
      return true;
    } catch (err) {
      console.error(`Classifier init failed: ${err instanceof Error ? err.message : err}`);
      return false;
    }
  }

  // Classify a single bookmark by title + domain
  async classify(title: string, domain: string): Promise<{ category: string; subcategories: string[] } | null> {
    if (!this.ready || !this.extractor) return null;

    try {
      // Combine title and domain for richer context
      const text = `${title} - ${domain}`;
      const output = await this.extractor(text, { pooling: 'mean', normalize: true });
      const queryVec = new Float32Array(output.data as Float64Array);

      // Score against all category embeddings
      const scores: { category: string; subcategory: string; score: number }[] = [];
      for (const ce of this.categoryEmbeddings) {
        scores.push({
          category: ce.category,
          subcategory: ce.subcategory,
          score: dotProduct(queryVec, ce.vector),
        });
      }

      // Sort by similarity (highest first)
      scores.sort((a, b) => b.score - a.score);

      // Best category match (from category-level embeddings)
      const bestCategory = scores.find(s => s.subcategory === 'General');
      if (!bestCategory || bestCategory.score < 0.1) return null;

      // Top subcategories within that category
      const subcategories = scores
        .filter(s => s.category === bestCategory.category && s.subcategory !== 'General')
        .slice(0, 3)
        .map(s => s.subcategory);

      return {
        category: bestCategory.category,
        subcategories: subcategories.length ? subcategories : ['General'],
      };
    } catch {
      return null;
    }
  }

  // Batch classify multiple bookmarks
  async classifyBatch(
    items: { title: string; domain: string }[],
    onProgress?: (current: number, total: number) => void
  ): Promise<({ category: string; subcategories: string[] } | null)[]> {
    const results: ({ category: string; subcategories: string[] } | null)[] = [];

    for (let i = 0; i < items.length; i++) {
      results.push(await this.classify(items[i].title, items[i].domain));
      onProgress?.(i + 1, items.length);
    }

    return results;
  }

  isReady(): boolean {
    return this.ready;
  }
}
