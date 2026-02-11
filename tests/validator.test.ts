import { describe, it, expect, vi, beforeEach } from 'vitest';
import { validateURLs, updateProcessingResultWithValidation, clearValidationCache } from '../src/core/validator.js';
import { Bookmark, ProcessingResult } from '../src/types.js';

global.fetch = vi.fn();

function mockResponse(status: number, ok: boolean, body: ReadableStream | null = null) {
  return { status, ok, headers: new Headers(), body, text: vi.fn().mockResolvedValue(''), json: vi.fn().mockResolvedValue({}) };
}

describe('validator', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clearValidationCache();
  });

  it('should validate accessible URLs', async () => {
    (global.fetch as any).mockResolvedValueOnce(mockResponse(200, true));

    const { valid, broken } = await validateURLs(
      [{ type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' }], 1, 1000
    );
    expect(valid.length).toBe(1);
    expect(broken.length).toBe(0);
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it('should mark 404 URLs as broken after GET fallback', async () => {
    (global.fetch as any).mockResolvedValueOnce(mockResponse(404, false)).mockResolvedValueOnce(mockResponse(404, false));

    const { valid, broken } = await validateURLs(
      [{ type: 'bookmark', url: 'https://example.com/notfound', title: 'Not Found', domain: 'example.com' }], 1, 1000
    );
    expect(valid.length).toBe(0);
    expect(broken.length).toBe(1);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('should treat 500 URLs as valid', async () => {
    (global.fetch as any).mockResolvedValueOnce(mockResponse(500, false));

    const { valid, broken } = await validateURLs(
      [{ type: 'bookmark', url: 'https://example.com/error', title: 'Error', domain: 'example.com' }], 1, 1000
    );
    expect(valid.length).toBe(1);
    expect(broken.length).toBe(0);
  });

  it('should handle network errors with GET fallback', async () => {
    (global.fetch as any).mockRejectedValueOnce(new Error('Network error')).mockRejectedValueOnce(new Error('Network error'));

    const { valid, broken } = await validateURLs(
      [{ type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' }], 1, 1000
    );
    expect(valid.length).toBe(0);
    expect(broken.length).toBe(1);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('should fallback to GET when HEAD returns 404', async () => {
    (global.fetch as any).mockResolvedValueOnce(mockResponse(404, false)).mockResolvedValueOnce(mockResponse(200, true));

    const { valid, broken } = await validateURLs(
      [{ type: 'bookmark', url: 'https://example.com/page', title: 'Page', domain: 'example.com' }], 1, 1000
    );
    expect(valid.length).toBe(1);
    expect(broken.length).toBe(0);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  it('should remove URL fragments before validation', async () => {
    (global.fetch as any).mockResolvedValueOnce(mockResponse(200, true));

    const { valid } = await validateURLs(
      [{ type: 'bookmark', url: 'https://example.com/page#section', title: 'Page', domain: 'example.com' }], 1, 1000
    );
    expect(valid.length).toBe(1);
    expect(global.fetch).toHaveBeenCalledWith('https://example.com/page', expect.any(Object));
  });

  it('should treat 401, 403, 429, 503 as valid', async () => {
    (global.fetch as any)
      .mockResolvedValueOnce(mockResponse(401, false))
      .mockResolvedValueOnce(mockResponse(403, false))
      .mockResolvedValueOnce(mockResponse(429, false))
      .mockResolvedValueOnce(mockResponse(503, false));

    const bookmarks: Bookmark[] = [
      { type: 'bookmark', url: 'https://example.com/a', title: 'A', domain: 'example.com' },
      { type: 'bookmark', url: 'https://example.com/b', title: 'B', domain: 'example.com' },
      { type: 'bookmark', url: 'https://example.com/c', title: 'C', domain: 'example.com' },
      { type: 'bookmark', url: 'https://example.com/d', title: 'D', domain: 'example.com' },
    ];

    const { valid, broken } = await validateURLs(bookmarks, 4, 1000);
    expect(valid.length).toBe(4);
    expect(broken.length).toBe(0);
  });

  it('should cache validation results', async () => {
    (global.fetch as any).mockResolvedValueOnce(mockResponse(200, true));

    const { valid, broken } = await validateURLs([
      { type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' },
      { type: 'bookmark', url: 'https://example.com', title: 'Example Duplicate', domain: 'example.com' },
    ], 1, 1000);

    expect(valid.length).toBe(2);
    expect(broken.length).toBe(0);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(valid.some(b => b.title === 'Example')).toBe(true);
    expect(valid.some(b => b.title === 'Example Duplicate')).toBe(true);
  });

  it('should update processing result with validation', () => {
    const result: ProcessingResult = { valid: [], rejects: [], broken: [] };
    const valid: Bookmark[] = [{ type: 'bookmark', url: 'https://example.com', title: 'Example', domain: 'example.com' }];
    const broken: Bookmark[] = [{ type: 'bookmark', url: 'https://broken.com', title: 'Broken', domain: 'broken.com' }];

    const updated = updateProcessingResultWithValidation(result, valid, broken);
    expect(updated.valid).toEqual(valid);
    expect(updated.broken).toEqual(broken);
  });
});
