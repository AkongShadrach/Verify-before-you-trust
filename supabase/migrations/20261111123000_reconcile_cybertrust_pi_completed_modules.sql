-- Award the established 25 XP module reward for every previously completed
-- six-lesson module. The existing RPC is idempotent per Pi identity/module.
do $$
declare
  v_module record;
begin
  for v_module in
    select pi_uid, module_slug, max(module_number) as module_number
      from public.cybertrust_pi_individual_lesson_progress
     where status = 'completed'
     group by pi_uid, module_slug
    having count(distinct lesson_id) = 6
  loop
    perform public.record_cybertrust_pi_lesson(
      v_module.pi_uid,
      v_module.module_slug,
      v_module.module_number,
      true,
      25
    );
  end loop;
end;
$$;

-- Reconstruct daily streak history from the learner's recorded lesson activity.
with activity_days as (
  select pi_uid, (last_opened_at at time zone 'UTC')::date as activity_day
    from public.cybertrust_pi_individual_lesson_progress
   group by pi_uid, (last_opened_at at time zone 'UTC')::date
),
islands as (
  select pi_uid, activity_day,
         activity_day - (row_number() over (partition by pi_uid order by activity_day))::integer as island_id
    from activity_days
),
runs as (
  select pi_uid, island_id, count(*) as run_length, max(activity_day) as run_last_day
    from islands
   group by pi_uid, island_id
),
latest_run as (
  select distinct on (pi_uid) pi_uid, run_length as current_run, run_last_day
    from runs
   order by pi_uid, run_last_day desc
),
streaks as (
  select pi_uid, max(run_length) as longest_streak
    from runs
   group by pi_uid
),
latest as (
  select pi_uid, max(last_opened_at) as last_activity_at
    from public.cybertrust_pi_individual_lesson_progress
   group by pi_uid
)

update public.cybertrust_pi_progress p
   set longest_streak = greatest(coalesce(p.longest_streak, 0), s.longest_streak),
       current_streak = case
         when lr.run_last_day >= (now() at time zone 'UTC')::date - 1
           then lr.current_run
         else 0
       end,
       last_activity_at = l.last_activity_at,
       updated_at = now()
  from streaks s
  join latest_run lr on lr.pi_uid = s.pi_uid
  join latest l on l.pi_uid = s.pi_uid
 where p.pi_uid = s.pi_uid;
