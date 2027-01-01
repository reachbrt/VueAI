export type TaskStatus = 'open' | 'active' | 'done' | 'hold';
export type ZoomLevel = 'month' | 'week' | 'day';
export type SortKey = 'name' | 'start' | 'end' | 'progress' | 'assignee' | 'status' | 'duration';

export interface GanttTask {
  id: string;
  parentId: string | null;
  name: string;
  start: string;
  end: string;
  progress: number;
  status: TaskStatus;
  assignee?: string;
  milestone?: boolean;
  dependsOn?: string[];
  collapsed?: boolean;
}

export interface GanttBaseline {
  start: string;
  end: string;
}

export interface GanttPlan {
  name: string;
  tasks: GanttTask[];
  baseline?: Record<string, GanttBaseline>;
}

export interface GanttClient {
  chat: (messages: { role: 'system' | 'user' | 'assistant'; content: string }[]) => Promise<string>;
}

export type GanttAction =
  | { type: 'update'; id: string; patch: Partial<GanttTask> }
  | { type: 'add'; task: GanttTask }
  | { type: 'remove'; id: string }
  | { type: 'shift'; id: string; days: number }
  | { type: 'expand'; collapsed: boolean }
  | { type: 'filter'; status?: TaskStatus | ''; query?: string; assignee?: string }
  | { type: 'critical'; on: boolean }
  | { type: 'baseline'; on: boolean }
  | { type: 'weekend'; on: boolean };

export interface AssistResult {
  message: string;
  actions: GanttAction[];
}
