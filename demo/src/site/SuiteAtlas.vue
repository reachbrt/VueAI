<template>
  <section id="suite" class="section">
    <div class="section-intro">
      <div>
        <p class="kicker"><span>[ 009 ]</span> Suite atlas</p>
        <h2>Every control, <em>one card each.</em></h2>
      </div>
      <p>The dots on the cloud above jump here. Each card names the package, the live controls, and the extra that landed in this pass.</p>
    </div>

    <ChatStage />
    <McpStage />
    <ScraperStage />

    <div class="atlas-grid">
      <article
        v-for="item in packages"
        :id="`control-${packageSlug(item.name)}`"
        :key="item.name"
        class="atlas-card"
      >
        <div class="card-top">
          <div class="badge"><Icon :name="packageIcons[item.name] || 'orbit'" /></div>
          <p>{{ item.group }}</p>
        </div>
        <strong>{{ item.name }}</strong>
        <span>{{ item.text }}</span>
        <em>{{ item.controls }}</em>
        <p class="atlas-extra">{{ packageExtras[item.name] }}</p>
        <div class="atlas-actions">
          <a :href="`#${anchorFor(item.name)}`">Open the demo</a>
          <a :href="`https://www.npmjs.com/package/${item.name}`">npm</a>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import ChatStage from './ChatStage.vue';
import Icon from './Icon.vue';
import McpStage from './McpStage.vue';
import ScraperStage from './ScraperStage.vue';
import { packageExtras, packageIcons, packageSlug, packages } from './packages';

function anchorFor(name: string) {
  if (name === '@aivue/spreadsheet') return 'spreadsheet';
  if (name === '@aivue/gantt') return 'gantt';
  if (name === '@aivue/agent') return 'agent';
  if (name === '@aivue/chatbot') return 'chatbot-demo';
  if (name === '@aivue/mcp-client') return 'mcp-demo';
  if (name === '@aivue/scraper') return 'scraper-demo';
  if (['@aivue/stream-markdown'].includes(name)) return 'controls';
  return 'packages';
}
</script>
