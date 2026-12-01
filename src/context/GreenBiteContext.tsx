import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_INGREDIENTS, IngredientItem } from '../data/ingredients';
import { LoggedMealItem, MealSlotLog, MealSlotName } from '../data/nutritionLog';
import { api, LogRow, NewLogItem, UserProfile } from '../lib/api';
import { calculateDailyTargets, DailyTargets } from '../utils/nutritionCalc';
import { addDays, toDateString } from '../utils/dates';
import { buildDayLog } from '../utils/logHelpers';
import { useAuth } from './AuthContext';

export type { UserProfile };

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  email: '',
  weight: 70,
  goal: 'muscle',
  act: 1.45,
  protPerKg: 1.3,
  region: 'north',
};

// Shown until the real values load from the database
const DEFAULT_TARGETS: DailyTargets = { protein: 96, kcal: 2150, carbs: 245, fats: 62 };

const DEFAULT_PANTRY_IDS = INITIAL_INGREDIENTS.filter((i) => i.pantry).map((i) => i.id);

interface GreenBiteContextValue {
  profile: UserProfile;
  targets: DailyTargets;
  ingredients: IngredientItem[];
  todayLog: MealSlotLog[];
  yesterdayLog: MealSlotLog[];
  todayDate: string; // YYYY-MM-DD
  inKitchenCount: number;
  userInitials: string;
  userFirstName: string;
  loading: boolean;
  error: string;
  clearError: () => void;
  updateProfile: (patch: Partial<UserProfile>) => Promise<boolean>;
  toggleIngredientPantry: (id: string) => Promise<void>;
  addMealItemsToToday: (slot: MealSlotName, items: Omit<LoggedMealItem, 'id'>[]) => Promise<boolean>;
  removeMealItemFromToday: (itemId: string) => Promise<void>;
}

const GreenBiteContext = createContext<GreenBiteContextValue | undefined>(undefined);

export const GreenBiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [targets, setTargets] = useState<DailyTargets>(DEFAULT_TARGETS);
  const [pantryIds, setPantryIds] = useState<string[]>(DEFAULT_PANTRY_IDS);
  const [logRows, setLogRows] = useState<LogRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [todayDate] = useState(() => toDateString(new Date()));

  // Load everything from the server whenever a user logs in. Reset on logout.
  useEffect(() => {
    if (!userId) {
      setProfile(DEFAULT_PROFILE);
      setTargets(DEFAULT_TARGETS);
      setPantryIds(DEFAULT_PANTRY_IDS);
      setLogRows([]);
      setError('');
      return;
    }

    let cancelled = false;
    setLoading(true);
    Promise.all([api.getMe(), api.getLogs(addDays(todayDate, -1), todayDate)])
      .then(([me, rows]) => {
        if (cancelled) return;
        setProfile(me.profile);
        setTargets(me.targets);
        setPantryIds(me.pantry);
        setLogRows(rows);
        setError('');
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [userId, todayDate]);

  const clearError = useCallback(() => setError(''), []);

  const updateProfile: GreenBiteContextValue['updateProfile'] = async (patch) => {
    const next = { ...profile, ...patch };
    if (!userId) {
      setProfile(next);
      setTargets(calculateDailyTargets(next.weight, next.goal, next.act, next.protPerKg));
      return true;
    }
    try {
      const saved = await api.saveProfile({
        name: next.name,
        weight: next.weight,
        goal: next.goal,
        act: next.act,
        protPerKg: next.protPerKg,
        region: next.region,
      });
      setProfile(saved.profile);
      setTargets(saved.targets);
      return true;
    } catch (err) {
      setError((err as Error).message);
      return false;
    }
  };

  const toggleIngredientPantry: GreenBiteContextValue['toggleIngredientPantry'] = async (id) => {
    const wasIn = pantryIds.includes(id);
    // Update the screen immediately, then save in the background.
    setPantryIds((prev) => (wasIn ? prev.filter((x) => x !== id) : [...prev, id]));
    if (!userId) return;
    try {
      await api.setPantry(id, !wasIn);
    } catch (err) {
      // Save failed: undo the change.
      setPantryIds((prev) => (wasIn ? [...prev, id] : prev.filter((x) => x !== id)));
      setError((err as Error).message);
    }
  };

  const addMealItemsToToday: GreenBiteContextValue['addMealItemsToToday'] = async (slot, items) => {
    if (!userId) {
      setError('Please log in to save meals.');
      return false;
    }
    try {
      const saved = await api.addLogs(todayDate, slot, items as NewLogItem[]);
      setLogRows((prev) => [...prev, ...saved]);
      return true;
    } catch (err) {
      setError((err as Error).message);
      return false;
    }
  };

  const removeMealItemFromToday: GreenBiteContextValue['removeMealItemFromToday'] = async (itemId) => {
    const previous = logRows;
    setLogRows((prev) => prev.filter((r) => r.id !== itemId));
    try {
      await api.deleteLog(itemId);
    } catch (err) {
      setLogRows(previous);
      setError((err as Error).message);
    }
  };

  const ingredients = useMemo<IngredientItem[]>(
    () => INITIAL_INGREDIENTS.map((item) => ({ ...item, pantry: pantryIds.includes(item.id) })),
    [pantryIds]
  );

  const todayLog = useMemo(() => buildDayLog(logRows, todayDate), [logRows, todayDate]);
  const yesterdayLog = useMemo(() => buildDayLog(logRows, addDays(todayDate, -1)), [logRows, todayDate]);

  const inKitchenCount = pantryIds.length;

  const userInitials = useMemo(() => {
    const parts = profile.name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'GB';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [profile.name]);

  const userFirstName = useMemo(() => profile.name.trim().split(/\s+/)[0] || 'Friend', [profile.name]);

  const value: GreenBiteContextValue = {
    profile,
    targets,
    ingredients,
    todayLog,
    yesterdayLog,
    todayDate,
    inKitchenCount,
    userInitials,
    userFirstName,
    loading,
    error,
    clearError,
    updateProfile,
    toggleIngredientPantry,
    addMealItemsToToday,
    removeMealItemFromToday,
  };

  return <GreenBiteContext.Provider value={value}>{children}</GreenBiteContext.Provider>;
};

export function useGreenBite(): GreenBiteContextValue {
  const ctx = useContext(GreenBiteContext);
  if (!ctx) {
    throw new Error('useGreenBite must be used within GreenBiteProvider');
  }
  return ctx;
}
