import { cellRef, colName, parseRef } from './address';
import { displayValue, findColumn, lastDataRow, patchStyle, setCell, sortSheet } from './workbook';
import type { Sheet, SheetAction } from '../types';

export interface ActionState {
  filter: { column: number; contains: string } | null;
  highlights: Set<string>;
}

export function applyActions(sheet: Sheet, actions: SheetAction[], state: ActionState): void {
  for (const action of actions) {
    if (action.type === 'set') {
      const ref = action.cell.toUpperCase();
      if (parseRef(ref)) setCell(sheet, ref, action.value);
      continue;
    }
    if (action.type === 'sort') {
      const col = findColumn(sheet, action.column);
      if (col >= 0) sortSheet(sheet, col, action.direction || 'asc');
      state.filter = null;
      continue;
    }
    if (action.type === 'filter') {
      const col = findColumn(sheet, action.column);
      state.filter = col < 0 ? null : { column: col, contains: action.contains };
      continue;
    }
    if (action.type === 'clearFilter') {
      state.filter = null;
      continue;
    }
    if (action.type === 'highlight') {
      const col = findColumn(sheet, action.column);
      if (col < 0) continue;
      const last = lastDataRow(sheet);
      for (let row = 1; row <= last; row += 1) {
        const ref = cellRef(col, row);
        const num = Number(displayValue(sheet, ref));
        const hit = action.op === '>' ? num > action.value : action.op === '<' ? num < action.value : num === action.value;
        if (Number.isFinite(num) && hit) state.highlights.add(ref);
      }
      continue;
    }
    if (action.type === 'addColumn') {
      let col = 0;
      while (col < sheet.cols && sheet.cells[cellRef(col, 0)]?.raw) col += 1;
      if (col >= sheet.cols) sheet.cols += 1;
      setCell(sheet, cellRef(col, 0), action.header);
      const last = lastDataRow(sheet);
      for (let row = 1; row <= last; row += 1) {
        const formula = action.formula.replace(/([A-Z]+)2\b/g, (_m, letters: string) => `${letters}${row + 1}`);
        setCell(sheet, cellRef(col, row), formula.startsWith('=') ? formula : `=${formula}`);
      }
      patchStyle(sheet, [cellRef(col, 0)], { bold: true });
      void colName;
    }
  }
}
