export type Align = 'left' | 'center' | 'right';
export type NumberFormat = 'general' | 'number' | 'currency' | 'percent';

export interface CellStyle {
  bold?: boolean;
  italic?: boolean;
  align?: Align;
  format?: NumberFormat;
}

export interface Cell {
  raw: string;
  style?: CellStyle;
}

export interface Sheet {
  name: string;
  cells: Record<string, Cell>;
  rows: number;
  cols: number;
  freezeHeader?: boolean;
}

export interface Workbook {
  sheets: Sheet[];
  active: number;
}

export interface SpreadsheetClient {
  chat: (messages: { role: 'system' | 'user' | 'assistant'; content: string }[]) => Promise<string>;
}

export type SheetAction =
  | { type: 'set'; cell: string; value: string }
  | { type: 'sort'; column: string; direction?: 'asc' | 'desc' }
  | { type: 'filter'; column: string; contains: string }
  | { type: 'clearFilter' }
  | { type: 'highlight'; column: string; op: '>' | '<' | '='; value: number }
  | { type: 'addColumn'; header: string; formula: string };

export interface AssistResult {
  message: string;
  actions: SheetAction[];
}
