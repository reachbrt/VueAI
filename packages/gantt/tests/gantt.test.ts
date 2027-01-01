import { describe, expect, it } from 'vitest';
import { localAssist } from '../src/engine/assist';
import { applyActions, indentTask } from '../src/engine/actions';
import { planFromCsv, planToCsv } from '../src/engine/csv';
import { applyDependencies, createPlan, criticalIds, durationDays, resizeTask, saveBaseline, sortSiblings, taskById, visibleTasks } from '../src/engine/plan';
import { studioLaunch } from '../src/engine/sample';

describe('plan', () => {
  it('rolls parent dates up from children and pushes finish-to-start links', () => {
    const plan = studioLaunch();
    const design = taskById(plan, 't5');
    const wire = taskById(plan, 't6');
    const scope = taskById(plan, 't4');
    expect(design?.start).toBe(wire?.start);
    expect(wire && scope && wire.start > scope.end).toBe(true);
  });

  it('marks the linked launch path as critical', () => {
    const plan = studioLaunch();
    const critical = criticalIds(plan);
    expect(critical.has('t11')).toBe(true);
    expect(critical.has('t10')).toBe(true);
  });

  it('hides children of a collapsed group', () => {
    const plan = studioLaunch();
    const research = taskById(plan, 't2');
    if (research) research.collapsed = true;
    const names = visibleTasks(plan).map((task) => task.name);
    expect(names).toContain('Research');
    expect(names).not.toContain('Interviews');
  });
});

describe('assist', () => {
  it('marks a named task done', () => {
    const plan = studioLaunch();
    const result = localAssist(plan, 'Mark Wireframes done');
    applyActions(plan, result.actions);
    expect(taskById(plan, 't6')?.status).toBe('done');
    expect(taskById(plan, 't6')?.progress).toBe(100);
  });

  it('explains progress and the critical path', () => {
    const plan = studioLaunch();
    const result = localAssist(plan, 'Explain this plan');
    expect(result.message).toContain('Studio launch');
    expect(result.message).toContain('Critical path');
  });
});

describe('edit', () => {
  it('indents a task under the previous sibling', () => {
    const plan = createPlan('Plan', [
      { id: 'a', parentId: null, name: 'A', start: '2026-01-06', end: '2026-01-07', progress: 0, status: 'open' },
      { id: 'b', parentId: null, name: 'B', start: '2026-01-08', end: '2026-01-09', progress: 0, status: 'open' }
    ]);
    indentTask(plan, 'b');
    expect(taskById(plan, 'b')?.parentId).toBe('a');
  });

  it('round trips csv', () => {
    const plan = studioLaunch();
    const next = planFromCsv('Studio launch', planToCsv(plan));
    expect(next.tasks).toHaveLength(plan.tasks.length);
    expect(taskById(next, 't6')?.dependsOn).toEqual(['t4']);
  });
});

describe('schedule', () => {
  it('filters by assignee and keeps the parent group', () => {
    const plan = studioLaunch();
    const names = visibleTasks(plan, '', '', 'Noor').map((task) => task.name);
    expect(names).toContain('Design');
    expect(names).toContain('Wireframes');
    expect(names).not.toContain('Editor');
  });

  it('resizes a task and saves a baseline', () => {
    const plan = studioLaunch();
    const editor = taskById(plan, 't9');
    if (!editor) throw new Error('missing');
    const before = durationDays(editor);
    resizeTask(plan, 't9', editor.end);
    saveBaseline(plan);
    expect(plan.baseline?.t9?.end).toBe(editor.end);
    expect(durationDays(editor)).toBe(before);
  });

  it('sorts siblings by name', () => {
    const plan = createPlan('Plan', [
      { id: 'a', parentId: null, name: 'Zed', start: '2026-01-06', end: '2026-01-07', progress: 0, status: 'open' },
      { id: 'b', parentId: null, name: 'Able', start: '2026-01-08', end: '2026-01-09', progress: 0, status: 'open' }
    ]);
    sortSiblings(plan, 'name', 1);
    expect(plan.tasks.map((task) => task.name)).toEqual(['Able', 'Zed']);
  });

  it('moves a successor when its predecessor slips', () => {
    const plan = studioLaunch();
    const editor = taskById(plan, 't9');
    const timeline = taskById(plan, 't10');
    if (!editor || !timeline) throw new Error('missing');
    editor.end = '2026-02-12';
    applyDependencies(plan);
    expect(timeline.start > editor.end).toBe(true);
  });
});
