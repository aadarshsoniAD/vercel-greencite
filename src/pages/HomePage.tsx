import React, { useMemo, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Mail,
  PlusCircle,
  UtensilsCrossed,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicFooter } from '../components/layout/PublicFooter';
import { PublicHeader } from '../components/layout/PublicHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { InputField } from '../components/ui/InputField';
import { MacroProgressBar } from '../components/ui/MacroProgressBar';
import { RecipeImage } from '../components/ui/RecipeImage';
import { useGreenBite } from '../context/GreenBiteContext';
import {
  HOME_PLANS,
  HOME_REGION_LABELS,
  HomeGoalKey,
  HomeRegionKey,
  INITIAL_HOME_PANTRY_STAPLES,
} from '../data/plans';
import { RECIPES } from '../data/recipes';

export const HomePage: React.FC = () => {
  const { ingredients, toggleIngredientPantry } = useGreenBite();
  const navigate = useNavigate();

  const [currentGoal, setCurrentGoal] = useState<HomeGoalKey>('muscle');
  const [currentRegion, setCurrentRegion] = useState<HomeRegionKey>('north');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupError, setSignupError] = useState('');

  // Map the 8 Home kitchen staple previews cleanly to shared pantry state
  const homeStaples = useMemo(() => {
    const idMap: Record<string, string> = {
      'soya-chunks': 'soya-chunks',
      'moong-dal': 'green-moong-dal',
      paneer: 'low-fat-paneer',
      'kala-chana': 'kala-chana',
      besan: 'besan',
      rajma: 'rajma',
      peanuts: 'roasted-peanuts',
      dahi: 'hung-curd',
    };
    return INITIAL_HOME_PANTRY_STAPLES.map((staple) => {
      const targetId = idMap[staple.id];
      const matched = ingredients.find((i) => i.id === targetId);
      return {
        ...staple,
        ingredientId: targetId,
        selected: matched ? matched.pantry : staple.selected,
      };
    });
  }, [ingredients]);

  const selectedStapleCount = homeStaples.filter((s) => s.selected).length;
  const unlockedRecipesCount = Math.max(8, selectedStapleCount * 8 + 2);
  const activePlan = HOME_PLANS[currentGoal];
  const featuredRecipes = RECIPES.slice(0, 3);

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = signupName.trim();
    const trimmedEmail = signupEmail.trim();
    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@')) {
      setSignupError('Please enter your name and a valid email address.');
      return;
    }
    setSignupError('');
    // Continue on the full sign-up page (it asks for a password and creates the account).
    navigate('/signup', { state: { name: trimmedName, email: trimmedEmail } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-8 md:py-20">
          <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md md:gap-gutter-lg">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Hit your daily vegetarian protein with food already in your kitchen.
              </h1>
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                GreenBite turns everyday Indian household ingredients—dal, paneer, curd, chana, and
                soya—into a personalized nutrition tracker and recipe guide tailored to your body,
                goals, and regional taste.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-gutter-md pt-2">
                <Button
                  to="/goal-setup"
                  variant="primary"
                  icon={<UtensilsCrossed size={18} aria-hidden="true" />}
                >
                  Create my personalized plan
                </Button>
                <Button to="/ingredients" variant="secondary">
                  Explore Indian ingredients
                </Button>
              </div>

              {/* Grounded Key Facts */}
              <div className="grid grid-cols-3 gap-gutter-md pt-6 border-t border-light-outline-variant">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-title-lg text-light-primary tabular-nums">
                    450+
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Indian veg ingredients
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-title-lg text-light-primary tabular-nums">
                    180+
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    High-protein recipes
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-title-lg text-light-primary tabular-nums">
                    4
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Regional Indian cuisines
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-lg md:rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <RecipeImage
                    imgKey="hero_thali"
                    alt="Balanced Indian vegetarian high-protein thali with paneer tikka, yellow moong dal, sprouted chana salad, and multigrain rotis"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Embedded Nutrition Summary Bar */}
                <div className="p-4 md:p-5 bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="w-10 h-10 rounded-md bg-light-surface-variant text-light-primary inline-flex items-center justify-center shrink-0">
                      <Activity size={20} aria-hidden="true" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-light-on-surface">
                        Today’s Thali Balance
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Moong dal + Paneer + Multigrain roti
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-gutter-lg">
                    <div className="flex flex-col items-end">
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        34.5g
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Protein
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                        510 kcal
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Energy
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Personalized Plan Preview Section */}
        <section
          id="personalize"
          className="py-10 md:py-16 bg-light-surface-container-low border-y border-light-outline-variant"
        >
          <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Personalized to your goal, macro target, and regional taste.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Switch a goal or cuisine below to preview how GreenBite builds a realistic Indian
                  vegetarian day around your exact protein target.
                </p>
              </div>

              {/* Goal Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Health goals"
                className="inline-flex flex-wrap gap-gutter-xs p-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant self-start md:self-auto"
              >
                {(
                  [
                    ['muscle', 'Muscle & Strength'],
                    ['fatloss', 'Fat Loss & Tone'],
                    ['family', 'Balanced Family'],
                  ] as const
                ).map(([key, label]) => {
                  const active = currentGoal === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCurrentGoal(key)}
                      className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Regional Taste Filter Row */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant mr-1">
                Cuisine preference:
              </span>
              {(
                [
                  ['north', 'North Indian'],
                  ['south', 'South Indian'],
                  ['west', 'Gujarati & Jain'],
                ] as const
              ).map(([regionKey, label]) => (
                <Chip
                  key={regionKey}
                  active={currentRegion === regionKey}
                  onClick={() => setCurrentRegion(regionKey)}
                >
                  {label}
                </Chip>
              ))}
            </div>

            {/* Interactive Personalized Plan Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              <Card className="lg:col-span-4 flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-primary font-mono text-mono-sm tabular-nums">
                        {activePlan.protein} protein
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {activePlan.kcal}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {activePlan.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {HOME_REGION_LABELS[currentRegion]}
                    </p>
                  </header>

                  <div className="flex flex-col gap-gutter-md pt-2">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-md text-light-on-surface">
                          Protein
                        </span>
                        <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                          {activePlan.protein} ({activePlan.proteinPct})
                        </span>
                      </div>
                      <MacroProgressBar
                        percent={activePlan.bars[0]}
                        barColorClass="bg-light-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-md text-light-on-surface">
                          Complex Carbs
                        </span>
                        <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                          {activePlan.carbs}
                        </span>
                      </div>
                      <MacroProgressBar
                        percent={activePlan.bars[1]}
                        barColorClass="bg-light-secondary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-md text-light-on-surface">
                          Healthy Fats
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          {activePlan.fats}
                        </span>
                      </div>
                      <MacroProgressBar
                        percent={activePlan.bars[2]}
                        barColorClass="bg-light-outline"
                      />
                    </div>
                  </div>
                </div>

                <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    100% vegetarian
                  </span>
                  <Link
                    to="/goal-setup"
                    className="font-label text-label-lg text-light-primary hover:underline"
                  >
                    Customize target
                  </Link>
                </footer>
              </Card>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
                {activePlan.meals[currentRegion].map((meal) => (
                  <Card
                    key={meal.slot}
                    padding="sm"
                    className="h-full flex flex-col justify-between gap-3 md:p-5"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-md text-light-secondary">
                        {meal.slot}
                      </span>
                      <h4 className="font-title text-title-md text-light-on-surface">
                        {meal.name}
                      </h4>
                    </div>
                    <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                      {meal.macro}
                    </span>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Indian Household Pantry Section */}
        <section id="pantry" className="py-12 md:py-16">
          <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Every Indian household staple, tracked accurately.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                No imported protein bars required. Select the ingredients currently in your kitchen
                to see how much protein you already have on hand and which recipes unlock
                immediately.
              </p>

              <Card tone="low" className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Selected kitchen staples
                  </span>
                  <span className="font-mono text-mono-md text-light-primary tabular-nums">
                    {selectedStapleCount} selected
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-4">
                  <div className="flex flex-col">
                    <span className="font-title text-title-lg text-light-on-surface">
                      {unlockedRecipesCount} recipes ready
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Using your checked staples
                    </span>
                  </div>
                  <Link
                    to="/ingredients"
                    className="shrink-0 font-label text-label-lg text-light-primary hover:underline"
                  >
                    Save pantry
                  </Link>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <Card className="flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    Your kitchen staples
                  </h3>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Protein per 100g
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {homeStaples.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={item.selected}
                      onClick={() => toggleIngredientPantry(item.ingredientId)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-md border text-left transition-colors duration-state-change ${
                        item.selected
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {item.selected ? (
                          <CheckCircle2 size={18} aria-hidden="true" />
                        ) : (
                          <PlusCircle size={18} aria-hidden="true" />
                        )}
                        <span className="font-label text-label-lg">{item.name}</span>
                      </div>
                      <span
                        className={`font-mono text-mono-sm tabular-nums ${
                          item.selected
                            ? 'text-light-on-primary-container'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {item.protein}
                      </span>
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* High-Protein Vegetarian Recipes Section */}
        <section
          id="recipes"
          className="py-10 md:py-16 bg-light-surface-container-low border-t border-light-outline-variant"
        >
          <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs max-w-xl">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                  Everyday recipes built for real protein.
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Portion-adjusted to your calorie budget with step-by-step Indian home cooking
                  instructions.
                </p>
              </div>
              <Button variant="secondary" to="/recipes" className="self-start sm:self-auto">
                Browse all 180+ recipes
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
              {featuredRecipes.map((recipe) => (
                <Link
                  key={recipe.slug}
                  to={`/recipes/${recipe.slug}`}
                  className="group h-full flex md:flex-col items-center md:items-stretch gap-3 md:gap-0 p-3 md:p-0 bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden transition-colors duration-state-change hover:border-light-primary"
                >
                  <div className="w-20 h-20 md:w-full md:h-auto md:aspect-[4/3] rounded-md md:rounded-none bg-light-surface-container overflow-hidden shrink-0">
                    <RecipeImage
                      imgKey={recipe.imgKey}
                      alt={recipe.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:p-6 flex-1 flex flex-col justify-between gap-1 md:gap-gutter-md min-w-0">
                    <div className="flex flex-col gap-1 md:gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-sm md:text-label-md text-light-secondary">
                          {recipe.categoryTag} • {recipe.mins} min
                        </span>
                        <span className="hidden md:inline font-mono text-mono-sm text-light-primary tabular-nums">
                          {recipe.protein}g protein
                        </span>
                      </div>
                      <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface group-hover:text-light-primary">
                        {recipe.title}
                      </h3>
                      <p className="hidden md:block font-body text-body-md text-light-on-surface-variant">
                        {recipe.desc}
                      </p>
                    </div>
                    <div className="md:pt-3 md:border-t md:border-light-outline-variant flex items-center justify-between font-mono text-mono-sm text-light-primary md:text-light-on-surface-variant tabular-nums">
                      <span className="md:hidden">
                        {recipe.protein}g protein • {recipe.kcal} kcal
                      </span>
                      <span className="hidden md:inline">{recipe.kcal} kcal</span>
                      <span className="hidden md:inline">
                        P: {recipe.protein}g • C: {recipe.carbs}g • F: {recipe.fats}g
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Sign-Up & Personalization CTA Section */}
        <section
          id="signup"
          className="py-10 md:py-20 bg-light-surface border-t border-light-outline-variant"
        >
          <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin">
            <div className="rounded-xl bg-light-primary text-light-on-primary p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                  Start your personalized vegetarian nutrition plan today.
                </h2>
                <p className="font-body text-body-md md:text-body-lg text-light-on-primary-container text-pretty">
                  Set your daily protein target, check off your kitchen staples, and get a custom
                  Indian meal plan in under two minutes.
                </p>
                <ul className="flex flex-col gap-2 pt-2 font-body text-body-md text-light-on-primary">
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      size={18}
                      className="text-light-on-primary-container shrink-0"
                      aria-hidden="true"
                    />
                    <span>Free forever for daily meal &amp; protein tracking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      size={18}
                      className="text-light-on-primary-container shrink-0"
                      aria-hidden="true"
                    />
                    <span>Portions measured in katori, roti, and grams</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={handleSignupSubmit}
                  noValidate
                  className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-5 md:p-8 flex flex-col gap-gutter-md"
                >
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    Create your free account
                  </h3>

                  <InputField
                    id="signup-name"
                    type="text"
                    label="Full name"
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="e.g., Rohan Kulkarni"
                  />

                  <InputField
                    id="signup-email"
                    type="email"
                    label="Email address"
                    required
                    inputMode="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="rohan@greenbite.in"
                    icon={<Mail size={18} />}
                  />

                  <Button type="submit" variant="primary" fullWidth className="mt-1">
                    Build my personalized plan
                  </Button>

                  {signupError && (
                    <p role="alert" className="font-body text-body-sm text-light-error text-center">
                      {signupError}
                    </p>
                  )}

                  <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                    Already have an account?{' '}
                    <Link to="/login" className="font-label text-label-md text-light-primary underline">
                      Log in
                    </Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
};
