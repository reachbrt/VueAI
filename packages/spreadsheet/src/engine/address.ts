export function colName(index: number): string {
  let n = index + 1;
  let name = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

export function colIndex(name: string): number {
  let n = 0;
  for (const ch of name.toUpperCase()) {
    n = n * 26 + (ch.charCodeAt(0) - 64);
  }
  return n - 1;
}

export function cellRef(col: number, row: number): string {
  return `${colName(col)}${row + 1}`;
}

export function parseRef(ref: string): { col: number; row: number } | null {
  const match = /^([A-Za-z]+)(\d+)$/.exec(ref.trim());
  if (!match) return null;
  return { col: colIndex(match[1]), row: Number(match[2]) - 1 };
}

export function expandRange(range: string): string[] {
  const [start, end] = range.split(':');
  const a = parseRef(start);
  const b = parseRef(end || start);
  if (!a || !b) return [];
  const refs: string[] = [];
  const c1 = Math.min(a.col, b.col);
  const c2 = Math.max(a.col, b.col);
  const r1 = Math.min(a.row, b.row);
  const r2 = Math.max(a.row, b.row);
  for (let row = r1; row <= r2; row += 1) {
    for (let col = c1; col <= c2; col += 1) refs.push(cellRef(col, row));
  }
  return refs;
}
