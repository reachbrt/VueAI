<template>
  <div class="aivue-gantt" :class="{ 'aivue-gantt--light': themeMode === 'light' }">
    <div class="aivue-gantt__ribbon">
      <button type="button" @click="setCollapsed(false)">Expand all</button>
      <button type="button" @click="setCollapsed(true)">Collapse all</button>
      <button type="button" @click="add">Add</button>
      <button type="button" :disabled="!selected" @click="addChild">Add child</button>
      <button type="button" :disabled="!selected" @click="remove">Delete</button>
      <button type="button" :disabled="!selected" @click="indent">Indent</button>
      <button type="button" :disabled="!selected" @click="outdent">Outdent</button>
      <button type="button" :disabled="!selected" @click="toggleMilestone">Milestone</button>
      <button type="button" :disabled="!history.length" @click="undo">Undo</button>
      <button type="button" :disabled="!future.length" @click="redo">Redo</button>
      <button type="button" @click="nudge(-1)">Prev</button>
      <button type="button" @click="goToday">Today</button>
      <button type="button" @click="nudge(1)">Next</button>
      <button type="button" @click="zoomBy(-1)">Zoom out</button>
      <button type="button" @click="zoomBy(1)">Zoom in</button>
      <button type="button" @click="zoom = 'month'">Fit</button>
      <button type="button" :class="{ on: critical }" @click="critical = !critical">Critical path</button>
      <button type="button" :class="{ on: showBaseline }" @click="toggleBaseline">Baseline</button>
      <button type="button" :class="{ on: weekends }" @click="weekends = !weekends">Weekends</button>
      <label class="aivue-gantt__file">Open CSV<input type="file" accept=".csv,text/csv" @change="onOpen" /></label>
      <button type="button" @click="download">Export CSV</button>
      <button type="button" @click="themeMode = themeMode === 'dark' ? 'light' : 'dark'">{{ themeMode === 'dark' ? 'Light' : 'Dark' }}</button>
    </div>

    <div class="aivue-gantt__tools">
      <input v-model="query" aria-label="Search tasks" placeholder="Search tasks" />
      <select v-model="status" aria-label="Filter status">
        <option value="">All statuses</option>
        <option value="open">Open</option>
        <option value="active">Active</option>
        <option value="done">Done</option>
        <option value="hold">Hold</option>
      </select>
      <select v-model="assignee" aria-label="Filter assignee">
        <option value="">All assignees</option>
        <option v-for="name in assignees" :key="name" :value="name">{{ name }}</option>
      </select>
      <span>{{ plan.name }}</span>
      <button type="button" :disabled="!selected" @click="copyTask">Copy task</button>
    </div>

    <div class="aivue-gantt__board">
      <div class="aivue-gantt__grid">
        <table>
          <thead>
            <tr>
              <th><button type="button" class="aivue-gantt__sort" @click="sortBy('name')">Task</button></th>
              <th><button type="button" class="aivue-gantt__sort" @click="sortBy('assignee')">Assignee</button></th>
              <th><button type="button" class="aivue-gantt__sort" @click="sortBy('start')">Start</button></th>
              <th><button type="button" class="aivue-gantt__sort" @click="sortBy('end')">End</button></th>
              <th><button type="button" class="aivue-gantt__sort" @click="sortBy('duration')">Days</button></th>
              <th><button type="button" class="aivue-gantt__sort" @click="sortBy('progress')">Progress</button></th>
              <th><button type="button" class="aivue-gantt__sort" @click="sortBy('status')">Status</button></th>
              <th>Depends</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.id" :class="{ on: row.id === selected }" @click="selected = row.id">
              <td>
                <div class="aivue-gantt__name" :style="{ paddingLeft: `${row.depth * 14}px` }">
                  <button v-if="hasKids(row.id)" class="aivue-gantt__twist" type="button" @click.stop="toggle(row.id)">{{ row.collapsed ? '+' : '–' }}</button>
                  <span v-else class="aivue-gantt__twist" />
                  <input :value="row.name" @change="patch(row.id, { name: ($event.target as HTMLInputElement).value })" />
                </div>
              </td>
              <td><input :value="row.assignee || ''" @change="patch(row.id, { assignee: ($event.target as HTMLInputElement).value })" /></td>
              <td><input type="date" :value="row.start" @change="patch(row.id, { start: ($event.target as HTMLInputElement).value })" /></td>
              <td><input type="date" :value="row.end" @change="patch(row.id, { end: ($event.target as HTMLInputElement).value })" /></td>
              <td><input type="number" min="0" :value="durationDays(row)" @change="setDuration(row.id, Number(($event.target as HTMLInputElement).value))" /></td>
              <td><input type="number" min="0" max="100" :value="row.progress" @change="patch(row.id, { progress: Number(($event.target as HTMLInputElement).value) })" /></td>
              <td>
                <select :value="row.status" @change="patch(row.id, { status: ($event.target as HTMLSelectElement).value as TaskStatus })">
                  <option value="open">Open</option>
                  <option value="active">Active</option>
                  <option value="done">Done</option>
                  <option value="hold">Hold</option>
                </select>
              </td>
              <td><input :value="(row.dependsOn || []).join(' ')" @change="patch(row.id, { dependsOn: parseDepends(($event.target as HTMLInputElement).value) })" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="aivue-gantt__chart" ref="chart">
        <div class="aivue-gantt__scale" :style="{ width: `${chartWidth}px` }">
          <div v-for="tick in ticks" :key="tick.key" class="aivue-gantt__tick" :style="{ width: `${tick.width}px` }">{{ tick.label }}</div>
        </div>
        <div v-for="band in weekendBands" :key="band.key" class="aivue-gantt__weekend" :style="{ left: `${band.left}px`, width: `${band.width}px` }" />
        <div v-if="todayLeft >= 0" class="aivue-gantt__today" :style="{ left: `${todayLeft}px` }" />
        <svg class="links" :width="chartWidth" :height="rows.length * 36">
          <path v-for="link in links" :key="link.key" :d="link.d" fill="none" stroke="#34d399" stroke-width="1.2" />
        </svg>
        <div v-for="row in rows" :key="row.id" class="aivue-gantt__lane" :style="{ width: `${chartWidth}px` }">
          <div
            v-if="showBaseline && plan.baseline?.[row.id]"
            class="aivue-gantt__base"
            :style="{ left: `${baseLeft(row.id)}px`, width: `${baseWidth(row)}px` }"
          />
          <div
            v-if="row.milestone"
            class="aivue-gantt__mile"
            :class="{ critical: critical && criticalSet.has(row.id) }"
            :style="{ left: `${barLeft(row)}px` }"
            @mousedown.prevent="startDrag(row.id, $event)"
          />
          <div
            v-else
            class="aivue-gantt__bar"
            :class="{ critical: critical && criticalSet.has(row.id) }"
            :style="{ left: `${barLeft(row)}px`, width: `${barWidth(row)}px` }"
            @mousedown.prevent="startDrag(row.id, $event)"
          >
            <i :style="{ width: `${row.progress}%` }" />
            <b class="aivue-gantt__handle" @mousedown.stop.prevent="startResize(row.id, $event)" />
          </div>
        </div>
      </div>
    </div>

    <form class="aivue-gantt__ai" @submit.prevent="ask">
      <p>Ask the timeline{{ client ? ' with AI' : '' }}</p>
      <div class="aivue-gantt__asks">
        <button v-for="item in prompts" :key="item" type="button" @click="prompt = item; ask()">{{ item }}</button>
      </div>
      <div class="aivue-gantt__ask">
        <input v-model="prompt" aria-label="Ask the timeline" placeholder="Explain this plan, mark Wireframes done, assign Scope to Jules…" />
        <button type="submit" :disabled="busy">{{ busy ? 'Working' : 'Ask' }}</button>
      </div>
      <p v-if="note" class="aivue-gantt__note">{{ note }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { addDays, dayNumber, spanDays, todayIso } from '../engine/dates';
import { applyActions, addTask, indentTask, outdentTask } from '../engine/actions';
import { assistPlan } from '../engine/assist';
import { planFromCsv, planToCsv } from '../engine/csv';
import { childrenOf, clonePlan, criticalIds, durationDays, isWeekend, parseDepends, resizeTask, saveBaseline, shiftTask, sortSiblings, taskById, visibleTasks, applyDependencies } from '../engine/plan';
import { studioLaunch } from '../engine/sample';
import type { GanttClient, GanttPlan, SortKey, TaskStatus, ZoomLevel } from '../types';
import '../styles/gantt.css';

const props = withDefaults(defineProps<{
  modelValue?: GanttPlan;
  client?: GanttClient;
  theme?: 'dark' | 'light';
}>(), { theme: 'dark' });

const emit = defineEmits<{ 'update:modelValue': [GanttPlan] }>();

const plan = reactive<GanttPlan>(clonePlan(props.modelValue || studioLaunch()));
const selected = ref(plan.tasks[0]?.id || '');
const query = ref('');
const status = ref<TaskStatus | ''>('');
const assignee = ref('');
const zoom = ref<ZoomLevel>('week');
const critical = ref(false);
const weekends = ref(true);
const showBaseline = ref(false);
const themeMode = ref(props.theme);
const prompt = ref('');
const note = ref('');
const busy = ref(false);
const history = ref<GanttPlan[]>([]);
const future = ref<GanttPlan[]>([]);
const chart = ref<HTMLElement | null>(null);
const sortKey = ref<SortKey | ''>('');
const sortDir = ref<1 | -1>(1);
const prompts = ['Explain this plan', 'Show the critical path', 'Mark Wireframes done', 'Shift Editor 3 days', 'Filter active', 'Show Noor', 'Save a baseline'];

watch(() => props.theme, (value) => { themeMode.value = value; });
watch(() => props.modelValue, (value) => {
  if (!value) return;
  const next = clonePlan(value);
  plan.name = next.name;
  plan.tasks = next.tasks;
  plan.baseline = next.baseline;
});
watch(plan, () => emit('update:modelValue', clonePlan(plan)), { deep: true });

const rows = computed(() => visibleTasks(plan, query.value, status.value, assignee.value));

async function copyTask() {
  const task = plan.tasks.find((item) => item.id === selected.value);
  if (!task) return;
  await navigator.clipboard.writeText(`${task.name} · ${task.start} → ${task.end}${task.assignee ? ` · ${task.assignee}` : ''}`);
}
const criticalSet = computed(() => criticalIds(plan));
const assignees = computed(() => [...new Set(plan.tasks.map((task) => task.assignee).filter(Boolean))] as string[]);
const unit = computed(() => (zoom.value === 'day' ? 28 : zoom.value === 'week' ? 16 : 8));
const range = computed(() => {
  const starts = plan.tasks.map((task) => dayNumber(task.start));
  const ends = plan.tasks.map((task) => dayNumber(task.end));
  const today = dayNumber(todayIso());
  const planMin = Math.min(...starts);
  const planMax = Math.max(...ends);
  const min = (today >= planMin - 7 && today <= planMax + 7 ? Math.min(planMin, today) : planMin) - 2;
  const max = (today >= planMin - 7 && today <= planMax + 7 ? Math.max(planMax, today) : planMax) + 4;
  return { min, max };
});
const chartWidth = computed(() => (range.value.max - range.value.min + 1) * unit.value);
const todayLeft = computed(() => {
  const today = dayNumber(todayIso());
  if (today < range.value.min || today > range.value.max) return -1;
  return (today - range.value.min) * unit.value;
});
const weekendBands = computed(() => {
  if (!weekends.value) return [];
  const bands: Array<{ key: string; left: number; width: number }> = [];
  for (let day = range.value.min; day <= range.value.max; day += 1) {
    const iso = addDays('1970-01-01', day);
    if (isWeekend(iso)) bands.push({ key: iso, left: (day - range.value.min) * unit.value, width: unit.value });
  }
  return bands;
});
const ticks = computed(() => {
  const items: Array<{ key: string; label: string; width: number }> = [];
  if (zoom.value === 'month') {
    let cursor = range.value.min;
    while (cursor <= range.value.max) {
      const iso = addDays('1970-01-01', cursor);
      const date = new Date(`${iso}T00:00:00Z`);
      const nextMonth = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1) / 86400000;
      const end = Math.min(range.value.max + 1, nextMonth);
      items.push({ key: iso, label: date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), width: (end - cursor) * unit.value });
      cursor = end;
    }
    return items;
  }
  const step = zoom.value === 'week' ? 7 : 1;
  for (let day = range.value.min; day <= range.value.max; day += step) {
    const iso = addDays('1970-01-01', day);
    items.push({ key: iso, label: zoom.value === 'day' ? iso.slice(8) : iso.slice(5), width: Math.min(step, range.value.max - day + 1) * unit.value });
  }
  return items;
});
const links = computed(() => {
  const index = new Map(rows.value.map((row, i) => [row.id, i]));
  const lines: Array<{ key: string; d: string }> = [];
  for (const row of rows.value) {
    for (const pred of row.dependsOn || []) {
      const from = rows.value.find((item) => item.id === pred);
      if (!from || !index.has(pred)) continue;
      const x1 = barLeft(from) + barWidth(from);
      const y1 = (index.get(pred) || 0) * 36 + 18;
      const x2 = barLeft(row);
      const y2 = (index.get(row.id) || 0) * 36 + 18;
      lines.push({ key: `${pred}-${row.id}`, d: `M ${x1} ${y1} C ${x1 + 12} ${y1}, ${x2 - 12} ${y2}, ${x2} ${y2}` });
    }
  }
  return lines;
});

function hasKids(id: string) {
  return childrenOf(plan, id).length > 0;
}
function barLeft(task: { start: string }) {
  return (dayNumber(task.start) - range.value.min) * unit.value;
}
function barWidth(task: { start: string; end: string; milestone?: boolean }) {
  if (task.milestone) return 14;
  return Math.max(unit.value, (spanDays(task.start, task.end) + 1) * unit.value);
}
function baseLeft(id: string) {
  const base = plan.baseline?.[id];
  return base ? (dayNumber(base.start) - range.value.min) * unit.value : 0;
}
function baseWidth(task: { id: string; milestone?: boolean }) {
  const base = plan.baseline?.[task.id];
  if (!base) return 0;
  if (task.milestone) return 14;
  return Math.max(unit.value, (spanDays(base.start, base.end) + 1) * unit.value);
}
function remember() {
  history.value.push(clonePlan(plan));
  if (history.value.length > 40) history.value.shift();
  future.value = [];
}
function restore(next: GanttPlan) {
  plan.name = next.name;
  plan.tasks = next.tasks;
  plan.baseline = next.baseline;
}
function undo() {
  const prev = history.value.pop();
  if (!prev) return;
  future.value.push(clonePlan(plan));
  restore(prev);
}
function redo() {
  const next = future.value.pop();
  if (!next) return;
  history.value.push(clonePlan(plan));
  restore(next);
}
function setCollapsed(collapsed: boolean) {
  remember();
  for (const task of plan.tasks) task.collapsed = collapsed;
}
function toggle(id: string) {
  const task = taskById(plan, id);
  if (task) task.collapsed = !task.collapsed;
}
function patch(id: string, next: Partial<GanttPlan['tasks'][number]>) {
  const task = taskById(plan, id);
  if (!task) return;
  remember();
  Object.assign(task, next);
  if (next.progress === 100) task.status = 'done';
  if (next.milestone) {
    task.end = task.start;
    task.progress = task.progress || 0;
  }
  applyDependencies(plan);
}
function setDuration(id: string, days: number) {
  const task = taskById(plan, id);
  if (!task || task.milestone) return;
  remember();
  task.end = addDays(task.start, Math.max(0, days - 1));
  applyDependencies(plan);
}
function add() {
  remember();
  const parent = selected.value ? taskById(plan, selected.value)?.parentId ?? null : null;
  selected.value = addTask(plan, parent).id;
}
function addChild() {
  if (!selected.value) return;
  remember();
  const parent = taskById(plan, selected.value);
  if (parent) parent.collapsed = false;
  selected.value = addTask(plan, selected.value).id;
}
function remove() {
  if (!selected.value) return;
  remember();
  applyActions(plan, [{ type: 'remove', id: selected.value }]);
  selected.value = plan.tasks[0]?.id || '';
}
function indent() {
  if (!selected.value) return;
  remember();
  indentTask(plan, selected.value);
}
function outdent() {
  if (!selected.value) return;
  remember();
  outdentTask(plan, selected.value);
}
function toggleMilestone() {
  const task = selected.value ? taskById(plan, selected.value) : undefined;
  if (!task) return;
  patch(task.id, { milestone: !task.milestone });
}
function toggleBaseline() {
  if (!plan.baseline) {
    remember();
    saveBaseline(plan);
  }
  showBaseline.value = !showBaseline.value;
}
function sortBy(key: SortKey) {
  remember();
  sortDir.value = sortKey.value === key ? (sortDir.value === 1 ? -1 : 1) : 1;
  sortKey.value = key;
  sortSiblings(plan, key, sortDir.value);
}
function zoomBy(step: number) {
  const order: ZoomLevel[] = ['month', 'week', 'day'];
  const index = Math.max(0, Math.min(order.length - 1, order.indexOf(zoom.value) + step));
  zoom.value = order[index];
}
function nudge(dir: number) {
  chart.value?.scrollBy({ left: dir * Math.max(160, (chart.value.clientWidth || 240) * 0.8), behavior: 'smooth' });
}
function goToday() {
  if (!chart.value || todayLeft.value < 0) return;
  chart.value.scrollTo({ left: Math.max(0, todayLeft.value - chart.value.clientWidth / 3), behavior: 'smooth' });
}
function download() {
  const blob = new Blob([planToCsv(plan)], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${plan.name}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
async function onOpen(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  remember();
  const next = planFromCsv(file.name.replace(/\.csv$/i, '') || 'Imported', await file.text());
  plan.name = next.name;
  plan.tasks = next.tasks;
  plan.baseline = undefined;
}
function startDrag(id: string, event: MouseEvent) {
  selected.value = id;
  const origin = event.clientX;
  const start = taskById(plan, id)?.start;
  if (!start) return;
  remember();
  const move = (next: MouseEvent) => {
    const days = Math.round((next.clientX - origin) / unit.value);
    const task = taskById(plan, id);
    if (!task) return;
    const delta = days - (dayNumber(task.start) - dayNumber(start));
    if (delta) shiftTask(plan, id, delta);
  };
  const stop = () => {
    window.removeEventListener('mousemove', move);
    window.removeEventListener('mouseup', stop);
  };
  window.addEventListener('mousemove', move);
  window.addEventListener('mouseup', stop);
}
function startResize(id: string, event: MouseEvent) {
  selected.value = id;
  const origin = event.clientX;
  const end = taskById(plan, id)?.end;
  if (!end) return;
  remember();
  const move = (next: MouseEvent) => {
    const days = Math.round((next.clientX - origin) / unit.value);
    resizeTask(plan, id, addDays(end, days));
  };
  const stop = () => {
    window.removeEventListener('mousemove', move);
    window.removeEventListener('mouseup', stop);
  };
  window.addEventListener('mousemove', move);
  window.addEventListener('mouseup', stop);
}
async function ask() {
  const text = prompt.value.trim();
  if (!text || busy.value) return;
  busy.value = true;
  note.value = '';
  try {
    remember();
    if (/save a baseline|save baseline/i.test(text)) {
      saveBaseline(plan);
      showBaseline.value = true;
      note.value = 'Baseline saved from the current dates.';
      return;
    }
    const result = await assistPlan(plan, text, props.client);
    const view = applyActions(plan, result.actions);
    if (view.query !== undefined) query.value = view.query;
    if (view.status !== undefined) status.value = view.status;
    if (view.assignee !== undefined) assignee.value = view.assignee;
    if (view.critical !== undefined) critical.value = view.critical;
    if (view.baseline !== undefined) {
      if (!plan.baseline) saveBaseline(plan);
      showBaseline.value = view.baseline;
    }
    if (view.weekend !== undefined) weekends.value = view.weekend;
    note.value = result.message;
  } catch (error) {
    note.value = error instanceof Error ? error.message : 'The timeline could not answer that.';
  } finally {
    busy.value = false;
  }
}
</script>
