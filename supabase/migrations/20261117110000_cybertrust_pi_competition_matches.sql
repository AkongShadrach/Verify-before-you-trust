create table if not exists public.cybertrust_pi_competition_matches (
 id uuid primary key default gen_random_uuid(),
 invitation_id uuid not null unique references public.cybertrust_pi_competition_invitations(id) on delete cascade,
 player_one_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
 player_two_pi_uid text not null references public.cybertrust_pi_profiles(pi_uid) on delete cascade,
 status text not null default 'preparing' check(status in ('preparing','countdown','active','completed','cancelled')),
 player_one_ready boolean not null default false,
 player_two_ready boolean not null default false,
 player_one_ready_at timestamptz,
 player_two_ready_at timestamptz,
 countdown_started_at timestamptz,
 starts_at timestamptz,
 ends_at timestamptz,
 duration_seconds integer not null default 3600 check(duration_seconds between 300 and 604800),
 created_at timestamptz not null default now(),
 completed_at timestamptz,
 constraint cybertrust_pi_match_distinct_players check(player_one_pi_uid <> player_two_pi_uid)
);
create index if not exists cybertrust_pi_match_player_one_idx on public.cybertrust_pi_competition_matches(player_one_pi_uid,status,created_at desc);
create index if not exists cybertrust_pi_match_player_two_idx on public.cybertrust_pi_competition_matches(player_two_pi_uid,status,created_at desc);
alter table public.cybertrust_pi_competition_matches enable row level security;
revoke all on public.cybertrust_pi_competition_matches from anon,authenticated;
grant select,insert,update,delete on public.cybertrust_pi_competition_matches to service_role;
create or replace function public.cybertrust_pi_create_match_after_accept()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
 if new.status='accepted' and old.status='pending' then
  insert into public.cybertrust_pi_competition_matches(invitation_id,player_one_pi_uid,player_two_pi_uid)
  values(new.id,new.inviter_pi_uid,new.invitee_pi_uid)
  on conflict(invitation_id) do nothing;
 end if;
 return new;
end; $$;
drop trigger if exists cybertrust_pi_invitation_accept_creates_match on public.cybertrust_pi_competition_invitations;
create trigger cybertrust_pi_invitation_accept_creates_match after update of status on public.cybertrust_pi_competition_invitations
for each row execute function public.cybertrust_pi_create_match_after_accept();
revoke all on function public.cybertrust_pi_create_match_after_accept() from public,anon,authenticated;
