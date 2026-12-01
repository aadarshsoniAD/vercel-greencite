import React, { useMemo, useState } from 'react';
import { CheckCircle2, Plus, Search, Warehouse } from 'lucide-react';
import { AppFooter } from '../components/layout/AppFooter';
import { AppHeader } from '../components/layout/AppHeader';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { InputField } from '../components/ui/InputField';
import { useGreenBite } from '../context/GreenBiteContext';
import { INGREDIENT_CATEGORIES, IngredientCategory } from '../data/ingredients';

export const IngredientsLibraryPage: React.FC = () => {
  const { ingredients, toggleIngredientPantry, inKitchenCount } = useGreenBite();
  const [activeCat, setActiveCat] = useState<IngredientCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ingredients.filter((item) => {
      const matchCat = activeCat === 'All' || item.category === activeCat;
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [ingredients, activeCat, query]);

  const resetFilters = () => {
    setActiveCat('All');
    setQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AppHeader mobileTitle="Indian Pantry" mobileBadge={`${inKitchenCount} in kitchen`} />

      <main className="flex-1 py-6 md:py-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Header & Pantry Counter */}
          <div className="hidden md:flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-1 max-w-2xl">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Indian Veg Food Ingredients Library
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Verified protein, calorie, and macro values for everyday Indian household staples.
                Mark what is in your kitchen to personalize recipe matches.
              </p>
            </div>

            <div className="flex items-center gap-3 px-5 py-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant shrink-0">
              <Warehouse size={20} className="text-light-primary" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {inKitchenCount} in my kitchen
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Syncs with your recipes
                </span>
              </div>
            </div>
          </div>

          {/* Search & Category Filters */}
          <Card padding="sm" className="md:p-5 flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center">
              <div className="md:col-span-5">
                <InputField
                  id="ingredient-search"
                  type="search"
                  srOnlyLabel="Search Indian ingredients"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dal, paneer, millets, chana..."
                  icon={<Search size={18} />}
                />
              </div>

              <div className="md:col-span-7 flex flex-wrap items-center gap-2">
                {INGREDIENT_CATEGORIES.map((cat) => (
                  <Chip
                    key={cat}
                    size="sm"
                    active={activeCat === cat}
                    onClick={() => setActiveCat(cat)}
                    className="md:px-4 md:py-2"
                  >
                    {cat}
                  </Chip>
                ))}
              </div>
            </div>
          </Card>

          {/* Ingredients Grid */}
          {filtered.length === 0 ? (
            <Card tone="low" className="text-center flex flex-col items-center gap-3 p-8">
              <p className="font-body text-body-md text-light-on-surface-variant">
                No Indian ingredients match that search. Try clearing the filter.
              </p>
              <Button variant="secondary" onClick={resetFilters}>
                Clear filters
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-gutter-md items-stretch">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="h-full bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-4 md:p-5 flex md:flex-col items-center md:items-stretch justify-between gap-3 md:gap-4"
                >
                  <div className="flex flex-col gap-1 md:gap-2 min-w-0">
                    <div className="hidden md:flex items-center justify-between gap-2">
                      <span className="font-label text-label-md text-light-secondary">
                        {item.category}
                      </span>
                      <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                        {item.protein} protein
                      </span>
                    </div>
                    <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                      {item.name}
                    </h2>
                    <p className="md:hidden font-mono text-mono-sm text-light-primary tabular-nums">
                      {item.protein} / {item.serve} • {item.kcal} kcal
                    </p>
                    <p className="hidden md:block font-body text-body-sm text-light-on-surface-variant">
                      Per {item.serve} • {item.kcal} kcal
                    </p>
                  </div>

                  <div className="md:flex md:flex-col md:gap-3 md:pt-3 md:border-t md:border-light-outline-variant shrink-0">
                    <div className="hidden md:flex items-center justify-between font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      <span>C: {item.carbs}</span>
                      <span>F: {item.fats}</span>
                    </div>
                    <button
                      type="button"
                      aria-pressed={item.pantry}
                      onClick={() => toggleIngredientPantry(item.id)}
                      className={`md:w-full inline-flex items-center justify-center gap-1.5 px-3.5 md:px-4 py-2 rounded-full border font-label text-label-md transition-colors duration-state-change ${
                        item.pantry
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                      }`}
                    >
                      {item.pantry ? (
                        <CheckCircle2 size={16} aria-hidden="true" />
                      ) : (
                        <Plus size={16} aria-hidden="true" />
                      )}
                      <span className="md:hidden">{item.pantry ? 'Added' : 'Add'}</span>
                      <span className="hidden md:inline">
                        {item.pantry ? 'In my kitchen' : 'Add to kitchen'}
                      </span>
                    </button>
                  </div>
                </article>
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
