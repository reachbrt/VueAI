import { addDays, dayNumber, spanDays } from './dates';
import type { GanttPlan, GanttTask, TaskStatus } from '../types';

export function clonePlan(plan: GanttPlan): GanttPlan {
  return JSON.parse(JSON.stringify(plan)) as GanttPlan;
}

export function durationDays(task: GanttTask): number {
  return task.milestone ? 0 : spanDays(task.start, task.end) + 1;
}

export function isWeekend(iso: string): boolean {
  const day = new Date(`${iso}T00:00:00Z`).getUTCDay();
  return day === 0 || day === 6;
}

export function parseDepends(value: string): string[] {
  return value.split(/[\s,]+/).map((item) => item.trim()).filter(Boolean);
}

export function childrenOf(plan: GanttPlan, id: string | null): GanttTask[] {
  return plan.tasks.filter((task) => task.parentId === id);
}

export function taskById(plan: GanttPlan, id: string): GanttTask | undefined {
  return plan.tasks.find((task) => task.id === id);
}

export function descendants(plan: GanttPlan, id: string): string[] {
  const ids: string[] = [];
  const walk = (parent: string) => {
    for (const child of childrenOf(plan, parent)) {
      ids.push(child.id);
      walk(child.id);
    }
  };
  walk(id);
  return ids;
}

export function rollup(plan: GanttPlan): void {
  const visit = (id: string): GanttTask | undefined => {
    const task = taskById(plan, id);
    if (!task) return undefined;
    const kids = childrenOf(plan, id).map((child) => visit(child.id)).filter(Boolean) as GanttTask[];
    if (!kids.length) return task;
    const starts = kids.map((child) => dayNumber(child.start));
    const ends = kids.map((child) => dayNumber(child.end));
    task.start = addDays('1970-01-01', Math.min(...starts) - dayNumber('1970-01-01'));
    task.end = addDays('1970-01-01', Math.max(...ends) - dayNumber('1970-01-01'));
    const weight = kids.reduce((sum, child) => sum + Math.max(1, spanDays(child.start, child.end) + (child.milestone ? 0 : 1)), 0);
    const done = kids.reduce((sum, child) => {
      const days = Math.max(1, spanDays(child.start, child.end) + (child.milestone ? 0 : 1));
      return sum + child.progress * days;
    }, 0);
    task.progress = Math.round(done / weight);
    if (kids.every((child) => child.status === 'done')) task.status = 'done';
    else if (kids.some((child) => child.status === 'active' || child.status === 'done')) task.status = 'active';
    return task;
  };
  for (const root of childrenOf(plan, null)) visit(root.id);
}

export function applyDependencies(plan: GanttPlan): void {
  const byId = new Map(plan.tasks.map((task) => [task.id, task]));
  let moved = true;
  let guard = 0;
  while (moved && guard < plan.tasks.length + 2) {
    moved = false;
    guard += 1;
    for (const task of plan.tasks) {
      if (!task.dependsOn?.length || childrenOf(plan, task.id).length) continue;
      let earliest = dayNumber(task.start);
      for (const predId of task.dependsOn) {
        const pred = byId.get(predId);
        if (!pred) continue;
        earliest = Math.max(earliest, dayNumber(pred.end) + 1);
      }
      if (earliest > dayNumber(task.start)) {
        const length = task.milestone ? 0 : spanDays(task.start, task.end);
        task.start = addDays('1970-01-01', earliest - dayNumber('1970-01-01'));
        task.end = addDays(task.start, length);
        moved = true;
      }
    }
  }
  rollup(plan);
}

export function shiftTask(plan: GanttPlan, id: string, days: number): void {
  const ids = [id, ...descendants(plan, id)];
  for (const task of plan.tasks) {
    if (!ids.includes(task.id)) continue;
    task.start = addDays(task.start, days);
    task.end = addDays(task.end, days);
  }
  applyDependencies(plan);
}

export function criticalIds(plan: GanttPlan): Set<string> {
  const leaves = plan.tasks.filter((task) => !childrenOf(plan, task.id).length);
  const byId = new Map(leaves.map((task) => [task.id, task]));
  const earliestFinish = new Map<string, number>();
  const latestStart = new Map<string, number>();
  const order: GanttTask[] = [];
  const seen = new Set<string>();
  const visit = (task: GanttTask) => {
    if (seen.has(task.id)) return;
    seen.add(task.id);
    for (const pred of task.dependsOn || []) {
      const parent = byId.get(pred);
      if (parent) visit(parent);
    }
    order.push(task);
  };
  leaves.forEach(visit);

  let projectEnd = 0;
  for (const task of order) {
    const start = Math.max(
      dayNumber(task.start),
      ...(task.dependsOn || []).map((id) => (earliestFinish.get(id) ?? dayNumber(task.start) - 1) + 1)
    );
    const finish = start + (task.milestone ? 0 : spanDays(task.start, task.end));
    earliestFinish.set(task.id, finish);
    projectEnd = Math.max(projectEnd, finish);
  }

  for (const task of [...order].reverse()) {
    const successors = leaves.filter((item) => item.dependsOn?.includes(task.id));
    const finish = successors.length
      ? Math.min(...successors.map((item) => (latestStart.get(item.id) ?? projectEnd) - 1))
      : projectEnd;
    const length = task.milestone ? 0 : spanDays(task.start, task.end);
    latestStart.set(task.id, finish - length);
  }

  const critical = new Set<string>();
  for (const task of leaves) {
    const start = dayNumber(task.start);
    if ((latestStart.get(task.id) ?? start) - start <= 0) critical.add(task.id);
  }
  for (const task of plan.tasks) {
    if (childrenOf(plan, task.id).some((child) => critical.has(child.id) || descendants(plan, child.id).some((id) => critical.has(id)))) {
      critical.add(task.id);
    }
  }
  return critical;
}

export function visibleTasks(plan: GanttPlan, query = '', status: TaskStatus | '' = '', assignee = ''): Array<GanttTask & { depth: number }> {
  const needle = query.trim().toLowerCase();
  const rows: Array<GanttTask & { depth: number }> = [];
  const matches = (task: GanttTask): boolean => {
    const text = `${task.name} ${task.assignee || ''} ${task.status}`.toLowerCase();
    const queryOk = !needle || text.includes(needle);
    const statusOk = !status || task.status === status;
    const assigneeOk = !assignee || task.assignee === assignee;
    if (queryOk && statusOk && assigneeOk) return true;
    return descendants(plan, task.id).some((id) => {
      const child = taskById(plan, id);
      return child ? matches(child) : false;
    });
  };
  const walk = (parentId: string | null, depth: number, hidden: boolean) => {
    for (const task of childrenOf(plan, parentId)) {
      if (!matches(task)) continue;
      if (!hidden) rows.push({ ...task, depth });
      walk(task.id, depth + 1, hidden || Boolean(task.collapsed));
    }
  };
  walk(null, 0, false);
  return rows;
}

export function sortSiblings(plan: GanttPlan, key: 'name' | 'start' | 'end' | 'progress' | 'assignee' | 'status' | 'duration', dir: 1 | -1): void {
  const value = (task: GanttTask) => {
    if (key === 'duration') return durationDays(task);
    if (key === 'progress') return task.progress;
    return String(task[key] || '').toLowerCase();
  };
  const ordered: GanttTask[] = [];
  const walk = (parentId: string | null) => {
    const kids = childrenOf(plan, parentId).slice().sort((a, b) => {
      const left = value(a);
      const right = value(b);
      if (left < right) return -1 * dir;
      if (left > right) return 1 * dir;
      return 0;
    });
    for (const child of kids) {
      ordered.push(child);
      walk(child.id);
    }
  };
  walk(null);
  plan.tasks = ordered;
}

export function saveBaseline(plan: GanttPlan): void {
  plan.baseline = Object.fromEntries(plan.tasks.map((task) => [task.id, { start: task.start, end: task.end }]));
}

export function resizeTask(plan: GanttPlan, id: string, end: string): void {
  const task = taskById(plan, id);
  if (!task || task.milestone) return;
  task.end = dayNumber(end) < dayNumber(task.start) ? task.start : end;
  applyDependencies(plan);
}

export function nextId(plan: GanttPlan): string {
  const nums = plan.tasks.map((task) => Number(task.id.replace(/\D/g, '')) || 0);
  return `t${Math.max(0, ...nums) + 1}`;
}

export function createPlan(name: string, tasks: GanttTask[]): GanttPlan {
  const plan = { name, tasks: tasks.map((task) => ({ ...task, dependsOn: task.dependsOn ? [...task.dependsOn] : [] })) };
  applyDependencies(plan);
  return plan;
}
