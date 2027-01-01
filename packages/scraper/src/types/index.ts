export type ScrapeFormat = 'markdown' | 'text' | 'json';

export interface ScrapeOptions {
  url: string;
  maxDepth?: number;
  maxPages?: number;
  sameOrigin?: boolean;
  allowSubdomains?: boolean;
  includePaths?: string[];
  excludePaths?: string[];
  selector?: string;
  onlyMainContent?: boolean;
  includeLinks?: boolean;
  includeImages?: boolean;
  includeMetadata?: boolean;
  formats?: ScrapeFormat[];
  delayMs?: number;
  proxyUrl?: string;
}

export interface ScrapedLink {
  href: string;
  text: string;
}

export interface ScrapedImage {
  src: string;
  alt: string;
}

export interface ScrapedPage {
  url: string;
  depth: number;
  status: number;
  title: string;
  description: string;
  canonical: string;
  text: string;
  markdown: string;
  headings: Array<{ level: number; text: string }>;
  links: ScrapedLink[];
  images: ScrapedImage[];
  metadata: Record<string, string>;
  jsonLd: unknown[];
  wordCount: number;
}

export interface ScrapeResult {
  startUrl: string;
  pages: ScrapedPage[];
  pageCount: number;
  linkCount: number;
  imageCount: number;
  markdown: string;
  text: string;
  fetchedAt: string;
}
