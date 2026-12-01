import React, { useMemo, useState } from 'react';
import { AudioLines, Camera, Mic, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppFooter } from '../components/layout/AppFooter';
import { AppHeader } from '../components/layout/AppHeader';
import { MobileBottomNav } from '../components/layout/MobileBottomNav';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { RecipeImage } from '../components/ui/RecipeImage';
import { useGreenBite } from '../context/GreenBiteContext';
import {
  DetectedDishItem,
  MealSlotName,
  PHOTO_DETECTED_ITEMS,
  VOICE_PRESETS,
} from '../data/nutritionLog';

type LoggerMode = 'photo' | 'voice';

function parseMealDescription(input: string): DetectedDishItem[] {
  const normalized = input.toLowerCase();
  if (normalized.includes('chilla') || normalized.includes('chaas')) {
    return VOICE_PRESETS.chilla.items.map((item) => ({ ...item }));
  }
  if (normalized.includes('paneer') || normalized.includes('bhurji')) {
    return [
      { name: 'Masala Paneer Bhurji', unit: '130g', p: 22, k: 270, c: 8, f: 14, mult: 1 },
      { name: 'Whole Wheat Phulka', unit: '2 rotis', p: 6, k: 145, c: 30, f: 1, mult: 1 },
    ];
  }
  if (normalized.includes('soya') || normalized.includes('moong')) {
    return [
      { name: 'Spiced Soya Chunks', unit: '40g dry', p: 20.8, k: 138, c: 13, f: 0.5, mult: 1 },
      { name: 'Yellow Moong Dal', unit: '1 katori', p: 7.5, k: 125, c: 18, f: 2.5, mult: 1 },
    ];
  }
  return VOICE_PRESETS.rajma.items.map((item) => ({ ...item }));
}

export const AiLoggerPage: React.FC = () => {
  const { addMealItemsToToday } = useGreenBite();

  const [mode, setMode] = useState<LoggerMode>('photo');
  const [voiceInput, setVoiceInput] = useState(VOICE_PRESETS.rajma.prompt);
  const [mealSlot, setMealSlot] = useState<MealSlotName>('Lunch');
  const [photoItems, setPhotoItems] = useState<DetectedDishItem[]>(() =>
    PHOTO_DETECTED_ITEMS.map((item) => ({ ...item }))
  );
  const [voiceItems, setVoiceItems] = useState<DetectedDishItem[]>(() =>
    VOICE_PRESETS.rajma.items.map((item) => ({ ...item }))
  );
  const [loggedConfirmation, setLoggedConfirmation] = useState(false);

  const activeItems = mode === 'photo' ? photoItems : voiceItems;

  const totals = useMemo(() => {
    let tp = 0;
    let tk = 0;
    let tc = 0;
    let tf = 0;
    activeItems.forEach((it) => {
      tp += it.p * it.mult;
      tk += it.k * it.mult;
      tc += it.c * it.mult;
      tf += it.f * it.mult;
    });
    return {
      p: Math.round(tp * 10) / 10,
      k: Math.round(tk),
      c: Math.round(tc),
      f: Math.round(tf),
    };
  }, [activeItems]);

  const handleMultiplier = (index: number, mult: number) => {
    setLoggedConfirmation(false);
    if (mode === 'photo') {
      setPhotoItems((prev) =>
        prev.map((item, idx) => (idx === index ? { ...item, mult } : item))
      );
    } else {
      setVoiceItems((prev) =>
        prev.map((item, idx) => (idx === index ? { ...item, mult } : item))
      );
    }
  };

  const handleModeSwitch = (next: LoggerMode) => {
    setMode(next);
    setLoggedConfirmation(false);
  };

  const handleSamplePrompt = (prompt: string) => {
    setVoiceInput(prompt);
    setVoiceItems(parseMealDescription(prompt));
    setLoggedConfirmation(false);
  };

  const handleEstimateMacros = () => {
    if (!voiceInput.trim()) return;
    setVoiceItems(parseMealDescription(voiceInput));
    setLoggedConfirmation(false);
  };

  const handleLogToToday = async () => {
    const ok = await addMealItemsToToday(
      mealSlot,
      activeItems.map((it) => ({
        name: it.name,
        portion: it.mult === 1 ? it.unit : `${it.mult}x (${it.unit})`,
        protein: Math.round(it.p * it.mult * 10) / 10,
        kcal: Math.round(it.k * it.mult),
        carbs: Math.round(it.c * it.mult),
        fats: Math.round(it.f * it.mult),
      }))
    );
    setLoggedConfirmation(ok);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <AppHeader
        mobileTitle="AI Meal Logger"
        mobileRightAction={
          <Link to="/nutrition-log" className="font-label text-label-md text-light-primary">
            Done
          </Link>
        }
      />

      <main className="flex-1 py-6 md:py-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          {/* Title & Mode Switcher */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="hidden md:flex flex-col gap-1 max-w-2xl">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                AI Thali Scanner &amp; Voice Logger
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Log home-cooked Indian meals in seconds. Snap a thali photo or describe your meal in
                katori, roti, and grams.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Logging mode"
              className="grid grid-cols-2 md:inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant w-full md:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'photo'}
                onClick={() => handleModeSwitch('photo')}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                  mode === 'photo'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <Camera size={16} aria-hidden="true" />
                <span>Thali photo</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'voice'}
                onClick={() => handleModeSwitch('voice')}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                  mode === 'voice'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                <Mic size={16} aria-hidden="true" />
                <span>Voice / Text</span>
              </button>
            </div>
          </div>

          {/* 2-Column Interactive Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            {/* Left 6 Cols: Input (Photo Scan OR Voice/Text) */}
            <Card className="lg:col-span-6 flex flex-col gap-gutter-md">
              {mode === 'photo' ? (
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <h2 className="font-title text-title-lg text-light-on-surface">
                      Captured thali
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
                      {photoItems.length} dishes detected
                    </span>
                  </div>
                  <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container">
                    <RecipeImage
                      imgKey="hero_thali"
                      alt="Scanned Indian vegetarian thali"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Portions are estimated in standard Indian katori and roti sizes. Adjust any dish
                    on the right before logging.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <h2 className="font-title text-title-lg text-light-on-surface">
                      Describe what you ate
                    </h2>
                    <AudioLines size={20} className="text-light-primary" aria-hidden="true" />
                  </div>

                  <textarea
                    rows={3}
                    value={voiceInput}
                    onChange={(e) => setVoiceInput(e.target.value)}
                    placeholder="e.g., 2 whole wheat rotis, 1.5 katori rajma masala, and 1 katori homemade dahi"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low p-4 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleSamplePrompt(VOICE_PRESETS.rajma.prompt)}
                      className="px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
                    >
                      {VOICE_PRESETS.rajma.label}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSamplePrompt(VOICE_PRESETS.chilla.prompt)}
                      className="px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change"
                    >
                      {VOICE_PRESETS.chilla.label}
                    </button>
                  </div>

                  <Button
                    variant="primary"
                    onClick={handleEstimateMacros}
                    icon={<Sparkles size={18} aria-hidden="true" />}
                    className="self-start"
                  >
                    Estimate macros
                  </Button>
                </div>
              )}
            </Card>

            {/* Right 6 Cols: Detected Items & Portion Adjuster */}
            <Card className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                  Detected dishes &amp; macros
                </h2>
                <select
                  aria-label="Meal slot"
                  value={mealSlot}
                  onChange={(e) => setMealSlot(e.target.value as MealSlotName)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-1.5 font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                >
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Evening Snack">Evening Snack</option>
                </select>
              </div>

              <div className="flex flex-col divide-y divide-light-outline-variant">
                {activeItems.map((item, idx) => (
                  <div key={item.name} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-light-on-surface">
                        {item.name}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {item.unit} • {Math.round(item.p * item.mult * 10) / 10}g P •{' '}
                        {Math.round(item.k * item.mult)} kcal
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1 shrink-0">
                      {[0.5, 1, 1.5].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => handleMultiplier(idx, m)}
                          className={`px-2.5 py-1 rounded-full font-mono text-mono-sm transition-colors duration-state-change ${
                            item.mult === m
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                          }`}
                        >
                          {m}x
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Meal Macro Summary */}
              <div className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant grid grid-cols-4 gap-2 text-center">
                <div>
                  <div className="font-mono text-title-md md:text-title-lg text-light-primary tabular-nums">
                    {totals.p}g
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">Protein</div>
                </div>
                <div>
                  <div className="font-mono text-title-md md:text-title-lg text-light-on-surface tabular-nums">
                    {totals.k}
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">kcal</div>
                </div>
                <div>
                  <div className="font-mono text-title-md md:text-title-lg text-light-secondary tabular-nums">
                    {totals.c}g
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">Carbs</div>
                </div>
                <div>
                  <div className="font-mono text-title-md md:text-title-lg text-light-on-surface tabular-nums">
                    {totals.f}g
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">Fats</div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <Button variant="primary" fullWidth onClick={handleLogToToday}>
                  Log meal to Today’s Nutrition Log
                </Button>
                {loggedConfirmation && (
                  <p role="status" className="font-body text-body-sm text-light-primary text-center">
                    Logged to Today’s {mealSlot}.{' '}
                    <Link to="/nutrition-log" className="font-label underline">
                      View Nutrition Log
                    </Link>
                  </p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </main>

      <AppFooter />
      <MobileBottomNav />
    </div>
  );
};
