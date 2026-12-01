import React, { useMemo, useState } from 'react';
import { Camera, CheckSquare, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppFooter } from '../components/layout/AppFooter';
import { AppHeader } from '../components/layout/AppHeader';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MacroProgressBar } from '../components/ui/MacroProgressBar';
import { useGreenBite } from '../context/GreenBiteContext';
import { QUICK_ADD_STAPLES } from '../data/nutritionLog';
import { SETUP_GOAL_LABELS, SETUP_REGION_NAMES } from '../data/plans';
import { formatTodayLabel } from '../utils/dates';

type DayTab = 'today' | 'yesterday';

export const NutritionLogPage: React.FC = () => {
  const {
    profile,
    targets,
    todayLog,
    yesterdayLog,
    todayDate,
    addMealItemsToToday,
    removeMealItemFromToday,
  } = useGreenBite();

  const [activeDay, setActiveDay] = useState<DayTab>('today');
  const [recentAddedMsg, setRecentAddedMsg] = useState('');

  const activeSections = activeDay === 'today' ? todayLog : yesterdayLog;

  const totals = useMemo(() => {
    let protein = 0;
    let kcal = 0;
    let carbs = 0;
    let fats = 0;
    activeSections.forEach((sec) => {
      sec.items.forEach((it) => {
        protein += it.protein;
        kcal += it.kcal;
        carbs += it.carbs;
        fats += it.fats;
      });
    });
    return {
      protein: Math.round(protein * 10) / 10,
      kcal: Math.round(kcal),
      carbs: Math.round(carbs),
      fats: Math.round(fats),
    };
  }, [activeSections]);

  const pct = (val: number, max: number) => Math.min(100, Math.round((val / Math.max(1, max)) * 100));
  const proteinGap = Math.max(0, Math.round(targets.protein - totals.protein));

  const handleQuickAdd = async (stapleId: string) => {
    const staple = QUICK_ADD_STAPLES.find((s) => s.id === stapleId);
    if (!staple) return;
    setActiveDay('today');
    const ok = await addMealItemsToToday('Evening Snack', [
      {
        name: staple.itemName,
        portion: 'Quick added',
        protein: staple.protein,
        kcal: staple.kcal,
        carbs: staple.carbs,
        fats: staple.fats,
      },
    ]);
    if (!ok) return;
    setRecentAddedMsg(`Added ${staple.itemName} to Today’s Evening Snack.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AppHeader mobileTitle="Nutrition Log" mobileBadge={`${targets.protein}g goal`} />

      <main className="flex-1 py-6 md:py-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Page Title & Date Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Daily Nutrition Log
              </h1>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                {SETUP_GOAL_LABELS[profile.goal]} • {SETUP_REGION_NAMES[profile.region]} home meals
              </p>
            </div>

            <div className="flex items-center gap-gutter-sm self-start sm:self-auto">
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => setActiveDay('yesterday')}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    activeDay === 'yesterday'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  Yesterday
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDay('today')}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    activeDay === 'today'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  Today, {formatTodayLabel(todayDate)}
                </button>
              </div>
            </div>
          </div>

          {/* Top Macro Summary Cards */}
          <section
            aria-label="Daily macro summary"
            className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md items-stretch"
          >
            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-2 md:gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                  Protein
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {pct(totals.protein, targets.protein)}%
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  {totals.protein}g
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  / {targets.protein}g
                </span>
              </div>
              <MacroProgressBar
                percent={pct(totals.protein, targets.protein)}
                barColorClass="bg-light-primary"
                heightClass="h-1.5 md:h-2"
              />
            </Card>

            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-2 md:gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                  Calories
                </span>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  {pct(totals.kcal, targets.kcal)}%
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {totals.kcal.toLocaleString()}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  / {targets.kcal.toLocaleString()} kcal
                </span>
              </div>
              <MacroProgressBar
                percent={pct(totals.kcal, targets.kcal)}
                barColorClass="bg-light-secondary"
                heightClass="h-1.5 md:h-2"
              />
            </Card>

            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-2 md:gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                  Complex Carbs
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {pct(totals.carbs, targets.carbs)}%
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {totals.carbs}g
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  / {targets.carbs}g
                </span>
              </div>
              <MacroProgressBar
                percent={pct(totals.carbs, targets.carbs)}
                barColorClass="bg-light-outline"
                heightClass="h-1.5 md:h-2"
              />
            </Card>

            <Card padding="sm" className="h-full md:p-5 flex flex-col justify-between gap-2 md:gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant">
                  Healthy Fats
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {pct(totals.fats, targets.fats)}%
                </span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {totals.fats}g
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  / {targets.fats}g
                </span>
              </div>
              <MacroProgressBar
                percent={pct(totals.fats, targets.fats)}
                barColorClass="bg-light-outline"
                heightClass="h-1.5 md:h-2"
              />
            </Card>
          </section>

          {/* Mobile Quick-Add Pills */}
          <section className="lg:hidden flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">
              Quick add to Evening Snack
            </span>
            <div className="flex flex-wrap gap-2">
              {QUICK_ADD_STAPLES.slice(0, 3).map((staple) => (
                <button
                  key={staple.id}
                  type="button"
                  onClick={() => handleQuickAdd(staple.id)}
                  className="px-3.5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-primary hover:bg-light-surface-container transition-colors duration-state-change"
                >
                  {staple.compactLabel}
                </button>
              ))}
            </div>
          </section>

          {/* Main Log Grid: Meals + Quick Add & Dinner Recommendation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Left 8 Cols: Meal-by-Meal Log */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              {recentAddedMsg && (
                <p
                  role="status"
                  className="px-4 py-2.5 rounded-md bg-light-surface-variant text-light-primary font-body text-body-sm"
                >
                  {recentAddedMsg}
                </p>
              )}

              {activeSections.map((section) => {
                const secP = Math.round(
                  section.items.reduce((sum, item) => sum + item.protein, 0) * 10
                ) / 10;
                const secK = Math.round(
                  section.items.reduce((sum, item) => sum + item.kcal, 0)
                );

                return (
                  <Card key={section.slot} padding="sm" className="md:p-6 flex flex-col gap-2 md:gap-3">
                    <header className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                          {section.slot}
                        </h2>
                        <span className="hidden sm:inline font-body text-body-sm text-light-on-surface-variant">
                          {section.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                          {secP}g protein
                        </span>
                        <span className="hidden sm:inline font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          {secK} kcal
                        </span>
                      </div>
                    </header>

                    {section.items.length > 0 ? (
                      section.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 py-2.5 md:py-3 border-t border-light-outline-variant"
                        >
                          <div className="flex flex-col min-w-0">
                            <span className="font-title text-title-md text-light-on-surface">
                              {item.name}
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant">
                              {item.portion}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                              {item.protein}g P
                            </span>
                            <span className="hidden sm:inline font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                              {item.kcal} kcal
                            </span>
                            {activeDay === 'today' && (
                              <button
                                type="button"
                                aria-label={`Remove ${item.name}`}
                                onClick={() => removeMealItemFromToday(item.id)}
                                className="p-1 rounded-sm text-light-outline hover:text-light-error transition-colors duration-state-change"
                              >
                                <Trash2 size={15} aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-3 md:py-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          Nothing logged for {section.slot.toLowerCase()} yet.
                        </span>
                        <Link
                          to="/recipes/masala-paneer-pea-bhurji"
                          className="font-label text-label-md text-light-primary hover:underline shrink-0"
                        >
                          Log recommended dinner
                        </Link>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>

            {/* Right 4 Cols: Quick Add & Smart Dinner Suggestion */}
            <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
              <Card className="hidden lg:flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Quick add Indian staple
                  </h2>
                  <CheckSquare size={20} className="text-light-primary" aria-hidden="true" />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Tap a household item to log it straight into Today’s Evening Snack.
                </p>

                <div className="flex flex-col gap-2">
                  {QUICK_ADD_STAPLES.map((staple) => (
                    <button
                      key={staple.id}
                      type="button"
                      onClick={() => handleQuickAdd(staple.id)}
                      className="flex items-center justify-between px-4 py-3 rounded-md bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary text-left transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-md text-light-on-surface">
                        {staple.label}
                      </span>
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                        +{staple.protein}g P
                      </span>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Remaining Protein Gap Recommendation */}
              <Card tone="low" className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-secondary">
                    Close tonight’s protein gap
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                    {proteinGap > 0 ? `${proteinGap}g left` : 'Target hit'}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Masala Paneer &amp; Pea Bhurji
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Matches your kitchen pantry (paneer, peas, atta) and delivers 28g protein in 15
                  minutes.
                </p>
                <div className="flex flex-col gap-2">
                  <Button variant="primary" fullWidth to="/recipes/masala-paneer-pea-bhurji">
                    Open personalized recipe
                  </Button>
                  <Button
                    variant="secondary"
                    fullWidth
                    to="/ai-logger"
                    icon={<Camera size={16} aria-hidden="true" />}
                  >
                    Scan thali or voice log
                  </Button>
                </div>
              </Card>
            </aside>
          </div>
        </div>
      </main>

      <AppFooter />
      <MobileBottomNav />
    </div>
  );
};
