import { cellRef, colName } from './address';
import { displayValue, findColumn, getRaw, headerMap, lastDataRow, usedRows } from './workbook';
import type { AssistResult, Sheet, SheetAction, SpreadsheetClient } from '../types';

function columnLetter(sheet: Sheet, name: string): string | null {
  const col = findColumn(sheet, name);
  return col < 0 ? null : colName(col);
}

function matchRows(sheet: Sheet, lower: string): { column: string; value: string; labels: string[] } | null {
  const headers = headerMap(sheet);
  const last = lastDataRow(sheet);
  let best: { column: string; value: string; labels: string[] } | null = null;
  for (const [column, col] of Object.entries(headers)) {
    const groups = new Map<string, string[]>();
    for (let row = 1; row <= last; row += 1) {
      const value = displayValue(sheet, cellRef(col, row)).trim();
      const key = value.toLowerCase();
      if (key.length < 3 || !lower.includes(key)) continue;
      if (/^-?\d+(\.\d+)?$/.test(key)) continue;
      const label = displayValue(sheet, cellRef(0, row)).trim() || `row ${row + 1}`;
      const labels = groups.get(key) || [];
      labels.push(label);
      groups.set(key, labels);
    }
    for (const [value, labels] of groups) {
      if (!best || value.length > best.value.length) best = { column, value, labels };
    }
  }
  return best;
}

export function localAssist(sheet: Sheet, prompt: string): AssistResult {
  const text = prompt.trim();
  const lower = text.toLowerCase();
  const headers = headerMap(sheet);
  const names = Object.keys(headers);

  const named = names.find((name) => lower.includes(name));
  const amount = names.find((name) => /amount|total|revenue|price|sales|cost/.test(name));

  if (/clear filter|show all/.test(lower)) {
    return { message: 'Filter cleared.', actions: [{ type: 'clearFilter' }] };
  }

  const write = text.match(/^(?:set|write|put)\s+([A-Za-z]+\d+)\s+(?:to|=)\s+(.+)$/i);
  if (write) {
    const value = write[2].trim();
    return {
      message: `Wrote ${write[1].toUpperCase()}.`,
      actions: [{ type: 'set', cell: write[1].toUpperCase(), value }]
    };
  }

  const expression = text.match(/(=[A-Za-z0-9$+\-*/^().,: ]+)\s+(?:in|into|at)\s+([A-Za-z]+\d+)/i)
    || text.match(/(?:write|put|set)\s+(=[A-Za-z0-9$+\-*/^().,: ]+)\s+(?:in|into|at)\s+([A-Za-z]+\d+)/i);
  if (expression) {
    return {
      message: `Wrote ${expression[2].toUpperCase()}.`,
      actions: [{ type: 'set', cell: expression[2].toUpperCase(), value: expression[1].replace(/\s+/g, '') }]
    };
  }

  if (/highest|largest|maximum|lowest|smallest|minimum/.test(lower) && (named || amount)) {
    const column = named || amount || '';
    const col = headers[column];
    const last = lastDataRow(sheet);
    let bestRow = 0;
    let best = /lowest|smallest|minimum/.test(lower) ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    for (let row = 1; row <= last; row += 1) {
      const n = Number(displayValue(sheet, cellRef(col, row)));
      if (!Number.isFinite(n)) continue;
      const better = /lowest|smallest|minimum/.test(lower) ? n < best : n > best;
      if (better) {
        best = n;
        bestRow = row;
      }
    }
    if (bestRow) {
      const label = displayValue(sheet, cellRef(0, bestRow)) || `row ${bestRow + 1}`;
      return { message: `${label} has the ${/lowest|smallest|minimum/.test(lower) ? 'lowest' : 'highest'} ${column}: ${best}.`, actions: [] };
    }
  }

  const filter = lower.match(/filter\s+([a-z0-9 ]+?)\s+(?:to|for|is|=)?\s*(.+)$/) || lower.match(/(?:show|only)\s+(.+)/);
  if (/filter|show|only/.test(lower) && named && filter) {
    const value = (filter[2] || filter[1]).replace(named, '').replace(/\b(status|rows|where|to|for|is)\b/g, '').trim();
    if (value) {
      return {
        message: `Showing rows where ${named} contains “${value}”.`,
        actions: [{ type: 'filter', column: named, contains: value }]
      };
    }
  }

  if (/sort/.test(lower) && (named || amount)) {
    const column = named || amount || names[0];
    const direction = /desc|high|largest|newest/.test(lower) ? 'desc' : 'asc';
    return {
      message: `Sorted by ${column}, ${direction === 'desc' ? 'high to low' : 'low to high'}.`,
      actions: [{ type: 'sort', column, direction }]
    };
  }

  if (/highlight|mark/.test(lower) && (named || amount)) {
    const column = named || amount || '';
    const number = Number((lower.match(/-?\d+(\.\d+)?/) || [])[0]);
    if (column && Number.isFinite(number)) {
      const op = /below|under|less/.test(lower) ? '<' : '>';
      return {
        message: `Highlighted ${column} values ${op} ${number}.`,
        actions: [{ type: 'highlight', column, op, value: number }]
      };
    }
  }

  const asked = matchRows(sheet, lower);
  if (asked && /who|which|name|list|how many|customers|rows|paid|overdue|open/.test(lower) && !/filter|sort|highlight|sum|average|margin/.test(lower)) {
    const count = asked.labels.length;
    const names = asked.labels.join(', ');
    const message = /how many|count/.test(lower)
      ? `${count} rows where ${asked.column} is ${asked.value}: ${names}.`
      : `${names}.`;
    return { message, actions: [] };
  }

  if (/margin|profit/.test(lower)) {
    const revenue = names.find((name) => /revenue|sales|amount|price/.test(name));
    const cost = names.find((name) => /cost|expense/.test(name));
    if (revenue && cost) {
      const a = columnLetter(sheet, revenue);
      const b = columnLetter(sheet, cost);
      return {
        message: `Added a margin column from ${revenue} and ${cost}.`,
        actions: [{ type: 'addColumn', header: 'Margin', formula: `=${a}2-${b}2` }]
      };
    }
  }

  if (/sum|total|average|avg|count|min|max/.test(lower) && (named || amount)) {
    const column = named || amount || '';
    const letter = columnLetter(sheet, column);
    const last = lastDataRow(sheet);
    if (letter && last >= 1) {
      const fn = /average|avg/.test(lower) ? 'AVERAGE' : /count/.test(lower) ? 'COUNT' : /min/.test(lower) ? 'MIN' : /max/.test(lower) ? 'MAX' : 'SUM';
      const target = `${letter}${last + 3}`;
      return {
        message: `${fn} of ${column} is in ${target}.`,
        actions: [
          { type: 'set', cell: `${letter}${last + 2}`, value: fn },
          { type: 'set', cell: target, value: `=${fn}(${letter}2:${letter}${last + 1})` }
        ]
      };
    }
  }

  if (/explain|summar|insight|what/.test(lower)) {
    const last = lastDataRow(sheet);
    let rows = 0;
    for (let row = 1; row <= last; row += 1) {
      if (getRaw(sheet, cellRef(0, row)).trim()) rows += 1;
    }
    const bits = names.slice(0, 4).map((name) => {
      const col = headers[name];
      let sum = 0;
      let count = 0;
      for (let row = 1; row <= last; row += 1) {
        if (getRaw(sheet, cellRef(col, row)).startsWith('=')) continue;
        const n = Number(displayValue(sheet, cellRef(col, row)));
        if (Number.isFinite(n) && displayValue(sheet, cellRef(col, row)) !== '') {
          sum += n;
          count += 1;
        }
      }
      return count ? `${name} totals ${Math.round(sum * 100) / 100}` : `${name} is text`;
    });
    return {
      message: `${rows} data rows. ${bits.join('. ')}.`,
      actions: []
    };
  }

  return {
    message: 'Try “sum the amount”, “=C2-D2”, “sort by amount”, “filter status overdue”, “name the paid customers”, “add a margin column”, or “explain this sheet”.',
    actions: []
  };
}

export async function assistSheet(sheet: Sheet, prompt: string, client?: SpreadsheetClient): Promise<AssistResult> {
  if (!client) return localAssist(sheet, prompt);
  const preview: string[] = [];
  const last = Math.min(usedRows(sheet), 12);
  for (let row = 0; row <= last; row += 1) {
    const values: string[] = [];
    for (let col = 0; col < Math.min(sheet.cols, 8); col += 1) values.push(displayValue(sheet, cellRef(col, row)));
    preview.push(values.join('\t'));
  }
  try {
    const raw = await client.chat([
      {
        role: 'system',
        content: 'You operate a spreadsheet. Reply with JSON only: {"message":"...","actions":[...]}. Actions are set, sort, filter, clearFilter, highlight, addColumn. Cell refs are A1. Formulas and expressions start with =. Use set to write a formula such as =SUM(C2:C6) or =C2-D2.'
      },
      { role: 'user', content: `Sheet:\n${preview.join('\n')}\n\nRequest: ${prompt}` }
    ]);
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start < 0 || end < start) return localAssist(sheet, prompt);
    const parsed = JSON.parse(raw.slice(start, end + 1)) as AssistResult;
    if (!parsed || !Array.isArray(parsed.actions)) return localAssist(sheet, prompt);
    return { message: parsed.message || 'Updated the sheet.', actions: parsed.actions as SheetAction[] };
  } catch {
    return localAssist(sheet, prompt);
  }
}
