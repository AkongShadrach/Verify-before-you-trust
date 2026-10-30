-- Competition configuration and mutual-ready launch flow.
-- New individual matches are created in preparation; neither player can launch alone.

create table if not exists public.competition_challenge_paths (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null unique references public.challenge_campaigns(id) on delete restrict,
  slug text not null unique,
  title text not null,
  description text not null default '',
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.competition_challenge_path_missions (
  path_id uuid not null references public.competition_challenge_paths(id) on delete cascade,
  mission_id uuid not null references public.challenge_missions(id) on delete restrict,
  sort_order integer not null default 0,
  primary key (path_id, mission_id),
  unique (path_id, sort_order)
);

-- Each active campaign becomes a fixed, ordered competition path. This reuses
-- the existing campaign/mission catalogue rather than duplicating game content.
insert into public.competition_challenge_paths (campaign_id, slug, title, description, sort_order)
select c.id, 'path-' || c.slug, c.title, coalesce(c.description, 'Complete the missions in this fixed challenge path.'), c.sort_order
from public.challenge_campaigns c
where c.active
on conflict (campaign_id) do update
set title = excluded.title,
    description = excluded.description,
    sort_order = excluded.sort_order;

-- Keep the competition catalogue synchronized with campaign/mission availability.
-- Inactive campaigns remain in the catalogue but cannot be selected; stale or
-- deactivated missions are removed from their paths before the active set is seeded.
update public.competition_challenge_paths p
set active = c.active,
    title = c.title,
    description = coalesce(c.description, 'Complete the missions in this fixed challenge path.'),
    sort_order = c.sort_order
from public.challenge_campaigns c
where c.id = p.campaign_id;

delete from public.competition_challenge_path_missions pm
using public.competition_challenge_paths p,
      public.challenge_campaigns c,
      public.challenge_missions m
where pm.path_id = p.id
  and p.campaign_id = c.id
  and pm.mission_id = m.id
  and (not c.active or not m.active or m.campaign_id <> p.campaign_id);

insert into public.competition_challenge_path_missions (path_id, mission_id, sort_order)
select p.id, m.id, row_number() over (partition by p.id order by m.sort_order, m.mission_number, m.id)::integer
from public.competition_challenge_paths p
join public.challenge_missions m on m.campaign_id = p.campaign_id and m.active
where p.active
on conflict (path_id, mission_id) do update
set sort_order = excluded.sort_order;

alter table public.competition_challenge_paths enable row level security;
alter table public.competition_challenge_path_missions enable row level security;

drop policy if exists "Authenticated users can view active competition paths" on public.competition_challenge_paths;
create policy "Authenticated users can view active competition paths"
on public.competition_challenge_paths for select to authenticated
using (active);

drop policy if exists "Authenticated users can view competition path missions" on public.competition_challenge_path_missions;
create policy "Authenticated users can view competition path missions"
on public.competition_challenge_path_missions for select to authenticated
using (exists (
  select 1 from public.competition_challenge_paths p
  where p.id = path_id and p.active
));

grant select on public.competition_challenge_paths, public.competition_challenge_path_missions to authenticated;

-- Preserve existing active/completed matches while allowing new preparation states.
alter table public.competition_matches
  drop constraint if exists competition_matches_status_check;

alter table public.competition_matches
  add constraint competition_matches_status_check
  check (status in ('preparing', 'countdown', 'active', 'completed', 'cancelled'));

alter table public.competition_matches
  add column if not exists challenge_path_id uuid references public.competition_challenge_paths(id) on delete restrict,
  add column if not exists duration_seconds integer,
  add column if not exists player_one_ready boolean not null default false,
  add column if not exists player_two_ready boolean not null default false,
  add column if not exists player_one_ready_at timestamptz,
  add column if not exists player_two_ready_at timestamptz,
  add column if not exists countdown_started_at timestamptz,
  add column if not exists launched_at timestamptz;

alter table public.competition_matches
  add constraint competition_matches_duration_seconds_check
  check (duration_seconds is null or duration_seconds between 300 and 3600);

create index if not exists competition_matches_status_ends_idx
  on public.competition_matches(status, ends_at);

-- Accepted invitations now create a preparation room. The XP baselines are
-- captured once at acceptance; competition XP is tracked separately later.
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
    select coalesce(s.total_xp, 0) into inviter_xp
    from public.challenge_user_stats s where s.user_id = new.inviter_id;

    select coalesce(s.total_xp, 0) into invitee_xp
    from public.challenge_user_stats s where s.user_id = new.invitee_id;

    insert into public.competition_matches (
      invitation_id, player_one_id, player_two_id,
      player_one_start_xp, player_two_start_xp, status,
      player_one_ready, player_two_ready, countdown_started_at, launched_at
    )
    values (
      new.id, new.inviter_id, new.invitee_id,
      coalesce(inviter_xp, 0), coalesce(invitee_xp, 0), 'preparing',
      false, false, null, null
    )
    on conflict (invitation_id) do nothing;
  end if;
  return new;
end;
$function$;

revoke all on function public.create_competition_match_after_accept() from public, anon, authenticated;

-- Only the inviter/configuration owner may choose the path and duration.
create or replace function public.configure_competition_match(
  p_match_id uuid,
  p_challenge_path_id uuid,
  p_duration_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then raise exception 'Sign in to configure this competition'; end if;
  if p_duration_seconds is null or p_duration_seconds < 300 or p_duration_seconds > 3600 then
    raise exception 'Competition duration must be between 5 minutes and 1 hour';
  end if;
  if mod(p_duration_seconds, 60) <> 0 then
    raise exception 'Choose a duration in whole minutes';
  end if;
  if not exists (
    select 1 from public.competition_challenge_paths p
    where p.id = p_challenge_path_id and p.active
      and exists (
        select 1 from public.competition_challenge_path_missions pm
        where pm.path_id = p.id
      )
  ) then raise exception 'Choose an available challenge path'; end if;

  update public.competition_matches m
  set challenge_path_id = p_challenge_path_id,
      duration_seconds = p_duration_seconds,
      player_one_ready = false,
      player_two_ready = false,
      player_one_ready_at = null,
      player_two_ready_at = null,
      countdown_started_at = null,
      status = 'preparing'
  where m.id = p_match_id
    and m.player_one_id = v_uid
    and m.status = 'preparing';

  if not found then raise exception 'Only the competition organiser can configure a competition that is still preparing'; end if;
  return true;
end;
$function$;

-- Either player may toggle readiness. The row lock makes the two confirmations
-- atomic; the countdown begins only when both confirmations are recorded.
create or replace function public.set_competition_player_ready(
  p_match_id uuid,
  p_ready boolean
)
returns table (
  match_status text,
  player_one_is_ready boolean,
  player_two_is_ready boolean,
  countdown_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := auth.uid();
  v_match public.competition_matches%rowtype;
begin
  if v_uid is null then raise exception 'Sign in to confirm readiness'; end if;
  if p_ready is null then raise exception 'Readiness value is required'; end if;

  select * into v_match
  from public.competition_matches m
  where m.id = p_match_id
    and v_uid in (m.player_one_id, m.player_two_id)
  for update;

  if not found then raise exception 'Competition not found'; end if;
  if v_match.status not in ('preparing', 'countdown') then
    raise exception 'Readiness can only change before the competition starts';
  end if;
  if v_match.challenge_path_id is null or v_match.duration_seconds is null then
    raise exception 'The competition organiser must configure the challenge first';
  end if;

  if v_uid = v_match.player_one_id then
    update public.competition_matches
    set player_one_ready = p_ready,
        player_one_ready_at = case when p_ready then now() else null end
    where id = p_match_id;
  else
    update public.competition_matches
    set player_two_ready = p_ready,
        player_two_ready_at = case when p_ready then now() else null end
    where id = p_match_id;
  end if;

  select * into v_match from public.competition_matches where id = p_match_id;

  update public.competition_matches
  set status = case
        when v_match.player_one_ready and v_match.player_two_ready then 'countdown'
        else 'preparing'
      end,
      countdown_started_at = case
        when v_match.player_one_ready and v_match.player_two_ready
          then coalesce(countdown_started_at, now())
        else null
      end
  where id = p_match_id
  returning * into v_match;

  return query select v_match.status, v_match.player_one_ready,
    v_match.player_two_ready, v_match.countdown_started_at;
end;
$function$;

-- Called by the clients after displaying the shared five-second countdown.
-- The database clock is authoritative; clients cannot start early or alone.
create or replace function public.launch_competition_match(p_match_id uuid)
returns table (starts_at timestamptz, ends_at timestamptz, status text)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_uid uuid := auth.uid();
  v_match public.competition_matches%rowtype;
  v_now timestamptz := now();
begin
  if v_uid is null then raise exception 'Sign in to start this competition'; end if;

  select * into v_match
  from public.competition_matches m
  where m.id = p_match_id
    and v_uid in (m.player_one_id, m.player_two_id)
  for update;

  if not found then raise exception 'Competition not found'; end if;
  if v_match.status = 'active' then
    return query select v_match.starts_at, v_match.ends_at, v_match.status;
    return;
  end if;
  if v_match.status <> 'countdown'
    or not v_match.player_one_ready
    or not v_match.player_two_ready
    or v_match.challenge_path_id is null
    or v_match.duration_seconds is null
    or v_match.countdown_started_at is null
    or v_now < v_match.countdown_started_at + interval '5 seconds'
  then raise exception 'Both players must be ready and the countdown must finish before launch'; end if;

  update public.competition_matches
  set status = 'active',
      starts_at = v_now,
      ends_at = v_now + make_interval(secs => duration_seconds),
      launched_at = v_now
  where id = p_match_id
  returning * into v_match;

  return query select v_match.starts_at, v_match.ends_at, v_match.status;
end;
$function$;

revoke all on function public.configure_competition_match(uuid, uuid, integer) from public, anon;
revoke all on function public.set_competition_player_ready(uuid, boolean) from public, anon;
revoke all on function public.launch_competition_match(uuid) from public, anon;
grant execute on function public.configure_competition_match(uuid, uuid, integer) to authenticated;
grant execute on function public.set_competition_player_ready(uuid, boolean) to authenticated;
grant execute on function public.launch_competition_match(uuid) to authenticated;
