<template>
  <AiChatWindow
    :client="client"
    title="Assistant"
    placeholder="Ask a question, or paste a page URL in the scrape field"
    :streaming="true"
    theme="light"
  />
</template>

<script setup>
import { AIClient } from '@aivue/core';
import { AiChatWindow } from '@aivue/chatbot';
import '@aivue/chatbot/style.css';

const client = new AIClient({
  provider: 'openai',
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  model: 'gpt-4o-mini'
});
</script>
