<template>
  <div class="aivue-sheet" :class="{ 'aivue-sheet--light': themeMode === 'light' }">
    <div class="aivue-sheet__ribbon">
      <label class="aivue-sheet__file">
        Open CSV
        <input type="file" accept=".csv,text/csv" @change="onOpen" />
      </label>
      <button type="button" @click="download">Export CSV</button>
      <button type="button" :disabled="!history.length" @click="undo">Undo</button>
      <span class="aivue-sheet__rule" />
      <button type="button" :class="{ on: styleOf(active).bold }" @click="toggle('bold')">B</button>
      <button type="button" :class="{ on: styleOf(active).italic }" @click="toggle('italic')"><i>I</i></button>
      <button type="button" @click="align('left')">Left</button>
      <button type="button" @click="align('center')">Center</button>
      <button type="button" @click="align('right')">Right</button>
      <button type="button" @click="format('currency')">$</button>
      <button type="button" @click="format('percent')">%</button>
      <button type="button" @click="format('number')">123</button>
      <span class="aivue-sheet__rule" />
      <button type="button" @click="insertRow">Insert row</button>
      <button type="button" @click="insertCol">Insert column</button>
      <button type="button" @click="deleteRow">Delete row</button>
      <button type="button" @click="sortActive">Sort</button>
      <button type="button" :class="{ on: sheet.freezeHeader }" @click="toggleFreeze">Freeze</button>
      <input v-model="findQuery" class="aivue-sheet__find" type="search" placeholder="Find" aria-label="Find in sheet" @keydown.enter.prevent="findNext" />
      <button type="button" :disabled="!findQuery.trim()" @click="findNext">Find next</button>
      <button type="button" :disabled="!filter" @click="clearFilter">Clear filter</button>
      <button type="button" @click="addSheet">New sheet</button>
      <button type="button" @click="themeMode = themeMode === 'dark' ? 'light' : 'dark'">{{ themeMode === 'dark' ? 'Light' : 'Dark' }}</button>
    </div>

    <div class="aivue-sheet__formula">
      <span>{{ active }}</span>
      <span class="aivue-sheet__fx">fx</span>
      <input
        v-model="formula"
        aria-label="Formula bar"
        placeholder="Value or expression, such as =SUM(C2:C6)"
        @focus="formulaCell = active; formulaOpen = true"
        @keydown.enter.prevent="commitFormula"
        @blur="formulaOpen = false; commitFormula()"
      />
    </div>

    <div class="aivue-sheet__grid" tabindex="0" @keydown="onKey">
      <table>
        <thead>
          <tr>
            <th class="aivue-sheet__corner" />
            <th v-for="col in sheet.cols" :key="col">{{ colName(col - 1) }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in visibleRows" :key="row" :class="{ frozen: sheet.freezeHeader && row === 0 }">
            <th>{{ row + 1 }}</th>
            <td
              v-for="col in sheet.cols"
              :key="col"
              :class="cellClass(col - 1, row)"
              :style="cellStyle(col - 1, row)"
              @mousedown.prevent="select(col - 1, row, $event.shiftKey)"
              @dblclick="startEdit(col - 1, row)"
            >
              <input
                v-if="editing === refOf(col - 1, row)"
                :ref="setEditor"
                v-model="draft"
                @blur="commitEdit"
                @keydown.enter.prevent="commitEdit"
                @keydown.esc.prevent="cancelEdit"
              />
              <span v-else>{{ shown(col - 1, row) }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="aivue-sheet__tabs">
      <button
        v-for="(item, index) in book.sheets"
        :key="item.name + index"
        type="button"
        :class="{ on: index === book.active }"
        @click="book.active = index"
      >
        {{ item.name }}
      </button>
    </div>

    <form class="aivue-sheet__ai" @submit.prevent="ask">
      <p>Ask the sheet{{ client ? ' with AI' : '' }}</p>
      <div class="aivue-sheet__asks">
        <button v-for="item in prompts" :key="item" type="button" @click="prompt = item; ask()">{{ item }}</button>
      </div>
      <div class="aivue-sheet__ask">
        <input v-model="prompt" aria-label="Ask the sheet" placeholder="Sum the amount, write =C2-D2 in E2, sort by amount…" />
        <button type="submit" :disabled="busy">{{ busy ? 'Working' : 'Ask' }}</button>
      </div>
      <p v-if="filter" class="aivue-sheet__note">Filter on. Clear filter shows every row.</p>
      <p v-if="note" class="aivue-sheet__note">{{ note }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue';
import { cellRef, colName, parseRef } from '../engine/address';
import { applyActions } from '../engine/actions';
import { assistSheet } from '../engine/assist';
import { parseCsv, sheetFromRows, sheetToCsv } from '../engine/csv';
import { activeSheet, createWorkbook, displayValue, emptySheet, formatValue, getRaw, setCell, sortSheet } from '../engine/workbook';
import type { Align, NumberFormat, SpreadsheetClient, Workbook } from '../types';
import '../styles/spreadsheet.css';

const props = withDefaults(defineProps<{
  modelValue?: Workbook;
  client?: SpreadsheetClient;
  theme?: 'dark' | 'light';
}>(), {
  theme: 'dark'
});

const emit = defineEmits<{ 'update:modelValue': [Workbook] }>();

const book = reactive<Workbook>(props.modelValue ? clone(props.modelValue) : createWorkbook());
const sheet = computed(() => activeSheet(book));
const active = ref('A1');
const anchor = ref('A1');
const editing = ref('');
const draft = ref('');
const formula = ref('');
const formulaCell = ref('A1');
const formulaOpen = ref(false);
const prompt = ref('');
const note = ref('');
const busy = ref(false);
const filter = ref<{ column: number; contains: string } | null>(null);
const highlights = reactive(new Set<string>());
const history = ref<Workbook[]>([]);
const themeMode = ref(props.theme);
const findQuery = ref('');
const prompts = ['Explain this sheet', 'Sum the amount', 'Name the paid customers', 'Sort by amount', 'Filter status overdue', 'Highlight amount above 1000', 'Add a margin column', 'Clear filter'];

watch(() => props.theme, (value) => {
  themeMode.value = value;
});

watch(() => props.modelValue, (value) => {
  if (!value) return;
  book.sheets = clone(value).sheets;
  book.active = value.active;
});

watch(book, () => {
  emit('update:modelValue', clone(book));
  if (!formulaOpen.value) formula.value = getRaw(sheet.value, active.value);
}, { deep: true });

const visibleRows = computed(() => {
  const rows: number[] = [];
  for (let row = 0; row < sheet.value.rows; row += 1) {
    if (row === 0 || !filter.value) {
      rows.push(row);
      continue;
    }
    const value = displayValue(sheet.value, cellRef(filter.value.column, row)).toLowerCase();
    if (value.includes(filter.value.contains.toLowerCase())) {
      rows.push(row);
      continue;
    }
    const filled = Array.from({ length: sheet.value.cols }, (_, col) => displayValue(sheet.value, cellRef(col, row))).some(Boolean);
    if (!value && filled) rows.push(row);
  }
  return rows;
});

function clone(value: Workbook): Workbook {
  return JSON.parse(JSON.stringify(value));
}

function remember() {
  history.value.push(clone(book));
  if (history.value.length > 40) history.value.shift();
}

function undo() {
  const prev = history.value.pop();
  if (!prev) return;
  book.sheets = prev.sheets;
  book.active = prev.active;
  formula.value = getRaw(sheet.value, active.value);
}

function refOf(col: number, row: number) {
  return cellRef(col, row);
}

function styleOf(ref: string) {
  return sheet.value.cells[ref]?.style || {};
}

function shown(col: number, row: number) {
  const ref = cellRef(col, row);
  const value = displayValue(sheet.value, ref);
  return formatValue(value, styleOf(ref).format);
}

function selectedRefs() {
  const a = parseRef(anchor.value);
  const b = parseRef(active.value);
  if (!a || !b) return [active.value];
  const refs: string[] = [];
  for (let row = Math.min(a.row, b.row); row <= Math.max(a.row, b.row); row += 1) {
    for (let col = Math.min(a.col, b.col); col <= Math.max(a.col, b.col); col += 1) refs.push(cellRef(col, row));
  }
  return refs;
}

function cellClass(col: number, row: number) {
  const ref = cellRef(col, row);
  const needle = findQuery.value.trim().toLowerCase();
  return {
    active: ref === active.value,
    selected: selectedRefs().includes(ref),
    mark: highlights.has(ref),
    found: Boolean(needle && displayValue(sheet.value, ref).toLowerCase().includes(needle))
  };
}

function findNext() {
  const needle = findQuery.value.trim().toLowerCase();
  if (!needle) return;
  const start = parseRef(active.value);
  const total = sheet.value.rows * sheet.value.cols;
  const startIndex = start ? start.row * sheet.value.cols + start.col + 1 : 0;
  for (let offset = 0; offset < total; offset += 1) {
    const index = (startIndex + offset) % total;
    const col = index % sheet.value.cols;
    const row = Math.floor(index / sheet.value.cols);
    if (displayValue(sheet.value, cellRef(col, row)).toLowerCase().includes(needle)) {
      active.value = cellRef(col, row);
      anchor.value = active.value;
      return;
    }
  }
}

function cellStyle(col: number, row: number) {
  const style = styleOf(cellRef(col, row));
  return {
    fontWeight: style.bold ? 600 : 400,
    fontStyle: style.italic ? 'italic' : 'normal',
    textAlign: style.align || 'left'
  };
}

function select(col: number, row: number, extend: boolean) {
  commitPendingFormula();
  const ref = cellRef(col, row);
  active.value = ref;
  formulaCell.value = ref;
  if (!extend) anchor.value = ref;
  formula.value = getRaw(sheet.value, ref);
  editing.value = '';
}

function startEdit(col: number, row: number) {
  select(col, row, false);
  editing.value = active.value;
  draft.value = getRaw(sheet.value, active.value);
  nextTick(() => editor?.focus());
}

let editor: HTMLInputElement | null = null;
function setEditor(el: unknown) {
  editor = el as HTMLInputElement | null;
}

function commitEdit() {
  if (!editing.value) return;
  remember();
  setCell(sheet.value, editing.value, draft.value);
  editing.value = '';
  formula.value = draft.value;
}

function cancelEdit() {
  editing.value = '';
}

function commitPendingFormula() {
  const target = formulaCell.value || active.value;
  if (formula.value === getRaw(sheet.value, target)) return;
  remember();
  setCell(sheet.value, target, formula.value);
}

function commitFormula() {
  commitPendingFormula();
}

function onKey(event: KeyboardEvent) {
  if (editing.value) return;
  const pos = parseRef(active.value);
  if (!pos) return;
  const move = (col: number, row: number) => {
    const nextCol = Math.max(0, Math.min(sheet.value.cols - 1, col));
    const nextRow = Math.max(0, Math.min(sheet.value.rows - 1, row));
    select(nextCol, nextRow, event.shiftKey);
  };
  if (event.key === 'ArrowRight') { event.preventDefault(); move(pos.col + 1, pos.row); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); move(pos.col - 1, pos.row); }
  if (event.key === 'ArrowDown') { event.preventDefault(); move(pos.col, pos.row + 1); }
  if (event.key === 'ArrowUp') { event.preventDefault(); move(pos.col, pos.row - 1); }
  if (event.key === 'Enter') { event.preventDefault(); startEdit(pos.col, pos.row); }
  if (event.key === 'Backspace' || event.key === 'Delete') {
    event.preventDefault();
    remember();
    selectedRefs().forEach((ref) => setCell(sheet.value, ref, ''));
  }
  if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
    startEdit(pos.col, pos.row);
    draft.value = event.key;
  }
}

function toggle(key: 'bold' | 'italic') {
  remember();
  const on = !styleOf(active.value)[key];
  selectedRefs().forEach((ref) => {
    const prev = sheet.value.cells[ref] || { raw: '' };
    sheet.value.cells[ref] = { raw: prev.raw, style: { ...prev.style, [key]: on } };
  });
}

function align(value: Align) {
  remember();
  selectedRefs().forEach((ref) => {
    const prev = sheet.value.cells[ref] || { raw: '' };
    sheet.value.cells[ref] = { raw: prev.raw, style: { ...prev.style, align: value } };
  });
}

function format(value: NumberFormat) {
  remember();
  selectedRefs().forEach((ref) => {
    const prev = sheet.value.cells[ref] || { raw: '' };
    sheet.value.cells[ref] = { raw: prev.raw, style: { ...prev.style, format: value } };
  });
}

function insertRow() {
  const pos = parseRef(active.value);
  if (!pos) return;
  remember();
  sheet.value.rows += 1;
  for (let row = sheet.value.rows - 1; row > pos.row; row -= 1) {
    for (let col = 0; col < sheet.value.cols; col += 1) {
      const from = cellRef(col, row - 1);
      const to = cellRef(col, row);
      if (sheet.value.cells[from]) sheet.value.cells[to] = sheet.value.cells[from];
      else delete sheet.value.cells[to];
    }
  }
  for (let col = 0; col < sheet.value.cols; col += 1) delete sheet.value.cells[cellRef(col, pos.row)];
}

function insertCol() {
  const pos = parseRef(active.value);
  if (!pos) return;
  remember();
  sheet.value.cols += 1;
  for (let col = sheet.value.cols - 1; col > pos.col; col -= 1) {
    for (let row = 0; row < sheet.value.rows; row += 1) {
      const from = cellRef(col - 1, row);
      const to = cellRef(col, row);
      if (sheet.value.cells[from]) sheet.value.cells[to] = sheet.value.cells[from];
      else delete sheet.value.cells[to];
    }
  }
  for (let row = 0; row < sheet.value.rows; row += 1) delete sheet.value.cells[cellRef(pos.col, row)];
}

function deleteRow() {
  const pos = parseRef(active.value);
  if (!pos || pos.row === 0) return;
  remember();
  for (let row = pos.row; row < sheet.value.rows - 1; row += 1) {
    for (let col = 0; col < sheet.value.cols; col += 1) {
      const from = cellRef(col, row + 1);
      const to = cellRef(col, row);
      if (sheet.value.cells[from]) sheet.value.cells[to] = sheet.value.cells[from];
      else delete sheet.value.cells[to];
    }
  }
  for (let col = 0; col < sheet.value.cols; col += 1) delete sheet.value.cells[cellRef(col, sheet.value.rows - 1)];
}

function sortActive() {
  const pos = parseRef(active.value);
  if (!pos) return;
  remember();
  sortSheet(sheet.value, pos.col, 'asc');
  filter.value = null;
}

function toggleFreeze() {
  sheet.value.freezeHeader = !sheet.value.freezeHeader;
}

function clearFilter() {
  filter.value = null;
  note.value = 'Filter cleared.';
}

function addSheet() {
  remember();
  book.sheets.push(emptySheet(`Sheet${book.sheets.length + 1}`));
  book.active = book.sheets.length - 1;
}

function download() {
  const csv = sheetToCsv(sheet.value, (ref) => displayValue(sheet.value, ref));
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${sheet.value.name}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

async function onOpen(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (!file) return;
  const text = await file.text();
  remember();
  const next = sheetFromRows(file.name.replace(/\.csv$/i, '') || 'Imported', parseCsv(text));
  book.sheets.splice(book.active, 1, next);
}

async function ask() {
  const text = prompt.value.trim();
  if (!text || busy.value) return;
  busy.value = true;
  note.value = '';
  try {
    remember();
    const result = await assistSheet(sheet.value, text, props.client);
    applyActions(sheet.value, result.actions, {
      get filter() { return filter.value; },
      set filter(value) { filter.value = value; },
      highlights
    });
    note.value = result.message;
  } catch (error) {
    note.value = error instanceof Error ? error.message : 'The sheet could not answer that.';
  } finally {
    busy.value = false;
  }
}

formula.value = getRaw(sheet.value, active.value);
</script>
