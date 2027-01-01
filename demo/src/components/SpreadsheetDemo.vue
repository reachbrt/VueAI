<template>
  <div class="spreadsheet-demo">
    <p class="spreadsheet-demo__copy">
      Edit a cell, write an expression in the formula bar, and ask the sheet.
      {{ client ? 'The prompt uses the model, and falls back to the sheet actions if the model cannot answer.' : 'The prompt runs on the sheet itself, with no key required.' }}
    </p>
    <AiSpreadsheet :model-value="book" :client="client" theme="light" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { AIClient } from '@aivue/core';
import { AiSpreadsheet, createWorkbook, sheetFromRows } from '@aivue/spreadsheet';
import '@aivue/spreadsheet/style.css';

defineProps<{ aiClient?: { chat: (messages: { role: 'system' | 'user' | 'assistant'; content: string }[]) => Promise<string> } | null }>();

const book = ref(createWorkbook([
  sheetFromRows('Invoices', [
    ['Customer', 'Status', 'Amount', 'Cost'],
    ['Northwind', 'overdue', '1840', '920'],
    ['Contoso', 'paid', '640', '210'],
    ['Fabrikam', 'overdue', '420', '180'],
    ['Adventure', 'open', '1280', '700'],
    ['Litware', 'paid', '960', '410']
  ])
]));

const client = computed(() => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) return undefined;
  return new AIClient({
    provider: 'openai',
    apiKey,
    model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini',
    baseUrl: '/openai/v1/chat/completions'
  });
});
</script>

<style scoped>
.spreadsheet-demo { display: grid; gap: 12px; }
.spreadsheet-demo__copy { margin: 0; color: #52525b; }
</style>
