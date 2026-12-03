-- One authoritative Premium entitlement resolver for public CybaKong accounts.
-- This is deliberately keyed by auth.users UUIDs, not Pi UIDs.
-- Existing payments, progress, XP, achievements and attempts are preserved.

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
       and subscription.status in ('active', 'past_due')
       and subscription.starts_at is not null
       and subscription.starts_at <= coalesce(p_now, now())
       and subscription.current_period_end is not null
       and subscription.current_period_end > coalesce(p_now, now())
  );
$function$;

revoke all on function public.cybakong_public_user_has_premium(uuid, timestamptz)
  from public, anon, authenticated;
grant execute on function public.cybakong_public_user_has_premium(uuid, timestamptz)
  to service_role;

comment on function public.cybakong_public_user_has_premium(uuid, timestamptz) is
  'Returns whether a public Supabase Auth learner has a paid-through Premium period. Used by trusted server routes and feature-limit enforcement.';

-- Canonicalise historical Academy module slugs so old progress rows count
-- against the same module as their current curriculum slug.
create or replace function public.cybakong_public_academy_module_key(p_module_slug text)
returns text
language sql
immutable
set search_path = ''
as $function$
  select case p_module_slug
    when 'verify-before-you-trust' then 'the-verification-mindset'
    when 'recognize-proof-vs-appearance' then 'the-verification-mindset'
    when 'slow-down-under-pressure' then 'recognising-pressure-and-manipulation'
    when 'protect-the-email-gateway' then 'password-security'
    when 'build-strong-authentication' then 'strong-authentication-and-mfa'
    when 'secure-account-recovery' then 'secure-account-recovery'
    when 'verify-before-you-pay' then 'account-sessions-and-connected-applications'
    when 'payment-screenshots-are-not-proof' then 'payment-confirmation-and-evidence'
    when 'check-the-pos-amount' then 'pos-transaction-safety-in-nigeria'
    when 'protect-your-personal-information' then 'banking-transfer-and-marketplace-scams'
    when 'identity-information' then 'identity-documents-and-verification'
    when 'clean-up-your-digital-exposure' then 'privacy-permissions-and-digital-exposure'
    when 'spot-a-phishing-message' then 'recognise-phishing-messages'
    when 'verify-a-person-separately' then 'impersonation-and-fake-support'
    when 'recognize-fake-offers' then 'recognise-fake-opportunities'
    when 'secure-your-phone' then 'specialised-social-engineering-scams'
    when 'think-before-installing' then 'safe-applications-and-permissions'
    when 'verify-the-website' then 'sim-and-mobile-security'
    when 'protect-your-recovery-phrase' then 'protect-your-wallet-recovery-phrase'
    when 'verify-a-crypto-transaction' then 'verify-crypto-transactions'
    when 'first-response-when-something-goes-wrong' then 'understand-blockchain-networks-and-rpcs'
    when 'preserve-evidence-and-report' then 'account-and-device-compromise'
    when 'business-account-security' then 'business-security-foundations'
    when 'verify-business-payments' then 'business-access-management'
    else p_module_slug
  end;
$function$;

revoke all on function public.cybakong_public_academy_module_key(text)
  from public, anon, authenticated;
grant execute on function public.cybakong_public_academy_module_key(text)
  to service_role;

-- Academy: allow a Premium learner to open additional modules. Existing
-- progress is untouched; the free allowance applies only to new module starts.
create or replace function public.enforce_cybakong_public_academy_free_allowance()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_used_modules integer;
  v_target_module text;
begin
  if public.cybakong_public_user_has_premium(new.user_id) then
    return new;
  end if;

  perform pg_advisory_xact_lock(
    hashtextextended(new.user_id::text || ':public-academy-modules', 0)
  );

  v_target_module := public.cybakong_public_academy_module_key(new.module_slug);

  select count(distinct public.cybakong_public_academy_module_key(module_slug))::integer
    into v_used_modules
    from public.cybakong_public_lesson_progress
   where user_id = new.user_id;

  if not exists (
    select 1
      from public.cybakong_public_lesson_progress
     where user_id = new.user_id
       and public.cybakong_public_academy_module_key(module_slug) = v_target_module
  ) and v_used_modules >= 1 then
    raise exception 'Public Academy free allowance exhausted'
      using errcode = 'P0001';
  end if;

  return new;
end;
$function$;

drop trigger if exists cybakong_public_academy_free_allowance
  on public.cybakong_public_lesson_progress;
create trigger cybakong_public_academy_free_allowance
before insert on public.cybakong_public_lesson_progress
for each row execute function public.enforce_cybakong_public_academy_free_allowance();

revoke all on function public.enforce_cybakong_public_academy_free_allowance()
  from public, anon, authenticated;

-- Security Clinic: retain the existing serialized free-tier checks, but bypass
-- them for a learner whose public Premium period is currently paid through.
create or replace function public.enforce_cybakong_public_clinic_free_allowance()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_used integer;
begin
  perform pg_advisory_xact_lock(
    hashtextextended(new.user_id::text || ':' || new.assessment_type, 0)
  );

  if public.cybakong_public_user_has_premium(new.user_id) then
    return new;
  end if;

  select count(*)::integer
    into v_used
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

drop trigger if exists cybakong_public_clinic_free_allowance
  on public.cybakong_public_clinic_assessments;
create trigger cybakong_public_clinic_free_allowance
before insert on public.cybakong_public_clinic_assessments
for each row execute function public.enforce_cybakong_public_clinic_free_allowance();

revoke all on function public.enforce_cybakong_public_clinic_free_allowance()
  from public, anon, authenticated;

-- Simulation Lab: preserve the existing race-safe start and resume behaviour,
-- while making the two-scenario cap conditional on public Premium entitlement.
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
  if p_user_id is null or p_scenario_id is null
     or length(trim(p_scenario_id)) not between 1 and 180
     or p_scenario_category is null
     or length(trim(p_scenario_category)) not between 1 and 120 then
    raise exception 'Invalid public simulation start input';
  end if;

  perform pg_advisory_xact_lock(
    hashtextextended(p_user_id::text || ':public-simulations', 0)
  );

  select * into v_attempt
    from public.cybakong_public_simulation_attempts
   where user_id = p_user_id
     and scenario_id = p_scenario_id
     and status = 'in_progress'
   order by started_at desc
   limit 1
   for update;

  if found then
    return jsonb_build_object('attemptId', v_attempt.id, 'resumed', true, 'allowed', true);
  end if;

  v_is_premium := public.cybakong_public_user_has_premium(p_user_id);

  select count(distinct scenario_id)::integer
    into v_used
    from public.cybakong_public_simulation_attempts
   where user_id = p_user_id;

  if not v_is_premium and v_used >= 2 and not exists (
    select 1
      from public.cybakong_public_simulation_attempts
     where user_id = p_user_id
       and scenario_id = p_scenario_id
  ) then
    return jsonb_build_object('allowed', false, 'used', v_used, 'limit', 2);
  end if;

  insert into public.cybakong_public_simulation_attempts(
    user_id, scenario_id, scenario_category
  ) values (
    p_user_id, trim(p_scenario_id), trim(p_scenario_category)
  )
  returning * into v_attempt;

  update public.cybakong_public_progress
     set simulations_started = simulations_started + 1,
         updated_at = now()
   where user_id = p_user_id;

  return jsonb_build_object(
    'attemptId', v_attempt.id,
    'resumed', false,
    'allowed', true,
    'premium', v_is_premium
  );
end;
$function$;

revoke all on function public.start_cybakong_public_simulation(uuid, text, text)
  from public, anon, authenticated;
grant execute on function public.start_cybakong_public_simulation(uuid, text, text)
  to service_role;
