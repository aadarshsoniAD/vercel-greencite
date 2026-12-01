import { Router } from 'express';
import { supabase } from '../supabase.js';
import { asyncHandler, HttpError } from '../utils.js';

const router = Router();

const SLOTS = ['Breakfast', 'Lunch', 'Evening Snack', 'Dinner'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_RANGE_DAYS = 62;

// Database row -> object the React app uses
const toClient = (r) => ({
  id: r.id,
  logDate: r.log_date,
  slot: r.slot,
  name: r.name,
  portion: r.portion,
  protein: Number(r.protein),
  kcal: Number(r.kcal),
  carbs: Number(r.carbs),
  fats: Number(r.fats),
});

const num = (v, max) => {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, max);
};
const round1 = (n) => Math.round(n * 10) / 10;

// GET /api/logs?from=2026-11-20&to=2026-11-27
router.get(
  '/logs',
  asyncHandler(async (req, res) => {
    const { from, to } = req.query;
    if (!DATE_RE.test(String(from)) || !DATE_RE.test(String(to))) {
      throw new HttpError(400, 'Use ?from=YYYY-MM-DD&to=YYYY-MM-DD');
    }
    const days = (Date.parse(String(to)) - Date.parse(String(from))) / 86400000;
    if (Number.isNaN(days) || days < 0 || days > MAX_RANGE_DAYS) {
      throw new HttpError(400, `Date range must be between 0 and ${MAX_RANGE_DAYS} days.`);
    }

    const { data, error } = await supabase
      .from('meal_items')
      .select('*')
      .eq('user_id', req.user.id)
      .gte('log_date', from)
      .lte('log_date', to)
      .order('created_at', { ascending: true });
    if (error) throw error;

    res.json({ items: data.map(toClient) });
  })
);

// POST /api/logs   body: { logDate, slot, items: [{ name, portion, protein, kcal, carbs, fats }] }
router.post(
  '/logs',
  asyncHandler(async (req, res) => {
    const { logDate, slot, items } = req.body ?? {};

    if (!DATE_RE.test(String(logDate))) throw new HttpError(400, 'Invalid date.');
    if (!SLOTS.includes(slot)) throw new HttpError(400, 'Invalid meal slot.');
    if (!Array.isArray(items) || items.length === 0 || items.length > 20) {
      throw new HttpError(400, 'Send between 1 and 20 food items.');
    }

    const rows = items.map((it) => {
      const name = typeof it?.name === 'string' ? it.name.trim().slice(0, 120) : '';
      if (!name) throw new HttpError(400, 'Every food item needs a name.');
      return {
        user_id: req.user.id,
        log_date: logDate,
        slot,
        name,
        portion: typeof it.portion === 'string' ? it.portion.slice(0, 80) : '',
        protein: round1(num(it.protein, 500)),
        kcal: Math.round(num(it.kcal, 5000)),
        carbs: round1(num(it.carbs, 1000)),
        fats: round1(num(it.fats, 1000)),
      };
    });

    const { data, error } = await supabase.from('meal_items').insert(rows).select('*');
    if (error) throw error;

    res.status(201).json({ items: data.map(toClient) });
  })
);

// DELETE /api/logs/:id
router.delete(
  '/logs/:id',
  asyncHandler(async (req, res) => {
    if (!UUID_RE.test(req.params.id)) throw new HttpError(400, 'Invalid id.');

    const { error } = await supabase
      .from('meal_items')
      .delete()
      .eq('id', req.params.id)
      .eq('user_id', req.user.id);
    if (error) throw error;

    res.json({ deleted: true });
  })
);

export default router;
