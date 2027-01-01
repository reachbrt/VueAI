import { ref, type Ref } from 'vue';
import { crawlSite, scrapeUrl } from '../engine';
import type { ScrapeOptions, ScrapeResult, ScrapedPage } from '../types';

export interface UseScraperReturn {
  result: Ref<ScrapeResult | null>;
  page: Ref<ScrapedPage | null>;
  isLoading: Ref<boolean>;
  error: Ref<string | null>;
  scrape: (url: string, options?: Omit<ScrapeOptions, 'url'>) => Promise<ScrapedPage>;
  crawl: (url: string, options?: Omit<ScrapeOptions, 'url'>) => Promise<ScrapeResult>;
  clear: () => void;
}

export function useScraper(): UseScraperReturn {
  const result = ref<ScrapeResult | null>(null);
  const page = ref<ScrapedPage | null>(null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const scrape = async (url: string, options: Omit<ScrapeOptions, 'url'> = {}): Promise<ScrapedPage> => {
    isLoading.value = true;
    error.value = null;
    try {
      page.value = await scrapeUrl({ ...options, url });
      result.value = {
        startUrl: url,
        pages: [page.value],
        pageCount: 1,
        linkCount: page.value.links.length,
        imageCount: page.value.images.length,
        markdown: page.value.markdown,
        text: page.value.text,
        fetchedAt: new Date().toISOString()
      };
      return page.value;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'The scrape failed';
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const crawl = async (url: string, options: Omit<ScrapeOptions, 'url'> = {}): Promise<ScrapeResult> => {
    isLoading.value = true;
    error.value = null;
    try {
      result.value = await crawlSite({ ...options, url });
      page.value = result.value.pages[0] || null;
      return result.value;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'The crawl failed';
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  const clear = () => {
    result.value = null;
    page.value = null;
    error.value = null;
  };

  return { result, page, isLoading, error, scrape, crawl, clear };
}

export default useScraper;
