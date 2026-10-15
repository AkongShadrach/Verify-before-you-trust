-- Ensure live challenge progression uses the complete 20-level XP ladder.
-- Safe to apply whether or not the earlier 20-level migration has already run.

create or replace function public.challenge_level_for_xp(p_total_xp bigint)
returns integer
language sql
immutable
strict
as $$
  select case
    when p_total_xp >= 160000 then 20
    when p_total_xp >= 132000 then 19
    when p_total_xp >= 110000 then 18
    when p_total_xp >= 92000 then 17
    when p_total_xp >= 76000 then 16
    when p_total_xp >= 62000 then 15
    when p_total_xp >= 50000 then 14
    when p_total_xp >= 40000 then 13
    when p_total_xp >= 32000 then 12
    when p_total_xp >= 25000 then 11
    when p_total_xp >= 19000 then 10
    when p_total_xp >= 14000 then 9
    when p_total_xp >= 10000 then 8
    when p_total_xp >= 6500 then 7
    when p_total_xp >= 4500 then 6
    when p_total_xp >= 3000 then 5
    when p_total_xp >= 2000 then 4
    when p_total_xp >= 1200 then 3
    when p_total_xp >= 500 then 2
    else 1
  end;
$$;

create or replace function public.sync_challenge_user_level_from_xp()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.level := public.challenge_level_for_xp(coalesce(new.total_xp, 0)::bigint);
  return new;
end;
$$;

drop trigger if exists challenge_user_stats_sync_level_from_xp on public.challenge_user_stats;
create trigger challenge_user_stats_sync_level_from_xp
before insert or update of total_xp, level on public.challenge_user_stats
for each row
execute function public.sync_challenge_user_level_from_xp();

-- Reconcile existing stored levels with the XP they have already earned.
update public.challenge_user_stats
set level = public.challenge_level_for_xp(coalesce(total_xp, 0)::bigint)
where level is distinct from public.challenge_level_for_xp(coalesce(total_xp, 0)::bigint);

-- Keep bonus XP rewards aligned with the central level function.
create or replace function public.apply_challenge_bonus_xp(
  p_user_id uuid,
  p_xp_delta integer,
  p_updated_at timestamp with time zone
)
returns setof public.challenge_user_stats
language plpgsql
set search_path = public
as $$
begin
  update public.challenge_user_stats
  set total_xp = greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0))),
      level = public.challenge_level_for_xp(
        greatest(0, coalesce(total_xp, 0) + greatest(0, coalesce(p_xp_delta, 0)))::bigint
      ),
      updated_at = p_updated_at
  where user_id = p_user_id;

  return query select * from public.challenge_user_stats where user_id = p_user_id;
end;
$$;

-- Keep mission completion rewards idempotent and use the same 20-level calculation.
create or replace function public.claim_mission_completion_reward(
  p_user_id uuid,
  p_mission_id uuid,
  p_xp_delta integer,
  p_updated_at timestamp with time zone
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  inserted_count integer;
  reward_xp integer := greatest(0, coalesce(p_xp_delta, 0));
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
        level = public.challenge_level_for_xp(
          greatest(0, coalesce(total_xp, 0) + reward_xp)::bigint
        ),
        updated_at = p_updated_at
    where user_id = p_user_id;
  end if;

  return true;
end;
$$;
