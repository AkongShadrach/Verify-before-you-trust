-- Track daily Academy participation for Pi-authenticated learners.
-- Dates use UTC consistently; repeated activity on the same UTC day does not
-- increase the streak more than once.

create or replace function public.record_cybertrust_pi_learning_day(
  p_pi_uid text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_current integer;
  v_longest integer;
  v_last_activity timestamptz;
  v_last_day date;
  v_today date := (now() at time zone 'UTC')::date;
  v_next_streak integer;
begin
  if p_pi_uid is null or length(p_pi_uid) < 1 or length(p_pi_uid) > 160 then
    raise exception 'Invalid Pi identity';
  end if;

  select current_streak, longest_streak, last_activity_at
    into v_current, v_longest, v_last_activity
    from public.cybertrust_pi_progress
   where pi_uid = p_pi_uid
   for update;

  if not found then
    raise exception 'Pi learning progress record not found';
  end if;

  v_last_day := case
    when v_last_activity is null then null
    else (v_last_activity at time zone 'UTC')::date
  end;

  if v_last_day is null then
    v_next_streak := 1;
  elsif v_last_day = v_today then
    v_next_streak := greatest(0, coalesce(v_current, 0));
  elsif v_last_day = v_today - 1 then
    v_next_streak := greatest(0, coalesce(v_current, 0)) + 1;
  else
    v_next_streak := 1;
  end if;

  update public.cybertrust_pi_progress
     set current_streak = v_next_streak,
         longest_streak = greatest(coalesce(v_longest, 0), v_next_streak),
         last_activity_at = now(),
         updated_at = now()
   where pi_uid = p_pi_uid;

  return jsonb_build_object(
    'currentStreak', v_next_streak,
    'longestStreak', greatest(coalesce(v_longest, 0), v_next_streak)
  );
end;
$function$;

revoke all on function public.record_cybertrust_pi_learning_day(text) from public, anon, authenticated;
grant execute on function public.record_cybertrust_pi_learning_day(text) to service_role;
