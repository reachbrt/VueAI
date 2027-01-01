import AiScraperComponent from './components/AiScraper.vue';
import type { DefineComponent } from 'vue';
import useScraper from './composables/useScraper';
import { crawlSite, extractPage, scrapeUrl } from './engine';

export * from './types';
export * from './composables/useScraper';
export { crawlSite, extractPage, scrapeUrl };
export { fetchPage } from './utils/fetchPage';

const AiScraper = AiScraperComponent as unknown as DefineComponent;
export { AiScraper, useScraper };

export default {
  AiScraper,
  useScraper,
  crawlSite,
  scrapeUrl,
  extractPage
};
