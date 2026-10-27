-- Keep mission reward level progression aligned with challenge XP progression.
-- The previous function capped mission-reward level updates at level 7.

create or replace function public.claim_mission_completion_reward(
  p_user_id uuid,
  p_mission_id uuid,
  p_xp_delta integer,
  p_updated_at timestamptz
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $function$
declare
  inserted_count integer;
  reward_xp integer := greatest(0, coalesce(p_xp_delta, 0));
  resulting_xp bigint;
begin
  insert into public.challenge_mission_reward_claims (user_id, mission_id, xp_awarded, created_at)
  values (p_user_id, p_mission_id, reward_xp, p_updated_at)
  on conflict (user_id, mission_id) do nothing;

  get diagnostics inserted_count = row_count;
  if inserted_count <> 1 then
    return false;
  end if;

  if reward_xp > 0 then
    update public.challenge_user_stats
    set total_xp = greatest(0, coalesce(total_xp, 0) + reward_xp),
        updated_at = p_updated_at
    where user_id = p_user_id
    returning total_xp into resulting_xp;

    if found then
      update public.challenge_user_stats
      set level = case
        when resulting_xp >= 160000 then 20
        when resulting_xp >= 132000 then 19
        when resulting_xp >= 110000 then 18
        when resulting_xp >= 92000 then 17
        when resulting_xp >= 76000 then 16
        when resulting_xp >= 62000 then 15
        when resulting_xp >= 50000 then 14
        when resulting_xp >= 40000 then 13
        when resulting_xp >= 32000 then 12
        when resulting_xp >= 25000 then 11
        when resulting_xp >= 19000 then 10
        when resulting_xp >= 14000 then 9
        when resulting_xp >= 10000 then 8
        when resulting_xp >= 6500 then 7
        when resulting_xp >= 4500 then 6
        when resulting_xp >= 3000 then 5
        when resulting_xp >= 2000 then 4
        when resulting_xp >= 1200 then 3
        when resulting_xp >= 500 then 2
        else 1
      end
      where user_id = p_user_id;
    end if;
  end if;

  return true;
end;
$function$;

-- Repair previously stale stored levels so existing players immediately display
-- the level that corresponds to their current cumulative XP.
update public.challenge_user_stats
set level = case
  when total_xp >= 160000 then 20
  when total_xp >= 132000 then 19
  when total_xp >= 110000 then 18
  when total_xp >= 92000 then 17
  when total_xp >= 76000 then 16
  when total_xp >= 62000 then 15
  when total_xp >= 50000 then 14
  when total_xp >= 40000 then 13
  when total_xp >= 32000 then 12
  when total_xp >= 25000 then 11
  when total_xp >= 19000 then 10
  when total_xp >= 14000 then 9
  when total_xp >= 10000 then 8
  when total_xp >= 6500 then 7
  when total_xp >= 4500 then 6
  when total_xp >= 3000 then 5
  when total_xp >= 2000 then 4
  when total_xp >= 1200 then 3
  when total_xp >= 500 then 2
  else 1
end;
