-- Accepted invitations become seven-day head-to-head competitions.
create table if not exists public.competition_matches (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null unique references public.competition_invitations(id) on delete cascade,
  player_one_id uuid not null references auth.users(id) on delete cascade,
  player_two_id uuid not null references auth.users(id) on delete cascade,
  starts_at timestamptz not null default now(),
  ends_at timestamptz not null default (now() + interval '7 days'),
  player_one_start_xp bigint not null default 0,
  player_two_start_xp bigint not null default 0,
  status text not null default 'active' check (status in ('active', 'completed')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint competition_match_distinct_players check (player_one_id <> player_two_id)
);

create index if not exists competition_matches_player_one_idx on public.competition_matches(player_one_id, status, ends_at);
create index if not exists competition_matches_player_two_idx on public.competition_matches(player_two_id, status, ends_at);
alter table public.competition_matches enable row level security;

drop policy if exists "Players can read their own matches" on public.competition_matches;
create policy "Players can read their own matches"
on public.competition_matches for select to authenticated
using ((select auth.uid()) = player_one_id or (select auth.uid()) = player_two_id);
grant select on public.competition_matches to authenticated;

create or replace function public.create_competition_match_after_accept()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  inviter_xp bigint := 0;
  invitee_xp bigint := 0;
begin
  if new.status = 'accepted' and old.status = 'pending' then
    select coalesce(s.total_xp, 0) into inviter_xp from public.challenge_user_stats s where s.user_id = new.inviter_id;
    select coalesce(s.total_xp, 0) into invitee_xp from public.challenge_user_stats s where s.user_id = new.invitee_id;
    insert into public.competition_matches (invitation_id, player_one_id, player_two_id, player_one_start_xp, player_two_start_xp)
    values (new.id, new.inviter_id, new.invitee_id, coalesce(inviter_xp, 0), coalesce(invitee_xp, 0))
    on conflict (invitation_id) do nothing;
  end if;
  return new;
end;
$function$;

drop trigger if exists competition_invitation_accept_creates_match on public.competition_invitations;
create trigger competition_invitation_accept_creates_match
after update of status on public.competition_invitations
for each row execute function public.create_competition_match_after_accept();
revoke all on function public.create_competition_match_after_accept() from public, anon, authenticated;

create or replace function public.get_my_competition_matches()
returns table (
  match_id uuid, invitation_id uuid, opponent_id uuid, opponent_display_name text, opponent_username text,
  starts_at timestamptz, ends_at timestamptz, status text, my_xp_earned bigint, opponent_xp_earned bigint, completed_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if auth.uid() is null then return; end if;
  update public.competition_matches m
  set status = 'completed', completed_at = now()
  where m.status = 'active' and m.ends_at <= now()
    and (m.player_one_id = auth.uid() or m.player_two_id = auth.uid());
  return query
  select m.id, m.invitation_id,
    case when m.player_one_id = auth.uid() then m.player_two_id else m.player_one_id end,
    p.display_name, p.username, m.starts_at, m.ends_at, m.status,
    greatest(0, coalesce(me.total_xp, 0) - case when m.player_one_id = auth.uid() then m.player_one_start_xp else m.player_two_start_xp end),
    greatest(0, coalesce(opp.total_xp, 0) - case when m.player_one_id = auth.uid() then m.player_two_start_xp else m.player_one_start_xp end),
    m.completed_at
  from public.competition_matches m
  left join public.profiles p on p.id = case when m.player_one_id = auth.uid() then m.player_two_id else m.player_one_id end
  left join public.challenge_user_stats me on me.user_id = auth.uid()
  left join public.challenge_user_stats opp on opp.user_id = case when m.player_one_id = auth.uid() then m.player_two_id else m.player_one_id end
  where m.player_one_id = auth.uid() or m.player_two_id = auth.uid()
  order by (m.status = 'active') desc, m.starts_at desc
  limit 100;
end;
$function$;
revoke all on function public.get_my_competition_matches() from public;
grant execute on function public.get_my_competition_matches() to authenticated;
