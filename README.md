# 🌿 GreenBite

Indian **vegetarian protein & nutrition tracker** — React + Vite frontend, Express API as a Vercel serverless function, Supabase for auth + database. **One project, one Vercel deploy.**

## 📁 Structure

```
├── api/
│   ├── index.js        ← Express app (Vercel serverless function at /api/*)
│   └── _lib/           ← routes, auth middleware, Supabase admin client
├── src/                ← React app
├── public/
├── supabase/schema.sql ← run once in Supabase
├── vercel.json         ← routes /api/* to the function, SPA fallback for the rest
└── package.json
```

## 🚀 Deploy on Vercel

1. **Supabase**: create a project, open *SQL Editor*, paste `supabase/schema.sql`, run it.
   (Optional for testing: Authentication → Providers → Email → turn off "Confirm email".)
2. Push this folder to a **GitHub** repo.
3. On <https://vercel.com> → **Add New → Project** → import the repo. Leave Root Directory as the repo root; Vercel detects **Vite** automatically.
4. Add **Environment Variables**:

   | Key | Value |
   | --- | --- |
   | `VITE_SUPABASE_URL` | Supabase Project URL |
   | `VITE_SUPABASE_ANON_KEY` | Supabase **anon public** key |
   | `SUPABASE_URL` | Supabase Project URL |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase **service_role** key (secret) |

5. Click **Deploy**.
6. In Supabase → Authentication → URL Configuration, set **Site URL** to your Vercel URL (and add it to Redirect URLs).

No `VITE_API_URL` needed: the frontend calls `/api` on the same domain, so there is no CORS or separate backend.

## 💻 Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm i -g vercel
vercel dev                   # runs frontend + /api together on http://localhost:3000
```
(`npm run dev` runs only the frontend.)

## API

| Method | URL | What it does |
| --- | --- | --- |
| GET | `/api/health` | alive check |
| GET | `/api/me` | profile + targets + pantry |
| PUT | `/api/profile` | save goal setup |
| PUT | `/api/pantry/:ingredientId` | add/remove pantry item |
| GET | `/api/logs?from=&to=` | logged foods in range |
| POST | `/api/logs` | log foods |
| DELETE | `/api/logs/:id` | delete a logged food |

See `docs/DESIGN.md` for the design system.
