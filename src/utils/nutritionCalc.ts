import {
  ActivityFactor,
  GOAL_OFFSETS,
  ProteinPerKg,
  SetupGoalKey,
} from '../data/plans';

export interface DailyTargets {
  protein: number;
  kcal: number;
  carbs: number;
  fats: number;
}

export function calculateDailyTargets(
  weight: number,
  goal: SetupGoalKey,
  act: ActivityFactor,
  protPerKg: ProteinPerKg
): DailyTargets {
  const bmr = 22 * weight + 150;
  const kcal = Math.round((bmr * act + GOAL_OFFSETS[goal]) / 10) * 10;
  const protein = Math.round(weight * protPerKg);
  const fats = Math.round((kcal * 0.28) / 9);
  const carbs = Math.max(80, Math.round((kcal - protein * 4 - fats * 9) / 4));
  return { protein, kcal, carbs, fats };
}

export function scaleAmount(value: number, scale: number): number {
  return Math.round(value * scale * 10) / 10;
}
