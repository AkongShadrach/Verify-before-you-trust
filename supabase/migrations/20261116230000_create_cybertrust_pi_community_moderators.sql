-- Explicit server-managed moderator membership for CyberTrust Pioneer Community.
-- Populate this table only through trusted database administration.
create table if not exists public.cybertrust_pi_community_moderators (
  pi_uid text primary key references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  granted_at timestamptz not null default now(),
  granted_by text,
  is_active boolean not null default true
);

alter table public.cybertrust_pi_community_moderators enable row level security;
revoke all on public.cybertrust_pi_community_moderators from anon, authenticated;
grant select on public.cybertrust_pi_community_moderators to service_role;

comment on table public.cybertrust_pi_community_moderators is
  'Explicitly provisioned CyberTrust Pioneer Community moderators. Manage membership through trusted database administration only.';
