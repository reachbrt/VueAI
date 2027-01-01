import { addDays, todayIso } from './dates';
import { createPlan } from './plan';
import type { GanttPlan } from '../types';

function day(offset: number) {
  return addDays(todayIso(), offset);
}

export function studioLaunch(): GanttPlan {
  return createPlan('Studio launch', [
    { id: 't1', parentId: null, name: 'Studio launch', start: day(0), end: day(39), progress: 0, status: 'active' },
    { id: 't2', parentId: 't1', name: 'Research', start: day(0), end: day(10), progress: 0, status: 'active' },
    { id: 't3', parentId: 't2', name: 'Interviews', start: day(0), end: day(4), progress: 100, status: 'done', assignee: 'Mina' },
    { id: 't4', parentId: 't2', name: 'Scope', start: day(6), end: day(10), progress: 60, status: 'active', assignee: 'Jules', dependsOn: ['t3'] },
    { id: 't5', parentId: 't1', name: 'Design', start: day(13), end: day(24), progress: 0, status: 'open' },
    { id: 't6', parentId: 't5', name: 'Wireframes', start: day(13), end: day(17), progress: 20, status: 'active', assignee: 'Noor', dependsOn: ['t4'] },
    { id: 't7', parentId: 't5', name: 'Visual system', start: day(20), end: day(24), progress: 0, status: 'open', assignee: 'Noor', dependsOn: ['t6'] },
    { id: 't8', parentId: 't1', name: 'Build', start: day(27), end: day(38), progress: 0, status: 'open' },
    { id: 't9', parentId: 't8', name: 'Editor', start: day(27), end: day(31), progress: 0, status: 'open', assignee: 'Ari', dependsOn: ['t7'] },
    { id: 't10', parentId: 't8', name: 'Timeline', start: day(34), end: day(38), progress: 0, status: 'open', assignee: 'Ari', dependsOn: ['t9'] },
    { id: 't11', parentId: 't1', name: 'Ship', start: day(39), end: day(39), progress: 0, status: 'open', milestone: true, dependsOn: ['t10'] }
  ]);
}
