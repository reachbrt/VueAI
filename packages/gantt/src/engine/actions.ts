import { clonePlan, descendants, nextId, taskById, applyDependencies, shiftTask } from './plan';
import type { GanttAction, GanttPlan, GanttTask } from '../types';

export function applyActions(plan: GanttPlan, actions: GanttAction[]): { query?: string; status?: GanttTask['status'] | ''; assignee?: string; critical?: boolean; baseline?: boolean; weekend?: boolean } {
  const view: { query?: string; status?: GanttTask['status'] | ''; assignee?: string; critical?: boolean; baseline?: boolean; weekend?: boolean } = {};
  for (const action of actions) {
    if (action.type === 'update') {
      const task = taskById(plan, action.id);
      if (task) Object.assign(task, action.patch);
    }
    if (action.type === 'add') plan.tasks.push({ ...action.task, dependsOn: action.task.dependsOn ? [...action.task.dependsOn] : [] });
    if (action.type === 'remove') {
      const drop = new Set([action.id, ...descendants(plan, action.id)]);
      plan.tasks = plan.tasks.filter((task) => !drop.has(task.id));
      for (const task of plan.tasks) task.dependsOn = (task.dependsOn || []).filter((id) => !drop.has(id));
    }
    if (action.type === 'shift') shiftTask(plan, action.id, action.days);
    if (action.type === 'expand') {
      for (const task of plan.tasks) task.collapsed = action.collapsed;
    }
    if (action.type === 'filter') {
      if (action.query !== undefined) view.query = action.query;
      if (action.status !== undefined) view.status = action.status;
      if (action.assignee !== undefined) view.assignee = action.assignee;
    }
    if (action.type === 'critical') view.critical = action.on;
    if (action.type === 'baseline') view.baseline = action.on;
    if (action.type === 'weekend') view.weekend = action.on;
  }
  applyDependencies(plan);
  return view;
}

export function addTask(plan: GanttPlan, parentId: string | null, name = 'New task'): GanttTask {
  const sibling = plan.tasks.filter((task) => task.parentId === parentId).at(-1);
  const start = sibling?.end || plan.tasks[0]?.start || '2026-01-06';
  const task: GanttTask = {
    id: nextId(plan),
    parentId,
    name,
    start,
    end: start,
    progress: 0,
    status: 'open',
    dependsOn: sibling ? [sibling.id] : []
  };
  plan.tasks.push(task);
  applyDependencies(plan);
  return task;
}

export function indentTask(plan: GanttPlan, id: string): void {
  const task = taskById(plan, id);
  if (!task) return;
  const siblings = plan.tasks.filter((item) => item.parentId === task.parentId);
  const index = siblings.findIndex((item) => item.id === id);
  const previous = siblings[index - 1];
  if (!previous) return;
  task.parentId = previous.id;
  previous.collapsed = false;
  applyDependencies(plan);
}

export function outdentTask(plan: GanttPlan, id: string): void {
  const task = taskById(plan, id);
  if (!task?.parentId) return;
  const parent = taskById(plan, task.parentId);
  task.parentId = parent?.parentId ?? null;
  applyDependencies(plan);
}

export { clonePlan };
