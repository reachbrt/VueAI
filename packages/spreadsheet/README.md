<p align="center">
  <a href="https://aivue.netlify.app"><img src="https://raw.githubusercontent.com/reachbrt/VueAI/main/brand/studio-bar.svg" alt="VueAI" width="100%"></a>

<p align="center">
  <a href="https://aivue.netlify.app/#spreadsheet"><img src="https://raw.githubusercontent.com/reachbrt/VueAI/main/brand/architecture.svg" alt="VueAI architecture. One repository, the agent runtime, and every feature." width="100%"></a>
</p>

# @aivue/spreadsheet

An Excel-like spreadsheet for Vue. Edit cells, write formulas, format numbers, import and export CSV, and ask the sheet in plain language.

## Features

- Formula bar for values and expressions: SUM, SUMIF, COUNTIF, AVERAGE, COUNT, MIN, MAX, IF, IFERROR, ROUND, ABS, SQRT, POWER, AND, OR, CONCAT, LEN
- Bold, italic, alignment, currency, percent, and number formats
- Undo, insert or delete rows and columns, sort, freeze the header, clear a filter, and keep more than one sheet
- Dark and light theme
- Open and export CSV
- Ask the sheet: totals, expressions, sort, filter, highlight, margin columns, row questions, and a short explanation
- Works without a model. Pass an `@aivue/core` client when you want the model to write the actions
- Vue 3, and the same suite theme

```bash
npm install @aivue/spreadsheet @aivue/core
```

```vue
<script setup>
import { AiSpreadsheet } from '@aivue/spreadsheet';
import '@aivue/spreadsheet/style.css';
</script>

<template>
  <AiSpreadsheet />
</template>
```

With a model:

```vue
<script setup>
import { AIClient } from '@aivue/core';
import { AiSpreadsheet } from '@aivue/spreadsheet';
import '@aivue/spreadsheet/style.css';

const client = new AIClient({ provider: 'openai', apiKey: import.meta.env.VITE_OPENAI_API_KEY });
</script>

<template>
  <AiSpreadsheet :client="client" />
</template>
```
