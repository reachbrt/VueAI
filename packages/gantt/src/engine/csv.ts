import type { GanttPlan, GanttTask, TaskStatus } from '../types';
import { createPlan } from './plan';

export function planToCsv(plan: GanttPlan): string {
  const header = 'id,parentId,name,start,end,progress,status,assignee,milestone,dependsOn';
  const rows = plan.tasks.map((task) => [
    task.id,
    task.parentId || '',
    quote(task.name),
    task.start,
    task.end,
    String(task.progress),
    task.status,
    quote(task.assignee || ''),
    task.milestone ? '1' : '0',
    (task.dependsOn || []).join(' ')
  ].join(','));
  return [header, ...rows].join('\n');
}

export function planFromCsv(name: string, text: string): GanttPlan {
  const lines = text.trim().split(/\r?\n/).slice(1);
  const tasks: GanttTask[] = lines.filter(Boolean).map((line) => {
    const cells = split(line);
    return {
      id: cells[0],
      parentId: cells[1] || null,
      name: cells[2],
      start: cells[3],
      end: cells[4],
      progress: Number(cells[5]) || 0,
      status: (cells[6] as TaskStatus) || 'open',
      assignee: cells[7] || undefined,
      milestone: cells[8] === '1',
      dependsOn: cells[9] ? cells[9].split(/\s+/) : []
    };
  });
  return createPlan(name, tasks);
}

function quote(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function split(line: string): string[] {
  const cells: string[] = [];
  let current = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (quoted && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else quoted = !quoted;
    } else if (char === ',' && !quoted) {
      cells.push(current);
      current = '';
    } else current += char;
  }
  cells.push(current);
  return cells;
}
