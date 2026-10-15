-- Achievement award primitive for game-development.
-- A badge row and its XP reward are committed in the same transaction.
-- The unique (user_id, badge_id) key makes retries/concurrent requests award XP once.
-- This migration is for the development branch only; do not apply to production until release approval.

create or replace function public.award_challenge_badge_once(
  p_user_id uuid,
  p_badge_id uuid,
  p_earned_at timestamptz default now()
)
returns boolean
language plpgsql
security definer
set search_path = public
as $function$
declare
  v_badge_xp integer;
  v_inserted_badge_id uuid;
  v_total_xp bigint;
begin
  if p_user_id is null or p_badge_id is null then
    raise exception 'User ID and badge ID are required';
  end if;

  select b.xp_reward
    into v_badge_xp
  from public.challenge_badges b
  where b.id = p_badge_id
    and b.active = true;

  if not found then
    return false;
  end if;

  insert into public.challenge_user_badges (user_id, badge_id, earned_at)
  values (p_user_id, p_badge_id, coalesce(p_earned_at, now()))
  on conflict (user_id, badge_id) do nothing
  returning badge_id into v_inserted_badge_id;

  -- Existing award means its XP has already been paid; do not pay it again.
  if v_inserted_badge_id is null then
    return false;
  end if;

  -- Apply badge XP only for the transaction that inserted the earned-badge row.
  insert into public.challenge_user_stats (
    user_id, total_xp, total_attempts, correct_attempts,
    accuracy_percent, current_streak, best_streak, level,
    last_challenge_at, updated_at
  )
  values (
    p_user_id,
    greatest(0, coalesce(v_badge_xp, 0)),
    0, 0, 0, 0, 0,
    case
      when greatest(0, coalesce(v_badge_xp, 0)) >= 6500 then 7
      when greatest(0, coalesce(v_badge_xp, 0)) >= 4500 then 6
      when greatest(0, coalesce(v_badge_xp, 0)) >= 3000 then 5
      when greatest(0, coalesce(v_badge_xp, 0)) >= 2000 then 4
      when greatest(0, coalesce(v_badge_xp, 0)) >= 1200 then 3
      when greatest(0, coalesce(v_badge_xp, 0)) >= 500 then 2
      else 1
    end,
    coalesce(p_earned_at, now()),
    coalesce(p_earned_at, now())
  )
  on conflict (user_id) do update
  set total_xp = greatest(0, coalesce(public.challenge_user_stats.total_xp, 0)
                            + greatest(0, coalesce(v_badge_xp, 0))),
      level = case
        when greatest(0, coalesce(public.challenge_user_stats.total_xp, 0)
                          + greatest(0, coalesce(v_badge_xp, 0))) >= 6500 then 7
        when greatest(0, coalesce(public.challenge_user_stats.total_xp, 0)
                          + greatest(0, coalesce(v_badge_xp, 0))) >= 4500 then 6
        when greatest(0, coalesce(public.challenge_user_stats.total_xp, 0)
                          + greatest(0, coalesce(v_badge_xp, 0))) >= 3000 then 5
        when greatest(0, coalesce(public.challenge_user_stats.total_xp, 0)
                          + greatest(0, coalesce(v_badge_xp, 0))) >= 2000 then 4
        when greatest(0, coalesce(public.challenge_user_stats.total_xp, 0)
                          + greatest(0, coalesce(v_badge_xp, 0))) >= 1200 then 3
        when greatest(0, coalesce(public.challenge_user_stats.total_xp, 0)
                          + greatest(0, coalesce(v_badge_xp, 0))) >= 500 then 2
        else 1
      end,
      last_challenge_at = greatest(
        coalesce(public.challenge_user_stats.last_challenge_at, coalesce(p_earned_at, now())),
        coalesce(p_earned_at, now())
      ),
      updated_at = coalesce(p_earned_at, now());

  return true;
end;
$function$;

revoke all on function public.award_challenge_badge_once(uuid, uuid, timestamptz) from public;
revoke all on function public.award_challenge_badge_once(uuid, uuid, timestamptz) from anon;
revoke all on function public.award_challenge_badge_once(uuid, uuid, timestamptz) from authenticated;
grant execute on function public.award_challenge_badge_once(uuid, uuid, timestamptz) to service_role;
