-- Public CybaKong Security Clinic, isolated from Pi UID records.
create table if not exists public.cybakong_public_clinic_assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  assessment_type text not null check (assessment_type in ('personal','business')),
  domain_id text not null,
  domain_title text not null,
  organisation_name text,
  organisation_type text,
  respondent_role text,
  question_count integer not null check (question_count > 0),
  applicable_count integer not null check (applicable_count > 0),
  overall_score integer not null check (overall_score between 0 and 100),
  risk_level text not null check (risk_level in ('low','moderate','high','critical')),
  domain_scores jsonb not null default '[]'::jsonb,
  strengths jsonb not null default '[]'::jsonb,
  improvement_areas jsonb not null default '[]'::jsonb,
  recommendations jsonb not null default '[]'::jsonb,
  answers jsonb not null default '[]'::jsonb,
  completed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index if not exists cybakong_public_clinic_user_created_idx
 on public.cybakong_public_clinic_assessments(user_id,completed_at desc);
create unique index if not exists cybakong_public_clinic_personal_domain_once
 on public.cybakong_public_clinic_assessments(user_id,domain_id)
 where assessment_type='personal';
alter table public.cybakong_public_clinic_assessments enable row level security;
revoke all on public.cybakong_public_clinic_assessments from anon,authenticated;
grant select on public.cybakong_public_clinic_assessments to authenticated;
grant all on public.cybakong_public_clinic_assessments to service_role;
drop policy if exists "learners read own CybaKong clinic assessments" on public.cybakong_public_clinic_assessments;
create policy "learners read own CybaKong clinic assessments"
 on public.cybakong_public_clinic_assessments for select to authenticated
 using (user_id=(select auth.uid()));

create or replace function public.complete_cybakong_public_clinic_assessment(
 p_user_id uuid, p_assessment_id uuid, p_xp integer default 25
) returns jsonb language plpgsql security definer set search_path=''
as $function$
declare v_awarded integer:=0; v_total integer;
begin
 if p_user_id is null or p_assessment_id is null or p_xp<0 or p_xp>100 then
   raise exception 'Invalid clinic reward request';
 end if;
 if not exists(select 1 from public.cybakong_public_clinic_assessments
   where id=p_assessment_id and user_id=p_user_id) then
   raise exception 'Assessment ownership check failed';
 end if;
 insert into public.cybakong_public_xp_events(user_id,source_type,source_id,xp_delta,idempotency_key,metadata)
 values(p_user_id,'assessment',p_assessment_id::text,p_xp,
   'clinic-assessment:'||p_assessment_id::text,
   jsonb_build_object('assessmentId',p_assessment_id))
 on conflict(idempotency_key) do nothing returning xp_delta into v_awarded;
 update public.cybakong_public_progress
 set total_xp=total_xp+coalesce(v_awarded,0),
     current_level=floor((total_xp+coalesce(v_awarded,0))::numeric/1000)::integer+1,
     assessments_completed=assessments_completed+case when coalesce(v_awarded,0)>0 then 1 else 0 end,
     last_activity_at=now(),updated_at=now()
 where user_id=p_user_id returning total_xp into v_total;
 if not found then raise exception 'Learner progress record not found'; end if;
 return jsonb_build_object('xpAwarded',coalesce(v_awarded,0),'totalXp',v_total);
end;
$function$;
revoke all on function public.complete_cybakong_public_clinic_assessment(uuid,uuid,integer) from public,anon,authenticated;
grant execute on function public.complete_cybakong_public_clinic_assessment(uuid,uuid,integer) to service_role;

-- Serialize allowance checks per learner and clinic type so parallel requests
-- cannot exceed the free-plan caps.
create or replace function public.enforce_cybakong_public_clinic_free_allowance()
returns trigger language plpgsql security definer set search_path=''
as $function$
declare v_used integer;
begin
 perform pg_advisory_xact_lock(hashtextextended(new.user_id::text||':'||new.assessment_type,0));
 select count(*) into v_used from public.cybakong_public_clinic_assessments
  where user_id=new.user_id and assessment_type=new.assessment_type;
 if new.assessment_type='personal' and v_used>=2 then
   raise exception 'Personal Clinic free allowance exhausted' using errcode='P0001';
 elsif new.assessment_type='business' and v_used>=1 then
   raise exception 'Business Clinic free allowance exhausted' using errcode='P0001';
 end if;
 return new;
end;
$function$;
drop trigger if exists cybakong_public_clinic_free_allowance on public.cybakong_public_clinic_assessments;
create trigger cybakong_public_clinic_free_allowance
before insert on public.cybakong_public_clinic_assessments
for each row execute function public.enforce_cybakong_public_clinic_free_allowance();
revoke all on function public.enforce_cybakong_public_clinic_free_allowance() from public,anon,authenticated;
