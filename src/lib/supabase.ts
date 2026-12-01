import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && anonKey);

// The browser only ever uses the public "anon" key. It is used for login/signup.
// (placeholder values keep the app from crashing if .env is missing; the
// login page shows a clear message in that case)
export const supabase = createClient(url ?? 'http://localhost:54321', anonKey ?? 'missing-anon-key');
