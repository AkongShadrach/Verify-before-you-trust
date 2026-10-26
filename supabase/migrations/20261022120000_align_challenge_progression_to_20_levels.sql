-- Keep challenge XP progression aligned with the agreed 20-level system.
-- Existing XP and earned achievements are preserved; stored levels are recalculated from total_xp.

create or replace function public.apply_challenge_stats_delta(
  p_user_id uuid,
  p_xp_delta integer,
  p_is_correct boolean,
  p_current_streak integer,
  p_completed_at timestamptz
)
returns setof public.challenge_user_stats
language plpgsql
set search_path to 'public'
as $function$
begin
  insert into public.challenge_user_stats (
    user_id, total_xp, total_attempts, correct_attempts,
    accuracy_percent, current_streak, best_streak, level,
    last_challenge_at, updated_at
  )
  values (
    p_user_id,
    greatest(0, coalesce(p_xp_delta, 0)),
    1,
    case when coalesce(p_is_correct, false) then 1 else 0 end,
    case when coalesce(p_is_correct, false) then 100 else 0 end,
    greatest(0, coalesce(p_current_streak, 0)),
    greatest(0, coalesce(p_current_streak, 0)),
    case
      when greatest(0, coalesce(p_xp_delta, 0)) >= 160000 then 20
      when greatest(0, coalesce(p_xp_delta, 0)) >= 132000 then 19
      when greatest(0, coalesce(p_xp_delta, 0)) >= 110000 then 18
      when greatest(0, coalesce(p_xp_delta, 0)) >= 92000 then 17
      when greatest(0, coalesce(p_xp_delta, 0)) >= 76000 then 16
      when greatest(0, coalesce(p_xp_delta, 0)) >= 62000 then 15
      when greatest(0, coalesce(p_xp_delta, 0)) >= 50000 then 14
      when greatest(0, coalesce(p_xp_delta, 0)) >= 40000 then 13
      when greatest(0, coalesce(p_xp_delta, 0)) >= 32000 then 12
      when greatest(0, coalesce(p_xp_delta, 0)) >= 25000 then 11
      when greatest(0, coalesce(p_xp_delta, 0)) >= 19000 then 10
      when greatest(0, coalesce(p_xp_delta, 0)) >= 14000 then 9
      when greatest(0, coalesce(p_xp_delta, 0)) >= 10000 then 8
      when greatest(0, coalesce(p_xp_delta, 0)) >= 6500 then 7
      when greatest(0, coalesce(p_xp_delta, 0)) >= 4500 then 6
      when greatest(0, coalesce(p_xp_delta, 0)) >= 3000 then 5
      when greatest(0, coalesce(p_xp_delta, 0)) >= 2000 then 4
      when greatest(0, coalesce(p_xp_delta, 0)) >= 1200 then 3
      when greatest(0, coalesce(p_xp_delta, 0)) >= 500 then 2
      else 1
    end,
    p_completed_at, p_completed_at
  )
  on conflict (user_id) do update set
    total_xp = greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)),
    total_attempts = greatest(0, coalesce(challenge_user_stats.total_attempts, 0)) + 1,
    correct_attempts = greatest(0, coalesce(challenge_user_stats.correct_attempts, 0))
      + case when coalesce(p_is_correct, false) then 1 else 0 end,
    accuracy_percent = round((
      (greatest(0, coalesce(challenge_user_stats.correct_attempts, 0))
        + case when coalesce(p_is_correct, false) then 1 else 0 end)::numeric
      / (greatest(0, coalesce(challenge_user_stats.total_attempts, 0)) + 1)
    ) * 100)::integer,
    current_streak = greatest(0, coalesce(p_current_streak, 0)),
    best_streak = greatest(coalesce(challenge_user_stats.best_streak, 0), greatest(0, coalesce(p_current_streak, 0))),
    level = case
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 160000 then 20
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 132000 then 19
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 110000 then 18
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 92000 then 17
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 76000 then 16
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 62000 then 15
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 50000 then 14
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 40000 then 13
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 32000 then 12
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 25000 then 11
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 19000 then 10
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 14000 then 9
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 10000 then 8
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 6500 then 7
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 4500 then 6
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 3000 then 5
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 2000 then 4
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 1200 then 3
      when greatest(0, coalesce(challenge_user_stats.total_xp, 0) + coalesce(p_xp_delta, 0)) >= 500 then 2
      else 1
    end,
    last_challenge_at = greatest(challenge_user_stats.last_challenge_at, excluded.last_challenge_at),
    updated_at = excluded.updated_at;

  return query select * from public.challenge_user_stats where user_id = p_user_id;
end;
$function$;

create or replace function public.apply_challenge_bonus_xp(
  p_user_id uuid,
  p_xp_delta integer,
  p_updated_at timestamptz
)
returns setof public.challenge_user_stats
language plpgsql
set search_path to 'public'
as $function$
begin
  update public.challenge_user_stats
  set total_xp = greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))),
      level = case
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 160000 then 20
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 132000 then 19
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 110000 then 18
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 92000 then 17
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 76000 then 16
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 62000 then 15
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 50000 then 14
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 40000 then 13
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 32000 then 12
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 25000 then 11
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 19000 then 10
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 14000 then 9
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 10000 then 8
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 6500 then 7
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 4500 then 6
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 3000 then 5
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 2000 then 4
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 1200 then 3
        when greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))) >= 500 then 2
        else 1
      end,
      updated_at = p_updated_at
  where user_id = p_user_id;

  return query select * from public.challenge_user_stats where user_id = p_user_id;
end;
$function$;

update public.challenge_user_stats
set level = case
  when greatest(0, coalesce(total_xp, 0)) >= 160000 then 20
  when greatest(0, coalesce(total_xp, 0)) >= 132000 then 19
  when greatest(0, coalesce(total_xp, 0)) >= 110000 then 18
  when greatest(0, coalesce(total_xp, 0)) >= 92000 then 17
  when greatest(0, coalesce(total_xp, 0)) >= 76000 then 16
  when greatest(0, coalesce(total_xp, 0)) >= 62000 then 15
  when greatest(0, coalesce(total_xp, 0)) >= 50000 then 14
  when greatest(0, coalesce(total_xp, 0)) >= 40000 then 13
  when greatest(0, coalesce(total_xp, 0)) >= 32000 then 12
  when greatest(0, coalesce(total_xp, 0)) >= 25000 then 11
  when greatest(0, coalesce(total_xp, 0)) >= 19000 then 10
  when greatest(0, coalesce(total_xp, 0)) >= 14000 then 9
  when greatest(0, coalesce(total_xp, 0)) >= 10000 then 8
  when greatest(0, coalesce(total_xp, 0)) >= 6500 then 7
  when greatest(0, coalesce(total_xp, 0)) >= 4500 then 6
  when greatest(0, coalesce(total_xp, 0)) >= 3000 then 5
  when greatest(0, coalesce(total_xp, 0)) >= 2000 then 4
  when greatest(0, coalesce(total_xp, 0)) >= 1200 then 3
  when greatest(0, coalesce(total_xp, 0)) >= 500 then 2
  else 1
end,
updated_at = now()
where level is distinct from case
  when greatest(0, coalesce(total_xp, 0)) >= 160000 then 20
  when greatest(0, coalesce(total_xp, 0)) >= 132000 then 19
  when greatest(0, coalesce(total_xp, 0)) >= 110000 then 18
  when greatest(0, coalesce(total_xp, 0)) >= 92000 then 17
  when greatest(0, coalesce(total_xp, 0)) >= 76000 then 16
  when greatest(0, coalesce(total_xp, 0)) >= 62000 then 15
  when greatest(0, coalesce(total_xp, 0)) >= 50000 then 14
  when greatest(0, coalesce(total_xp, 0)) >= 40000 then 13
  when greatest(0, coalesce(total_xp, 0)) >= 32000 then 12
  when greatest(0, coalesce(total_xp, 0)) >= 25000 then 11
  when greatest(0, coalesce(total_xp, 0)) >= 19000 then 10
  when greatest(0, coalesce(total_xp, 0)) >= 14000 then 9
  when greatest(0, coalesce(total_xp, 0)) >= 10000 then 8
  when greatest(0, coalesce(total_xp, 0)) >= 6500 then 7
  when greatest(0, coalesce(total_xp, 0)) >= 4500 then 6
  when greatest(0, coalesce(total_xp, 0)) >= 3000 then 5
  when greatest(0, coalesce(total_xp, 0)) >= 2000 then 4
  when greatest(0, coalesce(total_xp, 0)) >= 1200 then 3
  when greatest(0, coalesce(total_xp, 0)) >= 500 then 2
  else 1
end;