create table if not exists public.cybertrust_pi_competition_invitations (
  id uuid primary key default gen_random_uuid(),
  inviter_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  invitee_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted','declined','cancelled')),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  constraint cybertrust_pi_competition_invitation_not_self check (inviter_pi_uid <> invitee_pi_uid)
);
create index if not exists cybertrust_pi_comp_invite_inviter_idx on public.cybertrust_pi_competition_invitations(inviter_pi_uid, created_at desc);
create index if not exists cybertrust_pi_comp_invite_invitee_idx on public.cybertrust_pi_competition_invitations(invitee_pi_uid, created_at desc);
create unique index if not exists cybertrust_pi_comp_invite_pending_pair_idx
  on public.cybertrust_pi_competition_invitations(least(inviter_pi_uid, invitee_pi_uid), greatest(inviter_pi_uid, invitee_pi_uid))
  where status = 'pending';
alter table public.cybertrust_pi_competition_invitations enable row level security;
revoke all on public.cybertrust_pi_competition_invitations from anon, authenticated;
grant select, insert, update, delete on public.cybertrust_pi_competition_invitations to service_role;
