-- Keep persisted challenge levels aligned with the canonical 20-level XP thresholds.
-- This migration is staged on game-development only; do not apply to production until approved.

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

-- Repair any existing rows whose stored level no longer matches their total XP.
update public.challenge_user_stats
set level = public.challenge_level_for_xp(coalesce(total_xp, 0)::bigint)
where level is distinct from public.challenge_level_for_xp(coalesce(total_xp, 0)::bigint);
