-- A forced replay may only create a new attempt when no unfinished attempt
-- exists for the same learner and scenario. The advisory lock serializes this
-- check with concurrent start requests.
create or replace function public.start_cybertrust_pi_simulation_attempt(
  p_pi_uid text,
  p_scenario_id text,
  p_scenario_slug text,
  p_scenario_title text,
  p_scenario_category text default null,
  p_metadata jsonb default '{}'::jsonb,
  p_force_new boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybertrust_pi_simulation_attempts%rowtype;
  v_number integer;
begin
  if p_pi_uid is null or length(trim(p_pi_uid)) not between 1 and 160
    or p_scenario_id is null or length(trim(p_scenario_id)) not between 1 and 160
    or p_scenario_slug is null or length(trim(p_scenario_slug)) not between 1 and 180
    or p_scenario_title is null or length(trim(p_scenario_title)) not between 1 and 240
    or (p_metadata is not null and jsonb_typeof(p_metadata) <> 'object')
    or p_force_new is null then
    raise exception 'Invalid simulation attempt input';
  end if;

  if not exists (
    select 1 from public.cybertrust_pi_profiles p where p.pi_uid = p_pi_uid
  ) then
    raise exception 'Pi profile not found';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_pi_uid || ':' || p_scenario_id, 0));

  if p_force_new and exists (
    select 1 from public.cybertrust_pi_simulation_attempts a
     where a.pi_uid = p_pi_uid
       and a.scenario_id = p_scenario_id
       and a.status = 'in_progress'
  ) then
    raise exception 'An unfinished simulation attempt already exists';
  end if;

  if not p_force_new then
    select * into v_attempt
      from public.cybertrust_pi_simulation_attempts a
     where a.pi_uid = p_pi_uid
       and a.scenario_id = p_scenario_id
       and a.status = 'in_progress'
     order by a.attempt_number desc, a.started_at desc
     limit 1
     for update;

    if found then
      return jsonb_build_object('attempt', to_jsonb(v_attempt), 'resumed', true);
    end if;
  end if;

  select coalesce(max(a.attempt_number), 0) + 1 into v_number
    from public.cybertrust_pi_simulation_attempts a
   where a.pi_uid = p_pi_uid and a.scenario_id = p_scenario_id;

  insert into public.cybertrust_pi_simulation_attempts
    (pi_uid, scenario_id, scenario_slug, scenario_title, scenario_category, attempt_number, metadata)
  values
    (p_pi_uid, p_scenario_id, p_scenario_slug, p_scenario_title, p_scenario_category, v_number, coalesce(p_metadata, '{}'::jsonb))
  returning * into v_attempt;

  update public.cybertrust_pi_progress
     set challenges_attempted = challenges_attempted + 1,
         last_activity_at = now(), updated_at = now()
   where pi_uid = p_pi_uid;

  insert into public.cybertrust_pi_activity(pi_uid, activity_type, title, description, xp_earned, metadata)
  values (
    p_pi_uid, 'simulation_started', 'Simulation started',
    'Started: ' || p_scenario_title, 0,
    jsonb_build_object('attempt_id', v_attempt.id, 'scenario_id', v_attempt.scenario_id, 'attempt_number', v_attempt.attempt_number)
  );

  return jsonb_build_object('attempt', to_jsonb(v_attempt), 'resumed', false);
end;
$function$;
