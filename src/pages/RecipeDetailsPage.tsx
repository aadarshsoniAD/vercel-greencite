import React, { useMemo, useState } from 'react';
import { ArrowLeft, PlusCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { AppFooter } from '../components/layout/AppFooter';
import { AppHeader } from '../components/layout/AppHeader';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { RecipeImage } from '../components/ui/RecipeImage';
import { useGreenBite } from '../context/GreenBiteContext';
import { MealSlotName } from '../data/nutritionLog';
import { RECIPES } from '../data/recipes';
import { scaleAmount } from '../utils/nutritionCalc';

const PORTION_OPTIONS = [
  { scale: 1, label: 'Standard (1x)', mobileLabel: '1x' },
  { scale: 1.25, label: 'High-Protein (1.25x)', mobileLabel: '1.25x' },
  { scale: 2, label: 'Family Share (2x)', mobileLabel: '2x Family' },
];

const MEAL_OPTIONS: Array<{ slot: MealSlotName; label: string }> = [
  { slot: 'Breakfast', label: 'Breakfast' },
  { slot: 'Lunch', label: 'Lunch' },
  { slot: 'Evening Snack', label: 'Evening snack' },
  { slot: 'Dinner', label: 'Dinner' },
];

export const RecipeDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addMealItemsToToday, targets, todayLog } = useGreenBite();

  const recipe = useMemo(
    () => RECIPES.find((r) => r.slug === slug) ?? RECIPES[0],
    [slug]
  );

  const [scale, setScale] = useState<number>(1);
  const [logged, setLogged] = useState(false);
  // Pre-select a sensible meal (breakfast recipes -> Breakfast), but the user can change it.
  const [mealSlot, setMealSlot] = useState<MealSlotName>(
    recipe.categoryTag === 'Breakfast' ? 'Breakfast' : 'Dinner'
  );

  const mealLabel = MEAL_OPTIONS.find((o) => o.slot === mealSlot)?.label ?? 'Dinner';

  const loggedProteinToday = useMemo(
    () =>
      todayLog.reduce(
        (sum, sec) => sum + sec.items.reduce((s, i) => s + i.protein, 0),
        0
      ),
    [todayLog]
  );
  const proteinGap = Math.max(0, Math.round(targets.protein - loggedProteinToday));
  const inKitchenTotal = recipe.ingredients.filter((i) => i.inPantry).length;

  const scaledMacros = {
    protein: Math.round(recipe.protein * scale),
    kcal: Math.round(recipe.kcal * scale),
    carbs: Math.round(recipe.carbs * scale),
    fats: Math.round(recipe.fats * scale),
  };

  const handleScaleChange = (nextScale: number) => {
    setScale(nextScale);
    setLogged(false);
  };

  const handleMealChange = (slot: MealSlotName) => {
    setMealSlot(slot);
    setLogged(false);
  };

  const handleLogMeal = async () => {
    const ok = await addMealItemsToToday(mealSlot, [
      {
        name: recipe.title,
        portion: scale === 1 ? '1 serving' : `${scale}x serving`,
        protein: scaledMacros.protein,
        kcal: scaledMacros.kcal,
        carbs: scaledMacros.carbs,
        fats: scaledMacros.fats,
      },
    ]);
    setLogged(ok !== false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AppHeader
        mobileTitle="Recipe"
        mobileRightAction={
          <span className="font-label text-label-md text-light-on-surface-variant">
            {recipe.mins} min • {recipe.cuisine}
          </span>
        }
      />

      <main className="flex-1 py-6 md:py-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Contextual Back Link */}
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/nutrition-log"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline"
            >
              <ArrowLeft size={18} aria-hidden="true" />
              <span className="md:hidden">Back</span>
              <span className="hidden md:inline">Back to Daily Nutrition Log</span>
            </Link>
            <Link
              to="/recipes"
              className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary"
            >
              All recipes
            </Link>
          </div>

          {/* Recipe Hero Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 rounded-lg md:rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <RecipeImage
                  imgKey={recipe.imgKey}
                  alt={recipe.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-primary font-label text-label-md">
                  {proteinGap > 0
                    ? `Personalized for your ${proteinGap}g protein gap`
                    : 'Fits your daily protein target'}
                </span>
                <span className="font-label text-label-md text-light-secondary">
                  {recipe.cuisine} • {recipe.mins} min
                </span>
              </div>

              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                {recipe.title}
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
                {recipe.detailDesc}
              </p>

              {/* Portion Scaler */}
              <div className="flex flex-col gap-2 pt-2">
                <span className="font-label text-label-md text-light-on-surface">
                  Portion size
                </span>
                <div className="inline-flex flex-wrap gap-2">
                  {PORTION_OPTIONS.map((opt) => (
                    <Chip
                      key={opt.scale}
                      size="sm"
                      active={scale === opt.scale}
                      onClick={() => handleScaleChange(opt.scale)}
                      className="md:px-4 md:py-2"
                    >
                      <span className="md:hidden">{opt.mobileLabel}</span>
                      <span className="hidden md:inline">{opt.label}</span>
                    </Chip>
                  ))}
                </div>
              </div>

              {/* Live Macro Bar */}
              <div className="grid grid-cols-4 gap-2 sm:gap-gutter-sm p-3.5 md:p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-center sm:text-left">
                <div className="flex flex-col">
                  <span className="font-mono text-title-md md:text-title-lg text-light-primary tabular-nums">
                    {scaledMacros.protein}g
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Protein
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-title-md md:text-title-lg text-light-on-surface tabular-nums">
                    {scaledMacros.kcal}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">kcal</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-title-md md:text-title-lg text-light-on-surface tabular-nums">
                    {scaledMacros.carbs}g
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Carbs
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-title-md md:text-title-lg text-light-on-surface tabular-nums">
                    {scaledMacros.fats}g
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">Fats</span>
                </div>
              </div>

              {/* Meal picker: choose where to log this recipe */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-light-on-surface">Add to meal</span>
                <div className="inline-flex flex-wrap gap-2">
                  {MEAL_OPTIONS.map((opt) => (
                    <Chip
                      key={opt.slot}
                      size="sm"
                      active={mealSlot === opt.slot}
                      onClick={() => handleMealChange(opt.slot)}
                      className="md:px-4 md:py-2"
                    >
                      {opt.label}
                    </Chip>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md pt-1">
                <Button
                  variant="primary"
                  onClick={handleLogMeal}
                  icon={<PlusCircle size={18} aria-hidden="true" />}
                >
                  Log to Today’s {mealLabel}
                </Button>
                {logged && (
                  <span role="status" className="font-body text-body-md text-light-primary">
                    Added to Today’s {mealLabel.toLowerCase()} log.{' '}
                    <Link to="/nutrition-log" className="font-label underline">
                      View Log
                    </Link>
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Ingredients & Preparation Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start pt-2 md:pt-4">
            {/* Left 5 Cols: Pantry-Matched Ingredients */}
            <Card padding="sm" className="lg:col-span-5 md:p-6 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                  Ingredients
                </h2>
                <span className="font-label text-label-sm md:text-label-md text-light-primary">
                  {inKitchenTotal} of {recipe.ingredients.length} in your kitchen
                </span>
              </div>

              <ul className="flex flex-col divide-y divide-light-outline-variant">
                {recipe.ingredients.map((ing) => (
                  <li key={ing.name} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="font-body text-body-md text-light-on-surface">
                        {ing.name}
                      </span>
                      <span
                        className={`font-label text-label-sm ${
                          ing.inPantry ? 'text-light-primary' : 'text-light-secondary'
                        }`}
                      >
                        {ing.inPantry ? 'In kitchen' : 'Need'}
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {scaleAmount(ing.qty, scale)} {ing.unit}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Right 7 Cols: Step-by-Step Cooking Instructions */}
            <Card padding="sm" className="lg:col-span-7 md:p-6 flex flex-col gap-gutter-lg">
              <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                Cooking steps
              </h2>

              <ol className="flex flex-col gap-gutter-md">
                {recipe.steps.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-gutter-md">
                    <span className="w-7 h-7 rounded-full bg-light-surface-variant text-light-primary inline-flex items-center justify-center font-mono text-mono-sm shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-light-on-surface">
                        {step.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          </section>
        </div>
      </main>

      <AppFooter />
      <MobileBottomNav />
    </div>
  );
};