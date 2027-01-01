<template>
  <div id="mcp-demo" class="live-stage">
    <div class="section-intro">
      <div>
        <p class="kicker">MCP and scrape</p>
        <h2>Tools you can search.</h2>
      </div>
      <p>This studio host lists scrape and fetch tools. Search the list, run a tool, and copy the result. A real MCP server can replace this host later.</p>
    </div>
    <MCPToolExecutor
      :tools="tools"
      :connected="true"
      :execute="onExecute"
      @execute="onExecute"
      @refresh="note = 'Tools refreshed'"
    />
    <pre v-if="result" class="mcp-stage-result">{{ result }}</pre>
    <p v-if="note" class="atlas-extra">{{ note }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MCPToolExecutor } from '@aivue/mcp-client';
import { utils } from '@aivue/chatbot';
import '@aivue/mcp-client/dist/mcp.css';

const note = ref('');
const result = ref('');
const tools = [
  {
    name: 'scrape_page',
    description: 'Read a public page and return plain text for the agent.',
    inputSchema: {
      type: 'object' as const,
      properties: { url: { type: 'string', description: 'Page URL' } },
      required: ['url']
    }
  },
  {
    name: 'fetch_url',
    description: 'Fetch a URL and return the first part of the body.',
    inputSchema: {
      type: 'object' as const,
      properties: { url: { type: 'string', description: 'Resource URL' } },
      required: ['url']
    }
  },
  {
    name: 'search_tools',
    description: 'Search this host for a tool name.',
    inputSchema: {
      type: 'object' as const,
      properties: { query: { type: 'string', description: 'Tool name or keyword' } },
      required: ['query']
    }
  }
];

async function onExecute(toolCall: { name: string; arguments: Record<string, any> }) {
  note.value = `Running ${toolCall.name}`;
  try {
    if (toolCall.name === 'search_tools') {
      const query = String(toolCall.arguments.query || '').toLowerCase();
      const hits = tools.filter((tool) => `${tool.name} ${tool.description}`.toLowerCase().includes(query));
      result.value = hits.map((tool) => tool.name).join(', ') || 'No tools matched';
    } else {
      const url = String(toolCall.arguments.url || '');
      const text = await utils.rag.fetchUrlContent(url);
      result.value = text.slice(0, 4000);
    }
    note.value = `${toolCall.name} finished`;
    return { content: [{ type: 'text' as const, text: result.value }] };
  } catch (error) {
    result.value = error instanceof Error ? error.message : 'The tool failed';
    note.value = result.value;
    return { isError: true, content: [{ type: 'text' as const, text: result.value }] };
  }
}
</script>
