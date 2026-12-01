-- CybaKong public learner foundation.
-- Public learners use Supabase Auth UUIDs. This is deliberately separate from
-- the legacy Pi UID tables so the Pi application and its progress remain intact.
-- All progress/reward writes are server-authoritative; browser users can read
-- only their own records.

create table if not exists public.cybakong_public_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  total_xp integer not null default 0 check (total_xp >= 0),
  current_level integer not null default 1 check (current_level >= 1),
  lessons_started integer not null default 0 check (lessons_started >= 0),
  lessons_completed integer not null default 0 check (lessons_completed >= 0),
  simulations_started integer not null default 0 check (simulations_started >= 0),
  simulations_completed integer not null default 0 check (simulations_completed >= 0),
  assessments_completed integer not null default 0 check (assessments_completed >= 0),
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  last_activity_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybakong_public_progress_streak_check
    check (longest_streak >= current_streak)
);

create table if not exists public.cybakong_public_xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source_type text not null check (source_type in (
    'lesson','simulation','assessment','challenge','achievement','admin_adjustment'
  )),
  source_id text not null,
  xp_delta integer not null check (xp_delta <> 0),
  idempotency_key text not null unique,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists cybakong_public_xp_events_user_created_idx
  on public.cybakong_public_xp_events(user_id, created_at desc);

create table if not exists public.cybakong_public_lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  module_slug text not null,
  status text not null default 'not_started'
    check (status in ('not_started','in_progress','completed')),
  started_at timestamptz,
  completed_at timestamptz,
  xp_awarded integer not null default 0 check (xp_awarded >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id),
  constraint cybakong_public_lesson_dates_check check (
    (status = 'not_started' and started_at is null and completed_at is null)
    or
    (status = 'in_progress' and started_at is not null and completed_at is null)
    or
    (status = 'completed' and started_at is not null and completed_at is not null)
  )
);

create index if not exists cybakong_public_lesson_progress_user_status_idx
  on public.cybakong_public_lesson_progress(user_id, status, updated_at desc);

create table if not exists public.cybakong_public_simulation_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  scenario_id text not null,
  scenario_category text not null,
  status text not null default 'in_progress'
    check (status in ('in_progress','completed','abandoned')),
  score integer check (score between 0 and 100),
  xp_awarded integer not null default 0 check (xp_awarded >= 0),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cybakong_public_simulation_completion_check check (
    (status = 'completed' and completed_at is not null)
    or
    (status <> 'completed' and completed_at is null)
  )
);

create index if not exists cybakong_public_simulation_attempts_user_idx
  on public.cybakong_public_simulation_attempts(user_id, created_at desc);
create index if not exists cybakong_public_simulation_attempts_scenario_idx
  on public.cybakong_public_simulation_attempts(user_id, scenario_id, status);

create table if not exists public.cybakong_public_achievement_catalog (
  achievement_key text primary key,
  title text not null,
  description text not null,
  category text not null,
  icon_key text,
  xp_reward integer not null default 0 check (xp_reward >= 0),
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.cybakong_public_achievements (
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_key text not null references public.cybakong_public_achievement_catalog(achievement_key),
  earned_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb,
  primary key (user_id, achievement_key)
);

create index if not exists cybakong_public_achievements_user_earned_idx
  on public.cybakong_public_achievements(user_id, earned_at desc);

-- Provision a zeroed learner record whenever Supabase Auth creates an account.
create or replace function public.handle_new_cybakong_public_learner()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  insert into public.cybakong_public_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$function$;

drop trigger if exists on_auth_user_created_cybakong_public_progress on auth.users;
create trigger on_auth_user_created_cybakong_public_progress
after insert on auth.users
for each row execute function public.handle_new_cybakong_public_learner();

-- Backfill accounts created before this migration.
insert into public.cybakong_public_progress (user_id)
select id from auth.users
on conflict (user_id) do nothing;

-- Read access is limited to the authenticated owner. Mutations are performed
-- through trusted server routes using the service role, never client writes.
alter table public.cybakong_public_progress enable row level security;
alter table public.cybakong_public_xp_events enable row level security;
alter table public.cybakong_public_lesson_progress enable row level security;
alter table public.cybakong_public_simulation_attempts enable row level security;
alter table public.cybakong_public_achievement_catalog enable row level security;
alter table public.cybakong_public_achievements enable row level security;

revoke all on public.cybakong_public_progress from anon, authenticated;
revoke all on public.cybakong_public_xp_events from anon, authenticated;
revoke all on public.cybakong_public_lesson_progress from anon, authenticated;
revoke all on public.cybakong_public_simulation_attempts from anon, authenticated;
revoke all on public.cybakong_public_achievement_catalog from anon, authenticated;
revoke all on public.cybakong_public_achievements from anon, authenticated;

grant select on public.cybakong_public_progress to authenticated;
grant select on public.cybakong_public_xp_events to authenticated;
grant select on public.cybakong_public_lesson_progress to authenticated;
grant select on public.cybakong_public_simulation_attempts to authenticated;
grant select on public.cybakong_public_achievement_catalog to authenticated;
grant select on public.cybakong_public_achievements to authenticated;

grant all on public.cybakong_public_progress to service_role;
grant all on public.cybakong_public_xp_events to service_role;
grant all on public.cybakong_public_lesson_progress to service_role;
grant all on public.cybakong_public_simulation_attempts to service_role;
grant all on public.cybakong_public_achievement_catalog to service_role;
grant all on public.cybakong_public_achievements to service_role;

drop policy if exists "learners read own CybaKong public progress" on public.cybakong_public_progress;
create policy "learners read own CybaKong public progress"
  on public.cybakong_public_progress for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "learners read own CybaKong XP events" on public.cybakong_public_xp_events;
create policy "learners read own CybaKong XP events"
  on public.cybakong_public_xp_events for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "learners read own CybaKong lesson progress" on public.cybakong_public_lesson_progress;
create policy "learners read own CybaKong lesson progress"
  on public.cybakong_public_lesson_progress for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "learners read own CybaKong simulation attempts" on public.cybakong_public_simulation_attempts;
create policy "learners read own CybaKong simulation attempts"
  on public.cybakong_public_simulation_attempts for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "authenticated users read active CybaKong achievements" on public.cybakong_public_achievement_catalog;
create policy "authenticated users read active CybaKong achievements"
  on public.cybakong_public_achievement_catalog for select to authenticated
  using (is_active = true);

drop policy if exists "learners read own CybaKong earned achievements" on public.cybakong_public_achievements;
create policy "learners read own CybaKong earned achievements"
  on public.cybakong_public_achievements for select to authenticated
  using (user_id = (select auth.uid()));

comment on table public.cybakong_public_progress is
  'Aggregate learner progress for non-Pi CybaKong accounts. Updated only by trusted server operations.';
comment on table public.cybakong_public_xp_events is
  'Immutable-by-client XP event ledger with idempotency keys for public CybaKong learners.';
comment on table public.cybakong_public_lesson_progress is
  'Per-learner lesson completion state for the public CybaKong application.';
comment on table public.cybakong_public_simulation_attempts is
  'Server-scored simulation attempts for public CybaKong learners.';
comment on table public.cybakong_public_achievement_catalog is
  'Achievement definitions available to public CybaKong learners.';
comment on table public.cybakong_public_achievements is
  'Achievement awards earned by public CybaKong learners.';
