-- Supabase schema for Games Day Event Management Web App

-- 1️⃣ players table
create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone_number text not null,
  ticket_number text unique not null,
  created_at timestamp with time zone not null default now()
);

-- 2️⃣ games table
create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  game_name text not null,
  created_at timestamp with time zone not null default now()
);

-- 3️⃣ game_scores table
create table if not exists public.game_scores (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.players(id) on delete cascade,
  game_id uuid not null references public.games(id) on delete cascade,
  points integer not null,
  created_at timestamp with time zone not null default now(),
  constraint game_scores_positive_points check (points >= 0),
  constraint game_scores_unique_per_game unique (player_id, game_id)
);

-- Helpful indexes
create index if not exists idx_game_scores_player_id on public.game_scores(player_id);
create index if not exists idx_game_scores_game_id on public.game_scores(game_id);

-- Helper function to compute dynamic rankings
-- Returns one row per player with total points and games count.
create or replace function public.get_player_rankings()
returns table (
  player_id uuid,
  full_name text,
  phone_number text,
  ticket_number text,
  total_points integer,
  games_count integer
)
language sql
security definer
as $$
  select
    p.id as player_id,
    p.full_name,
    p.phone_number,
    p.ticket_number,
    coalesce(sum(gs.points), 0)::integer as total_points,
    coalesce(count(distinct gs.game_id), 0)::integer as games_count
  from public.players p
  left join public.game_scores gs
    on gs.player_id = p.id
  group by p.id, p.full_name, p.phone_number, p.ticket_number
  order by total_points desc, games_count desc, p.created_at asc;
$$;

-- ============================================
-- 🔒 ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================
-- These policies allow public (anon) access for the live event.
-- No authentication required.

-- Enable RLS on all tables
alter table public.players enable row level security;
alter table public.games enable row level security;
alter table public.game_scores enable row level security;

-- ============================================
-- players table policies
-- ============================================
-- Allow anyone to insert new players (registration)
create policy "Allow public insert on players"
  on public.players
  for insert
  to anon, authenticated
  with check (true);

-- Allow anyone to read all players (for judges to look up by ID)
create policy "Allow public select on players"
  on public.players
  for select
  to anon, authenticated
  using (true);

-- Allow anyone to delete players (admin function)
create policy "Allow public delete on players"
  on public.players
  for delete
  to anon, authenticated
  using (true);

-- ============================================
-- games table policies
-- ============================================
-- Allow anyone to insert new games (admin function)
create policy "Allow public insert on games"
  on public.games
  for insert
  to anon, authenticated
  with check (true);

-- Allow anyone to read all games (for judges dropdown)
create policy "Allow public select on games"
  on public.games
  for select
  to anon, authenticated
  using (true);

-- Allow anyone to delete games (admin function)
create policy "Allow public delete on games"
  on public.games
  for delete
  to anon, authenticated
  using (true);

-- ============================================
-- game_scores table policies
-- ============================================
-- Allow anyone to insert scores (judges scoring)
create policy "Allow public insert on game_scores"
  on public.game_scores
  for insert
  to anon, authenticated
  with check (true);

-- Allow anyone to read all scores (for rankings)
create policy "Allow public select on game_scores"
  on public.game_scores
  for select
  to anon, authenticated
  using (true);

-- Allow anyone to delete scores (admin function, cascades from players anyway)
create policy "Allow public delete on game_scores"
  on public.game_scores
  for delete
  to anon, authenticated
  using (true);


