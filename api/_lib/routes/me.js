import { Router } from 'express';
import { supabase } from '../supabase.js';
import { asyncHandler, HttpError, calculateDailyTargets } from '../utils.js';
import { ensureProfile, toClientProfile } from '../profileMapper.js';

const router = Router();

const GOALS = ['muscle', 'maintain', 'fatloss'];
const REGIONS = ['north', 'south', 'west', 'maharashtrian'];
const ACTIVITY = [1.25, 1.45, 1.65];
const PROTEIN_PER_KG = [0.9, 1.3, 1.6];

// GET /api/me  -> profile + targets + pantry in one call (used right after login)
router.get(
  '/me',
  asyncHandler(async (req, res) => {
    const row = await ensureProfile(req.user);

    const { data: pantry, error } = await supabase
      .from('pantry_items')
      .select('ingredient_id')
      .eq('user_id', req.user.id);
    if (error) throw error;

    res.json({
      ...toClientProfile(row),
      pantry: pantry.map((p) => p.ingredient_id),
    });
  })
);

// PUT /api/profile  -> save goal setup; server recalculates the daily targets
router.put(
  '/profile',
  asyncHandler(async (req, res) => {
    const { name, weight, goal, act, protPerKg, region } = req.body ?? {};

    const w = Number(weight);
    if (!Number.isInteger(w) || w < 30 || w > 200) {
      throw new HttpError(400, 'Weight must be a whole number between 30 and 200 kg.');
    }
    if (!GOALS.includes(goal)) throw new HttpError(400, 'Invalid goal.');
    if (!REGIONS.includes(region)) throw new HttpError(400, 'Invalid region.');
    if (!ACTIVITY.includes(Number(act))) throw new HttpError(400, 'Invalid activity level.');
    if (!PROTEIN_PER_KG.includes(Number(protPerKg))) {
      throw new HttpError(400, 'Invalid protein per kg value.');
    }

    await ensureProfile(req.user);
    const targets = calculateDailyTargets(w, goal, Number(act), Number(protPerKg));

    const update = {
      weight: w,
      goal,
      region,
      activity: Number(act),
      protein_per_kg: Number(protPerKg),
      target_protein: targets.protein,
      target_kcal: targets.kcal,
      target_carbs: targets.carbs,
      target_fats: targets.fats,
      updated_at: new Date().toISOString(),
    };
    if (typeof name === 'string' && name.trim()) update.name = name.trim().slice(0, 80);

    const { data, error } = await supabase
      .from('profiles')
      .update(update)
      .eq('id', req.user.id)
      .select('*')
      .single();
    if (error) throw error;

    res.json(toClientProfile(data));
  })
);

export default router;
