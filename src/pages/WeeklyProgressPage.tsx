import React, { useEffect, useMemo, useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppFooter } from '../components/layout/AppFooter';
import { AppHeader } from '../components/layout/AppHeader';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Card } from '../components/ui/Card';
import { MacroProgressBar } from '../components/ui/MacroProgressBar';
import { useGreenBite } from '../context/GreenBiteContext';
import { WeekKey } from '../data/weeklyInsights';
import { api, LogRow } from '../lib/api';
import { addDays, startOfWeek } from '../utils/dates';
import { buildWeeklyInsights } from '../utils/weeklyStats';

export const WeeklyProgressPage: React.FC = () => {
  const { targets, todayDate } = useGreenBite();
  const [activeWeek, setActiveWeek] = useState<WeekKey>('current');
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  const [rows, setRows] = useState<LogRow[]>([]);
  const [loadingRows, setLoadingRows] = useState(true);
  const [loadError, setLoadError] = useState('');

  const thisWeekStart = startOfWeek(todayDate);

  // Load the last 14 days of meals (last week + this week) from the server
  useEffect(() => {
    let cancelled = false;
    setLoadingRows(true);
    api
      .getLogs(addDays(thisWeekStart, -7), addDays(thisWeekStart, 6))
      .then((data) => {
        if (!cancelled) setRows(data);
      })
      .catch((err: Error) => {
        if (!cancelled) setLoadError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoadingRows(false);
      });
    return () => {
      cancelled = true;
    };
  }, [thisWeekStart]);

  const insights = useMemo(
    () => buildWeeklyInsights(rows, thisWeekStart, targets.protein),
    [rows, thisWeekStart, targets.protein]
  );
  const week = insights[activeWeek];
  const hitThreshold = Math.max(1, targets.protein - 5);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AppHeader mobileTitle="Weekly Insights" mobileBadge={`${week.daysHit.replace(/\s/g, '')} hit`} />

      <main className="flex-1 py-6 md:py-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Header & Week Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Weekly Progress &amp; Insights
              </h1>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                7-day vegetarian protein consistency, macro balance, and top Indian kitchen sources.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setActiveWeek('last')}
                className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                  activeWeek === 'last'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Last week
              </button>
              <button
                type="button"
                onClick={() => setActiveWeek('current')}
                className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                  activeWeek === 'current'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                This week
              </button>
            </div>
          </div>

          {loadingRows && (
            <p className="font-body text-body-sm text-light-on-surface-variant">Loading your week…</p>
          )}
          {loadError && (
            <p role="alert" className="font-body text-body-sm text-light-error">
              {loadError}
            </p>
          )}

          {/* 4 Top KPI Cards */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md items-stretch">
            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-1.5 md:gap-2">
              <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                Avg daily protein
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  {week.avgP}
                </span>
                <span className="hidden sm:inline font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  / {targets.protein}g target
                </span>
              </div>
              <span className="font-body text-body-sm text-light-primary">{week.avgSub}</span>
            </Card>

            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-1.5 md:gap-2">
              <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                Goal days hit
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {week.daysHit}
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {week.hitPct}
                </span>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Days within 5g of {targets.protein}g
              </span>
            </Card>

            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-1.5 md:gap-2">
              <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                Avg daily calories
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {week.avgK}
                </span>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  kcal
                </span>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Target: {targets.kcal.toLocaleString()} kcal
              </span>
            </Card>

            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-1.5 md:gap-2">
              <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                Top protein source
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-title-md md:text-title-lg text-light-on-surface">
                  {week.topSrc}
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {week.topPct}
                </span>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Share of weekly protein
              </span>
            </Card>
          </section>

          {/* Main Chart + Insights Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Left 7 Cols: 7-Day Protein Bar Chart */}
            <Card padding="sm" className="lg:col-span-7 md:p-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                    Daily protein intake (g)
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Daily goal: {targets.protein}g vegetarian protein
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    <span className="w-3 h-3 rounded-sm bg-light-primary inline-block" />
                    Target hit
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant">
                    <span className="w-3 h-3 rounded-sm bg-light-secondary inline-block" />
                    Below target
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 md:gap-3 items-end h-44 md:h-56 pt-4 md:pt-6 border-b border-light-outline-variant pb-2">
                {week.days.map((item) => {
                  const maxScale = Math.max(110, targets.protein + 14);
                  const heightPct = Math.min(100, Math.round((item.p / maxScale) * 100));
                  const hit = item.p >= hitThreshold;
                  const isHovered = hoveredDay === item.d;

                  return (
                    <button
                      key={item.d}
                      type="button"
                      onMouseEnter={() => setHoveredDay(item.d)}
                      onMouseLeave={() => setHoveredDay(null)}
                      onFocus={() => setHoveredDay(item.d)}
                      onBlur={() => setHoveredDay(null)}
                      aria-label={`${item.d}: ${item.p}g protein (${
                        hit ? 'Target hit' : 'Below target'
                      })`}
                      className="flex flex-col items-center justify-end gap-1.5 md:gap-2 h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                    >
                      <span
                        className={`font-mono text-mono-sm tabular-nums transition-colors duration-state-change ${
                          isHovered ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
                        }`}
                      >
                        <span className="md:hidden">{item.p}</span>
                        <span className="hidden md:inline">{item.p}g</span>
                      </span>
                      <div className="w-full max-w-[26px] md:max-w-[44px] flex-1 flex items-end">
                        <div
                          className={`w-full rounded-t-sm md:rounded-t-md transition-opacity duration-state-change ${
                            hit ? 'bg-light-primary' : 'bg-light-secondary'
                          } ${isHovered ? 'opacity-85' : 'opacity-100'}`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="font-label text-label-sm md:text-label-md text-light-on-surface">
                        <span className="md:hidden">{item.short}</span>
                        <span className="hidden md:inline">{item.d}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* Right 5 Cols: Top Indian Protein Sources + Actionable Insight */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <Card padding="sm" className="md:p-6 flex flex-col gap-3 md:gap-4">
                <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                  Top Indian protein sources
                </h2>
                {week.sources.length === 0 && (
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    No meals logged in this week yet.
                  </p>
                )}
                <div className="flex flex-col gap-3">
                  {week.sources.map((src) => (
                    <div key={src.name} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-body text-body-sm text-light-on-surface">
                          <span className="md:hidden">{src.shortName}</span>
                          <span className="hidden md:inline">{src.name}</span>
                        </span>
                        <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                          {src.g} ({src.pct}%)
                        </span>
                      </div>
                      <MacroProgressBar
                        percent={src.pct * 2.5}
                        barColorClass="bg-light-primary"
                        heightClass="h-1.5"
                      />
                    </div>
                  ))}
                </div>
              </Card>

              <Card tone="low" padding="sm" className="md:p-6 flex flex-col gap-2.5 md:gap-3">
                <div className="flex items-center gap-2">
                  <Lightbulb size={20} className="text-light-primary shrink-0" aria-hidden="true" />
                  <h2 className="font-title text-title-md text-light-on-surface">
                    Weekly insight
                  </h2>
                </div>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                  {week.insight}
                </p>
                <Link
                  to="/recipes"
                  className="font-label text-label-lg text-light-primary hover:underline self-start"
                >
                  Browse high-protein snacks
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <AppFooter />
      <MobileBottomNav />
    </div>
  );
};
