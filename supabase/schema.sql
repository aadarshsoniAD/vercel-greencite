-- =====================================================================
-- GreenBite database schema (run this once in Supabase → SQL Editor)
-- Safe to re-run: every statement uses IF NOT EXISTS / OR REPLACE.
-- =====================================================================

-- 1) One profile row per user (goals + calculated daily targets)
create table if not exists public.profiles (
  id             uuid primary key references auth.users(id) on delete cascade,
  name           text    not null default '',
  email          text,
  weight         integer not null default 70,
  goal           text    not null default 'muscle'
                 check (goal in ('muscle', 'maintain', 'fatloss')),
  activity       numeric(3,2) not null default 1.45,
  protein_per_kg numeric(2,1) not null default 1.3,
  region         text    not null default 'north'
                 check (region in ('north', 'south', 'west', 'maharashtrian')),
  target_protein integer not null default 96,
  target_kcal    integer not null default 2150,
  target_carbs   integer not null default 245,
  target_fats    integer not null default 62,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- 2) Which ingredients the user has in their kitchen
create table if not exists public.pantry_items (
  user_id       uuid not null references auth.users(id) on delete cascade,
  ingredient_id text not null,
  primary key (user_id, ingredient_id)
);

-- 3) Every food item the user logs
create table if not exists public.meal_items (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  log_date   date not null,
  slot       text not null
             check (slot in ('Breakfast', 'Lunch', 'Evening Snack', 'Dinner')),
  name       text not null,
  portion    text not null default '',
  protein    numeric(7,1) not null default 0,
  kcal       integer      not null default 0,
  carbs      numeric(7,1) not null default 0,
  fats       numeric(7,1) not null default 0,
  created_at timestamptz  not null default now()
);

create index if not exists meal_items_user_date_idx
  on public.meal_items (user_id, log_date);

-- 4) Security: turn on Row Level Security.
--    The Express server uses the service-role key (bypasses RLS) and always
--    filters by the logged-in user. These policies are an extra safety net so
--    nobody can read another user's rows even with the public anon key.
alter table public.profiles     enable row level security;
alter table public.pantry_items enable row level security;
alter table public.meal_items   enable row level security;

drop policy if exists "own profile"  on public.profiles;
drop policy if exists "own pantry"   on public.pantry_items;
drop policy if exists "own meals"    on public.meal_items;

create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own pantry" on public.pantry_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own meals" on public.meal_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 5) When someone signs up, automatically create their profile and a
--    starter pantry (8 common Indian staples).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data->>'name', ''), split_part(coalesce(new.email, 'friend'), '@', 1))
  )
  on conflict (id) do nothing;

  insert into public.pantry_items (user_id, ingredient_id)
  select new.id, x
  from unnest(array[
    'soya-chunks', 'masoor-dal', 'green-moong-dal', 'rajma',
    'besan', 'toor-dal', 'low-fat-paneer', 'green-peas'
  ]) as x
  on conflict do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
