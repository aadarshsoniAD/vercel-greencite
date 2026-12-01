import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { OnboardingHeader } from '../components/layout/OnboardingHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useGreenBite } from '../context/GreenBiteContext';
import {
  ACTIVITY_OPTIONS,
  ActivityFactor,
  MEAL_SPLITS,
  MEAL_SUGGESTIONS,
  PROTEIN_OPTIONS,
  ProteinPerKg,
  SETUP_GOAL_LABELS,
  SETUP_REGION_NAMES,
  SetupGoalKey,
  SetupRegionKey,
} from '../data/plans';
import { calculateDailyTargets } from '../utils/nutritionCalc';

export const GoalSetupPage: React.FC = () => {
  const { profile, updateProfile } = useGreenBite();
  const navigate = useNavigate();

  const [weight, setWeight] = useState<number>(profile.weight);
  const [goal, setGoal] = useState<SetupGoalKey>(profile.goal);
  const [act, setAct] = useState<ActivityFactor>(profile.act);
  const [protPerKg, setProtPerKg] = useState<ProteinPerKg>(profile.protPerKg);
  const [region, setRegion] = useState<SetupRegionKey>(profile.region);

  const calculated = calculateDailyTargets(weight, goal, act, protPerKg);
  const activeActLabel = ACTIVITY_OPTIONS.find((a) => a.value === act)?.label ?? 'Moderately active';

  const [saving, setSaving] = useState(false);

  const handleSaveAndContinue = async () => {
    setSaving(true);
    const ok = await updateProfile({ weight, goal, act, protPerKg, region });
    setSaving(false);
    if (ok) navigate('/nutrition-log');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <OnboardingHeader />

      <main className="flex-1 py-6 md:py-12">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Intro */}
          <div className="flex flex-col gap-2 max-w-2xl">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Personalize your daily &amp; per-meal nutrition targets
            </h1>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
              Enter your weight, activity level, protein target, and regional cuisine. GreenBite
              calculates your exact macros for every meal and suggests Indian vegetarian dishes that
              fulfill them.
            </p>
          </div>

          {/* 2-Column Interactive Setup + Live Meal Calculator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            {/* Left 5 Cols: User Inputs */}
            <section
              aria-label="Your profile and preferences"
              className="lg:col-span-5 bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-4 md:p-6 flex flex-col gap-4 md:gap-gutter-lg"
            >
              <h2 className="font-title text-title-lg text-light-on-surface">
                Your profile &amp; preferences
              </h2>

              {/* Weight Input */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="weight-input"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Current weight (kg)
                  </label>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    {weight} kg
                  </span>
                </div>
                <input
                  id="weight-input"
                  type="range"
                  min={40}
                  max={120}
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value, 10))}
                  className="w-full accent-light-primary cursor-pointer"
                />
                <div className="flex items-center justify-between font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  <span>40 kg</span>
                  <span>120 kg</span>
                </div>
              </div>

              {/* Health Goal */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface">Primary goal</span>
                <div className="grid grid-cols-3 gap-2">
                  {(['muscle', 'maintain', 'fatloss'] as SetupGoalKey[]).map((key) => {
                    const active = goal === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setGoal(key)}
                        className={`px-3 py-2.5 rounded-md border font-label text-label-md text-center transition-colors duration-state-change ${
                          active
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        {SETUP_GOAL_LABELS[key]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Activity Level */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Activity level
                </span>
                <div className="flex flex-col gap-2">
                  {ACTIVITY_OPTIONS.map((option) => {
                    const active = act === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setAct(option.value)}
                        className={`flex items-center justify-between px-4 py-3 rounded-md border text-left transition-colors duration-state-change ${
                          active
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        <span className="font-label text-label-md">{option.label}</span>
                        <span
                          className={`font-body text-body-sm ${
                            active ? 'text-light-on-primary-container' : 'text-light-on-surface-variant'
                          }`}
                        >
                          {option.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Protein Target per kg */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Protein target
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PROTEIN_OPTIONS.map((option) => {
                    const active = protPerKg === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setProtPerKg(option.value)}
                        className={`px-3 py-2.5 rounded-md border font-label text-label-md text-center transition-colors duration-state-change ${
                          active
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        <span className="sm:hidden">{option.compactLabel}</span>
                        <span className="hidden sm:inline">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Regional Cuisine */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Regional Indian cuisine
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['north', 'south', 'west', 'maharashtrian'] as SetupRegionKey[]).map((key) => {
                    const active = region === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setRegion(key)}
                        className={`px-3 py-2.5 rounded-full border font-label text-label-md text-center transition-colors duration-state-change ${
                          active
                            ? 'border-light-primary bg-light-primary text-light-on-primary'
                            : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        {SETUP_REGION_NAMES[key]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Right 7 Cols: Calculated Daily & Per-Meal Breakdown + Suggested Meals */}
            <section aria-label="Calculated meal plan" className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <Card tone="low" className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Your daily nutrition target
                  </h2>
                  <span className="font-label text-label-md text-light-primary">
                    {weight} kg • {activeActLabel} • {SETUP_REGION_NAMES[region]}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-gutter-md">
                  <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-3.5 sm:p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Protein
                    </span>
                    <span className="font-headline text-headline-md text-light-primary tabular-nums">
                      {calculated.protein}g
                    </span>
                  </div>
                  <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-3.5 sm:p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Calories
                    </span>
                    <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                      {calculated.kcal.toLocaleString()}
                    </span>
                  </div>
                  <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-3.5 sm:p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Carbs
                    </span>
                    <span className="font-headline text-headline-md text-light-secondary tabular-nums">
                      {calculated.carbs}g
                    </span>
                  </div>
                  <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-3.5 sm:p-4 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Fats
                    </span>
                    <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                      {calculated.fats}g
                    </span>
                  </div>
                </div>
              </Card>

              {/* Per-Meal Breakdown & Suggested Meals */}
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Needs per meal &amp; suggested dishes
                  </h2>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Scaled to your macros
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-gutter-md">
                  {MEAL_SPLITS.map((split) => {
                    const mP = Math.round(calculated.protein * split.share);
                    const mK = Math.round(calculated.kcal * split.share);
                    const mC = Math.round(calculated.carbs * split.share);
                    const mF = Math.round(calculated.fats * split.share);
                    const suggestion = MEAL_SUGGESTIONS[region][split.key];
                    return (
                      <Card key={split.key} padding="sm" className="md:p-5 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-title text-title-md text-light-on-surface">
                            {split.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 font-mono text-mono-sm tabular-nums">
                            <span className="text-light-primary">{mP}g P</span>
                            <span className="text-light-on-surface-variant">{mK} kcal</span>
                            <span className="text-light-on-surface-variant">{mC}g C</span>
                            <span className="text-light-on-surface-variant">{mF}g F</span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-light-outline-variant flex items-start justify-between gap-3">
                          <div className="flex flex-col gap-0.5">
                            <span className="font-label text-label-md text-light-secondary">
                              Suggested meal
                            </span>
                            <span className="font-title text-title-md text-light-on-surface">
                              {suggestion.dish}
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant">
                              {suggestion.detail}
                            </span>
                          </div>
                          <Link
                            to={`/recipes/${suggestion.recipeSlug}`}
                            className="shrink-0 font-label text-label-md text-light-primary hover:underline"
                          >
                            View recipe
                          </Link>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Save & Continue CTA */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-gutter-md pt-2">
                <Button
                  variant="primary"
                  onClick={handleSaveAndContinue}
                  disabled={saving}
                  icon={<CheckCircle2 size={18} aria-hidden="true" />}
                >
                  {saving ? 'Saving…' : 'Save plan & open Nutrition Log'}
                </Button>
                <Button variant="secondary" to="/ingredients">
                  Check my kitchen pantry
                </Button>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};
