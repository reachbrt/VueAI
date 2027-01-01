<template>
  <nav class="control-cloud" aria-label="Jump to a control" @mouseleave="resumeTour">
    <svg class="control-cloud__callout" aria-hidden="true">
      <line
        v-if="active"
        :x1="`${activePos.x}%`"
        :y1="`${activePos.y}%`"
        x2="50%"
        y2="50%"
      />
    </svg>

    <a
      v-for="(item, index) in packages"
      :key="item.name"
      class="control-dot"
      :class="{ 'is-active': index === activeIndex }"
      :href="`#control-${packageSlug(item.name)}`"
      :style="dotStyle(index)"
      :aria-label="`${item.name}. ${item.text}`"
      :aria-describedby="index === activeIndex ? 'control-cloud-tip' : undefined"
      @mouseenter="focusDot(index)"
      @focus="focusDot(index)"
    >
      <span class="control-dot__pip" />
    </a>

    <aside
      v-if="active"
      id="control-cloud-tip"
      class="control-cloud__tip"
      role="tooltip"
    >
      <p>{{ active.group }}</p>
      <strong>{{ packageSlug(active.name) }}</strong>
      <span>{{ active.text }}</span>
      <em>{{ active.controls }}</em>
    </aside>
  </nav>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { packages, packageSlug } from './packages';

const activeIndex = ref(0);
const paused = ref(false);
let timer = 0;

const active = computed(() => packages[activeIndex.value] || null);
const activePos = computed(() => positionFor(activeIndex.value));

function positionFor(index: number) {
  const count = packages.length;
  const ring = index % 2 === 0 ? 38 : 46;
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return {
    x: 50 + Math.cos(angle) * ring,
    y: 50 + Math.sin(angle) * ring
  };
}

function dotStyle(index: number) {
  const pos = positionFor(index);
  return {
    left: `${pos.x}%`,
    top: `${pos.y}%`
  };
}

function focusDot(index: number) {
  paused.value = true;
  activeIndex.value = index;
}

function resumeTour() {
  paused.value = false;
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  timer = window.setInterval(() => {
    if (paused.value) return;
    activeIndex.value = (activeIndex.value + 1) % packages.length;
  }, 2800);
});

onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer);
});
</script>
