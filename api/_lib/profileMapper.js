import { supabase } from './supabase.js';

export const DEFAULT_PANTRY = [
  'soya-chunks',
  'masoor-dal',
  'green-moong-dal',
  'rajma',
  'besan',
  'toor-dal',
  'low-fat-paneer',
  'green-peas',
];

// Database row (snake_case)  ->  object the React app uses (camelCase)
export function toClientProfile(row) {
  return {
    profile: {
      name: row.name,
      email: row.email ?? '',
      weight: row.weight,
      goal: row.goal,
      act: Number(row.activity),
      protPerKg: Number(row.protein_per_kg),
      region: row.region,
    },
    targets: {
      protein: row.target_protein,
      kcal: row.target_kcal,
      carbs: row.target_carbs,
      fats: row.target_fats,
    },
  };
}

// Normally the database trigger (schema.sql) creates the profile at sign-up.
// This is a safety net for users who signed up before the trigger existed.
export async function ensureProfile(user) {
  const { data: existing, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();
  if (error) throw error;
  if (existing) return existing;

  const name =
    user.user_metadata?.name || (user.email ? user.email.split('@')[0] : 'Friend');

  const { error: insertError } = await supabase
    .from('profiles')
    .upsert({ id: user.id, email: user.email, name }, { onConflict: 'id', ignoreDuplicates: true });
  if (insertError) throw insertError;

  await supabase
    .from('pantry_items')
    .upsert(
      DEFAULT_PANTRY.map((ingredient_id) => ({ user_id: user.id, ingredient_id })),
      { onConflict: 'user_id,ingredient_id', ignoreDuplicates: true }
    );

  const { data: created, error: fetchError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();
  if (fetchError) throw fetchError;
  return created;
}
