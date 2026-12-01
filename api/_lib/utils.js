// Express 4 does not catch errors thrown inside async handlers by itself.
// Wrap every async route with this so errors reach our error handler.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Small helper used by the routes to throw "400 Bad Request" errors.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// ---- Nutrition maths (same formula as client/src/utils/nutritionCalc.ts) ----
export const GOAL_OFFSETS = { muscle: 250, maintain: 0, fatloss: -350 };

export function calculateDailyTargets(weight, goal, act, protPerKg) {
  const bmr = 22 * weight + 150;
  const kcal = Math.round((bmr * act + GOAL_OFFSETS[goal]) / 10) * 10;
  const protein = Math.round(weight * protPerKg);
  const fats = Math.round((kcal * 0.28) / 9);
  const carbs = Math.max(80, Math.round((kcal - protein * 4 - fats * 9) / 4));
  return { protein, kcal, carbs, fats };
}
