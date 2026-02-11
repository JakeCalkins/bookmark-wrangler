// URL validation using HEAD/GET with concurrency and caching

import pLimit from 'p-limit';
import { Bookmark, ProcessingResult } from '../types.js';

const DEFAULT_TIMEOUT = 10000;
const DEFAULT_CONCURRENCY = 75;
const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

function shouldSkip(url: string): boolean {
  const l = url.toLowerCase();
  return l.startsWith('javascript:') || l.startsWith('file:') || l.startsWith('data:') || l.startsWith('mailto:');
}

function removeFragment(url: string): string {
  try {
    const u = new URL(url);
    u.hash = '';
    return u.toString();
  } catch {
    return url;
  }
}

async function fetchWithTimeout(
  url: string,
  method: 'HEAD' | 'GET',
  timeout: number,
  controller: AbortController
): Promise<Response> {
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, {
      method,
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': USER_AGENT,
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Sec-Fetch-User': '?1',
        'Cache-Control': 'max-age=0',
      },
    });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

// Some 404s are actually login-gated pages (e.g. private repos)
async function isProtected404(response: Response): Promise<boolean> {
  try {
    const wwwAuth = response.headers.get('www-authenticate') || '';
    const location = response.headers.get('location') || '';
    if (wwwAuth || /login|signin|auth/i.test(location)) return true;

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return false;

    const reader = response.body?.getReader();
    if (!reader) return false;

    const decoder = new TextDecoder();
    let text = '';
    let bytes = 0;

    while (bytes < 8_000) {
      const { value, done } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      bytes += value.length;
    }
    reader.releaseLock();

    const lower = text.toLowerCase();
    const indicators = [
      'sign in', 'log in', 'login', 'authentication required',
      'please sign in', 'access denied', 'private repository',
      'this repository is private', 'you need to sign in',
      'sign in to github', 'authentication',
    ];
    return indicators.some(i => lower.includes(i));
  } catch {
    return false;
  }
}

async function validateURL(
  bookmark: Bookmark,
  timeout: number
): Promise<{ valid: boolean; bookmark: Bookmark }> {
  if (shouldSkip(bookmark.url)) return { valid: true, bookmark };

  const url = removeFragment(bookmark.url);

  try {
    let response: Response;
    let usedGet = false;

    try {
      response = await fetchWithTimeout(url, 'HEAD', timeout, new AbortController());

      // HEAD got 404/405/501, fall back to GET
      if ([404, 405, 501].includes(response.status)) {
        try {
          response = await fetchWithTimeout(url, 'GET', timeout, new AbortController());
          usedGet = true;
        } catch {
          return { valid: false, bookmark };
        }
      }
    } catch (err) {
      // Timed out, mark as broken
      if (err instanceof Error && err.name === 'AbortError') return { valid: false, bookmark };

      // Network error on HEAD, try GET instead
      try {
        response = await fetchWithTimeout(url, 'GET', timeout, new AbortController());
        usedGet = true;
      } catch {
        return { valid: false, bookmark };
      }
    }

    const ok = response.status >= 200 && response.status < 400;
    // Server is alive but blocking us or busy
    const leniently = [401, 403, 429, 500, 503].includes(response.status);

    // Only read body for 404 GET (login-gated check), cancel everything else
    let valid = ok || leniently;
    if (!valid && response.status === 404 && usedGet) {
      valid = await isProtected404(response);
    } else {
      try { response.body?.cancel(); } catch { /* ignore */ }
    }

    return { valid, bookmark };
  } catch {
    return { valid: false, bookmark };
  }
}

// Cache

const validationCache = new Map<string, boolean>();

export function clearValidationCache(): void {
  validationCache.clear();
}

function cacheKey(url: string): string {
  try {
    const u = new URL(url);
    u.hash = '';
    return u.toString().toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

// Public API

export async function validateURLs(
  bookmarks: Bookmark[],
  concurrency = DEFAULT_CONCURRENCY,
  timeout = DEFAULT_TIMEOUT,
  onProgress?: (current: number, total: number) => void
): Promise<{ valid: Bookmark[]; broken: Bookmark[] }> {
  const limit = pLimit(concurrency);
  const valid: Bookmark[] = [];
  const broken: Bookmark[] = [];
  let done = 0;

  await Promise.all(
    bookmarks.map(bm =>
      limit(async () => {
        try {
          const key = cacheKey(bm.url);
          if (validationCache.has(key)) {
            (validationCache.get(key)! ? valid : broken).push(bm);
          } else {
            const result = await validateURL(bm, timeout);
            validationCache.set(key, result.valid);
            (result.valid ? valid : broken).push(result.bookmark);
          }
        } catch {
          broken.push(bm);
        } finally {
          done++;
          onProgress?.(done, bookmarks.length);
        }
      })
    )
  );

  return { valid, broken };
}

export function updateProcessingResultWithValidation(
  result: ProcessingResult,
  valid: Bookmark[],
  broken: Bookmark[]
): ProcessingResult {
  return { valid, rejects: result.rejects, broken };
}
