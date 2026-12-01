import { supabase } from '../supabase.js';

// Checks the "Authorization: Bearer <token>" header that the React app sends.
// The token is the Supabase login token; Supabase tells us which user it belongs to.
export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';

    if (!token) {
      return res.status(401).json({ error: 'Please log in first.' });
    }

    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({ error: 'Your session has expired. Please log in again.' });
    }

    req.user = data.user;
    next();
  } catch (err) {
    next(err);
  }
}
