<p align="center">
  <a href="https://aivue.netlify.app"><img src="https://raw.githubusercontent.com/reachbrt/VueAI/main/brand/studio-bar.svg" alt="VueAI" width="100%"></a>
</p>

# @aivue/scraper

Give the control a site URL. It fetches the page, follows same-site links up to the depth and page limit you set, and returns structured detail, markdown, and JSON.

## Features

- Single-page scrape or a same-origin crawl
- Parameters: `maxDepth`, `maxPages`, `includePaths`, `excludePaths`, `selector`, `onlyMainContent`
- Extracts title, description, headings, links, images, metadata, and JSON-LD
- Markdown, text, and JSON output
- Direct fetch first, then a CORS reader when the browser cannot read the page
- `AiScraper` for the panel, `useScraper` for your own UI

## Install

```bash
npm install @aivue/scraper vue
```

## Usage

```vue
<script setup>
import { AiScraper } from '@aivue/scraper';
import '@aivue/scraper/style.css';
</script>

<template>
  <AiScraper url="https://example.com" :max-depth="1" :max-pages="5" />
</template>
```

```ts
import { crawlSite } from '@aivue/scraper';

const result = await crawlSite({
  url: 'https://example.com',
  maxDepth: 1,
  maxPages: 5,
  formats: ['markdown', 'json']
});
```
