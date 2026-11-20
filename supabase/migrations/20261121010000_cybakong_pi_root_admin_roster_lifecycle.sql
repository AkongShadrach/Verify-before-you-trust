-- Root Admin roster lifecycle support for Pi inter-community competitions.
-- This migration is additive: existing competition and player rows are preserved.
-- Only the server-side service role can access these operational tables.

create table if not exists public.cybertrust_pi_intercommunity_roster_state (
  competition_id uuid not null references public.cybertrust_pi_intercommunity_competitions(id) on delete cascade,
  community_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  roster_status text not null default 'roster_open'
    check (roster_status in ('roster_open', 'submitted', 'finalized')),
  roster_version integer not null default 1 check (roster_version > 0),
  submitted_by_pi_uid text references public.cybertrust_pi_profiles(pi_uid),
  submitted_at timestamptz,
  finalized_by_pi_uid text references public.cybertrust_pi_profiles(pi_uid),
  finalized_at timestamptz,
  reopened_by_pi_uid text references public.cybertrust_pi_profiles(pi_uid),
  reopened_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (competition_id, community_id)
);

create index if not exists cybertrust_pi_intercommunity_roster_state_status_idx
  on public.cybertrust_pi_intercommunity_roster_state(competition_id, roster_status);

-- One record per selected player. The row is retained when a player becomes
-- unavailable so the replacement history remains traceable.
create table if not exists public.cybertrust_pi_intercommunity_player_status (
  competition_id uuid not null,
  pi_uid text not null,
  community_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  availability_status text not null default 'available'
    check (availability_status in ('available', 'unavailable')),
  confirmation_status text not null default 'pending'
    check (confirmation_status in ('pending', 'confirmed', 'declined')),
  unavailable_at timestamptz,
  unavailable_reason text check (unavailable_reason is null or char_length(unavailable_reason) <= 500),
  replacement_for_pi_uid text,
  selected_by_root_admin_pi_uid text references public.cybertrust_pi_profiles(pi_uid),
  selected_at timestamptz,
  confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (competition_id, pi_uid),
  constraint cybertrust_pi_intercommunity_player_status_player_fk
    foreign key (competition_id, pi_uid)
    references public.cybertrust_pi_intercommunity_competition_players(competition_id, pi_uid)
    on delete cascade,
  constraint cybertrust_pi_intercommunity_player_status_replacement_fk
    foreign key (competition_id, replacement_for_pi_uid)
    references public.cybertrust_pi_intercommunity_competition_players(competition_id, pi_uid)
    on delete set null
);

create index if not exists cybertrust_pi_intercommunity_player_status_team_idx
  on public.cybertrust_pi_intercommunity_player_status(competition_id, community_id, availability_status, confirmation_status);

-- Append-only record of global Root Admin competition operations.
create table if not exists public.cybertrust_pi_intercommunity_admin_audit (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid not null references public.cybertrust_pi_intercommunity_competitions(id) on delete cascade,
  community_id uuid references public.cybertrust_pi_competition_communities(id) on delete set null,
  actor_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid),
  action text not null check (action in (
    'participant_marked_unavailable',
    'roster_reopened',
    'replacement_selected',
    'replacement_confirmed',
    'replacement_declined',
    'roster_submitted',
    'roster_finalized'
  )),
  subject_pi_uid text references public.cybertrust_pi_profiles(pi_uid),
  replacement_pi_uid text references public.cybertrust_pi_profiles(pi_uid),
  roster_version integer,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists cybertrust_pi_intercommunity_admin_audit_competition_idx
  on public.cybertrust_pi_intercommunity_admin_audit(competition_id, created_at desc);
create index if not exists cybertrust_pi_intercommunity_admin_audit_actor_idx
  on public.cybertrust_pi_intercommunity_admin_audit(actor_pi_uid, created_at desc);

alter table public.cybertrust_pi_intercommunity_roster_state enable row level security;
alter table public.cybertrust_pi_intercommunity_player_status enable row level security;
alter table public.cybertrust_pi_intercommunity_admin_audit enable row level security;

revoke all on public.cybertrust_pi_intercommunity_roster_state from anon, authenticated;
revoke all on public.cybertrust_pi_intercommunity_player_status from anon, authenticated;
revoke all on public.cybertrust_pi_intercommunity_admin_audit from anon, authenticated;

grant select, insert, update, delete on public.cybertrust_pi_intercommunity_roster_state to service_role;
grant select, insert, update, delete on public.cybertrust_pi_intercommunity_player_status to service_role;
grant select, insert on public.cybertrust_pi_intercommunity_admin_audit to service_role;
