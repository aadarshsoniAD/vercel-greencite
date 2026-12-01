export type WeekKey = 'current' | 'last';

export interface WeekDayPoint {
  d: string;
  short: string;
  p: number;
}

export interface WeekSourcePoint {
  name: string;
  shortName: string;
  pct: number;
  g: string;
}

export interface WeeklyInsightDataset {
  avgP: string;
  avgSub: string;
  daysHit: string;
  hitPct: string;
  avgK: string;
  topSrc: string;
  topPct: string;
  insight: string;
  mobileInsight: string;
  days: WeekDayPoint[];
  sources: WeekSourcePoint[];
}

// Sample data (no longer used by the app — weekly stats are now calculated from the database)
export const WEEKLY_INSIGHTS: Record<WeekKey, WeeklyInsightDataset> = {
  current: {
    avgP: '89g',
    avgSub: '+6g vs last week',
    daysHit: '5 / 7',
    hitPct: '71%',
    avgK: '2,090',
    topSrc: 'Paneer & Soya',
    topPct: '54%',
    insight:
      'Your evening snack protein dipped on Thu & Fri. Adding 30g roasted soya chunks or 1 katori hung curd closes your 14g gap effortlessly.',
    mobileInsight:
      'Adding 30g roasted soya chunks or 1 katori hung curd on Thu & Fri closes your 14g evening protein gap.',
    days: [
      { d: 'Mon', short: 'M', p: 94 },
      { d: 'Tue', short: 'T', p: 101 },
      { d: 'Wed', short: 'W', p: 92 },
      { d: 'Thu', short: 'T', p: 76 },
      { d: 'Fri', short: 'F', p: 79 },
      { d: 'Sat', short: 'S', p: 95 },
      { d: 'Sun', short: 'S', p: 88 },
    ],
    sources: [
      { name: 'Low-Fat Homemade Paneer', shortName: 'Low-Fat Paneer', pct: 32, g: '199g' },
      { name: 'Soya Chunks & Granules', shortName: 'Soya Chunks', pct: 22, g: '137g' },
      { name: 'Moong, Rajma & Toor Dal', shortName: 'Moong & Rajma Dal', pct: 21, g: '131g' },
      { name: 'Homemade Curd & Chaas', shortName: 'Curd & Chaas', pct: 14, g: '87g' },
      { name: 'Besan & Roasted Peanuts', shortName: 'Besan & Peanuts', pct: 11, g: '69g' },
    ],
  },
  last: {
    avgP: '83g',
    avgSub: 'Baseline week',
    daysHit: '3 / 7',
    hitPct: '43%',
    avgK: '2,020',
    topSrc: 'Dal & Paneer',
    topPct: '51%',
    insight:
      "Breakfast protein averaged 16g last week. Switching to Paneer-Stuffed Moong Chilla lifted this week's mornings by +8g.",
    mobileInsight:
      "Breakfast protein averaged 16g last week. Paneer-Stuffed Moong Chilla lifted mornings by +8g.",
    days: [
      { d: 'Mon', short: 'M', p: 80 },
      { d: 'Tue', short: 'T', p: 92 },
      { d: 'Wed', short: 'W', p: 78 },
      { d: 'Thu', short: 'T', p: 82 },
      { d: 'Fri', short: 'F', p: 91 },
      { d: 'Sat', short: 'S', p: 74 },
      { d: 'Sun', short: 'S', p: 84 },
    ],
    sources: [
      { name: 'Moong, Rajma & Toor Dal', shortName: 'Moong & Rajma Dal', pct: 29, g: '168g' },
      { name: 'Low-Fat Homemade Paneer', shortName: 'Low-Fat Paneer', pct: 22, g: '128g' },
      { name: 'Soya Chunks & Granules', shortName: 'Soya Chunks', pct: 19, g: '110g' },
      { name: 'Homemade Curd & Chaas', shortName: 'Curd & Chaas', pct: 16, g: '93g' },
      { name: 'Besan & Roasted Peanuts', shortName: 'Besan & Peanuts', pct: 14, g: '82g' },
    ],
  },
};
