import type { ScrapedImage, ScrapedLink } from '../types';

const SKIP_TAGS = /<(script|style|noscript|svg|iframe)\b[^>]*>[\s\S]*?<\/\1>/gi;

export function decodeHtml(value: string): string {
  return value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function htmlToText(html: string): string {
  let text = html.replace(SKIP_TAGS, ' ');
  text = text.replace(/<!--[\s\S]*?-->/g, ' ');
  text = text.replace(/<\/?(div|p|br|h[1-6]|li|tr|section|article|header|footer|nav|aside|main)[^>]*>/gi, '\n');
  text = text.replace(/<[^>]+>/g, ' ');
  return decodeHtml(text.replace(/\n{3,}/g, '\n\n'));
}

export function htmlToMarkdown(html: string): string {
  let text = html.replace(SKIP_TAGS, '');
  text = text.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, body) => `\n${'#'.repeat(Number(level))} ${decodeHtml(body)}\n`);
  text = text.replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, body) => `[${decodeHtml(body) || href}](${href})`);
  text = text.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, body) => `- ${decodeHtml(body)}\n`);
  text = text.replace(/<\/?(p|div|br|section|article)[^>]*>/gi, '\n');
  text = text.replace(/<[^>]+>/g, ' ');
  return decodeHtml(text.replace(/[ \t]+\n/g, '\n')).replace(/\n{3,}/g, '\n\n');
}

export function extractTitle(html: string): string {
  return decodeHtml(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
}

export function extractMeta(html: string, name: string): string {
  const named = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]+content=["']([^"']*)["']`, 'i'));
  const reversed = html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:name|property)=["']${name}["']`, 'i'));
  return decodeHtml(named?.[1] || reversed?.[1] || '');
}

export function extractCanonical(html: string): string {
  return html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1]
    || html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i)?.[1]
    || '';
}

export function extractHeadings(html: string): Array<{ level: number; text: string }> {
  return [...html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({
    level: Number(match[1]),
    text: decodeHtml(match[2])
  })).filter((item) => item.text);
}

export function extractLinks(html: string, baseUrl: string): ScrapedLink[] {
  const links: ScrapedLink[] = [];
  const seen = new Set<string>();
  for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = absolutize(match[1], baseUrl);
    if (!href || seen.has(href)) continue;
    seen.add(href);
    links.push({ href, text: decodeHtml(match[2]) });
  }
  return links;
}

export function extractImages(html: string, baseUrl: string): ScrapedImage[] {
  const images: ScrapedImage[] = [];
  const seen = new Set<string>();
  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    const src = absolutize(tag.match(/\bsrc=["']([^"']+)["']/i)?.[1] || '', baseUrl);
    if (!src || seen.has(src)) continue;
    seen.add(src);
    images.push({ src, alt: decodeHtml(tag.match(/\balt=["']([^"']*)["']/i)?.[1] || '') });
  }
  return images;
}

export function extractJsonLd(html: string): unknown[] {
  const blocks: unknown[] = [];
  for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      blocks.push(JSON.parse(match[1]));
    } catch {
      // Ignore invalid structured data.
    }
  }
  return blocks;
}

export function extractSelector(html: string, selector?: string): string {
  if (!selector) return html;
  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const node = doc.querySelector(selector);
    return node ? node.innerHTML : html;
  }
  if (selector === 'main' || selector === 'article') {
    const match = html.match(new RegExp(`<${selector}\\b[^>]*>([\\s\\S]*?)<\\/${selector}>`, 'i'));
    return match?.[1] || html;
  }
  return html;
}

export function extractMain(html: string): string {
  const main = html.match(/<(main|article)\b[^>]*>([\s\S]*?)<\/\1>/i);
  if (main?.[2]) return main[2];
  return html
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<header\b[^>]*>[\s\S]*?<\/header>/gi, ' ');
}

export function absolutize(href: string, baseUrl: string): string {
  const value = href.trim();
  if (!value || value.startsWith('javascript:') || value.startsWith('mailto:') || value.startsWith('tel:') || value.startsWith('#')) {
    return '';
  }
  try {
    return new URL(value, baseUrl).toString();
  } catch {
    return '';
  }
}

export function collectMetadata(html: string): Record<string, string> {
  return {
    description: extractMeta(html, 'description'),
    ogTitle: extractMeta(html, 'og:title'),
    ogDescription: extractMeta(html, 'og:description'),
    ogImage: extractMeta(html, 'og:image'),
    ogUrl: extractMeta(html, 'og:url'),
    twitterCard: extractMeta(html, 'twitter:card'),
    robots: extractMeta(html, 'robots')
  };
}
