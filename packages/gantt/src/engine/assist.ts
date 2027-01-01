import { childrenOf, criticalIds, taskById } from './plan';
import type { AssistResult, GanttAction, GanttClient, GanttPlan, TaskStatus } from '../types';

function findTask(plan: GanttPlan, text: string) {
  const lower = text.toLowerCase();
  return [...plan.tasks]
    .sort((a, b) => b.name.length - a.name.length)
    .find((task) => lower.includes(task.name.toLowerCase()));
}

export function localAssist(plan: GanttPlan, prompt: string): AssistResult {
  const text = prompt.trim();
  const lower = text.toLowerCase();
  const task = findTask(plan, text);

  if (/expand all/.test(lower)) return { message: 'Expanded every task.', actions: [{ type: 'expand', collapsed: false }] };
  if (/collapse all/.test(lower)) return { message: 'Collapsed every group.', actions: [{ type: 'expand', collapsed: true }] };
  if (/critical/.test(lower)) return { message: 'Critical tasks are marked on the timeline.', actions: [{ type: 'critical', on: true }] };
  if (/baseline/.test(lower)) return { message: 'Baseline dates are on the timeline.', actions: [{ type: 'baseline', on: true }] };
  if (/weekend/.test(lower)) return { message: 'Weekends are marked on the timeline.', actions: [{ type: 'weekend', on: true }] };

  const owner = plan.tasks.map((item) => item.assignee).find((name) => name && lower.includes(name.toLowerCase()));
  if (/filter|show|only/.test(lower) && owner) {
    return { message: `Showing tasks for ${owner}.`, actions: [{ type: 'filter', assignee: owner, status: '', query: '' }] };
  }

  const status = (['open', 'active', 'done', 'hold'] as TaskStatus[]).find((item) => lower.includes(item) || (item === 'active' && /in progress/.test(lower)));
  if (/filter|show|only/.test(lower) && status) {
    return { message: `Showing ${status} tasks.`, actions: [{ type: 'filter', status, query: '' }] };
  }
  if (/clear filter|show all/.test(lower)) return { message: 'Filter cleared.', actions: [{ type: 'filter', status: '', query: '', assignee: '' }] };

  const assign = text.match(/assign\s+(.+?)\s+to\s+([A-Za-z][\w-]*)/i);
  if (assign) {
    const named = findTask(plan, assign[1]) || task;
    if (named) {
      return { message: `${named.name} is assigned to ${assign[2]}.`, actions: [{ type: 'update', id: named.id, patch: { assignee: assign[2] } }] };
    }
  }

  if (/complete|mark .* done|finish/.test(lower) && task) {
    return {
      message: `${task.name} is done.`,
      actions: [{ type: 'update', id: task.id, patch: { status: 'done', progress: 100 } }]
    };
  }

  const shift = lower.match(/(?:shift|move|delay|slip)\s+.*?(-?\d+)\s+day/);
  if (shift && task) {
    const days = Number(shift[1]) * (/earlier|back/.test(lower) ? -1 : 1);
    return { message: `Moved ${task.name} by ${days} day${Math.abs(days) === 1 ? '' : 's'}.`, actions: [{ type: 'shift', id: task.id, days }] };
  }

  const progress = lower.match(/(\d+)\s*%/);
  if (progress && task) {
    const value = Math.max(0, Math.min(100, Number(progress[1])));
    return { message: `${task.name} is ${value}% complete.`, actions: [{ type: 'update', id: task.id, patch: { progress: value, status: value === 100 ? 'done' : 'active' } }] };
  }

  if (/add|create/.test(lower)) {
    const name = text.replace(/^(add|create)\s+(a\s+)?(task\s+)?/i, '').replace(/^["']|["']$/g, '') || 'New task';
    return {
      message: `Added ${name}.`,
      actions: [{
        type: 'add',
        task: {
          id: `t${Date.now().toString().slice(-6)}`,
          parentId: task?.id && childrenOf(plan, task.id).length ? task.id : task?.parentId ?? null,
          name,
          start: task?.end || plan.tasks[0]?.start || '2026-01-06',
          end: task?.end || plan.tasks[0]?.start || '2026-01-06',
          progress: 0,
          status: 'open',
          dependsOn: task ? [task.id] : []
        }
      }]
    };
  }

  if (/explain|summar|status|what|how/.test(lower)) {
    const leaves = plan.tasks.filter((item) => !childrenOf(plan, item.id).length);
    const done = leaves.filter((item) => item.status === 'done').length;
    const critical = [...criticalIds(plan)].map((id) => taskById(plan, id)?.name).filter(Boolean).slice(0, 4);
    const root = plan.tasks.find((item) => !item.parentId);
    return {
      message: `${plan.name}: ${done} of ${leaves.length} tasks done. ${root ? `${root.progress}% overall.` : ''} Critical path includes ${critical.join(', ') || 'no linked tasks'}.`,
      actions: []
    };
  }

  if (task) {
    return { message: `${task.name} runs ${task.start} to ${task.end}, ${task.progress}% , ${task.status}.`, actions: [] };
  }

  return {
    message: 'Try “explain this plan”, “mark Wireframes done”, “shift Editor 3 days”, “filter active”, or “show the critical path”.',
    actions: []
  };
}

export async function assistPlan(plan: GanttPlan, prompt: string, client?: GanttClient): Promise<AssistResult> {
  if (!client) return localAssist(plan, prompt);
  const preview = plan.tasks.map((task) => `${task.id}\t${task.parentId || ''}\t${task.name}\t${task.start}\t${task.end}\t${task.progress}\t${task.status}\t${(task.dependsOn || []).join(',')}`).join('\n');
  try {
    const raw = await client.chat([
      {
        role: 'system',
        content: 'You operate a project timeline. Reply with JSON only: {"message":"...","actions":[...]}. Actions are update, add, remove, shift, expand, filter, critical, baseline, weekend. Dates are YYYY-MM-DD. Use task ids from the plan.'
      },
      { role: 'user', content: `Plan ${plan.name}:\n${preview}\n\nRequest: ${prompt}` }
    ]);
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start < 0 || end < start) return localAssist(plan, prompt);
    const parsed = JSON.parse(raw.slice(start, end + 1)) as AssistResult;
    if (!parsed || !Array.isArray(parsed.actions)) return localAssist(plan, prompt);
    return { message: parsed.message || 'Updated the plan.', actions: parsed.actions as GanttAction[] };
  } catch {
    return localAssist(plan, prompt);
  }
}
