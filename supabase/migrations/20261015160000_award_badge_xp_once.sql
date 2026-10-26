-- Award badge XP exactly once, in the same transaction as the badge record.
-- Existing earned badges are not retroactively paid by this migration.

create or replace function public.award_challenge_badge_once(
  p_user_id uuid,
  p_badge_id uuid,
  p_earned_at timestamptz
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_badge public.challenge_badges%rowtype;
  v_inserted_count integer;
  v_reward integer;
begin
  if p_user_id is null or p_badge_id is null then
    return false;
  end if;

  select *
    into v_badge
    from public.challenge_badges
   where id = p_badge_id
     and active = true
   for share;

  if not found then
    return false;
  end if;

  insert into public.challenge_user_badges (user_id, badge_id, earned_at)
  values (p_user_id, p_badge_id, coalesce(p_earned_at, now()))
  on conflict (user_id, badge_id) do nothing;

  get diagnostics v_inserted_count = row_count;
  if v_inserted_count <> 1 then
    return false;
  end if;

  v_reward := greatest(0, coalesce(v_badge.xp_reward, 0));

  if v_reward > 0 then
    update public.challenge_user_stats
       set total_xp = greatest(0, coalesce(total_xp, 0)) + v_reward,
           level = public.challenge_level_for_xp(
             (greatest(0, coalesce(total_xp, 0)) + v_reward)::bigint
           ),
           updated_at = coalesce(p_earned_at, now())
     where user_id = p_user_id;

    if not found then
      raise exception 'Cannot award badge XP because player statistics are missing';
    end if;
  end if;

  return true;
end;
$$;

revoke all on function public.award_challenge_badge_once(uuid, uuid, timestamptz) from public, anon, authenticated;
grant execute on function public.award_challenge_badge_once(uuid, uuid, timestamptz) to service_role;
