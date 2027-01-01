<p align="center">
  <a href="https://aivue.netlify.app"><img src="https://raw.githubusercontent.com/reachbrt/VueAI/main/brand/studio-bar.svg" alt="VueAI" width="100%"></a>
</p>

# @aivue/gantt

A project timeline for Vue. Show task groups, dates, progress, and finish-to-start links, then ask the plan in plain language.

## Features

- Task tree with expand, collapse, indent, and outdent
- Timeline with month, week, and day zoom, plus a today marker
- Progress bars, milestones, and dependency links
- Add, add child, edit, delete, drag a bar, resize duration, undo, and redo
- Assignee, duration, and predecessor columns, plus search, status, and assignee filters
- Sort by column, weekend shading, today / previous / next timeline travel
- Critical path and baseline
- CSV import and export
- Dark and light theme
- Ask the timeline: explain the plan, mark a task done, shift dates, filter, or assign
- Works without a model. Pass an `@aivue/core` client when you want the model to write the actions

```bash
npm install @aivue/gantt
```

```vue
<script setup>
import { AiGantt } from '@aivue/gantt';
import '@aivue/gantt/style.css';
</script>

<template>
  <AiGantt />
</template>
```
