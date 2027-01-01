<template>
  <div class="gantt-demo">
    <p class="gantt-demo__copy">
      Expand the tree, edit dates, drag or resize a bar, and ask the timeline.
      {{ client ? 'The prompt uses the model, and falls back to the plan actions if the model cannot answer.' : 'The prompt runs on the plan itself, with no key required.' }}
    </p>
    <AiGantt :model-value="plan" :client="client" theme="light" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { AIClient } from '@aivue/core';
import { AiGantt, studioLaunch } from '@aivue/gantt';
import '@aivue/gantt/style.css';

defineProps<{ aiClient?: { chat: (messages: { role: 'system' | 'user' | 'assistant'; content: string }[]) => Promise<string> } | null }>();

const plan = ref(studioLaunch());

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
.gantt-demo { display: grid; gap: 12px; }
.gantt-demo__copy { margin: 0; color: #52525b; }
</style>
