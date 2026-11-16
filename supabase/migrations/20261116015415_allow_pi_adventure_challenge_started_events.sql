alter table public.cybertrust_pi_simulation_events
  drop constraint if exists cybertrust_pi_simulation_events_event_type_check;
alter table public.cybertrust_pi_simulation_events
  add constraint cybertrust_pi_simulation_events_event_type_check
  check (event_type = any (array['decision'::text,'evidence_step'::text,'evidence_answer'::text,'stage_reached'::text,'risk_updated'::text,'resume_marker'::text,'challenge_started'::text]));
create or replace function public.record_cybertrust_pi_simulation_event(
  p_pi_uid text,p_attempt_id uuid,p_event_key text,p_event_type text,
  p_stage_id text default null,p_option_id text default null,p_risk_score integer default null,p_payload jsonb default '{}'::jsonb
) returns jsonb language plpgsql security definer set search_path = '' as $function$
declare v_attempt public.cybertrust_pi_simulation_attempts%rowtype; v_seq integer; v_event public.cybertrust_pi_simulation_events%rowtype;
begin
 if p_pi_uid is null or p_attempt_id is null or p_event_key is null or length(p_event_key) not between 1 and 160
 or p_event_type not in ('decision','evidence_step','evidence_answer','stage_reached','risk_updated','resume_marker','challenge_started')
 or (p_risk_score is not null and p_risk_score not between 0 and 100) or p_payload is null or jsonb_typeof(p_payload)<>'object'
 then raise exception 'Invalid simulation event input'; end if;
 select * into v_attempt from public.cybertrust_pi_simulation_attempts where id=p_attempt_id and pi_uid=p_pi_uid for update;
 if not found then raise exception 'Simulation attempt not found'; end if;
 if v_attempt.status<>'in_progress' then raise exception 'Simulation attempt is not in progress'; end if;
 select * into v_event from public.cybertrust_pi_simulation_events where attempt_id=p_attempt_id and event_key=p_event_key;
 if found then return jsonb_build_object('saved',true,'duplicate',true,'event',to_jsonb(v_event)); end if;
 select coalesce(max(e.sequence_number),0)+1 into v_seq from public.cybertrust_pi_simulation_events e where e.attempt_id=p_attempt_id;
 insert into public.cybertrust_pi_simulation_events(attempt_id,pi_uid,event_key,event_type,stage_id,option_id,risk_score,payload,sequence_number)
 values(p_attempt_id,p_pi_uid,p_event_key,p_event_type,p_stage_id,p_option_id,p_risk_score,p_payload,v_seq) returning * into v_event;
 update public.cybertrust_pi_simulation_attempts set current_stage_id=coalesce(p_stage_id,current_stage_id),risk_score=coalesce(p_risk_score,risk_score),last_activity_at=now()
 where id=p_attempt_id and pi_uid=p_pi_uid;
 return jsonb_build_object('saved',true,'duplicate',false,'event',to_jsonb(v_event));
end; $function$;