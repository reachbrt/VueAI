import AiSpreadsheetComponent from './components/AiSpreadsheet.vue';
import type { DefineComponent } from 'vue';

export * from './types';
export { parseCsv, sheetFromRows, sheetToCsv } from './engine/csv';
export { evaluateFormula } from './engine/formula';
export { createWorkbook, emptySheet } from './engine/workbook';
export { localAssist, assistSheet } from './engine/assist';
export { applyActions } from './engine/actions';

const AiSpreadsheet = AiSpreadsheetComponent as unknown as DefineComponent;
export { AiSpreadsheet };

export default { AiSpreadsheet };
