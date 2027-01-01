<template>
  <div class="aivue-scraper" :class="{ 'aivue-scraper--dark': theme === 'dark' }">
    <div class="aivue-scraper__form">
      <label>
        Site URL
        <input v-model="draftUrl" type="url" placeholder="https://example.com" :disabled="isLoading" />
      </label>
      <label>
        Depth
        <input v-model.number="draftDepth" type="number" min="0" max="3" :disabled="isLoading" />
      </label>
      <label>
        Max pages
        <input v-model.number="draftPages" type="number" min="1" max="20" :disabled="isLoading" />
      </label>
      <label>
        CSS selector
        <input v-model="draftSelector" type="text" placeholder="main, article, .content" :disabled="isLoading" />
      </label>
      <label>
        Include paths
        <input v-model="draftInclude" type="text" placeholder="/docs,/blog" :disabled="isLoading" />
      </label>
      <label>
        Exclude paths
        <input v-model="draftExclude" type="text" placeholder="/login,/cart" :disabled="isLoading" />
      </label>
      <label class="aivue-scraper__check">
        <input v-model="draftMain" type="checkbox" :disabled="isLoading" />
        Main content only
      </label>
      <label>
        Result format
        <select v-model="draftFormat" :disabled="isLoading">
          <option value="markdown">Markdown</option>
          <option value="text">Text</option>
          <option value="json">JSON</option>
        </select>
      </label>
    </div>

    <div class="aivue-scraper__actions">
      <button type="button" :disabled="isLoading || !draftUrl.trim()" @click="runScrape">
        {{ isLoading ? 'Scraping…' : 'Scrape page' }}
      </button>
      <button type="button" :disabled="isLoading || !draftUrl.trim()" @click="runCrawl">
        {{ isLoading ? 'Crawling…' : 'Crawl site' }}
      </button>
      <button type="button" :disabled="!result" @click="copy('markdown')">Copy markdown</button>
      <button type="button" :disabled="!result" @click="copy('json')">Copy JSON</button>
      <button type="button" :disabled="!result" @click="download">Download</button>
      <button type="button" @click="clearAll">Clear</button>
    </div>

    <p v-if="error" class="aivue-scraper__error">{{ error }}</p>

    <div v-if="result" class="aivue-scraper__result">
      <p class="aivue-scraper__stats">
        {{ result.pageCount }} pages · {{ result.linkCount }} links · {{ result.imageCount }} images
      </p>
      <article v-for="item in result.pages" :key="item.url" class="aivue-scraper__page">
        <h3>{{ item.title || item.url }}</h3>
        <p class="aivue-scraper__url">{{ item.url }} · depth {{ item.depth }} · {{ item.wordCount }} words</p>
        <p v-if="item.description">{{ item.description }}</p>
        <ul v-if="item.headings.length">
          <li v-for="(heading, index) in item.headings.slice(0, 8)" :key="item.url + index">
            H{{ heading.level }} · {{ heading.text }}
          </li>
        </ul>
        <pre>{{ pageOutput(item) }}</pre>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useScraper } from '../composables/useScraper';
import type { ScrapedPage } from '../types';

const props = withDefaults(defineProps<{
  url?: string;
  maxDepth?: number;
  maxPages?: number;
  selector?: string;
  includePaths?: string[];
  excludePaths?: string[];
  onlyMainContent?: boolean;
  theme?: 'light' | 'dark';
}>(), {
  url: '',
  maxDepth: 1,
  maxPages: 5,
  selector: '',
  includePaths: () => [],
  excludePaths: () => [],
  onlyMainContent: true,
  theme: 'light'
});

const emit = defineEmits<{
  scraped: [result: unknown];
  error: [message: string];
}>();

const draftUrl = ref(props.url);
const draftDepth = ref(props.maxDepth);
const draftPages = ref(props.maxPages);
const draftSelector = ref(props.selector);
const draftInclude = ref(props.includePaths.join(','));
const draftExclude = ref(props.excludePaths.join(','));
const draftMain = ref(props.onlyMainContent);
const draftFormat = ref<'markdown' | 'text' | 'json'>('markdown');

watch(() => props.url, (value) => { draftUrl.value = value; });

const { result, isLoading, error, scrape, crawl, clear } = useScraper();

function splitPaths(value: string): string[] {
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

function pageOutput(item: ScrapedPage): string {
  if (draftFormat.value === 'json') return JSON.stringify(item, null, 2);
  if (draftFormat.value === 'text') return item.text;
  return item.markdown || item.text;
}

function options() {
  return {
    maxDepth: draftDepth.value,
    maxPages: draftPages.value,
    selector: draftSelector.value.trim() || undefined,
    includePaths: splitPaths(draftInclude.value),
    excludePaths: splitPaths(draftExclude.value),
    onlyMainContent: draftMain.value
  };
}

async function runScrape() {
  try {
    await scrape(draftUrl.value.trim(), options());
    emit('scraped', result.value);
  } catch (err) {
    emit('error', err instanceof Error ? err.message : 'The scrape failed');
  }
}

async function runCrawl() {
  try {
    await crawl(draftUrl.value.trim(), options());
    emit('scraped', result.value);
  } catch (err) {
    emit('error', err instanceof Error ? err.message : 'The crawl failed');
  }
}

async function copy(kind: 'markdown' | 'json') {
  if (!result.value) return;
  const text = kind === 'json' ? JSON.stringify(result.value, null, 2) : result.value.markdown;
  await navigator.clipboard.writeText(text);
}

function download() {
  if (!result.value) return;
  const blob = new Blob([JSON.stringify(result.value, null, 2)], { type: 'application/json' });
  const href = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = href;
  link.download = 'scrape-result.json';
  link.click();
  URL.revokeObjectURL(href);
}

function clearAll() {
  clear();
}
</script>

<style>
.aivue-scraper {
  display: grid;
  gap: 14px;
  padding: 16px;
  border: 1px solid #e4e4e7;
  border-radius: 16px;
  background: #ffffff;
  color: #09090b;
}
.aivue-scraper--dark {
  background: #18181b;
  color: #fafafa;
  border-color: #3f3f46;
}
.aivue-scraper__form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.aivue-scraper__form label {
  display: grid;
  gap: 4px;
  font-size: 12px;
}
.aivue-scraper__form input[type="url"],
.aivue-scraper__form input[type="text"],
.aivue-scraper__form input[type="number"],
.aivue-scraper__form select {
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  padding: 8px 10px;
  background: transparent;
  color: inherit;
}
.aivue-scraper__check {
  display: flex !important;
  align-items: center;
  gap: 8px;
}
.aivue-scraper__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.aivue-scraper__actions button {
  border: 1px solid #e4e4e7;
  border-radius: 999px;
  padding: 7px 12px;
  background: #059669;
  color: #ffffff;
  cursor: pointer;
}
.aivue-scraper__actions button:nth-child(n + 3) {
  background: transparent;
  color: inherit;
}
.aivue-scraper__error { color: #b91c1c; margin: 0; }
.aivue-scraper__stats,
.aivue-scraper__url { color: #52525b; font-size: 13px; }
.aivue-scraper__page {
  display: grid;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid #e4e4e7;
}
.aivue-scraper__page pre {
  white-space: pre-wrap;
  max-height: 240px;
  overflow: auto;
  padding: 10px;
  background: #fafafa;
  border-radius: 10px;
}
@media (max-width: 720px) {
  .aivue-scraper__form { grid-template-columns: 1fr; }
}
</style>
