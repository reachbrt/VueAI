<template>
  <div id="scraper-demo" class="live-stage">
    <div class="section-intro">
      <div>
        <p class="kicker">Scraper</p>
        <h2>Give a site. <em>Read the detail.</em></h2>
      </div>
      <p>Set the URL, depth, page limit, selector, and path filters. Scrape one page or crawl the site. The control returns title, headings, links, images, markdown, and JSON.</p>
    </div>
    <AiScraper url="https://example.com" :max-depth="1" :max-pages="3" theme="light" />
  </div>
</template>

<script setup lang="ts">
import { AiScraper } from '@aivue/scraper';
import '@aivue/scraper/style.css';
</script>
