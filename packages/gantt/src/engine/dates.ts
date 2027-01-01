export function dayNumber(iso: string): number {
  const [year, month, day] = iso.split('-').map(Number);
  return Math.round(Date.UTC(year, month - 1, day) / 86400000);
}

export function fromDay(day: number): string {
  return new Date(day * 86400000).toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number): string {
  return fromDay(dayNumber(iso) + days);
}

export function spanDays(start: string, end: string): number {
  return Math.max(0, dayNumber(end) - dayNumber(start));
}

export function todayIso(): string {
  const now = new Date();
  return fromDay(Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000));
}
