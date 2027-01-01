<template>
  <form class="aivue-composer" @submit.prevent="submit">
    <textarea
      v-model="draft"
      :placeholder="placeholder"
      :disabled="disabled"
      rows="2"
      @keydown.enter.exact.prevent="submit"
    />
    <button v-if="status === 'running'" type="button" class="aivue-composer__stop" @click="$emit('stop')">Stop</button>
    <button v-else type="submit" :disabled="disabled || !draft.trim()">Send</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { AgentStatus } from '../types';
import '../styles/agent.css';

const props = defineProps<{
  placeholder?: string;
  disabled?: boolean;
  status?: AgentStatus;
}>();

const emit = defineEmits<{
  send: [text: string];
  stop: [];
}>();

const draft = ref('');

function submit() {
  const text = draft.value.trim();
  if (!text || props.disabled) return;
  emit('send', text);
  draft.value = '';
}
</script>
