-- CyberTrust Pioneer community-to-community connection workflow.
-- Direct competition invitations remain independent of connection status.
create table if not exists public.cybertrust_pi_competition_community_connections (
  id uuid primary key default gen_random_uuid(),
  community_a_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  community_b_id uuid not null references public.cybertrust_pi_competition_communities(id) on delete cascade,
  requested_by_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  status text not null default 'pending' check (status in ('pending','approved','declined','removed')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  constraint cybertrust_pi_community_connection_distinct check (community_a_id <> community_b_id)
);
create unique index if not exists cybertrust_pi_community_connection_pair_unique
  on public.cybertrust_pi_competition_community_connections(least(community_a_id,community_b_id),greatest(community_a_id,community_b_id))
  where status in ('pending','approved');
create index if not exists cybertrust_pi_community_connections_a_idx
  on public.cybertrust_pi_competition_community_connections(community_a_id,status,created_at desc);
create index if not exists cybertrust_pi_community_connections_b_idx
  on public.cybertrust_pi_competition_community_connections(community_b_id,status,created_at desc);
alter table public.cybertrust_pi_competition_community_connections enable row level security;
revoke all on public.cybertrust_pi_competition_community_connections from anon,authenticated;
grant select,insert,update,delete on public.cybertrust_pi_competition_community_connections to service_role;
comment on table public.cybertrust_pi_competition_community_connections is
  'Approved CyberTrust Pioneer community relationships. These do not gate direct competition invitations.';
