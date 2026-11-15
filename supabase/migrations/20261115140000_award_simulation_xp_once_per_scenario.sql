-- Award simulation XP once per learner per distinct scenario.
-- Attempts remain individually recorded; only the first successful completion
-- increments the learner's completed-simulation count and grants XP.
create or replace function public.complete_cybertrust_pi_simulation_attempt(
  p_pi_uid text,
  p_attempt_id uuid,
  p_xp_reward integer,
  p_final_risk_score integer default null,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybertrust_pi_simulation_attempts%rowtype;
  v_total_xp integer;
  v_award integer;
  v_first_completion boolean;
  v_now timestamptz := now();
begin
  if p_pi_uid is null or p_attempt_id is null or p_xp_reward is null
    or p_xp_reward < 0 or p_xp_reward > 500
    or (p_final_risk_score is not null and p_final_risk_score not between 0 and 100)
    or (p_metadata is not null and jsonb_typeof(p_metadata) <> 'object') then
    raise exception 'Invalid simulation completion input';
  end if;

  select * into v_attempt
    from public.cybertrust_pi_simulation_attempts
   where id = p_attempt_id and pi_uid = p_pi_uid
   for update;
  if not found then raise exception 'Simulation attempt not found'; end if;

  if v_attempt.status = 'completed' then
    return jsonb_build_object(
      'completed', true,
      'alreadyCompleted', true,
      'firstCompletion', coalesce((v_attempt.metadata ->> 'firstScenarioCompletion')::boolean, false),
      'xpAwarded', coalesce(v_attempt.xp_awarded, 0),
      'attemptId', v_attempt.id
    );
  end if;
  if v_attempt.status <> 'in_progress' then
    raise exception 'Simulation attempt cannot be completed';
  end if;

  -- Serialize completions for the same learner/scenario, even if two different
  -- attempt IDs are submitted concurrently.
  perform pg_advisory_xact_lock(hashtextextended(p_pi_uid || ':' || v_attempt.scenario_id, 0));

  select not exists (
    select 1
      from public.cybertrust_pi_simulation_attempts a
     where a.pi_uid = p_pi_uid
       and a.scenario_id = v_attempt.scenario_id
       and a.status = 'completed'
       and a.id <> v_attempt.id
  ) into v_first_completion;

  v_award := case when v_first_completion then p_xp_reward else 0 end;

  update public.cybertrust_pi_simulation_attempts
     set status = 'completed',
         xp_awarded = v_award,
         completed_at = v_now,
         last_activity_at = v_now,
         risk_score = coalesce(p_final_risk_score, risk_score),
         metadata = metadata || coalesce(p_metadata, '{}'::jsonb)
           || jsonb_build_object('firstScenarioCompletion', v_first_completion)
   where id = p_attempt_id and pi_uid = p_pi_uid;

  update public.cybertrust_pi_progress
     set challenges_completed = challenges_completed + case when v_first_completion then 1 else 0 end,
         total_xp = total_xp + v_award,
         current_level = case
            when total_xp + v_award >= 160000 then 20
            when total_xp + v_award >= 132000 then 19
            when total_xp + v_award >= 110000 then 18
            when total_xp + v_award >= 92000 then 17
            when total_xp + v_award >= 76000 then 16
            when total_xp + v_award >= 62000 then 15
            when total_xp + v_award >= 50000 then 14
            when total_xp + v_award >= 40000 then 13
            when total_xp + v_award >= 32000 then 12
            when total_xp + v_award >= 25000 then 11
            when total_xp + v_award >= 19000 then 10
            when total_xp + v_award >= 14000 then 9
            when total_xp + v_award >= 10000 then 8
            when total_xp + v_award >= 6500 then 7
            when total_xp + v_award >= 4500 then 6
            when total_xp + v_award >= 3000 then 5
            when total_xp + v_award >= 2000 then 4
            when total_xp + v_award >= 1200 then 3
            when total_xp + v_award >= 500 then 2 else 1 end,
         last_activity_at = v_now,
         updated_at = v_now
   where pi_uid = p_pi_uid
   returning total_xp into v_total_xp;
  if not found then raise exception 'Pi progress record not found'; end if;

  insert into public.cybertrust_pi_activity(
    pi_uid, activity_type, title, description, xp_earned, metadata
  )
  values (
    p_pi_uid,
    'simulation_completed',
    case when v_first_completion then 'Simulation completed' else 'Simulation replay completed' end,
    'Completed: ' || v_attempt.scenario_title,
    v_award,
    jsonb_build_object(
      'attempt_id', p_attempt_id,
      'scenario_id', v_attempt.scenario_id,
      'attempt_number', v_attempt.attempt_number,
      'risk_score', coalesce(p_final_risk_score, v_attempt.risk_score),
      'first_scenario_completion', v_first_completion
    )
  );

  return jsonb_build_object(
    'completed', true,
    'alreadyCompleted', false,
    'firstScenarioCompletion', v_first_completion,
    'xpAwarded', v_award,
    'totalXp', v_total_xp,
    'attemptId', p_attempt_id
  );
end;
$function$;
