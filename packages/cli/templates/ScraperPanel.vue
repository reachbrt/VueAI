<template>
  <AiScraper :url="url" :max-depth="1" :max-pages="5" />
</template>

<script setup>
import { ref } from 'vue';
import { AiScraper } from '@aivue/scraper';
import '@aivue/scraper/style.css';

const url = ref('https://example.com');
</script>
