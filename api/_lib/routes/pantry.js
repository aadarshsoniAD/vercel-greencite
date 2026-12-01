import { Router } from 'express';
import { supabase } from '../supabase.js';
import { asyncHandler, HttpError } from '../utils.js';

const router = Router();

// PUT /api/pantry/:ingredientId   body: { inKitchen: true | false }
router.put(
  '/pantry/:ingredientId',
  asyncHandler(async (req, res) => {
    const { ingredientId } = req.params;
    const { inKitchen } = req.body ?? {};

    if (!/^[a-z0-9-]{1,60}$/.test(ingredientId)) {
      throw new HttpError(400, 'Invalid ingredient id.');
    }
    if (typeof inKitchen !== 'boolean') {
      throw new HttpError(400, '"inKitchen" must be true or false.');
    }

    if (inKitchen) {
      const { error } = await supabase
        .from('pantry_items')
        .upsert(
          { user_id: req.user.id, ingredient_id: ingredientId },
          { onConflict: 'user_id,ingredient_id', ignoreDuplicates: true }
        );
      if (error) throw error;
    } else {
      const { error } = await supabase
        .from('pantry_items')
        .delete()
        .eq('user_id', req.user.id)
        .eq('ingredient_id', ingredientId);
      if (error) throw error;
    }

    res.json({ ingredientId, inKitchen });
  })
);

export default router;
