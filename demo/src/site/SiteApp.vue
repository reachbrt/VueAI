<template>
  <div v-if="library">
    <div class="library-bar">
      <strong>Component library</strong>
      <button type="button" @click="library = false">Back to studio</button>
    </div>
    <LibraryApp />
  </div>

  <div v-else class="studio">
    <header class="nav">
      <a class="mark" href="#top"><Icon name="orbit" /> VueAI</a>
      <nav class="nav-links">
        <a href="#architecture">Architecture</a>
        <a href="#spreadsheet">Spreadsheet</a>
        <a href="#gantt">Gantt</a>
        <a href="#agent">Agent</a>
        <a href="#controls">Controls</a>
        <a href="#chatbot-demo">Chat</a>
        <a href="#mcp-demo">MCP</a>
        <a href="#scraper-demo">Scrape</a>
        <a href="#suite">Suite</a>
        <a href="#packages">Packages</a>
        <button type="button" @click="library = true">Library</button>
        <a class="nav-cta" href="https://github.com/reachbrt/VueAI"><Icon name="github" /> GitHub</a>
      </nav>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-copy">
          <p class="kicker"><span>[ 000 ]</span> Agent runtime for Vue</p>
          <h1>
            <span>A component suite</span>
            <span>the agent can call,</span>
            <span class="hero-accent">on the page it is in.</span>
          </h1>
          <p class="lede">Streaming, tools, approvals, and your own Vue components inside the thread. Every package below is a control the agent can use, and a component you can place on its own.</p>
          <div class="hero-actions">
            <a class="btn" href="#agent">Open the studio</a>
            <a class="btn btn-ghost" href="#packages">All {{ packages.length }} packages</a>
          </div>
        </div>
        <div class="hero-stage">
          <div class="hero-grid" aria-hidden="true" />
          <HeroCanvas />
          <ControlCloud />
        </div>
        <p class="hero-hint">Hover a control, or wait for the tour to name each one.</p>
      </section>

      <section class="section" aria-label="How a run moves">
        <p class="kicker"><span>[ 001 ]</span> How a run moves</p>
        <div class="steps">
          <article v-for="step in steps" :key="step.index" class="step">
            <div class="badge"><Icon :name="step.icon" /></div>
            <p>{{ step.index }}</p>
            <h2>{{ step.title }}</h2>
            <span>{{ step.text }}</span>
          </article>
        </div>
      </section>

      <section class="section scenes" aria-label="Product scenes">
        <div class="section-intro">
          <div>
            <p class="kicker"><span>[ 002 ]</span> Scenes</p>
            <h2>Scenes from the suite.</h2>
          </div>
          <p>The same components, drawn as the surfaces a person actually uses.</p>
        </div>
        <div class="scene-grid">
          <figure v-for="scene in scenes" :key="scene.title">
            <img :src="sceneImages[scene.src]" :alt="scene.title" />
            <figcaption>
              <strong>{{ scene.title }}</strong>
              <span>{{ scene.text }}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="architecture" class="section">
        <div class="section-intro">
          <div>
            <p class="kicker"><span>[ 003 ]</span> Architecture</p>
            <h2>One repo. <em>Every feature.</em></h2>
          </div>
          <p>VueAI is a single GitHub repository. The agent sits on the page, the core client talks to the model, and each package is a feature you can use on its own.</p>
        </div>
        <img class="architecture" src="/architecture.svg" alt="Architecture of the VueAI suite: the page, the agent, the model client, and six feature groups." />
        <div class="lanes">
          <article v-for="lane in lanes" :key="lane.name">
            <p>{{ lane.name }}</p>
            <h3>{{ lane.items.length }} packages</h3>
            <ul>
              <li v-for="item in lane.items" :key="item.name">
                <strong>{{ item.name.replace('@aivue/', '') }}</strong>
                <span>{{ item.text }}</span>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section id="spreadsheet" class="section">
        <div class="section-intro">
          <div>
            <p class="kicker"><span>[ 004 ]</span> Spreadsheet</p>
            <h2>A sheet <em>you can ask.</em></h2>
          </div>
          <p>Edit cells, write an expression, switch the theme, and ask the sheet. Totals, sort, filter, and a short explanation land back on the same grid.</p>
        </div>
        <AiSpreadsheet :model-value="sheetBook" :client="sheetClient" theme="light" />
      </section>

      <section id="gantt" class="section">
        <div class="section-intro">
          <div>
            <p class="kicker"><span>[ 005 ]</span> Gantt</p>
            <h2>A timeline <em>you can ask.</em></h2>
          </div>
          <p>Expand the work, edit dates, drag or resize a bar, and ask the plan. Assignees, weekends, baseline, and the critical path stay on the same board.</p>
        </div>
        <AiGantt :model-value="ganttPlan" :client="sheetClient" theme="light" />
      </section>

      <section id="agent" class="section">
        <AgentStage />
      </section>

      <section id="controls" class="section">
        <div class="section-intro">
          <div>
            <p class="kicker"><span>[ 007 ]</span> Controls</p>
            <h2>Controls, <em>each on its own.</em></h2>
          </div>
          <p>Every control in the suite sits in this one list. Each card names the piece, the package, and a short description of what it does on the page.</p>
        </div>
        <div class="control-index">
          <article v-for="item in packages" :key="item.name">
            <div class="badge"><Icon :name="packageIcons[item.name] || 'orbit'" /></div>
            <p>{{ item.group }} · {{ item.name }}</p>
            <h3>{{ item.controls }}</h3>
            <span>{{ item.text }}</span>
          </article>
        </div>
        <div class="control-index">
          <article v-for="control in controls" :key="control.name">
            <div class="badge"><Icon :name="control.icon" /></div>
            <p>{{ control.package }}</p>
            <h3>{{ control.name }}</h3>
            <span>{{ control.text }}</span>
          </article>
        </div>
        <ControlGallery @library="library = true" />
      </section>

      <section id="packages" class="section">
        <div class="section-intro">
          <div>
            <p class="kicker"><span>[ 008 ]</span> Packages</p>
            <h2>Every package.</h2>
          </div>
          <p>{{ packages.length }} packages, from the runtime to the field the user is typing in. Open a card for the npm page and its README. The suite atlas below shows the extra on each control.</p>
        </div>
        <div class="package-grid">
          <a
            v-for="item in packages"
            :key="item.name"
            :href="`https://www.npmjs.com/package/${item.name}`"
          >
            <div class="card-top">
              <div class="badge"><Icon :name="packageIcons[item.name] || 'orbit'" /></div>
              <p>{{ item.group }}</p>
            </div>
            <strong>{{ item.name }}</strong>
            <span>{{ item.text }}</span>
            <em>{{ item.controls }}</em>
          </a>
        </div>
      </section>

      <SuiteAtlas />
    </main>

    <footer class="site-footer">
      <span>VueAI · MIT</span>
      <span>
        <a href="https://github.com/reachbrt/VueAI">GitHub</a>
        ·
        <a href="https://www.npmjs.com/package/@aivue/agent">npm</a>
      </span>
    </footer>

    <nav class="dock" aria-label="Studio">
      <a class="dock-mark" href="#top"><Icon name="orbit" /></a>
      <p><span>[ 000 ]</span> VueAI</p>
      <a class="dock-cta" href="#packages">Packages</a>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watch } from 'vue';
import AgentStage from './AgentStage.vue';
import ControlCloud from './ControlCloud.vue';
import ControlGallery from './ControlGallery.vue';
import HeroCanvas from './HeroCanvas.vue';
import SuiteAtlas from './SuiteAtlas.vue';
import Icon from './Icon.vue';
import { AIClient } from '@aivue/core';
import { AiSpreadsheet, createWorkbook, sheetFromRows } from '@aivue/spreadsheet';
import '@aivue/spreadsheet/style.css';
import { AiGantt, studioLaunch } from '@aivue/gantt';
import '@aivue/gantt/style.css';
import { controls, packageIcons, packages, scenes, steps } from './packages';
import heroArt from '../assets/images/scene-suite.svg';
import chatbotArt from '../assets/images/scene-chat.svg';
import smartformArt from '../assets/images/scene-form.svg';
import autosuggestArt from '../assets/images/scene-input.svg';
import captionArt from '../assets/images/scene-vision.svg';
import analyticsArt from '../assets/images/scene-signal.svg';
import './site.css';

const sceneImages: Record<string, string> = {
  hero: heroArt,
  chatbot: chatbotArt,
  smartform: smartformArt,
  autosuggest: autosuggestArt,
  caption: captionArt,
  analytics: analyticsArt
};

const laneOrder = ['Runtime', 'Conversation', 'Writing', 'Data', 'Input', 'Surface'];
const lanes = computed(() => laneOrder.map((name) => ({
  name,
  items: packages.filter((item) => item.group === name)
})));

const sheetKey = import.meta.env.VITE_OPENAI_API_KEY;
const sheetClient = sheetKey
  ? new AIClient({
      provider: 'openai',
      apiKey: sheetKey,
      model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini',
      baseUrl: '/openai/v1/chat/completions'
    })
  : undefined;

const ganttPlan = studioLaunch();

const sheetBook = createWorkbook([
  sheetFromRows('Invoices', [
    ['Customer', 'Status', 'Amount', 'Cost'],
    ['Northwind', 'overdue', '1840', '920'],
    ['Contoso', 'paid', '640', '210'],
    ['Fabrikam', 'overdue', '420', '180'],
    ['Adventure', 'open', '1280', '700'],
    ['Litware', 'paid', '960', '410']
  ])
]);

const LibraryApp = defineAsyncComponent(() => import('../App.vue'));
const library = ref(false);

watch(library, (isLibrary) => {
  document.body.style.background = isLibrary ? '' : '#ffffff';
  document.body.style.color = isLibrary ? '' : '#09090b';
}, { immediate: true });
</script>
