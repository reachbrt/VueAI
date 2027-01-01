import { describe, expect, it } from 'vitest';
import { evaluateFormula } from '../src/engine/formula';
import { parseCsv, sheetFromRows, sheetToCsv } from '../src/engine/csv';
import { displayValue, lastDataRow, setCell, sortSheet } from '../src/engine/workbook';
import { localAssist } from '../src/engine/assist';

const cells: Record<string, string> = {
  A1: 'Amount',
  B1: 'Cost',
  A2: '10',
  A3: '20',
  B2: '4',
  B3: '6'
};

const lookup = (ref: string) => cells[ref] || '';

describe('formula engine', () => {
  it('adds cell references and ranges', () => {
    expect(evaluateFormula('=A2+A3', lookup)).toBe('30');
    expect(evaluateFormula('=SUM(A2:A3)', lookup)).toBe('30');
    expect(evaluateFormula('=AVERAGE(A2:A3)', lookup)).toBe('15');
    expect(evaluateFormula('=IF(A2>5,"yes","no")', lookup)).toBe('yes');
    expect(evaluateFormula('=SUMIF(A2:A3,">15")', lookup)).toBe('20');
    expect(evaluateFormula('=COUNTIF(B2:B3,">=6")', lookup)).toBe('1');
    expect(evaluateFormula('=IFERROR(1/0,0)', lookup)).toBe('0');
    expect(evaluateFormula('=ROUND(10/3,2)', lookup)).toBe('3.33');
  });

  it('reports divide by zero and cycles', () => {
    expect(evaluateFormula('=1/0', lookup)).toBe('#DIV/0');
    const cyclic = (ref: string) => (ref === 'C1' ? '=C1+1' : '');
    expect(evaluateFormula('=C1', cyclic)).toBe('#CYCLE');
  });
});

describe('csv', () => {
  it('round trips quoted cells', () => {
    const rows = parseCsv('Name,Note\n"North, wind","He said ""hi"""');
    expect(rows[1]).toEqual(['North, wind', 'He said "hi"']);
    const sheet = sheetFromRows('Sheet1', rows);
    const csv = sheetToCsv(sheet, (ref) => displayValue(sheet, ref));
    expect(csv).toContain('"North, wind"');
  });
});

describe('local assist', () => {
  it('writes a sum formula for a named column', () => {
    const sheet = sheetFromRows('Sheet1', [
      ['Customer', 'Amount'],
      ['Northwind', '1840'],
      ['Contoso', '220']
    ]);
    const result = localAssist(sheet, 'Sum the amount');
    expect(result.actions.some((action) => action.type === 'set' && action.value === '=SUM(B2:B3)')).toBe(true);
  });

  it('writes an expression into a named cell', () => {
    const sheet = sheetFromRows('Sheet1', [
      ['Customer', 'Amount', 'Cost'],
      ['Northwind', '1840', '920']
    ]);
    const result = localAssist(sheet, 'write =B2-C2 in D2');
    expect(result.actions).toEqual([{ type: 'set', cell: 'D2', value: '=B2-C2' }]);
  });

  it('names the paid customers from the rows', () => {
    const sheet = sheetFromRows('Invoices', [
      ['Customer', 'Status', 'Amount'],
      ['Northwind', 'overdue', '1840'],
      ['Contoso', 'paid', '640'],
      ['Litware', 'paid', '960']
    ]);
    const result = localAssist(sheet, 'Name the paid customers and how many there are.');
    expect(result.message).toContain('Contoso');
    expect(result.message).toContain('Litware');
    expect(result.message).toBe('2 rows where status is paid: Contoso, Litware.');
    expect(result.message).not.toContain('Northwind');
    expect(result.actions).toEqual([]);
  });

  it('explains invoice totals without counting a sum row', () => {
    const sheet = sheetFromRows('Invoices', [
      ['Customer', 'Amount', 'Cost'],
      ['Northwind', '1840', '920'],
      ['Contoso', '640', '210']
    ]);
    setCell(sheet, 'B4', 'SUM');
    setCell(sheet, 'B5', '=SUM(B2:B3)');
    const result = localAssist(sheet, 'Explain this sheet');
    expect(result.message).toContain('2 data rows');
    expect(result.message).toContain('amount totals 2480');
    expect(result.message).toContain('cost totals 1130');
  });
});

describe('sort', () => {
  it('sorts invoice rows and keeps the total formula with each customer', () => {
    const sheet = sheetFromRows('Invoices', [
      ['Customer', 'Amount', 'Cost'],
      ['Northwind', '1840', '920'],
      ['Fabrikam', '420', '180'],
      ['Contoso', '640', '210']
    ]);
    setCell(sheet, 'D2', '=B2-C2');
    setCell(sheet, 'D3', '=B3-C3');
    setCell(sheet, 'D4', '=B4-C4');
    setCell(sheet, 'B5', 'SUM');
    setCell(sheet, 'B6', '=SUM(B2:B4)');
    sortSheet(sheet, 1, 'asc');
    expect(lastDataRow(sheet)).toBe(3);
    expect(displayValue(sheet, 'A2')).toBe('Fabrikam');
    expect(displayValue(sheet, 'A4')).toBe('Northwind');
    expect(sheet.cells.D2?.raw).toBe('=B2-C2');
    expect(displayValue(sheet, 'D2')).toBe('240');
    expect(sheet.cells.D4?.raw).toBe('=B4-C4');
    expect(displayValue(sheet, 'D4')).toBe('920');
    expect(displayValue(sheet, 'B6')).toBe('2900');
  });
});
