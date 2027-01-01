import { afterEach, describe, expect, it, vi } from 'vitest';
import { crawlSite } from '../src/engine';
import { assertHttpUrl, fetchPage } from '../src/utils/fetchPage';

const home = `<html><head><title>Home</title><meta name="description" content="Start" /></head>
<body><main><h1>Home</h1><a href="/about">About</a><a href="https://other.example/x">Away</a></main></body></html>`;
const about = `<html><head><title>About</title></head><body><main><h1>About us</h1><p>Details here.</p></main></body></html>`;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('scraper crawl', () => {
  it('rejects non-http URLs', () => {
    expect(() => assertHttpUrl('javascript:alert(1)')).toThrow(/http/i);
  });

  it('follows same-origin links up to maxPages', async () => {
    vi.stubGlobal('fetch', async (input: string) => {
      const url = String(input);
      const html = url.includes('/about') ? about : home;
      return {
        ok: true,
        status: 200,
        url: url.includes('/about') ? 'https://example.com/about' : 'https://example.com/',
        text: async () => html
      };
    });

    const result = await crawlSite({
      url: 'https://example.com/',
      maxDepth: 1,
      maxPages: 2,
      delayMs: 0
    });

    expect(result.pageCount).toBe(2);
    expect(result.pages[0]?.title).toBe('Home');
    expect(result.pages[1]?.title).toBe('About');
    expect(result.pages[1]?.text).toContain('Details here');
    expect(result.pages[0]?.links.some((link) => link.href.includes('other.example'))).toBe(true);
    expect(result.pages.some((page) => page.url.includes('other.example'))).toBe(false);
  });

  it('falls back to the HTML reader when the direct fetch and proxy fail', async () => {
    vi.stubGlobal('fetch', async (input: string) => {
      const url = String(input);
      if (url.startsWith('https://r.jina.ai/')) {
        return { ok: true, status: 200, url, text: async () => home };
      }
      throw new TypeError('Failed to fetch');
    });

    const page = await fetchPage('https://example.com/');
    expect(page.html).toContain('Home');
    expect(page.finalUrl).toBe('https://example.com/');
  });
});
