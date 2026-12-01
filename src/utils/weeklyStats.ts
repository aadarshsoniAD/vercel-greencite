import type { LogRow } from '../lib/api';
import type { WeekKey, WeeklyInsightDataset } from '../data/weeklyInsights';
import { addDays } from './dates';

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_SHORT = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const round = (n: number) => Math.round(n);

function buildWeek(
  rows: LogRow[],
  weekStart: string,
  targetProtein: number,
  lastWeekAvg: number | null,
  isCurrent: boolean
): WeeklyInsightDataset & { avgNumber: number } {
  const dates = DAY_NAMES.map((_, i) => addDays(weekStart, i));
  const weekRows = rows.filter((r) => dates.includes(r.logDate));

  const days = dates.map((date, i) => {
    const p = weekRows.filter((r) => r.logDate === date).reduce((sum, r) => sum + r.protein, 0);
    return { d: DAY_NAMES[i], short: DAY_SHORT[i], p: round(p) };
  });

  const loggedDates = dates.filter((date) => weekRows.some((r) => r.logDate === date));
  const loggedCount = loggedDates.length;

  const totalProtein = weekRows.reduce((s, r) => s + r.protein, 0);
  const totalKcal = weekRows.reduce((s, r) => s + r.kcal, 0);
  const avgNumber = loggedCount ? totalProtein / loggedCount : 0;
  const avgK = loggedCount ? totalKcal / loggedCount : 0;

  const hitLine = Math.max(1, targetProtein - 5);
  const hits = days.filter((d) => d.p >= hitLine).length;

  // Top protein sources (grouped by food name)
  const byName = new Map<string, number>();
  weekRows.forEach((r) => byName.set(r.name, (byName.get(r.name) ?? 0) + r.protein));
  const sources = [...byName.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, grams]) => ({
      name,
      shortName: name.length > 20 ? `${name.slice(0, 19)}…` : name,
      pct: totalProtein ? round((grams / totalProtein) * 100) : 0,
      g: `${round(grams)}g`,
    }));

  // Which meal slot is lowest in protein? Used for a friendly tip.
  let insight = isCurrent
    ? 'Log a few meals this week and your personalised protein insights will show up here.'
    : 'No meals were logged last week, so there is nothing to compare yet.';
  let mobileInsight = insight;

  if (loggedCount > 0) {
    const slots = ['Breakfast', 'Lunch', 'Evening Snack', 'Dinner'];
    const slotAvg = slots.map((slot) => ({
      slot,
      avg: weekRows.filter((r) => r.slot === slot).reduce((s, r) => s + r.protein, 0) / loggedCount,
    }));
    const lowest = slotAvg.sort((a, b) => a.avg - b.avg)[0];
    const gap = targetProtein - avgNumber;

    if (gap <= 5) {
      insight = `You averaged ${round(avgNumber)}g protein on logged days, right on your ${targetProtein}g goal. Keep the same dal, paneer and curd rhythm going.`;
      mobileInsight = `Averaging ${round(avgNumber)}g, right on your ${targetProtein}g goal. Keep it up!`;
    } else {
      const lead =
        lowest.avg < 1
          ? `You have not logged any ${lowest.slot.toLowerCase()} protein yet.`
          : `Your ${lowest.slot.toLowerCase()} is the lightest on protein (about ${round(lowest.avg)}g a day).`;
      insight = `${lead} Adding 30g roasted soya chunks (15g) or 1 katori hung curd (10g) there helps close your ${round(gap)}g daily gap.`;
      mobileInsight = `Add 30g roasted soya chunks or 1 katori hung curd at ${lowest.slot.toLowerCase()} to close your ${round(gap)}g gap.`;
    }
  }

  let avgSub = isCurrent ? 'Log meals to see trends' : 'Previous week';
  if (loggedCount > 0 && isCurrent) {
    if (lastWeekAvg && lastWeekAvg > 0) {
      const diff = round(avgNumber - lastWeekAvg);
      avgSub = `${diff >= 0 ? '+' : ''}${diff}g vs last week`;
    } else {
      avgSub = 'First week of data';
    }
  } else if (loggedCount > 0) {
    avgSub = 'Baseline week';
  }

  return {
    avgNumber,
    avgP: `${round(avgNumber)}g`,
    avgSub,
    daysHit: `${hits} / 7`,
    hitPct: `${round((hits / 7) * 100)}%`,
    avgK: round(avgK).toLocaleString('en-IN'),
    topSrc: sources[0]?.name ?? '—',
    topPct: sources[0] ? `${sources[0].pct}%` : '0%',
    insight,
    mobileInsight,
    days,
    sources,
  };
}

// Builds both "this week" and "last week" from the saved log rows.
export function buildWeeklyInsights(
  rows: LogRow[],
  thisWeekStart: string,
  targetProtein: number
): Record<WeekKey, WeeklyInsightDataset> {
  const last = buildWeek(rows, addDays(thisWeekStart, -7), targetProtein, null, false);
  const current = buildWeek(rows, thisWeekStart, targetProtein, last.avgNumber, true);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { avgNumber: _a, ...lastClean } = last;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { avgNumber: _b, ...currentClean } = current;
  return { current: currentClean, last: lastClean };
}
