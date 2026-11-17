-- Pi-native team competition foundation for CyberTrust.
-- Uses verified Pi UIDs throughout; does not mix Supabase Auth UUIDs.
create table if not exists public.cybertrust_pi_competition_communities (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 3 and 80),
  description text not null default '' check (char_length(description) <= 500),
  community_type text not null check (community_type in ('school','organization','group')),
  created_by_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  join_code text not null unique,
  created_at timestamptz not null default now()
);
create unique index if not exists cybertrust_pi_competition_communities_name_unique on public.cybertrust_pi_competition_communities (lower(trim(name)));
create table if not exists public.cybertrust_pi_competition_community_members (
  community_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  role text not null default 'member' check (role in ('owner','admin','member')),
  joined_at timestamptz not null default now(),
  primary key (community_id, pi_uid)
);
create index if not exists cybertrust_pi_competition_members_uid_idx on public.cybertrust_pi_competition_community_members(pi_uid, joined_at desc);
create table if not exists public.cybertrust_pi_competition_community_events (
  id uuid primary key default gen_random_uuid(),
  community_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 3 and 100),
  description text not null default '' check (char_length(description) <= 1000),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled','active','completed','cancelled')),
  created_by_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at)
);
create index if not exists cybertrust_pi_community_events_idx on public.cybertrust_pi_competition_community_events(community_id, starts_at desc);
create table if not exists public.cybertrust_pi_competition_community_event_players (
  event_id uuid not null references public.cybertrust_pi_competition_community_events(id) on delete cascade,
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  baseline_xp bigint not null default 0 check (baseline_xp >= 0),
  joined_at timestamptz not null default now(),
  primary key (event_id, pi_uid)
);
create index if not exists cybertrust_pi_community_event_players_uid_idx on public.cybertrust_pi_competition_community_event_players(pi_uid, event_id);
create table if not exists public.cybertrust_pi_intercommunity_competitions (
  id uuid primary key default gen_random_uuid(),
  community_a_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  community_b_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  proposed_by_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid),
  title text not null check (char_length(trim(title)) between 3 and 100),
  description text not null default '' check (char_length(description) <= 1000),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','accepted','declined','cancelled')),
  created_at timestamptz not null default now(),
  responded_by_pi_uid text references public.cybertrust_pi_profiles(pi_uid),
  responded_at timestamptz,
  check (community_a_id <> community_b_id),
  check (ends_at > starts_at)
);
create index if not exists cybertrust_pi_intercommunity_a_idx on public.cybertrust_pi_intercommunity_competitions(community_a_id,status,starts_at);
create index if not exists cybertrust_pi_intercommunity_b_idx on public.cybertrust_pi_intercommunity_competitions(community_b_id,status,starts_at);
create table if not exists public.cybertrust_pi_intercommunity_competition_players (
  competition_id uuid not null references public.cybertrust_pi_intercommunity_competitions(id) on delete cascade,
  community_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  baseline_xp bigint not null default 0 check (baseline_xp >= 0),
  joined_at timestamptz not null default now(),
  primary key (competition_id, pi_uid)
);
create index if not exists cybertrust_pi_intercommunity_players_uid_idx on public.cybertrust_pi_intercommunity_competition_players(pi_uid,competition_id);
alter table public.cybertrust_pi_competition_communities enable row level security;
alter table public.cybertrust_pi_competition_community_members enable row level security;
alter table public.cybertrust_pi_competition_community_events enable row level security;
alter table public.cybertrust_pi_competition_community_event_players enable row level security;
alter table public.cybertrust_pi_intercommunity_competitions enable row level security;
alter table public.cybertrust_pi_intercommunity_competition_players enable row level security;
revoke all on public.cybertrust_pi_competition_communities from anon, authenticated;
revoke all on public.cybertrust_pi_competition_community_members from anon, authenticated;
revoke all on public.cybertrust_pi_competition_community_events from anon, authenticated;
revoke all on public.cybertrust_pi_competition_community_event_players from anon, authenticated;
revoke all on public.cybertrust_pi_intercommunity_competitions from anon, authenticated;
revoke all on public.cybertrust_pi_intercommunity_competition_players from anon, authenticated;
grant select, insert, update, delete on public.cybertrust_pi_competition_communities to service_role;
grant select, insert, update, delete on public.cybertrust_pi_competition_community_members to service_role;
grant select, insert, update, delete on public.cybertrust_pi_competition_community_events to service_role;
grant select, insert, update, delete on public.cybertrust_pi_competition_community_event_players to service_role;
grant select, insert, update, delete on public.cybertrust_pi_intercommunity_competitions to service_role;
grant select, insert, update, delete on public.cybertrust_pi_intercommunity_competition_players to service_role;