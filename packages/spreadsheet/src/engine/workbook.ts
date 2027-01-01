import { cellRef, colIndex, parseRef } from './address';
import { evaluateFormula } from './formula';
import type { Cell, NumberFormat, Sheet, Workbook } from '../types';

export function emptySheet(name: string, rows = 30, cols = 12): Sheet {
  return { name, cells: {}, rows, cols, freezeHeader: true };
}

export function createWorkbook(sheets?: Sheet[]): Workbook {
  return { sheets: sheets?.length ? sheets : [emptySheet('Sheet1')], active: 0 };
}

export function activeSheet(book: Workbook): Sheet {
  return book.sheets[book.active] || book.sheets[0];
}

export function getRaw(sheet: Sheet, ref: string): string {
  return sheet.cells[ref]?.raw ?? '';
}

export function displayValue(sheet: Sheet, ref: string): string {
  const raw = getRaw(sheet, ref);
  if (!raw.startsWith('=')) return raw;
  return evaluateFormula(raw, (next) => getRaw(sheet, next));
}

export function formatValue(value: string, format?: NumberFormat): string {
  if (!format || format === 'general' || value === '' || value.startsWith('#')) return value;
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  if (format === 'currency') return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  if (format === 'percent') return `${(n * 100).toFixed(1)}%`;
  return n.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export function setCell(sheet: Sheet, ref: string, raw: string): void {
  const key = ref.toUpperCase();
  const prev = sheet.cells[key];
  if (!raw && !prev?.style) {
    delete sheet.cells[key];
    return;
  }
  sheet.cells[key] = { raw, style: prev?.style };
}

export function patchStyle(sheet: Sheet, refs: string[], patch: Cell['style']): void {
  for (const ref of refs) {
    const key = ref.toUpperCase();
    const prev = sheet.cells[key] || { raw: '' };
    sheet.cells[key] = { raw: prev.raw, style: { ...prev.style, ...patch } };
  }
}

export function headerMap(sheet: Sheet): Record<string, number> {
  const map: Record<string, number> = {};
  for (let col = 0; col < sheet.cols; col += 1) {
    const label = displayValue(sheet, cellRef(col, 0)).trim().toLowerCase();
    if (label) map[label] = col;
  }
  return map;
}

export function findColumn(sheet: Sheet, name: string): number {
  const map = headerMap(sheet);
  const key = name.trim().toLowerCase();
  if (key in map) return map[key];
  const letter = /^[a-z]+$/i.test(name.trim()) ? colIndex(name.trim()) : -1;
  if (letter >= 0 && letter < sheet.cols) return letter;
  const hit = Object.keys(map).find((label) => label.includes(key) || key.includes(label));
  return hit ? map[hit] : -1;
}

export function usedRows(sheet: Sheet): number {
  let max = 0;
  for (const ref of Object.keys(sheet.cells)) {
    const parsed = parseRef(ref);
    if (parsed && sheet.cells[ref].raw) max = Math.max(max, parsed.row);
  }
  return max;
}

/** Last row that still belongs to the table body. Totals and formulas below it stay put. */
export function lastDataRow(sheet: Sheet): number {
  const last = usedRows(sheet);
  let end = 0;
  for (let row = 1; row <= last; row += 1) {
    const key = getRaw(sheet, cellRef(0, row)).trim();
    if (key && !key.startsWith('=')) end = row;
    else if (end) break;
  }
  return end;
}

function rewriteMovedFormula(raw: string, moved: Map<number, number>): string {
  if (!raw.startsWith('=')) return raw;
  return raw.replace(/([A-Za-z]+)(\d+)/g, (match, col: string, rowText: string) => {
    const next = moved.get(Number(rowText) - 1);
    return next == null ? match : `${col}${next + 1}`;
  });
}

export function sortSheet(sheet: Sheet, column: number, direction: 'asc' | 'desc' = 'asc'): void {
  const last = lastDataRow(sheet);
  if (last < 1) return;
  const rows: Array<{ from: number; record: Record<number, Cell>; value: string }> = [];
  for (let row = 1; row <= last; row += 1) {
    const record: Record<number, Cell> = {};
    for (let col = 0; col < sheet.cols; col += 1) {
      const cell = sheet.cells[cellRef(col, row)];
      if (cell) record[col] = { raw: cell.raw, style: cell.style ? { ...cell.style } : undefined };
    }
    rows.push({ from: row, record, value: displayValue(sheet, cellRef(column, row)) });
  }
  rows.sort((a, b) => {
    const an = Number(a.value);
    const bn = Number(b.value);
    const cmp = Number.isFinite(an) && Number.isFinite(bn) && a.value !== '' && b.value !== '' ? an - bn : a.value.localeCompare(b.value);
    return direction === 'desc' ? -cmp : cmp;
  });
  const moved = new Map<number, number>();
  rows.forEach((row, index) => moved.set(row.from, index + 1));
  for (let row = 1; row <= last; row += 1) {
    for (let col = 0; col < sheet.cols; col += 1) delete sheet.cells[cellRef(col, row)];
  }
  rows.forEach((row, index) => {
    for (const [col, cell] of Object.entries(row.record)) {
      sheet.cells[cellRef(Number(col), index + 1)] = {
        raw: rewriteMovedFormula(cell.raw, moved),
        style: cell.style
      };
    }
  });
}
