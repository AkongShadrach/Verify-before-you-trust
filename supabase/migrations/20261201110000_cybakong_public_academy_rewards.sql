-- Atomic, idempotent public Academy reward and activity accounting.
-- Called only from trusted server routes after the lesson knowledge check is scored.

create or replace function public.record_cybakong_public_learning_activity(
  p_user_id uuid,
  p_lessons_started integer,
  p_lessons_completed integer,
  p_completed_module_slug text default null,
  p_module_number text default null,
  p_module_title text default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_now timestamptz := now();
  v_today date := (now() at time zone 'UTC')::date;
  v_last_activity timestamptz;
  v_last_day date;
  v_current_streak integer;
  v_longest_streak integer;
  v_next_streak integer;
  v_xp_awarded integer := 0;
  v_total_xp integer;
begin
  if p_user_id is null or p_lessons_started < 0 or p_lessons_completed < 0
     or p_lessons_completed > p_lessons_started then
    raise exception 'Invalid public learner progress';
  end if;

  if p_completed_module_slug is not null then
    insert into public.cybakong_public_xp_events (
      user_id, source_type, source_id, xp_delta, idempotency_key, metadata
    ) values (
      p_user_id, 'lesson', p_completed_module_slug, 25,
      'academy-module-complete:' || p_user_id::text || ':' || p_completed_module_slug,
      jsonb_build_object('moduleNumber', p_module_number, 'moduleTitle', p_module_title)
    )
    on conflict (idempotency_key) do nothing
    returning xp_delta into v_xp_awarded;
  end if;

  select current_streak, longest_streak, last_activity_at
    into v_current_streak, v_longest_streak, v_last_activity
    from public.cybakong_public_progress
   where user_id = p_user_id
   for update;

  if not found then
    raise exception 'Public learner progress record not found';
  end if;

  v_last_day := case when v_last_activity is null then null
    else (v_last_activity at time zone 'UTC')::date end;

  if v_last_day is null then
    v_next_streak := 1;
  elsif v_last_day = v_today then
    v_next_streak := coalesce(v_current_streak, 0);
  elsif v_last_day = v_today - 1 then
    v_next_streak := coalesce(v_current_streak, 0) + 1;
  else
    v_next_streak := 1;
  end if;

  update public.cybakong_public_progress
     set total_xp = total_xp + v_xp_awarded,
         current_level = floor((total_xp + v_xp_awarded)::numeric / 1000)::integer + 1,
         lessons_started = p_lessons_started,
         lessons_completed = p_lessons_completed,
         current_streak = v_next_streak,
         longest_streak = greatest(coalesce(v_longest_streak, 0), v_next_streak),
         last_activity_at = v_now,
         updated_at = v_now
   where user_id = p_user_id
   returning total_xp into v_total_xp;

  return jsonb_build_object(
    'xpAwarded', v_xp_awarded,
    'totalXp', v_total_xp,
    'currentStreak', v_next_streak
  );
end;
$function$;

revoke all on function public.record_cybakong_public_learning_activity(uuid, integer, integer, text, text, text) from public, anon, authenticated;
grant execute on function public.record_cybakong_public_learning_activity(uuid, integer, integer, text, text, text) to service_role;
