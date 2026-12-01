import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppFooter } from '../components/layout/AppFooter';
import { AppHeader } from '../components/layout/AppHeader';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { InputField } from '../components/ui/InputField';
import { RecipeImage } from '../components/ui/RecipeImage';
import { CuisineType, RECIPES } from '../data/recipes';

type QuickFilterKey = 'all' | 'highprotein' | 'quick' | 'pantry';
type CuisineFilter = 'All' | CuisineType;

export const RecipesPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<QuickFilterKey>('all');
  const [activeCuisine, setActiveCuisine] = useState<CuisineFilter>('All');
  const [query, setQuery] = useState('');

  const filteredRecipes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RECIPES.filter((r) => {
      const matchC = activeCuisine === 'All' || r.cuisine === activeCuisine;
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q);
      let matchF = true;
      if (activeFilter === 'highprotein') matchF = r.protein >= 25;
      if (activeFilter === 'quick') matchF = r.mins <= 20;
      if (activeFilter === 'pantry') matchF = r.pantryMatch;
      return matchC && matchQ && matchF;
    });
  }, [activeFilter, activeCuisine, query]);

  const resetFilters = () => {
    setActiveFilter('all');
    setActiveCuisine('All');
    setQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AppHeader
        mobileTitle="Recipes"
        mobileBadge={`${filteredRecipes.length} ${
          filteredRecipes.length === 1 ? 'recipe' : 'recipes'
        }`}
      />

      <main className="flex-1 py-6 md:py-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Page Header */}
          <div className="hidden md:flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-1 max-w-2xl">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                High-Protein Vegetarian Recipes
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Filtered by your daily protein target, cooking time, regional Indian cuisine, and
                ingredients already in your kitchen.
              </p>
            </div>
            <span className="font-mono text-mono-md text-light-primary tabular-nums shrink-0">
              {filteredRecipes.length}{' '}
              {filteredRecipes.length === 1 ? 'recipe shown' : 'recipes shown'}
            </span>
          </div>

          {/* Search & Filter Bar */}
          <Card padding="sm" className="md:p-5 flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center">
              <div className="md:col-span-5">
                <InputField
                  id="rec-search"
                  type="search"
                  srOnlyLabel="Search recipes"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search paneer, chilla, soya, sambar..."
                  icon={<Search size={18} />}
                />
              </div>

              <div className="md:col-span-7 flex flex-wrap items-center gap-2">
                {(
                  [
                    ['all', 'All recipes', 'All'],
                    ['highprotein', '25g+ protein', '25g+ P'],
                    ['quick', 'Under 20 min', '≤ 20 min'],
                    ['pantry', 'Pantry match', 'Pantry'],
                  ] as const
                ).map(([key, desktopLabel, mobileLabel]) => (
                  <Chip
                    key={key}
                    size="sm"
                    active={activeFilter === key}
                    onClick={() => setActiveFilter(key)}
                    className="md:px-4 md:py-2"
                  >
                    <span className="md:hidden">{mobileLabel}</span>
                    <span className="hidden md:inline">{desktopLabel}</span>
                  </Chip>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant">
              <span className="font-label text-label-md text-light-on-surface-variant mr-1">
                Cuisine:
              </span>
              {(
                [
                  ['All', 'All India'],
                  ['North Indian', 'North Indian'],
                  ['South Indian', 'South Indian'],
                  ['Gujarati & Jain', 'Gujarati & Jain'],
                  ['Maharashtrian', 'Maharashtrian'],
                ] as const
              ).map(([key, label]) => (
                <Chip
                  key={key}
                  size="sm"
                  tone="subtle"
                  active={activeCuisine === key}
                  onClick={() => setActiveCuisine(key)}
                >
                  {label}
                </Chip>
              ))}
            </div>
          </Card>

          {/* Recipe Cards Grid */}
          {filteredRecipes.length === 0 ? (
            <Card tone="low" className="text-center flex flex-col items-center gap-3 p-8">
              <p className="font-body text-body-md text-light-on-surface-variant">
                No recipes match these filters. Try resetting to All recipes.
              </p>
              <Button variant="secondary" onClick={resetFilters}>
                Reset filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-gutter-lg items-stretch">
              {filteredRecipes.map((recipe) => (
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
                          {recipe.cuisine} • {recipe.mins} min
                        </span>
                        {recipe.pantryMatch && (
                          <span className="hidden md:inline px-2.5 py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
                            Pantry match
                          </span>
                        )}
                      </div>
                      <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface group-hover:text-light-primary">
                        {recipe.title}
                      </h2>
                      <p className="hidden md:block font-body text-body-md text-light-on-surface-variant">
                        {recipe.desc}
                      </p>
                    </div>
                    <div className="md:pt-3 md:border-t md:border-light-outline-variant flex items-center justify-between font-mono text-mono-sm tabular-nums">
                      <span className="md:hidden text-light-primary">
                        {recipe.protein}g protein • {recipe.kcal} kcal
                      </span>
                      <span className="hidden md:inline text-light-primary">
                        {recipe.protein}g protein
                      </span>
                      <span className="hidden md:inline text-light-on-surface-variant">
                        {recipe.kcal} kcal
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      <AppFooter />
      <MobileBottomNav />
    </div>
  );
};
