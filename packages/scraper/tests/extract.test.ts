import { describe, expect, it } from 'vitest';
import { extractPage } from '../src/engine';
import { extractLinks, htmlToMarkdown, htmlToText } from '../src/utils/html';

const html = `<!DOCTYPE html>
<html>
  <head>
    <title>VueAI studio</title>
    <meta name="description" content="Agent runtime for Vue" />
    <link rel="canonical" href="https://aivue.netlify.app/" />
    <script type="application/ld+json">{"@type":"WebSite","name":"VueAI"}</script>
  </head>
  <body>
    <header>Skip me</header>
    <main>
      <h1>Scrape a site</h1>
      <p>Give a URL and read the detail.</p>
      <a href="/docs">Docs</a>
      <img src="/logo.png" alt="VueAI" />
    </main>
  </body>
</html>`;

describe('scraper extract', () => {
  it('reads title, description, headings, links, and images', () => {
    const page = extractPage(html, 'https://aivue.netlify.app/', 0, 200, { url: 'https://aivue.netlify.app/' });
    expect(page.title).toBe('VueAI studio');
    expect(page.description).toBe('Agent runtime for Vue');
    expect(page.headings[0]?.text).toBe('Scrape a site');
    expect(page.links.some((link) => link.href === 'https://aivue.netlify.app/docs')).toBe(true);
    expect(page.images[0]?.alt).toBe('VueAI');
    expect(page.jsonLd).toHaveLength(1);
    expect(page.wordCount).toBeGreaterThan(3);
  });

  it('keeps title and description when the body is a client-rendered shell', () => {
    const spa = '<html><head><title>Studio</title><meta name="description" content="Live demo" /></head><body><div id="app"></div></body></html>';
    const page = extractPage(spa, 'https://aivue.netlify.app/', 0, 200, { url: 'https://aivue.netlify.app/', onlyMainContent: false });
    expect(page.text).toContain('Studio');
    expect(page.text).toContain('Live demo');
  });

  it('turns headings and links into markdown', () => {
    expect(htmlToMarkdown('<h2>Hello</h2><p>World</p>')).toContain('## Hello');
    expect(htmlToText('<p>Hello <strong>world</strong></p>')).toContain('Hello world');
    expect(extractLinks('<a href="/next">Next</a>', 'https://example.com/')[0]?.href).toBe('https://example.com/next');
  });
});
