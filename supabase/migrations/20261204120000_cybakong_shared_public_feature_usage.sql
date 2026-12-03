-- Shared public CybaKong feature usage and question-based assessment allowance.
-- Premium identity remains the public Supabase Auth UUID, separate from Pi UID access.

create table if not exists public.cybakong_public_feature_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  feature_key text not null,
  usage_month date not null,
  usage_count integer not null default 0 check (usage_count > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, feature_key, usage_month)
);

create index if not exists cybakong_public_feature_usage_user_month_idx
  on public.cybakong_public_feature_usage(user_id, usage_month);

alter table public.cybakong_public_feature_usage enable row level security;
revoke all on public.cybakong_public_feature_usage from public, anon, authenticated;
grant all on public.cybakong_public_feature_usage to service_role;

create or replace function public.consume_cybakong_public_tool_usage(
  p_user_id uuid,
  p_feature_key text,
  p_limit integer default 3,
  p_now timestamptz default now()
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_used integer;
  v_month date := date_trunc('month', coalesce(p_now, now()))::date;
  v_premium boolean;
begin
  if p_user_id is null or p_feature_key not in (
    'scam_analyzer','url_link_checker','message_email_analyzer',
    'crypto_safety_checker','personal_security_checker'
  ) or p_limit <> 3 then
    raise exception 'Invalid public tool usage request';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(p_user_id::text || ':public-tool:' || p_feature_key || ':' || v_month::text, 0)
  );

  v_premium := public.cybakong_public_user_has_premium(p_user_id, coalesce(p_now, now()));
  select coalesce(sum(usage_count),0)::integer into v_used
    from public.cybakong_public_feature_usage
   where user_id = p_user_id and feature_key = p_feature_key and usage_month = v_month;

  if not v_premium and v_used >= p_limit then
    return jsonb_build_object('allowed',false,'premium',false,'used',v_used,'limit',p_limit,'remaining',0,'resetsAt',(v_month + interval '1 month')::date);
  end if;

  insert into public.cybakong_public_feature_usage(user_id,feature_key,usage_month,usage_count,updated_at)
  values(p_user_id,p_feature_key,v_month,1,coalesce(p_now,now()))
  on conflict(user_id,feature_key,usage_month)
  do update set usage_count = public.cybakong_public_feature_usage.usage_count + 1,
                updated_at = excluded.updated_at
  returning usage_count into v_used;

  return jsonb_build_object('allowed',true,'premium',v_premium,'used',v_used,'limit',case when v_premium then null else p_limit end,
    'remaining',case when v_premium then null else greatest(0,p_limit-v_used) end,
    'resetsAt',(v_month + interval '1 month')::date);
end;
$function$;

revoke all on function public.consume_cybakong_public_tool_usage(uuid,text,integer,timestamptz) from public,anon,authenticated;
grant execute on function public.consume_cybakong_public_tool_usage(uuid,text,integer,timestamptz) to service_role;

-- Reserve assessment question slots across every mode. A learner gets ten
-- question slots in total, not ten per full/module/domain mode.
drop index if exists public.cybakong_public_one_free_full_assessment_per_user;

create or replace function public.enforce_cybakong_public_assessment_question_allowance()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_used integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(new.user_id::text || ':public-assessment-questions', 0)
  );

  if public.cybakong_public_user_has_premium(new.user_id, now()) then
    return new;
  end if;

  select coalesce(sum(question_count),0)::integer into v_used
    from public.cybakong_public_assessment_attempts
   where user_id = new.user_id;

  if v_used + new.question_count > 10 then
    raise exception 'Public Learning Assessment free question allowance exhausted'
      using errcode = 'P0001';
  end if;

  return new;
end;
$function$;

drop trigger if exists cybakong_public_assessment_question_allowance
  on public.cybakong_public_assessment_attempts;
create trigger cybakong_public_assessment_question_allowance
before insert on public.cybakong_public_assessment_attempts
for each row execute function public.enforce_cybakong_public_assessment_question_allowance();

revoke all on function public.enforce_cybakong_public_assessment_question_allowance() from public,anon,authenticated;
