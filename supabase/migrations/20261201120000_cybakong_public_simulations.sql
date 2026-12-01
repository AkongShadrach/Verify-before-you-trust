-- Public Simulation Lab: race-safe free allowance and server-authoritative rewards.
create or replace function public.start_cybakong_public_simulation(
  p_user_id uuid,
  p_scenario_id text,
  p_scenario_category text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybakong_public_simulation_attempts%rowtype;
  v_used integer;
begin
  if p_user_id is null or p_scenario_id is null or length(trim(p_scenario_id)) not between 1 and 180
     or p_scenario_category is null or length(trim(p_scenario_category)) not between 1 and 120 then
    raise exception 'Invalid public simulation start input';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':public-simulations', 0));

  select * into v_attempt
    from public.cybakong_public_simulation_attempts
   where user_id = p_user_id and scenario_id = p_scenario_id and status = 'in_progress'
   order by started_at desc limit 1 for update;
  if found then
    return jsonb_build_object('attemptId', v_attempt.id, 'resumed', true);
  end if;

  select count(distinct scenario_id)::integer into v_used
    from public.cybakong_public_simulation_attempts
   where user_id = p_user_id;

  if v_used >= 2 and not exists (
    select 1 from public.cybakong_public_simulation_attempts
     where user_id = p_user_id and scenario_id = p_scenario_id
  ) then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', 2);
  end if;

  insert into public.cybakong_public_simulation_attempts(user_id, scenario_id, scenario_category)
  values (p_user_id, trim(p_scenario_id), trim(p_scenario_category))
  returning * into v_attempt;

  update public.cybakong_public_progress
     set simulations_started = simulations_started + 1, updated_at = now()
   where user_id = p_user_id;

  return jsonb_build_object('attemptId', v_attempt.id, 'resumed', false, 'allowed', true);
end;
$function$;

create or replace function public.complete_cybakong_public_simulation(
  p_user_id uuid,
  p_attempt_id uuid,
  p_score integer,
  p_xp_reward integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybakong_public_simulation_attempts%rowtype;
  v_first_completion boolean;
  v_xp integer := 0;
  v_total_xp integer;
begin
  if p_user_id is null or p_attempt_id is null or p_score not between 0 and 100
     or p_xp_reward not between 0 and 200 then
    raise exception 'Invalid public simulation completion input';
  end if;

  select * into v_attempt from public.cybakong_public_simulation_attempts
   where id = p_attempt_id and user_id = p_user_id for update;
  if not found then raise exception 'Simulation attempt not found'; end if;

  if v_attempt.status = 'completed' then
    return jsonb_build_object('completed', true, 'alreadyCompleted', true,
      'score', v_attempt.score, 'xpAwarded', v_attempt.xp_awarded);
  end if;
  if v_attempt.status <> 'in_progress' then raise exception 'Simulation attempt is not active'; end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || v_attempt.scenario_id, 0));

  select not exists (
    select 1 from public.cybakong_public_simulation_attempts
     where user_id = p_user_id and scenario_id = v_attempt.scenario_id
       and status = 'completed' and id <> v_attempt.id
  ) into v_first_completion;

  if v_first_completion then
    insert into public.cybakong_public_xp_events(
      user_id, source_type, source_id, xp_delta, idempotency_key, metadata
    ) values (
      p_user_id, 'simulation', v_attempt.scenario_id, p_xp_reward,
      'public-simulation-complete:' || p_user_id::text || ':' || v_attempt.scenario_id,
      jsonb_build_object('attemptId', p_attempt_id, 'score', p_score)
    ) on conflict (idempotency_key) do nothing
    returning xp_delta into v_xp;
  end if;

  update public.cybakong_public_simulation_attempts
     set status = 'completed', score = p_score, xp_awarded = v_xp,
         completed_at = now(), updated_at = now()
   where id = p_attempt_id and user_id = p_user_id;

  update public.cybakong_public_progress
     set total_xp = total_xp + v_xp,
         current_level = floor((total_xp + v_xp)::numeric / 1000)::integer + 1,
         simulations_completed = simulations_completed + case when v_first_completion then 1 else 0 end,
         last_activity_at = now(), updated_at = now()
   where user_id = p_user_id
   returning total_xp into v_total_xp;

  return jsonb_build_object('completed', true, 'alreadyCompleted', false,
    'score', p_score, 'xpAwarded', v_xp, 'totalXp', v_total_xp,
    'firstScenarioCompletion', v_first_completion);
end;
$function$;

revoke all on function public.start_cybakong_public_simulation(uuid, text, text) from public, anon, authenticated;
revoke all on function public.complete_cybakong_public_simulation(uuid, uuid, integer, integer) from public, anon, authenticated;
grant execute on function public.start_cybakong_public_simulation(uuid, text, text) to service_role;
grant execute on function public.complete_cybakong_public_simulation(uuid, uuid, integer, integer) to service_role;

create or replace function public.record_cybakong_public_simulation_answer(
  p_user_id uuid,
  p_attempt_id uuid,
  p_choice_index integer
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybakong_public_simulation_attempts%rowtype;
  v_saved integer;
begin
  if p_user_id is null or p_attempt_id is null or p_choice_index < 0 then
    raise exception 'Invalid public simulation answer input';
  end if;
  select * into v_attempt from public.cybakong_public_simulation_attempts
   where id = p_attempt_id and user_id = p_user_id for update;
  if not found then raise exception 'Simulation attempt not found'; end if;
  if v_attempt.status <> 'in_progress' then raise exception 'Simulation attempt is not active'; end if;

  if v_attempt.metadata ? 'selectedChoiceIndex' then
    v_saved := (v_attempt.metadata ->> 'selectedChoiceIndex')::integer;
    return jsonb_build_object('selectedChoiceIndex', v_saved, 'alreadyAnswered', true);
  end if;

  update public.cybakong_public_simulation_attempts
     set metadata = metadata || jsonb_build_object('selectedChoiceIndex', p_choice_index),
         updated_at = now()
   where id = p_attempt_id and user_id = p_user_id;
  return jsonb_build_object('selectedChoiceIndex', p_choice_index, 'alreadyAnswered', false);
end;
$function$;

revoke all on function public.record_cybakong_public_simulation_answer(uuid, uuid, integer) from public, anon, authenticated;
grant execute on function public.record_cybakong_public_simulation_answer(uuid, uuid, integer) to service_role;
