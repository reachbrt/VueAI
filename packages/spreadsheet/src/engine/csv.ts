import { cellRef } from './address';
import type { Sheet } from '../types';

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
      continue;
    }
    if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else if (ch !== '\r') {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((item) => item.some((value) => value !== ''));
}

export function sheetFromRows(name: string, rows: string[][]): Sheet {
  const sheet: Sheet = {
    name,
    cells: {},
    rows: Math.max(rows.length + 8, 24),
    cols: Math.max(...rows.map((row) => row.length), 8),
    freezeHeader: true
  };
  rows.forEach((row, r) => {
    row.forEach((value, c) => {
      if (value !== '') sheet.cells[cellRef(c, r)] = { raw: value };
    });
  });
  return sheet;
}

export function sheetToCsv(sheet: Sheet, display: (ref: string) => string): string {
  const lines: string[] = [];
  for (let row = 0; row < sheet.rows; row += 1) {
    const values: string[] = [];
    let used = false;
    for (let col = 0; col < sheet.cols; col += 1) {
      const value = display(cellRef(col, row));
      if (value) used = true;
      values.push(/[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value);
    }
    if (used) lines.push(values.join(','));
  }
  return lines.join('\n');
}
