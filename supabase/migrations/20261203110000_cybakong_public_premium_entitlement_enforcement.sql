-- Connect verified public CybaKong subscriptions to feature authorization.
-- Public learners are identified by Supabase Auth UUIDs; Pi UID subscriptions
-- remain completely separate. Existing progress and reward records are untouched.

create or replace function public.cybakong_public_user_has_premium(
  p_user_id uuid,
  p_now timestamptz default now()
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
      from public.cybakong_public_subscriptions as subscription
     where subscription.user_id = p_user_id
       and subscription.status = 'active'
       and subscription.starts_at is not null
       and subscription.starts_at <= p_now
       and subscription.current_period_end is not null
       and subscription.current_period_end > p_now
  );
$function$;

revoke all on function public.cybakong_public_user_has_premium(uuid, timestamptz)
  from public, anon, authenticated;
grant execute on function public.cybakong_public_user_has_premium(uuid, timestamptz)
  to service_role;

comment on function public.cybakong_public_user_has_premium(uuid, timestamptz) is
  'Returns active paid-period Premium entitlement for a public CybaKong Supabase Auth user. Service-role only.';

-- Keep the Simulation Lab allowance atomic while allowing a verified Premium
-- subscriber to start any scenario. The function remains service-role only.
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
  v_is_premium boolean;
begin
  if p_user_id is null or p_scenario_id is null or length(trim(p_scenario_id)) not between 1 and 180
     or p_scenario_category is null or length(trim(p_scenario_category)) not between 1 and 120 then
    raise exception 'Invalid public simulation start input';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_user_id::text || ':public-simulations', 0)
  );

  select * into v_attempt
    from public.cybakong_public_simulation_attempts
   where user_id = p_user_id and scenario_id = p_scenario_id and status = 'in_progress'
   order by started_at desc limit 1 for update;
  if found then
    return jsonb_build_object('attemptId', v_attempt.id, 'resumed', true);
  end if;

  select public.cybakong_public_user_has_premium(p_user_id, now())
    into v_is_premium;

  select count(distinct scenario_id)::integer into v_used
    from public.cybakong_public_simulation_attempts
   where user_id = p_user_id;

  if v_used >= 2 and not v_is_premium and not exists (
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

revoke all on function public.start_cybakong_public_simulation(uuid, text, text)
  from public, anon, authenticated;
grant execute on function public.start_cybakong_public_simulation(uuid, text, text)
  to service_role;

-- The database trigger is the final authority for Clinic free-tier limits.
-- Premium subscribers bypass those caps without bypassing assessment validation
-- or the unique one-assessment-per-personal-domain constraint.
create or replace function public.enforce_cybakong_public_clinic_free_allowance()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_used integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(new.user_id::text || ':' || new.assessment_type, 0)
  );

  if public.cybakong_public_user_has_premium(new.user_id, now()) then
    return new;
  end if;

  select count(*)::integer into v_used
    from public.cybakong_public_clinic_assessments
   where user_id = new.user_id
     and assessment_type = new.assessment_type;

  if new.assessment_type = 'personal' and v_used >= 2 then
    raise exception 'Personal Clinic free allowance exhausted' using errcode = 'P0001';
  elsif new.assessment_type = 'business' and v_used >= 1 then
    raise exception 'Business Clinic free allowance exhausted' using errcode = 'P0001';
  end if;

  return new;
end;
$function$;

revoke all on function public.enforce_cybakong_public_clinic_free_allowance()
  from public, anon, authenticated;

