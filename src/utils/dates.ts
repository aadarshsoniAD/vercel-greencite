// All dates are handled as "YYYY-MM-DD" strings in the user's LOCAL time zone.
const pad = (n: number) => String(n).padStart(2, '0');

export function toDateString(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function fromDateString(s: string): Date {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(dateStr: string, days: number): string {
  const d = fromDateString(dateStr);
  d.setDate(d.getDate() + days);
  return toDateString(d);
}

// Monday of the week that contains the given date
export function startOfWeek(dateStr: string): string {
  const d = fromDateString(dateStr);
  const dayIndex = (d.getDay() + 6) % 7; // Mon=0 ... Sun=6
  d.setDate(d.getDate() - dayIndex);
  return toDateString(d);
}

export function formatTodayLabel(dateStr: string): string {
  return fromDateString(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}
