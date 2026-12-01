# Master prompt — build GreenBite from scratch

Copy everything below the line into an AI coding assistant (Claude, ChatGPT, Cursor…) to recreate this project.
Tip: for best results, paste it once, then ask the AI to build **one section at a time** (database → server → client shell → each page).

---

## Role
You are a senior full-stack developer. Build a complete, working web app called **GreenBite**. Keep the code **simple and beginner-friendly**: small files, clear names, short comments, no over-engineering (no Redux, no ORM, no microservices, no heavy libraries).

## Product
GreenBite is a personalized **Indian vegetarian protein & nutrition tracker**. It turns everyday Indian household staples (moong dal, paneer, besan, soya chunks, rajma, kala chana, curd, millets) into a daily nutrition tracker and recipe guide. Voice: warm, encouraging, practical. Portions use *katori, roti, phulka, bowl, glass* together with exact grams/calories.

## Tech stack (fixed)
- **Frontend:** React 18 + TypeScript + Vite + React Router + Tailwind CSS (+ `@tailwindcss/forms`) + `lucide-react` icons. Deployed on **Vercel**.
- **Backend:** Node.js + Express 4 (ES modules), `cors`, `dotenv`. Deployed on **Render**.
- **Auth + Database:** **Supabase** (email/password auth, Postgres). Use `@supabase/supabase-js`.
- No MongoDB. No localStorage for user data (only Supabase).

## Architecture
- The browser logs in/out **directly with Supabase Auth** (anon key).
- For app data the browser calls the **Express API** with `Authorization: Bearer <supabase access token>`.
- The API verifies the token with `supabase.auth.getUser(token)`, then reads/writes Postgres using the **service-role key**, **always filtering by the logged-in user's id**.
- Enable Row Level Security on all tables with "own rows only" policies as a safety net.
- Repo layout: `client/`, `server/`, `supabase/schema.sql`, `README.md`.

## Database (Supabase / Postgres)
1. `profiles` — `id` (uuid, = auth.users.id), `name`, `email`, `weight` (int, default 70), `goal` (`muscle|maintain|fatloss`), `activity` (1.25 | 1.45 | 1.65), `protein_per_kg` (0.9 | 1.3 | 1.6), `region` (`north|south|west|maharashtrian`), `target_protein`, `target_kcal`, `target_carbs`, `target_fats` (defaults 96 / 2150 / 245 / 62), timestamps.
2. `pantry_items` — `user_id`, `ingredient_id` (text), primary key on both.
3. `meal_items` — `id` (uuid), `user_id`, `log_date` (date), `slot` (`Breakfast|Lunch|Evening Snack|Dinner`), `name`, `portion`, `protein`, `kcal`, `carbs`, `fats`, `created_at`; index on `(user_id, log_date)`.
4. A trigger on `auth.users` insert that creates the profile row (name from sign-up metadata) and a starter pantry of 8 staples (soya-chunks, masoor-dal, green-moong-dal, rajma, besan, toor-dal, low-fat-paneer, green-peas).
Provide the whole thing as one re-runnable `schema.sql`.

## Daily target formula (used on client for live preview AND on server when saving)
```
bmr     = 22 * weight + 150
kcal    = round((bmr * activity + goalOffset) / 10) * 10     // offsets: muscle +250, maintain 0, fatloss −350
protein = round(weight * proteinPerKg)
fats    = round(kcal * 0.28 / 9)
carbs   = max(80, round((kcal − protein*4 − fats*9) / 4))
```
Per-meal split: Breakfast 25%, Lunch 35%, Evening Snack 15%, Dinner 25%.

## API (Express, JSON)
| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | no | health check |
| GET | `/api/me` | yes | profile + targets + pantry ids (create profile if missing) |
| PUT | `/api/profile` | yes | validate goal-setup input, recalculate targets, save |
| PUT | `/api/pantry/:ingredientId` | yes | body `{inKitchen: boolean}` |
| GET | `/api/logs?from=YYYY-MM-DD&to=YYYY-MM-DD` | yes | my foods in date range (max 62 days) |
| POST | `/api/logs` | yes | body `{logDate, slot, items:[{name,portion,protein,kcal,carbs,fats}]}` (max 20 items) |
| DELETE | `/api/logs/:id` | yes | delete my item |
Validate every input, return `{error: "message"}` with proper status codes, add a central error handler, and restrict CORS to `CLIENT_URL` (comma-separated list). Read `PORT` from env.

## Pages & features (React Router)
Public: `/` Home, `/login`, `/signup`. Private (redirect to `/login` if logged out): `/goal-setup`, `/nutrition-log`, `/ai-logger`, `/recipes`, `/recipes/:slug`, `/ingredients`, `/weekly-progress`.

1. **Home** — hero ("Hit your daily vegetarian protein with food already in your kitchen."), interactive plan preview (goal tabs: Muscle & Strength / Fat Loss & Tone / Balanced Family × region tabs North / South / Gujarati & Jain with 4 sample meals + macro bars), kitchen-staples checklist, 3 featured recipes, sign-up banner whose form passes name/email to `/signup`, footer.
2. **Sign up / Log in** — one `AuthPage` component with a `mode` prop. Sign-up asks name, email, password (≥ 6 chars), then goes to Goal Setup. Handle "confirm email required" with a friendly message. Show errors inline.
3. **Goal Setup** — weight slider (40–120 kg), goal (3), activity (3), protein per kg (3), region (4 incl. Maharashtrian). Live-calculated daily macros and four meal cards with suggested Indian dishes linking to recipes. "Save plan" → `PUT /api/profile` → `/nutrition-log`.
4. **Daily Nutrition Log** — Today / Yesterday switch (real dates), 4 KPI cards (protein, calories, carbs, fats) with progress bars vs targets, protein-gap message, 4 meal sections with items and delete buttons, empty-state text per meal, quick-add staples (+15g soya, +10g curd, +8g chana, +4g chaas) that save to Evening Snack.
5. **AI Thali Logger (demo)** — Photo mode (sample detected dishes) and Voice/Text mode (textarea + keyword-based estimator with sample prompts). Each detected dish has portion multipliers (0.5×, 1×, 1.5×, 2×); meal-slot dropdown; "Log to Today" saves via API and shows confirmation. Clearly mark it as a demo (no real AI).
6. **Recipes** — 15 Indian veg recipes, search, quick filters (All / High protein / Under 20 min / Pantry match), cuisine pills, cards with image, macros and time.
7. **Recipe Details** — image, description, portion scaling (0.5×–2×) that scales macros and ingredient quantities, ingredients with "In kitchen / Need" labels, numbered steps, "Log to Today's Dinner" button, protein-gap hint.
8. **Ingredients Library** — 24 staples (protein/kcal/carbs/fats per serving), search + category chips (Dals & Legumes, Dairy & Paneer, Soy & High-Protein, Grains & Millets, Nuts & Seeds), "Add to kitchen" toggle saved per user, counter "N in kitchen".
9. **Weekly Insights** — this week / last week switch, KPI cards (avg protein, goal days hit = within 5 g of target, avg calories, top source), 7-day bar chart built with plain divs (green = hit, saffron = below), top-5 protein sources, a generated tip. **All numbers computed from the user's real logs.**

## UX rules
- Responsive: desktop header nav; mobile bottom tab bar (Log, Pantry, Recipes, AI Scan, Insights).
- Loading and error states everywhere; a dismissible error banner under the header for failed API calls; optimistic updates for pantry toggle and delete (undo on failure).
- Keyboard-accessible, visible focus rings, `aria-pressed` on toggle chips, `prefers-reduced-motion` respected.
- Numbers use tabular figures.

## Design system (must match exactly)
- Light theme. Page `#F8FAF5`, cards `#FFFFFF` with `1px` border `#C0C9BF`, section bands `#F2F4EF`. No heavy shadows — depth comes from tonal layers + hairline borders.
- Primary deep curry-leaf green `#004626` (hover `#1F5E3B`, mint text `#95D5A9`); secondary roasted saffron `#934B00`; accent `#C86D18`; error `#BA1A1A`; soft pills `#DCE5DB`; text `#191C19` / `#404942`.
- Fonts: **Crimson Pro** (headlines/brand, 600–700), **Lato** (body/labels), **Source Code Pro** (numbers).
- Radii: inputs 12px, cards 16px, hero/banners 24px, buttons/chips/progress bars fully rounded.
- Spacing: 8px rhythm, desktop container 1200px, 24px page margin, 12-column grid on desktop.
- Motion: 120ms ease-out for hover/active; 220ms for panel transitions.
- Sentence-case headings and action-oriented buttons ("Create my personalized plan").
- Configure all tokens in `tailwind.config.ts`; build reusable `Button`, `Card`, `Chip`, `InputField`, `MacroProgressBar`, `BrandLogo` components.

## Deployment requirements
- `client/vercel.json` rewrite so React Router routes work on refresh.
- `server/package.json` with `start` (`node src/index.js`) and `dev` (`node --watch src/index.js`); `engines.node >= 18.18`.
- `.env.example` in both `client/` and `server/`; `.gitignore` for `.env` and `node_modules`.
- README with step-by-step: create Supabase project → run schema → run locally → deploy API on Render (root dir `server`) → deploy client on Vercel (root dir `client`) → set `CLIENT_URL` and Supabase Site URL → troubleshooting table.

## Acceptance checklist
- [ ] A new user can sign up, set goals, log a meal, refresh, and still see it.
- [ ] Logging out and in as another user shows different data.
- [ ] Pantry toggles persist per user.
- [ ] Weekly Insights change when meals are logged.
- [ ] Calling the API without a token returns 401.
- [ ] `npm run build` succeeds in `client/`; the server starts with only the env vars listed.
- [ ] The UI looks identical to the design system above on mobile and desktop.
