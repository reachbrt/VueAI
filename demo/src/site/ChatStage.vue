<template>
  <div id="chatbot-demo" class="live-stage">
    <div class="section-intro">
      <div>
        <p class="kicker">Chatbot</p>
        <h2>Stop, search, scrape, export.</h2>
      </div>
      <p>The chat window now stops a stream, regenerates the last reply, searches the thread, exports Markdown, and reads a page URL into the conversation. Suggestions, time breaks, typing, reply, pin, delete, and message status sit in the same window.</p>
    </div>
    <AiChatWindow
      provider="fallback"
      title="VueAI chat"
      placeholder="Ask the suite, then try Stop or Scrape page"
      :streaming="true"
      :demo-mode="true"
      :demo-responses="demoResponses"
      :suggestions="suggestions"
      :show-timestamps="true"
      :page-size="4"
      theme="light"
    />
  </div>
</template>

<script setup lang="ts">
import { AiChatWindow } from '@aivue/chatbot';
import '@aivue/chatbot/chatbot.css';

const suggestions = [
  'What packages are in VueAI?',
  'How do I scrape a page?',
  'How do MCP tools work?'
];

const demoResponses: Record<string, string> = {
  package: 'VueAI ships 30 packages: agent, chatbot, MCP client, scraper, spreadsheet, gantt, and the rest of the suite. Stop a stream, search this thread, or scrape a page URL to put that page into the conversation.',
  scrape: 'Paste a page URL in the field above, then choose Scrape page. The chat reads the page and adds a short excerpt as context. The scraper control can also crawl a site with depth and page limits.',
  mcp: 'MCP tools can be searched by name. The studio host lists scrape_page, fetch_url, and search_tools.',
  stop: 'While a reply is still writing, Stop cancels the stream. The window keeps the tokens that already landed, and Regenerate asks for the last answer again. Try Stop before this sentence finishes.'
};
</script>
