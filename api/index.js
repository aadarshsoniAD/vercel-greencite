import express from 'express';
import { requireAuth } from './_lib/middleware/auth.js';
import meRoutes from './_lib/routes/me.js';
import pantryRoutes from './_lib/routes/pantry.js';
import logRoutes from './_lib/routes/logs.js';

const app = express();

// Frontend and API share one domain on Vercel, so no CORS setup is needed.
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// Everything below this line needs a logged-in user
app.use('/api', requireAuth);
app.use('/api', meRoutes);
app.use('/api', pantryRoutes);
app.use('/api', logRoutes);

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error: status >= 500 ? 'Something went wrong on the server.' : err.message,
  });
});

export default app;
