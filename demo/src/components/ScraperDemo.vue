<template>
  <div class="scraper-demo">
    <p class="scraper-demo__copy">
      Paste a public URL, set depth and page count, then scrape one page or crawl the site.
    </p>
    <AiScraper url="https://example.com" :max-depth="1" :max-pages="3" theme="light" />
  </div>
</template>

<script setup lang="ts">
import { AiScraper } from '@aivue/scraper';
import '@aivue/scraper/style.css';
</script>

<style scoped>
.scraper-demo { display: grid; gap: 12px; }
.scraper-demo__copy { margin: 0; color: #52525b; }
</style>
