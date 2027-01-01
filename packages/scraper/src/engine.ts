import type { ScrapeOptions, ScrapeResult, ScrapedPage } from './types';
import { fetchPage, assertHttpUrl } from './utils/fetchPage';
import {
  collectMetadata,
  extractCanonical,
  extractHeadings,
  extractImages,
  extractJsonLd,
  extractLinks,
  extractMain,
  extractSelector,
  extractTitle,
  htmlToMarkdown,
  htmlToText
} from './utils/html';

const MAX_PAGES_CAP = 20;
const MAX_DEPTH_CAP = 3;

function clamp(value: number | undefined, fallback: number, max: number): number {
  const next = Number.isFinite(value) ? Number(value) : fallback;
  return Math.max(0, Math.min(max, next));
}

function matchesPatterns(url: string, patterns: string[] | undefined, fallback: boolean): boolean {
  if (!patterns?.length) return fallback;
  return patterns.some((pattern) => {
    try {
      return new RegExp(pattern).test(url);
    } catch {
      return url.includes(pattern);
    }
  });
}

function sameSite(candidate: URL, root: URL, allowSubdomains: boolean): boolean {
  if (candidate.hostname === root.hostname) return true;
  return allowSubdomains && candidate.hostname.endsWith(`.${root.hostname}`);
}

function shouldVisit(href: string, root: URL, options: Required<Pick<ScrapeOptions, 'sameOrigin' | 'allowSubdomains'>> & ScrapeOptions): boolean {
  let parsed: URL;
  try {
    parsed = new URL(href);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
  if (options.sameOrigin && !sameSite(parsed, root, options.allowSubdomains)) return false;
  if (!matchesPatterns(parsed.pathname, options.includePaths, true)) return false;
  if (matchesPatterns(parsed.pathname, options.excludePaths, false)) return false;
  if (/\.(pdf|zip|png|jpe?g|gif|webp|svg|mp4|mp3|css|js)(\?|$)/i.test(parsed.pathname)) return false;
  return true;
}

export function extractPage(html: string, url: string, depth: number, status: number, options: ScrapeOptions = { url }): ScrapedPage {
  const scoped = extractSelector(options.onlyMainContent === false ? html : extractMain(html), options.selector);
  const title = extractTitle(html) || extractTitle(scoped);
  const metadata = collectMetadata(html);
  const description = metadata.description || metadata.ogDescription || '';
  const extracted = htmlToText(scoped);
  const missing = [title, description].filter((part) => part && !extracted.includes(part));
  const textSource = [extracted, ...missing].filter(Boolean).join('\n') || [title, description].filter(Boolean).join('\n');
  const markdown = htmlToMarkdown(scoped) || textSource;
  const links = options.includeLinks === false ? [] : extractLinks(html, url);
  const images = options.includeImages === false ? [] : extractImages(html, url);

  return {
    url,
    depth,
    status,
    title,
    description,
    canonical: extractCanonical(html),
    text: textSource,
    markdown,
    headings: extractHeadings(scoped),
    links,
    images,
    metadata: options.includeMetadata === false ? {} : metadata,
    jsonLd: extractJsonLd(html),
    wordCount: textSource ? textSource.split(/\s+/).filter(Boolean).length : 0
  };
}

export async function scrapeUrl(options: ScrapeOptions): Promise<ScrapedPage> {
  const fetched = await fetchPage(options.url, options.proxyUrl);
  return extractPage(fetched.html, fetched.finalUrl, 0, fetched.status, options);
}

export async function crawlSite(input: ScrapeOptions): Promise<ScrapeResult> {
  const root = assertHttpUrl(input.url);
  const maxDepth = clamp(input.maxDepth, 1, MAX_DEPTH_CAP);
  const maxPages = clamp(input.maxPages, 5, MAX_PAGES_CAP) || 1;
  const delayMs = Math.max(0, input.delayMs ?? 150);
  const options = {
    ...input,
    sameOrigin: input.sameOrigin !== false,
    allowSubdomains: !!input.allowSubdomains
  };

  const queue: Array<{ url: string; depth: number }> = [{ url: root.toString(), depth: 0 }];
  const seen = new Set<string>([root.toString()]);
  const pages: ScrapedPage[] = [];

  while (queue.length && pages.length < maxPages) {
    const current = queue.shift();
    if (!current) break;
    try {
      const fetched = await fetchPage(current.url, input.proxyUrl);
      const page = extractPage(fetched.html, fetched.finalUrl, current.depth, fetched.status, options);
      pages.push(page);
      if (current.depth < maxDepth) {
        for (const link of page.links) {
          if (seen.has(link.href) || !shouldVisit(link.href, root, options)) continue;
          seen.add(link.href);
          queue.push({ url: link.href, depth: current.depth + 1 });
        }
      }
    } catch {
      pages.push({
        url: current.url,
        depth: current.depth,
        status: 0,
        title: '',
        description: '',
        canonical: '',
        text: '',
        markdown: '',
        headings: [],
        links: [],
        images: [],
        metadata: {},
        jsonLd: [],
        wordCount: 0
      });
    }
    if (delayMs && queue.length && pages.length < maxPages) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  const markdown = pages.map((page) => `# ${page.title || page.url}\n\n${page.markdown || page.text}`).join('\n\n---\n\n');
  const text = pages.map((page) => page.text).filter(Boolean).join('\n\n');

  return {
    startUrl: root.toString(),
    pages,
    pageCount: pages.length,
    linkCount: pages.reduce((total, page) => total + page.links.length, 0),
    imageCount: pages.reduce((total, page) => total + page.images.length, 0),
    markdown,
    text,
    fetchedAt: new Date().toISOString()
  };
}
