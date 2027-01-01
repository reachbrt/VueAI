import AiGanttComponent from './components/AiGantt.vue';
import type { DefineComponent } from 'vue';

export * from './types';
export { createPlan, criticalIds, durationDays, visibleTasks } from './engine/plan';
export { studioLaunch } from './engine/sample';
export { planFromCsv, planToCsv } from './engine/csv';
export { localAssist, assistPlan } from './engine/assist';
export { applyActions } from './engine/actions';

const AiGantt = AiGanttComponent as unknown as DefineComponent;
export { AiGantt };

export default { AiGantt };
