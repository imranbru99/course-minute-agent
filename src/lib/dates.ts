export function parseDay(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date;
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function todayStamp(now = new Date()) {
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0));
}

export function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

export function last7Range(now = new Date()) {
  const to = todayStamp(now);
  const from = addDays(to, -6);
  return { from, to };
}

export function monthBounds(year: number, monthIndex: number) {
  const start = new Date(Date.UTC(year, monthIndex, 1, 12, 0, 0));
  const end = new Date(Date.UTC(year, monthIndex + 1, 0, 12, 0, 0));
  return { start, end };
}

export function monthCells(year: number, monthIndex: number) {
  const { start, end } = monthBounds(year, monthIndex);
  const lead = (start.getUTCDay() + 6) % 7;
  const days = end.getUTCDate();
  const cells: Array<Date | null> = [];
  for (let i = 0; i < lead; i += 1) cells.push(null);
  for (let day = 1; day <= days; day += 1) {
    cells.push(new Date(Date.UTC(year, monthIndex, day, 12, 0, 0)));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return { start, end, cells };
}

export function parseMonth(value: string) {
  if (!/^\d{4}-\d{2}$/.test(value)) return null;
  const [year, month] = value.split("-").map(Number);
  if (month < 1 || month > 12) return null;
  return { year, monthIndex: month - 1 };
}
