import { expandRange, parseRef } from './address';

export type CellLookup = (ref: string) => string;

type Token =
  | { kind: 'num'; value: number }
  | { kind: 'str'; value: string }
  | { kind: 'ref'; value: string }
  | { kind: 'name'; value: string }
  | { kind: 'op'; value: string };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const src = input.trim();
  while (i < src.length) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t') {
      i += 1;
      continue;
    }
    if ('+-*/^&=<>(),:'.includes(ch)) {
      const two = src.slice(i, i + 2);
      if (two === '<=' || two === '>=' || two === '<>') {
        tokens.push({ kind: 'op', value: two });
        i += 2;
      } else {
        tokens.push({ kind: 'op', value: ch });
        i += 1;
      }
      continue;
    }
    if (ch === '"') {
      let value = '';
      i += 1;
      while (i < src.length && src[i] !== '"') {
        value += src[i];
        i += 1;
      }
      i += 1;
      tokens.push({ kind: 'str', value });
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let value = '';
      while (i < src.length && /[0-9.]/.test(src[i])) {
        value += src[i];
        i += 1;
      }
      tokens.push({ kind: 'num', value: Number(value) });
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let value = '';
      while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) {
        value += src[i];
        i += 1;
      }
      if (parseRef(value)) tokens.push({ kind: 'ref', value: value.toUpperCase() });
      else tokens.push({ kind: 'name', value: value.toUpperCase() });
      continue;
    }
    throw new Error('#ERROR');
  }
  return tokens;
}

function toNumber(value: string | number): number {
  if (typeof value === 'number') return value;
  if (value === '' || value.startsWith('#')) return value === '' ? 0 : NaN;
  const n = Number(String(value).replace(/[$,%]/g, ''));
  return n;
}

export function evaluateFormula(formula: string, lookup: CellLookup, visiting = new Set<string>()): string {
  const src = formula.startsWith('=') ? formula.slice(1) : formula;
  const tokens = tokenize(src);
  let pos = 0;

  const peek = () => tokens[pos];
  const take = () => tokens[pos++];

  const cellValue = (ref: string): string => {
    if (visiting.has(ref)) return '#CYCLE';
    const raw = lookup(ref);
    if (raw.startsWith('=')) {
      visiting.add(ref);
      const next = evaluateFormula(raw, lookup, visiting);
      visiting.delete(ref);
      if (String(next).startsWith('#')) return next;
      const n = toNumber(next);
      return Number.isFinite(n) && next !== '' ? String(n) : next;
    }
    if (raw === '') return '';
    const n = Number(raw);
    return Number.isFinite(n) && raw.trim() !== '' ? String(n) : raw;
  };

  const rangeValues = (range: string): Array<string | number> =>
    expandRange(range).map((ref) => cellValue(ref));


  const parseCompare = (): string | number => {
    let left = parseConcat();
    const op = peek();
    if (op?.kind === 'op' && ['=', '<>', '<', '>', '<=', '>='].includes(op.value)) {
      take();
      const right = parseConcat();
      const ln = toNumber(left);
      const rn = toNumber(right);
      const bothNum = Number.isFinite(ln) && Number.isFinite(rn) && left !== '' && right !== '';
      const a = bothNum ? ln : String(left);
      const b = bothNum ? rn : String(right);
      if (op.value === '=') return a === b ? 1 : 0;
      if (op.value === '<>') return a !== b ? 1 : 0;
      if (op.value === '<') return a < b ? 1 : 0;
      if (op.value === '>') return a > b ? 1 : 0;
      if (op.value === '<=') return a <= b ? 1 : 0;
      return a >= b ? 1 : 0;
    }
    return left;
  };

  const parseConcat = (): string | number => {
    let left = parseAdd();
    while (peek()?.kind === 'op' && peek()?.value === '&') {
      take();
      left = `${left}${parseAdd()}`;
    }
    return left;
  };

  const parseAdd = (): string | number => {
    let left = parseMul();
    while (peek()?.kind === 'op' && (peek()?.value === '+' || peek()?.value === '-')) {
      const op = take().value;
      const right = parseMul();
      if (String(left).startsWith('#') || String(right).startsWith('#')) return String(left).startsWith('#') ? left : right;
      const a = toNumber(left);
      const b = toNumber(right);
      if (!Number.isFinite(a) || !Number.isFinite(b)) return '#VALUE';
      left = op === '+' ? a + b : a - b;
    }
    return left;
  };

  const parseMul = (): string | number => {
    let left = parsePow();
    while (peek()?.kind === 'op' && (peek()?.value === '*' || peek()?.value === '/')) {
      const op = take().value;
      const right = parsePow();
      const a = toNumber(left);
      const b = toNumber(right);
      if (!Number.isFinite(a) || !Number.isFinite(b)) return '#VALUE';
      if (op === '/' && b === 0) return '#DIV/0';
      left = op === '*' ? a * b : a / b;
    }
    return left;
  };

  const parsePow = (): string | number => {
    let left = parseUnary();
    if (peek()?.kind === 'op' && peek()?.value === '^') {
      take();
      const right = parsePow();
      const a = toNumber(left);
      const b = toNumber(right);
      if (!Number.isFinite(a) || !Number.isFinite(b)) return '#VALUE';
      left = a ** b;
    }
    return left;
  };

  const parseUnary = (): string | number => {
    if (peek()?.kind === 'op' && peek()?.value === '-') {
      take();
      const value = toNumber(parseUnary());
      return Number.isFinite(value) ? -value : '#VALUE';
    }
    if (peek()?.kind === 'op' && peek()?.value === '+') take();
    return parsePrimary();
  };

  const parseArg = (): { values: Array<string | number> } => {
    const next = tokens[pos + 1];
    const bare = !next || (next.kind === 'op' && (next.value === ',' || next.value === ')'));
    if (peek()?.kind === 'ref' && (bare || (next?.kind === 'op' && next.value === ':'))) {
      const start = String(take().value);
      if (peek()?.kind === 'op' && peek()?.value === ':') {
        take();
        const end = peek();
        if (end?.kind !== 'ref') throw new Error('#ERROR');
        take();
        return { values: rangeValues(`${start}:${end.value}`) };
      }
      return { values: [cellValue(start)] };
    }
    return { values: [parseCompare()] };
  };

  const parsePrimary = (): string | number => {
    const token = peek();
    if (!token) throw new Error('#ERROR');
    if (token.kind === 'num') {
      take();
      return token.value;
    }
    if (token.kind === 'str') {
      take();
      return token.value;
    }
    if (token.kind === 'ref') {
      take();
      return cellValue(token.value);
    }
    if (token.kind === 'op' && token.value === '(') {
      take();
      const value = parseCompare();
      if (peek()?.value !== ')') throw new Error('#ERROR');
      take();
      return value;
    }
    if (token.kind === 'name') {
      take();
      if (peek()?.value !== '(') throw new Error('#NAME');
      take();
      const args: Array<string | number>[] = [];
      if (peek()?.value !== ')') {
        args.push(parseArg().values);
        while (peek()?.value === ',') {
          take();
          args.push(parseArg().values);
        }
      }
      if (peek()?.value !== ')') throw new Error('#ERROR');
      take();
      return call(token.value, args);
    }
    throw new Error('#ERROR');
  };

  try {
    const value = parseCompare();
    if (pos !== tokens.length) return '#ERROR';
    if (typeof value === 'number' && !Number.isFinite(value)) return '#VALUE';
    return String(value);
  } catch (error) {
    const message = error instanceof Error ? error.message : '#ERROR';
    return message.startsWith('#') ? message : '#ERROR';
  }
}

function numbers(values: Array<string | number>): number[] {
  return values
    .map((value) => (typeof value === 'number' ? value : Number(value)))
    .filter((value) => Number.isFinite(value));
}

function matches(value: string | number, criteria: string): boolean {
  const text = criteria.trim();
  const op = /^(<=|>=|<>|<|>|=)/.exec(text);
  const raw = op ? text.slice(op[0].length) : text;
  const leftNum = toNumber(value);
  const rightNum = toNumber(raw);
  const numeric = Number.isFinite(leftNum) && Number.isFinite(rightNum) && String(value) !== '' && raw !== '';
  const left = numeric ? leftNum : String(value).toLowerCase();
  const right = numeric ? rightNum : raw.toLowerCase();
  if (!op || op[0] === '=') return left === right;
  if (op[0] === '<>') return left !== right;
  if (op[0] === '<') return left < right;
  if (op[0] === '>') return left > right;
  if (op[0] === '<=') return left <= right;
  return left >= right;
}

function call(name: string, groups: Array<Array<string | number>>): string | number {
  const args = groups.flat();
  const nums = numbers(args);
  if (name === 'SUM') return nums.reduce((sum, n) => sum + n, 0);
  if (name === 'AVERAGE') return nums.length ? nums.reduce((sum, n) => sum + n, 0) / nums.length : '#DIV/0';
  if (name === 'COUNT') return nums.length;
  if (name === 'MIN') return nums.length ? Math.min(...nums) : 0;
  if (name === 'MAX') return nums.length ? Math.max(...nums) : 0;
  if (name === 'ABS') return Math.abs(toNumber(args[0] ?? 0));
  if (name === 'SQRT') {
    const value = toNumber(args[0] ?? 0);
    return value < 0 ? '#VALUE' : Math.sqrt(value);
  }
  if (name === 'POWER') return toNumber(args[0] ?? 0) ** toNumber(args[1] ?? 1);
  if (name === 'ROUND') {
    const digits = toNumber(args[1] ?? 0);
    const factor = 10 ** digits;
    return Math.round(toNumber(args[0] ?? 0) * factor) / factor;
  }
  if (name === 'IF') return toNumber(args[0]) ? (args[1] ?? '') : (args[2] ?? '');
  if (name === 'IFERROR') return String(args[0] ?? '').startsWith('#') ? (args[1] ?? '') : (args[0] ?? '');
  if (name === 'AND') return args.every((value) => Boolean(toNumber(value))) ? 1 : 0;
  if (name === 'OR') return args.some((value) => Boolean(toNumber(value))) ? 1 : 0;
  if (name === 'CONCAT') return args.map(String).join('');
  if (name === 'LEN') return String(args[0] ?? '').length;
  if (name === 'COUNTIF') {
    const range = groups[0] || [];
    const criteria = String(groups[1]?.[0] ?? '');
    return range.filter((value) => matches(value, criteria)).length;
  }
  if (name === 'SUMIF') {
    const range = groups[0] || [];
    const criteria = String(groups[1]?.[0] ?? '');
    const sumRange = groups[2] || range;
    let total = 0;
    range.forEach((value, index) => {
      if (!matches(value, criteria)) return;
      const n = toNumber(sumRange[index] ?? 0);
      if (Number.isFinite(n)) total += n;
    });
    return total;
  }
  return '#NAME';
}
