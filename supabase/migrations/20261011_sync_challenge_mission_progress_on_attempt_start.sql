create or replace function public.sync_challenge_mission_progress_on_attempt_start()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_mission_id uuid;
  v_total_challenges integer;
begin
  if new.status <> 'started' then
    return new;
  end if;

  select mission_id
    into v_mission_id
  from public.challenge_definitions
  where id = new.challenge_id
    and active = true;

  if v_mission_id is null then
    return new;
  end if;

  select count(*)::integer
    into v_total_challenges
  from public.challenge_definitions
  where mission_id = v_mission_id
    and active = true;

  insert into public.challenge_mission_progress (
    user_id,
    mission_id,
    status,
    completed_challenges,
    total_challenges,
    xp_earned,
    started_at,
    updated_at
  )
  values (
    new.user_id,
    v_mission_id,
    'in_progress',
    0,
    v_total_challenges,
    0,
    new.started_at,
    now()
  )
  on conflict (user_id, mission_id)
  do update set
    status = case
      when public.challenge_mission_progress.status = 'completed'
        then 'completed'
      else 'in_progress'
    end,
    total_challenges = excluded.total_challenges,
    started_at = coalesce(public.challenge_mission_progress.started_at, excluded.started_at),
    updated_at = now();

  return new;
end;
$$;

drop trigger if exists challenge_attempts_sync_mission_progress
on public.challenge_attempts;

create trigger challenge_attempts_sync_mission_progress
after insert on public.challenge_attempts
for each row
execute function public.sync_challenge_mission_progress_on_attempt_start();
