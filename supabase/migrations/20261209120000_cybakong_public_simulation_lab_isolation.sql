-- Dedicated public CybaKong Simulation Lab storage.
-- This is additive and does not alter or migrate any Pi-owned records.
-- Advanced stage/event simulations use text scenario IDs, matching the
-- verified Simulation Lab catalogue rather than the UUID-based legacy flow.

create table if not exists public.cybakong_public_simulation_lab_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  scenario_id text not null,
  scenario_slug text not null,
  scenario_title text not null,
  scenario_category text,
  attempt_number integer not null check (attempt_number > 0),
  status text not null default 'in_progress'
    check (status in ('in_progress', 'completed', 'abandoned')),
  risk_score integer not null default 30 check (risk_score between 0 and 100),
  current_stage_id text,
  xp_awarded integer not null default 0 check (xp_awarded >= 0),
  started_at timestamptz not null default now(),
  last_activity_at timestamptz not null default now(),
  completed_at timestamptz,
  metadata jsonb not null default '{}'::jsonb
    check (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, scenario_id, attempt_number),
  constraint cybakong_public_sim_lab_completion_check check (
    (status = 'completed' and completed_at is not null)
    or (status <> 'completed' and completed_at is null)
  )
);

create index if not exists cybakong_public_sim_lab_attempts_user_idx
  on public.cybakong_public_simulation_lab_attempts(user_id, started_at desc);
create index if not exists cybakong_public_sim_lab_attempts_resume_idx
  on public.cybakong_public_simulation_lab_attempts(user_id, scenario_id, started_at desc)
  where status = 'in_progress';

create table if not exists public.cybakong_public_simulation_lab_events (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid not null references public.cybakong_public_simulation_lab_attempts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_key text not null check (length(event_key) between 1 and 160),
  event_type text not null check (event_type in (
    'decision', 'evidence_step', 'evidence_answer',
    'stage_reached', 'risk_updated', 'resume_marker', 'challenge_started'
  )),
  stage_id text,
  option_id text,
  risk_score integer check (risk_score between 0 and 100),
  payload jsonb not null default '{}'::jsonb
    check (jsonb_typeof(payload) = 'object'),
  sequence_number integer not null check (sequence_number > 0),
  created_at timestamptz not null default now(),
  unique (attempt_id, event_key),
  unique (attempt_id, sequence_number)
);

create index if not exists cybakong_public_sim_lab_events_attempt_idx
  on public.cybakong_public_simulation_lab_events(attempt_id, sequence_number);

-- Preserve historical public CybaKong Simulation Lab activity that was
-- previously stored in the shared Pi-namespaced tables under public:<auth UUID>.
-- Rows belonging to real Pi users are deliberately excluded and left untouched.
with migrated_attempts as (
  insert into public.cybakong_public_simulation_lab_attempts
    (id,user_id,scenario_id,scenario_slug,scenario_title,scenario_category,
     attempt_number,status,risk_score,current_stage_id,xp_awarded,
     started_at,last_activity_at,completed_at,metadata,created_at,updated_at)
  select a.id, substring(a.pi_uid from 8)::uuid, a.scenario_id, a.scenario_slug,
         a.scenario_title, a.scenario_category, a.attempt_number, a.status,
         a.risk_score, a.current_stage_id, a.xp_awarded, a.started_at,
         a.last_activity_at, a.completed_at, a.metadata, a.started_at,
         greatest(a.last_activity_at, a.started_at)
    from public.cybertrust_pi_simulation_attempts a
   where a.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}
alter table public.cybakong_public_simulation_lab_events enable row level security;
revoke all on public.cybakong_public_simulation_lab_attempts from anon, authenticated;
revoke all on public.cybakong_public_simulation_lab_events from anon, authenticated;
grant all on public.cybakong_public_simulation_lab_attempts to service_role;
grant all on public.cybakong_public_simulation_lab_events to service_role;

create or replace function public.start_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_attempt_number integer;
  v_used integer;
  v_premium boolean;
begin
  if p_user_id is null
    or p_scenario_id is null or length(trim(p_scenario_id)) not between 1 and 180
    or p_scenario_slug is null or length(trim(p_scenario_slug)) not between 1 and 180
    or p_scenario_title is null or length(trim(p_scenario_title)) not between 1 and 240
    or (p_scenario_category is not null and length(p_scenario_category) > 120)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object'
    or p_force_new is null then
    raise exception 'Invalid public Simulation Lab start input';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || trim(p_scenario_id), 0));

  if not p_force_new then
    select * into v_attempt
      from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
     order by attempt_number desc, started_at desc
     limit 1 for update;
    if found then
      return jsonb_build_object('attempt', to_jsonb(v_attempt), 'resumed', true);
    end if;
  elsif exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
  ) then
    raise exception 'An unfinished public simulation attempt already exists';
  end if;

  v_premium := public.cybakong_public_user_has_premium(p_user_id, now());
  select count(distinct scenario_id)::integer into v_used
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id;

  if not v_premium and v_used >= 2 and not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
  ) then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', 2);
  end if;

  select coalesce(max(attempt_number), 0) + 1 into v_attempt_number
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id and scenario_id = trim(p_scenario_id);

  insert into public.cybakong_public_simulation_lab_attempts
    (user_id, scenario_id, scenario_slug, scenario_title, scenario_category, attempt_number, metadata)
  values
    (p_user_id, trim(p_scenario_id), trim(p_scenario_slug), trim(p_scenario_title),
     nullif(trim(coalesce(p_scenario_category, '')), ''), v_attempt_number, p_metadata)
  returning * into v_attempt;

  insert into public.cybakong_public_progress(user_id, simulations_started)
  values (p_user_id, 1)
  on conflict (user_id) do update
    set simulations_started = public.cybakong_public_progress.simulations_started + 1,
        updated_at = now();

  return jsonb_build_object('allowed', true, 'attempt', to_jsonb(v_attempt), 'resumed', false);
end;
$function$;

create or replace function public.record_cybakong_public_simulation_lab_event(
  p_user_id uuid,
  p_attempt_id uuid,
  p_event_key text,
  p_event_type text,
  p_stage_id text default null,
  p_option_id text default null,
  p_risk_score integer default null,
  p_payload jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_event public.cybakong_public_simulation_lab_events%rowtype;
  v_sequence integer;
begin
  if p_user_id is null or p_attempt_id is null
    or p_event_key is null or length(p_event_key) not between 1 and 160
    or p_event_type is null or p_event_type not in ('decision', 'evidence_step', 'evidence_answer',
      'stage_reached', 'risk_updated', 'resume_marker', 'challenge_started')
    or (p_risk_score is not null and p_risk_score not between 0 and 100)
    or p_payload is null or jsonb_typeof(p_payload) <> 'object' then
    raise exception 'Invalid public simulation event input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;
  if v_attempt.status <> 'in_progress' then raise exception 'Public simulation attempt is not in progress'; end if;

  select * into v_event
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id and event_key = p_event_key;
  if found then
    return jsonb_build_object('saved', true, 'duplicate', true, 'event', to_jsonb(v_event));
  end if;

  select coalesce(max(sequence_number), 0) + 1 into v_sequence
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id;

  insert into public.cybakong_public_simulation_lab_events
    (attempt_id, user_id, event_key, event_type, stage_id, option_id, risk_score, payload, sequence_number)
  values
    (p_attempt_id, p_user_id, p_event_key, p_event_type, p_stage_id, p_option_id,
     p_risk_score, p_payload, v_sequence)
  returning * into v_event;

  update public.cybakong_public_simulation_lab_attempts
     set current_stage_id = coalesce(p_stage_id, current_stage_id),
         risk_score = coalesce(p_risk_score, risk_score),
         last_activity_at = now(),
         updated_at = now()
   where id = p_attempt_id and user_id = p_user_id;

  return jsonb_build_object('saved', true, 'duplicate', false, 'event', to_jsonb(v_event));
end;
$function$;

create or replace function public.complete_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_first_completion boolean;
  v_award integer := 0;
  v_total_xp integer;
  v_now timestamptz := now();
begin
  if p_user_id is null or p_attempt_id is null
    or p_xp_reward is null or p_xp_reward < 0 or p_xp_reward > 500
    or (p_final_risk_score is not null and p_final_risk_score not between 0 and 100)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object' then
    raise exception 'Invalid public simulation completion input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;

  if v_attempt.status = 'completed' then
    return jsonb_build_object('completed', true, 'alreadyCompleted', true,
      'firstScenarioCompletion', coalesce((v_attempt.metadata ->> 'firstScenarioCompletion')::boolean, false),
      'xpAwarded', v_attempt.xp_awarded, 'attemptId', v_attempt.id);
  end if;
  if v_attempt.status <> 'in_progress' then
    raise exception 'Public simulation attempt cannot be completed';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || v_attempt.scenario_id, 0));

  select not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts a
     where a.user_id = p_user_id and a.scenario_id = v_attempt.scenario_id
       and a.status = 'completed' and a.id <> v_attempt.id
  ) into v_first_completion;

  if v_first_completion and p_xp_reward > 0 then
    insert into public.cybakong_public_xp_events(user_id, source_type, source_id, xp_delta, metadata)
    values (p_user_id, 'simulation', v_attempt.scenario_id, p_xp_reward,
      jsonb_build_object('attemptId', p_attempt_id, 'riskScore', coalesce(p_final_risk_score, v_attempt.risk_score)))
    on conflict (user_id, source_type, source_id) do nothing;
    if found then v_award := p_xp_reward; end if;
  end if;

  update public.cybakong_public_simulation_lab_attempts
     set status = 'completed',
         xp_awarded = v_award,
         completed_at = v_now,
         last_activity_at = v_now,
         risk_score = coalesce(p_final_risk_score, risk_score),
         metadata = metadata || p_metadata || jsonb_build_object('firstScenarioCompletion', v_first_completion),
         updated_at = v_now
   where id = p_attempt_id and user_id = p_user_id;

  insert into public.cybakong_public_progress(user_id, simulations_completed, total_xp, current_level, last_activity_at)
  values (p_user_id, case when v_first_completion then 1 else 0 end, v_award,
    least(20, floor(v_award::numeric / 1000)::integer + 1), v_now)
  on conflict (user_id) do update
    set simulations_completed = public.cybakong_public_progress.simulations_completed
          + case when v_first_completion then 1 else 0 end,
        total_xp = public.cybakong_public_progress.total_xp + v_award,
        current_level = least(20, floor((public.cybakong_public_progress.total_xp + v_award)::numeric / 1000)::integer + 1),
        last_activity_at = v_now,
        updated_at = v_now
  returning total_xp into v_total_xp;

  return jsonb_build_object('completed', true, 'alreadyCompleted', false,
    'firstScenarioCompletion', v_first_completion, 'xpAwarded', v_award,
    'totalXp', v_total_xp, 'attemptId', p_attempt_id);
end;
$function$;

revoke all on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) from public, anon, authenticated;
revoke all on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) from public, anon, authenticated;
revoke all on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) from public, anon, authenticated;
grant execute on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) to service_role;
grant execute on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) to service_role;
grant execute on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) to service_role;

  on conflict (id) do nothing
  returning user_id, scenario_id, status
),
attempt_totals as (
  select user_id, count(*)::integer as started_count,
         count(distinct scenario_id) filter (where status = 'completed')::integer as completed_count
    from migrated_attempts group by user_id
),
xp_candidates as (
  select substring(a.pi_uid from 8)::uuid as user_id, a.scenario_id as source_id,
         sum(a.xp_awarded)::integer as xp_delta,
         jsonb_build_object('migratedFrom','cybertrust_pi_simulation_attempts') as metadata
    from public.cybertrust_pi_simulation_attempts a
   where a.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}
alter table public.cybakong_public_simulation_lab_events enable row level security;
revoke all on public.cybakong_public_simulation_lab_attempts from anon, authenticated;
revoke all on public.cybakong_public_simulation_lab_events from anon, authenticated;
grant all on public.cybakong_public_simulation_lab_attempts to service_role;
grant all on public.cybakong_public_simulation_lab_events to service_role;

create or replace function public.start_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_attempt_number integer;
  v_used integer;
  v_premium boolean;
begin
  if p_user_id is null
    or p_scenario_id is null or length(trim(p_scenario_id)) not between 1 and 180
    or p_scenario_slug is null or length(trim(p_scenario_slug)) not between 1 and 180
    or p_scenario_title is null or length(trim(p_scenario_title)) not between 1 and 240
    or (p_scenario_category is not null and length(p_scenario_category) > 120)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object'
    or p_force_new is null then
    raise exception 'Invalid public Simulation Lab start input';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || trim(p_scenario_id), 0));

  if not p_force_new then
    select * into v_attempt
      from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
     order by attempt_number desc, started_at desc
     limit 1 for update;
    if found then
      return jsonb_build_object('attempt', to_jsonb(v_attempt), 'resumed', true);
    end if;
  elsif exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
  ) then
    raise exception 'An unfinished public simulation attempt already exists';
  end if;

  v_premium := public.cybakong_public_user_has_premium(p_user_id, now());
  select count(distinct scenario_id)::integer into v_used
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id;

  if not v_premium and v_used >= 2 and not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
  ) then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', 2);
  end if;

  select coalesce(max(attempt_number), 0) + 1 into v_attempt_number
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id and scenario_id = trim(p_scenario_id);

  insert into public.cybakong_public_simulation_lab_attempts
    (user_id, scenario_id, scenario_slug, scenario_title, scenario_category, attempt_number, metadata)
  values
    (p_user_id, trim(p_scenario_id), trim(p_scenario_slug), trim(p_scenario_title),
     nullif(trim(coalesce(p_scenario_category, '')), ''), v_attempt_number, p_metadata)
  returning * into v_attempt;

  insert into public.cybakong_public_progress(user_id, simulations_started)
  values (p_user_id, 1)
  on conflict (user_id) do update
    set simulations_started = public.cybakong_public_progress.simulations_started + 1,
        updated_at = now();

  return jsonb_build_object('allowed', true, 'attempt', to_jsonb(v_attempt), 'resumed', false);
end;
$function$;

create or replace function public.record_cybakong_public_simulation_lab_event(
  p_user_id uuid,
  p_attempt_id uuid,
  p_event_key text,
  p_event_type text,
  p_stage_id text default null,
  p_option_id text default null,
  p_risk_score integer default null,
  p_payload jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_event public.cybakong_public_simulation_lab_events%rowtype;
  v_sequence integer;
begin
  if p_user_id is null or p_attempt_id is null
    or p_event_key is null or length(p_event_key) not between 1 and 160
    or p_event_type is null or p_event_type not in ('decision', 'evidence_step', 'evidence_answer',
      'stage_reached', 'risk_updated', 'resume_marker', 'challenge_started')
    or (p_risk_score is not null and p_risk_score not between 0 and 100)
    or p_payload is null or jsonb_typeof(p_payload) <> 'object' then
    raise exception 'Invalid public simulation event input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;
  if v_attempt.status <> 'in_progress' then raise exception 'Public simulation attempt is not in progress'; end if;

  select * into v_event
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id and event_key = p_event_key;
  if found then
    return jsonb_build_object('saved', true, 'duplicate', true, 'event', to_jsonb(v_event));
  end if;

  select coalesce(max(sequence_number), 0) + 1 into v_sequence
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id;

  insert into public.cybakong_public_simulation_lab_events
    (attempt_id, user_id, event_key, event_type, stage_id, option_id, risk_score, payload, sequence_number)
  values
    (p_attempt_id, p_user_id, p_event_key, p_event_type, p_stage_id, p_option_id,
     p_risk_score, p_payload, v_sequence)
  returning * into v_event;

  update public.cybakong_public_simulation_lab_attempts
     set current_stage_id = coalesce(p_stage_id, current_stage_id),
         risk_score = coalesce(p_risk_score, risk_score),
         last_activity_at = now(),
         updated_at = now()
   where id = p_attempt_id and user_id = p_user_id;

  return jsonb_build_object('saved', true, 'duplicate', false, 'event', to_jsonb(v_event));
end;
$function$;

create or replace function public.complete_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_first_completion boolean;
  v_award integer := 0;
  v_total_xp integer;
  v_now timestamptz := now();
begin
  if p_user_id is null or p_attempt_id is null
    or p_xp_reward is null or p_xp_reward < 0 or p_xp_reward > 500
    or (p_final_risk_score is not null and p_final_risk_score not between 0 and 100)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object' then
    raise exception 'Invalid public simulation completion input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;

  if v_attempt.status = 'completed' then
    return jsonb_build_object('completed', true, 'alreadyCompleted', true,
      'firstScenarioCompletion', coalesce((v_attempt.metadata ->> 'firstScenarioCompletion')::boolean, false),
      'xpAwarded', v_attempt.xp_awarded, 'attemptId', v_attempt.id);
  end if;
  if v_attempt.status <> 'in_progress' then
    raise exception 'Public simulation attempt cannot be completed';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || v_attempt.scenario_id, 0));

  select not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts a
     where a.user_id = p_user_id and a.scenario_id = v_attempt.scenario_id
       and a.status = 'completed' and a.id <> v_attempt.id
  ) into v_first_completion;

  if v_first_completion and p_xp_reward > 0 then
    insert into public.cybakong_public_xp_events(user_id, source_type, source_id, xp_delta, metadata)
    values (p_user_id, 'simulation', v_attempt.scenario_id, p_xp_reward,
      jsonb_build_object('attemptId', p_attempt_id, 'riskScore', coalesce(p_final_risk_score, v_attempt.risk_score)))
    on conflict (user_id, source_type, source_id) do nothing;
    if found then v_award := p_xp_reward; end if;
  end if;

  update public.cybakong_public_simulation_lab_attempts
     set status = 'completed',
         xp_awarded = v_award,
         completed_at = v_now,
         last_activity_at = v_now,
         risk_score = coalesce(p_final_risk_score, risk_score),
         metadata = metadata || p_metadata || jsonb_build_object('firstScenarioCompletion', v_first_completion),
         updated_at = v_now
   where id = p_attempt_id and user_id = p_user_id;

  insert into public.cybakong_public_progress(user_id, simulations_completed, total_xp, current_level, last_activity_at)
  values (p_user_id, case when v_first_completion then 1 else 0 end, v_award,
    least(20, floor(v_award::numeric / 1000)::integer + 1), v_now)
  on conflict (user_id) do update
    set simulations_completed = public.cybakong_public_progress.simulations_completed
          + case when v_first_completion then 1 else 0 end,
        total_xp = public.cybakong_public_progress.total_xp + v_award,
        current_level = least(20, floor((public.cybakong_public_progress.total_xp + v_award)::numeric / 1000)::integer + 1),
        last_activity_at = v_now,
        updated_at = v_now
  returning total_xp into v_total_xp;

  return jsonb_build_object('completed', true, 'alreadyCompleted', false,
    'firstScenarioCompletion', v_first_completion, 'xpAwarded', v_award,
    'totalXp', v_total_xp, 'attemptId', p_attempt_id);
end;
$function$;

revoke all on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) from public, anon, authenticated;
revoke all on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) from public, anon, authenticated;
revoke all on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) from public, anon, authenticated;
grant execute on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) to service_role;
grant execute on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) to service_role;
grant execute on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) to service_role;

     and a.status = 'completed' and a.xp_awarded > 0
   group by substring(a.pi_uid from 8)::uuid, a.scenario_id
),
migrated_xp as (
  insert into public.cybakong_public_xp_events(user_id,source_type,source_id,xp_delta,metadata)
  select user_id,'simulation',source_id,xp_delta,metadata from xp_candidates
  on conflict (user_id,source_type,source_id) do nothing
  returning user_id,xp_delta
),
xp_totals as (
  select user_id,sum(xp_delta)::integer as xp_added from migrated_xp group by user_id
),
users_to_update as (
  select user_id from attempt_totals
  union select user_id from xp_totals
)
insert into public.cybakong_public_progress
  (user_id,simulations_started,simulations_completed,total_xp,current_level,last_activity_at)
select u.user_id,coalesce(a.started_count,0),coalesce(a.completed_count,0),
       coalesce(x.xp_added,0),least(20,floor(coalesce(x.xp_added,0)::numeric/1000)::integer+1),now()
  from users_to_update u
  left join attempt_totals a using(user_id)
  left join xp_totals x using(user_id)
on conflict (user_id) do update
  set simulations_started = public.cybakong_public_progress.simulations_started + excluded.simulations_started,
      simulations_completed = public.cybakong_public_progress.simulations_completed + excluded.simulations_completed,
      total_xp = public.cybakong_public_progress.total_xp + excluded.total_xp,
      current_level = least(20,floor((public.cybakong_public_progress.total_xp + excluded.total_xp)::numeric/1000)::integer+1),
      last_activity_at = now(),
      updated_at = now();

insert into public.cybakong_public_simulation_lab_events
  (id,attempt_id,user_id,event_key,event_type,stage_id,option_id,risk_score,payload,sequence_number,created_at)
select e.id,e.attempt_id,substring(e.pi_uid from 8)::uuid,e.event_key,e.event_type,
       e.stage_id,e.option_id,e.risk_score,e.payload,e.sequence_number,e.created_at
  from public.cybertrust_pi_simulation_events e
  join public.cybertrust_pi_simulation_attempts a on a.id=e.attempt_id and a.pi_uid=e.pi_uid
 where e.pi_uid ~ '^public:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}
alter table public.cybakong_public_simulation_lab_events enable row level security;
revoke all on public.cybakong_public_simulation_lab_attempts from anon, authenticated;
revoke all on public.cybakong_public_simulation_lab_events from anon, authenticated;
grant all on public.cybakong_public_simulation_lab_attempts to service_role;
grant all on public.cybakong_public_simulation_lab_events to service_role;

create or replace function public.start_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_attempt_number integer;
  v_used integer;
  v_premium boolean;
begin
  if p_user_id is null
    or p_scenario_id is null or length(trim(p_scenario_id)) not between 1 and 180
    or p_scenario_slug is null or length(trim(p_scenario_slug)) not between 1 and 180
    or p_scenario_title is null or length(trim(p_scenario_title)) not between 1 and 240
    or (p_scenario_category is not null and length(p_scenario_category) > 120)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object'
    or p_force_new is null then
    raise exception 'Invalid public Simulation Lab start input';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || trim(p_scenario_id), 0));

  if not p_force_new then
    select * into v_attempt
      from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
     order by attempt_number desc, started_at desc
     limit 1 for update;
    if found then
      return jsonb_build_object('attempt', to_jsonb(v_attempt), 'resumed', true);
    end if;
  elsif exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
  ) then
    raise exception 'An unfinished public simulation attempt already exists';
  end if;

  v_premium := public.cybakong_public_user_has_premium(p_user_id, now());
  select count(distinct scenario_id)::integer into v_used
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id;

  if not v_premium and v_used >= 2 and not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
  ) then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', 2);
  end if;

  select coalesce(max(attempt_number), 0) + 1 into v_attempt_number
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id and scenario_id = trim(p_scenario_id);

  insert into public.cybakong_public_simulation_lab_attempts
    (user_id, scenario_id, scenario_slug, scenario_title, scenario_category, attempt_number, metadata)
  values
    (p_user_id, trim(p_scenario_id), trim(p_scenario_slug), trim(p_scenario_title),
     nullif(trim(coalesce(p_scenario_category, '')), ''), v_attempt_number, p_metadata)
  returning * into v_attempt;

  insert into public.cybakong_public_progress(user_id, simulations_started)
  values (p_user_id, 1)
  on conflict (user_id) do update
    set simulations_started = public.cybakong_public_progress.simulations_started + 1,
        updated_at = now();

  return jsonb_build_object('allowed', true, 'attempt', to_jsonb(v_attempt), 'resumed', false);
end;
$function$;

create or replace function public.record_cybakong_public_simulation_lab_event(
  p_user_id uuid,
  p_attempt_id uuid,
  p_event_key text,
  p_event_type text,
  p_stage_id text default null,
  p_option_id text default null,
  p_risk_score integer default null,
  p_payload jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_event public.cybakong_public_simulation_lab_events%rowtype;
  v_sequence integer;
begin
  if p_user_id is null or p_attempt_id is null
    or p_event_key is null or length(p_event_key) not between 1 and 160
    or p_event_type is null or p_event_type not in ('decision', 'evidence_step', 'evidence_answer',
      'stage_reached', 'risk_updated', 'resume_marker', 'challenge_started')
    or (p_risk_score is not null and p_risk_score not between 0 and 100)
    or p_payload is null or jsonb_typeof(p_payload) <> 'object' then
    raise exception 'Invalid public simulation event input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;
  if v_attempt.status <> 'in_progress' then raise exception 'Public simulation attempt is not in progress'; end if;

  select * into v_event
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id and event_key = p_event_key;
  if found then
    return jsonb_build_object('saved', true, 'duplicate', true, 'event', to_jsonb(v_event));
  end if;

  select coalesce(max(sequence_number), 0) + 1 into v_sequence
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id;

  insert into public.cybakong_public_simulation_lab_events
    (attempt_id, user_id, event_key, event_type, stage_id, option_id, risk_score, payload, sequence_number)
  values
    (p_attempt_id, p_user_id, p_event_key, p_event_type, p_stage_id, p_option_id,
     p_risk_score, p_payload, v_sequence)
  returning * into v_event;

  update public.cybakong_public_simulation_lab_attempts
     set current_stage_id = coalesce(p_stage_id, current_stage_id),
         risk_score = coalesce(p_risk_score, risk_score),
         last_activity_at = now(),
         updated_at = now()
   where id = p_attempt_id and user_id = p_user_id;

  return jsonb_build_object('saved', true, 'duplicate', false, 'event', to_jsonb(v_event));
end;
$function$;

create or replace function public.complete_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_first_completion boolean;
  v_award integer := 0;
  v_total_xp integer;
  v_now timestamptz := now();
begin
  if p_user_id is null or p_attempt_id is null
    or p_xp_reward is null or p_xp_reward < 0 or p_xp_reward > 500
    or (p_final_risk_score is not null and p_final_risk_score not between 0 and 100)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object' then
    raise exception 'Invalid public simulation completion input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;

  if v_attempt.status = 'completed' then
    return jsonb_build_object('completed', true, 'alreadyCompleted', true,
      'firstScenarioCompletion', coalesce((v_attempt.metadata ->> 'firstScenarioCompletion')::boolean, false),
      'xpAwarded', v_attempt.xp_awarded, 'attemptId', v_attempt.id);
  end if;
  if v_attempt.status <> 'in_progress' then
    raise exception 'Public simulation attempt cannot be completed';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || v_attempt.scenario_id, 0));

  select not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts a
     where a.user_id = p_user_id and a.scenario_id = v_attempt.scenario_id
       and a.status = 'completed' and a.id <> v_attempt.id
  ) into v_first_completion;

  if v_first_completion and p_xp_reward > 0 then
    insert into public.cybakong_public_xp_events(user_id, source_type, source_id, xp_delta, metadata)
    values (p_user_id, 'simulation', v_attempt.scenario_id, p_xp_reward,
      jsonb_build_object('attemptId', p_attempt_id, 'riskScore', coalesce(p_final_risk_score, v_attempt.risk_score)))
    on conflict (user_id, source_type, source_id) do nothing;
    if found then v_award := p_xp_reward; end if;
  end if;

  update public.cybakong_public_simulation_lab_attempts
     set status = 'completed',
         xp_awarded = v_award,
         completed_at = v_now,
         last_activity_at = v_now,
         risk_score = coalesce(p_final_risk_score, risk_score),
         metadata = metadata || p_metadata || jsonb_build_object('firstScenarioCompletion', v_first_completion),
         updated_at = v_now
   where id = p_attempt_id and user_id = p_user_id;

  insert into public.cybakong_public_progress(user_id, simulations_completed, total_xp, current_level, last_activity_at)
  values (p_user_id, case when v_first_completion then 1 else 0 end, v_award,
    least(20, floor(v_award::numeric / 1000)::integer + 1), v_now)
  on conflict (user_id) do update
    set simulations_completed = public.cybakong_public_progress.simulations_completed
          + case when v_first_completion then 1 else 0 end,
        total_xp = public.cybakong_public_progress.total_xp + v_award,
        current_level = least(20, floor((public.cybakong_public_progress.total_xp + v_award)::numeric / 1000)::integer + 1),
        last_activity_at = v_now,
        updated_at = v_now
  returning total_xp into v_total_xp;

  return jsonb_build_object('completed', true, 'alreadyCompleted', false,
    'firstScenarioCompletion', v_first_completion, 'xpAwarded', v_award,
    'totalXp', v_total_xp, 'attemptId', p_attempt_id);
end;
$function$;

revoke all on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) from public, anon, authenticated;
revoke all on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) from public, anon, authenticated;
revoke all on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) from public, anon, authenticated;
grant execute on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) to service_role;
grant execute on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) to service_role;
grant execute on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) to service_role;

on conflict (id) do nothing;

alter table public.cybakong_public_simulation_lab_attempts enable row level security;
alter table public.cybakong_public_simulation_lab_events enable row level security;
revoke all on public.cybakong_public_simulation_lab_attempts from anon, authenticated;
revoke all on public.cybakong_public_simulation_lab_events from anon, authenticated;
grant all on public.cybakong_public_simulation_lab_attempts to service_role;
grant all on public.cybakong_public_simulation_lab_events to service_role;

create or replace function public.start_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_attempt_number integer;
  v_used integer;
  v_premium boolean;
begin
  if p_user_id is null
    or p_scenario_id is null or length(trim(p_scenario_id)) not between 1 and 180
    or p_scenario_slug is null or length(trim(p_scenario_slug)) not between 1 and 180
    or p_scenario_title is null or length(trim(p_scenario_title)) not between 1 and 240
    or (p_scenario_category is not null and length(p_scenario_category) > 120)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object'
    or p_force_new is null then
    raise exception 'Invalid public Simulation Lab start input';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || trim(p_scenario_id), 0));

  if not p_force_new then
    select * into v_attempt
      from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
     order by attempt_number desc, started_at desc
     limit 1 for update;
    if found then
      return jsonb_build_object('attempt', to_jsonb(v_attempt), 'resumed', true);
    end if;
  elsif exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
       and status = 'in_progress'
  ) then
    raise exception 'An unfinished public simulation attempt already exists';
  end if;

  v_premium := public.cybakong_public_user_has_premium(p_user_id, now());
  select count(distinct scenario_id)::integer into v_used
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id;

  if not v_premium and v_used >= 2 and not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts
     where user_id = p_user_id and scenario_id = trim(p_scenario_id)
  ) then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', 2);
  end if;

  select coalesce(max(attempt_number), 0) + 1 into v_attempt_number
    from public.cybakong_public_simulation_lab_attempts
   where user_id = p_user_id and scenario_id = trim(p_scenario_id);

  insert into public.cybakong_public_simulation_lab_attempts
    (user_id, scenario_id, scenario_slug, scenario_title, scenario_category, attempt_number, metadata)
  values
    (p_user_id, trim(p_scenario_id), trim(p_scenario_slug), trim(p_scenario_title),
     nullif(trim(coalesce(p_scenario_category, '')), ''), v_attempt_number, p_metadata)
  returning * into v_attempt;

  insert into public.cybakong_public_progress(user_id, simulations_started)
  values (p_user_id, 1)
  on conflict (user_id) do update
    set simulations_started = public.cybakong_public_progress.simulations_started + 1,
        updated_at = now();

  return jsonb_build_object('allowed', true, 'attempt', to_jsonb(v_attempt), 'resumed', false);
end;
$function$;

create or replace function public.record_cybakong_public_simulation_lab_event(
  p_user_id uuid,
  p_attempt_id uuid,
  p_event_key text,
  p_event_type text,
  p_stage_id text default null,
  p_option_id text default null,
  p_risk_score integer default null,
  p_payload jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_event public.cybakong_public_simulation_lab_events%rowtype;
  v_sequence integer;
begin
  if p_user_id is null or p_attempt_id is null
    or p_event_key is null or length(p_event_key) not between 1 and 160
    or p_event_type is null or p_event_type not in ('decision', 'evidence_step', 'evidence_answer',
      'stage_reached', 'risk_updated', 'resume_marker', 'challenge_started')
    or (p_risk_score is not null and p_risk_score not between 0 and 100)
    or p_payload is null or jsonb_typeof(p_payload) <> 'object' then
    raise exception 'Invalid public simulation event input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;
  if v_attempt.status <> 'in_progress' then raise exception 'Public simulation attempt is not in progress'; end if;

  select * into v_event
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id and event_key = p_event_key;
  if found then
    return jsonb_build_object('saved', true, 'duplicate', true, 'event', to_jsonb(v_event));
  end if;

  select coalesce(max(sequence_number), 0) + 1 into v_sequence
    from public.cybakong_public_simulation_lab_events
   where attempt_id = p_attempt_id;

  insert into public.cybakong_public_simulation_lab_events
    (attempt_id, user_id, event_key, event_type, stage_id, option_id, risk_score, payload, sequence_number)
  values
    (p_attempt_id, p_user_id, p_event_key, p_event_type, p_stage_id, p_option_id,
     p_risk_score, p_payload, v_sequence)
  returning * into v_event;

  update public.cybakong_public_simulation_lab_attempts
     set current_stage_id = coalesce(p_stage_id, current_stage_id),
         risk_score = coalesce(p_risk_score, risk_score),
         last_activity_at = now(),
         updated_at = now()
   where id = p_attempt_id and user_id = p_user_id;

  return jsonb_build_object('saved', true, 'duplicate', false, 'event', to_jsonb(v_event));
end;
$function$;

create or replace function public.complete_cybakong_public_simulation_lab_attempt(
  p_user_id uuid,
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
  v_attempt public.cybakong_public_simulation_lab_attempts%rowtype;
  v_first_completion boolean;
  v_award integer := 0;
  v_total_xp integer;
  v_now timestamptz := now();
begin
  if p_user_id is null or p_attempt_id is null
    or p_xp_reward is null or p_xp_reward < 0 or p_xp_reward > 500
    or (p_final_risk_score is not null and p_final_risk_score not between 0 and 100)
    or p_metadata is null or jsonb_typeof(p_metadata) <> 'object' then
    raise exception 'Invalid public simulation completion input';
  end if;

  select * into v_attempt
    from public.cybakong_public_simulation_lab_attempts
   where id = p_attempt_id and user_id = p_user_id
   for update;
  if not found then raise exception 'Public simulation attempt not found'; end if;

  if v_attempt.status = 'completed' then
    return jsonb_build_object('completed', true, 'alreadyCompleted', true,
      'firstScenarioCompletion', coalesce((v_attempt.metadata ->> 'firstScenarioCompletion')::boolean, false),
      'xpAwarded', v_attempt.xp_awarded, 'attemptId', v_attempt.id);
  end if;
  if v_attempt.status <> 'in_progress' then
    raise exception 'Public simulation attempt cannot be completed';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_user_id::text || ':' || v_attempt.scenario_id, 0));

  select not exists (
    select 1 from public.cybakong_public_simulation_lab_attempts a
     where a.user_id = p_user_id and a.scenario_id = v_attempt.scenario_id
       and a.status = 'completed' and a.id <> v_attempt.id
  ) into v_first_completion;

  if v_first_completion and p_xp_reward > 0 then
    insert into public.cybakong_public_xp_events(user_id, source_type, source_id, xp_delta, metadata)
    values (p_user_id, 'simulation', v_attempt.scenario_id, p_xp_reward,
      jsonb_build_object('attemptId', p_attempt_id, 'riskScore', coalesce(p_final_risk_score, v_attempt.risk_score)))
    on conflict (user_id, source_type, source_id) do nothing;
    if found then v_award := p_xp_reward; end if;
  end if;

  update public.cybakong_public_simulation_lab_attempts
     set status = 'completed',
         xp_awarded = v_award,
         completed_at = v_now,
         last_activity_at = v_now,
         risk_score = coalesce(p_final_risk_score, risk_score),
         metadata = metadata || p_metadata || jsonb_build_object('firstScenarioCompletion', v_first_completion),
         updated_at = v_now
   where id = p_attempt_id and user_id = p_user_id;

  insert into public.cybakong_public_progress(user_id, simulations_completed, total_xp, current_level, last_activity_at)
  values (p_user_id, case when v_first_completion then 1 else 0 end, v_award,
    least(20, floor(v_award::numeric / 1000)::integer + 1), v_now)
  on conflict (user_id) do update
    set simulations_completed = public.cybakong_public_progress.simulations_completed
          + case when v_first_completion then 1 else 0 end,
        total_xp = public.cybakong_public_progress.total_xp + v_award,
        current_level = least(20, floor((public.cybakong_public_progress.total_xp + v_award)::numeric / 1000)::integer + 1),
        last_activity_at = v_now,
        updated_at = v_now
  returning total_xp into v_total_xp;

  return jsonb_build_object('completed', true, 'alreadyCompleted', false,
    'firstScenarioCompletion', v_first_completion, 'xpAwarded', v_award,
    'totalXp', v_total_xp, 'attemptId', p_attempt_id);
end;
$function$;

revoke all on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) from public, anon, authenticated;
revoke all on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) from public, anon, authenticated;
revoke all on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) from public, anon, authenticated;
grant execute on function public.start_cybakong_public_simulation_lab_attempt(uuid, text, text, text, text, jsonb, boolean) to service_role;
grant execute on function public.record_cybakong_public_simulation_lab_event(uuid, uuid, text, text, text, text, integer, jsonb) to service_role;
grant execute on function public.complete_cybakong_public_simulation_lab_attempt(uuid, uuid, integer, integer, jsonb) to service_role;
