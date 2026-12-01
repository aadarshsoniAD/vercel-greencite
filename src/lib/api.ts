import type { LoggedMealItem, MealSlotName } from '../data/nutritionLog';
import type { ActivityFactor, ProteinPerKg, SetupGoalKey, SetupRegionKey } from '../data/plans';
import type { DailyTargets } from '../utils/nutritionCalc';
import { supabase } from './supabase';

// Same-origin on Vercel (the API lives at /api). Set VITE_API_URL only to point elsewhere.
const API_URL = ((import.meta.env.VITE_API_URL as string | undefined) ?? '').replace(/\/$/, '');

export interface UserProfile {
  name: string;
  email: string;
  weight: number;
  goal: SetupGoalKey;
  act: ActivityFactor;
  protPerKg: ProteinPerKg;
  region: SetupRegionKey;
}

export interface MeResponse {
  profile: UserProfile;
  targets: DailyTargets;
  pantry: string[];
}

// One saved food item coming back from the database
export interface LogRow extends Omit<LoggedMealItem, 'id'> {
  id: string;
  logDate: string; // YYYY-MM-DD
  slot: MealSlotName;
}

export type NewLogItem = Omit<LoggedMealItem, 'id'>;

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  // Attach the Supabase login token so the server knows who we are.
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new Error('Cannot reach the GreenBite server. Please try again in a moment.');
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? `Request failed (${res.status})`);
  }
  return (await res.json()) as T;
}

export const api = {
  getMe: () => request<MeResponse>('/me'),

  saveProfile: (profile: Omit<UserProfile, 'email'>) =>
    request<{ profile: UserProfile; targets: DailyTargets }>('/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),

  setPantry: (ingredientId: string, inKitchen: boolean) =>
    request<{ ingredientId: string; inKitchen: boolean }>(`/pantry/${ingredientId}`, {
      method: 'PUT',
      body: JSON.stringify({ inKitchen }),
    }),

  getLogs: async (from: string, to: string) =>
    (await request<{ items: LogRow[] }>(`/logs?from=${from}&to=${to}`)).items,

  addLogs: async (logDate: string, slot: MealSlotName, items: NewLogItem[]) =>
    (
      await request<{ items: LogRow[] }>('/logs', {
        method: 'POST',
        body: JSON.stringify({ logDate, slot, items }),
      })
    ).items,

  deleteLog: (id: string) => request<{ deleted: boolean }>(`/logs/${id}`, { method: 'DELETE' }),
};
