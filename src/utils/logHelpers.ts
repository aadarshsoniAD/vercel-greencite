import type { LogRow } from '../lib/api';
import type { MealSlotLog, MealSlotName } from '../data/nutritionLog';

// The four meal sections shown on the Nutrition Log page (and their usual times)
export const MEAL_SLOTS: Array<{ slot: MealSlotName; time: string }> = [
  { slot: 'Breakfast', time: '8:30 AM' },
  { slot: 'Lunch', time: '1:15 PM' },
  { slot: 'Evening Snack', time: '5:00 PM' },
  { slot: 'Dinner', time: '8:30 PM' },
];

// Turn the flat list of saved rows into the 4 sections for a single day.
export function buildDayLog(rows: LogRow[], date: string): MealSlotLog[] {
  return MEAL_SLOTS.map(({ slot, time }) => ({
    slot,
    time,
    items: rows
      .filter((r) => r.logDate === date && r.slot === slot)
      .map((r) => ({
        id: r.id,
        name: r.name,
        portion: r.portion,
        protein: r.protein,
        kcal: r.kcal,
        carbs: r.carbs,
        fats: r.fats,
      })),
  }));
}
