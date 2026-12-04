-- Public CybaKong event-driven notifications.
-- All recipients are Supabase Auth UUIDs; no Pioneer pi_uid records are touched.

create or replace function public.cybakong_public_notify_lesson_completion()
returns trigger language plpgsql security definer set search_path = ''
as $function$
begin
  if new.status = 'completed' and (tg_op = 'INSERT' or old.status is distinct from 'completed') then
    perform public.cybakong_public_emit_notification(
      new.user_id, 'academy_lesson_completed', 'Learning lesson completed',
      'You completed a lesson in ' || new.module_slug || '. Your learning progress has been updated.',
      jsonb_build_object('lesson_id', new.lesson_id, 'module_slug', new.module_slug, 'href', '/cybakong/academy'),
      'public-academy-lesson:completed:' || new.user_id::text || ':' || new.lesson_id
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_public_notify_lesson_completion() from public, anon, authenticated;
drop trigger if exists cybakong_public_lesson_completion_notification on public.cybakong_public_lesson_progress;
create trigger cybakong_public_lesson_completion_notification
after insert or update of status on public.cybakong_public_lesson_progress
for each row execute function public.cybakong_public_notify_lesson_completion();

create or replace function public.cybakong_public_notify_simulation_completion()
returns trigger language plpgsql security definer set search_path = ''
as $function$
begin
  if new.status = 'completed' and (tg_op = 'INSERT' or old.status is distinct from 'completed') then
    perform public.cybakong_public_emit_notification(
      new.user_id, 'simulation_completed', 'Simulation completed',
      'You completed a Simulation Lab scenario. Your result and XP have been recorded.',
      jsonb_build_object('attempt_id', new.id, 'scenario_id', new.scenario_id,
        'scenario_category', new.scenario_category, 'score', new.score,
        'xp_awarded', new.xp_awarded, 'href', '/cybakong/dashboard'),
      'public-simulation:completed:' || new.id::text || ':' || new.user_id::text
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_public_notify_simulation_completion() from public, anon, authenticated;
drop trigger if exists cybakong_public_simulation_completion_notification on public.cybakong_public_simulation_attempts;
create trigger cybakong_public_simulation_completion_notification
after insert or update of status on public.cybakong_public_simulation_attempts
for each row execute function public.cybakong_public_notify_simulation_completion();

create or replace function public.cybakong_public_notify_clinic_completion()
returns trigger language plpgsql security definer set search_path = ''
as $function$
begin
  perform public.cybakong_public_emit_notification(
    new.user_id,
    case when new.assessment_type = 'business' then 'security_clinic_business_completed' else 'security_clinic_personal_completed' end,
    case when new.assessment_type = 'business' then 'Business Security Clinic assessment complete' else 'Personal Security Clinic assessment complete' end,
    case when new.assessment_type = 'business'
      then 'Your business security assessment for ' || coalesce(new.organisation_name, 'your organisation') || ' is complete. Review the findings and recommendations.'
      else 'Your personal security assessment is complete. Review your score, strengths and recommended improvements.'
    end,
    jsonb_build_object('assessment_id', new.id, 'assessment_type', new.assessment_type,
      'domain_id', new.domain_id, 'overall_score', new.overall_score,
      'risk_level', new.risk_level, 'href', '/cybakong/security-clinic'),
    'public-security-clinic:completed:' || new.id::text || ':' || new.user_id::text
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_public_notify_clinic_completion() from public, anon, authenticated;
drop trigger if exists cybakong_public_clinic_completion_notification on public.cybakong_public_clinic_assessments;
create trigger cybakong_public_clinic_completion_notification
after insert on public.cybakong_public_clinic_assessments
for each row execute function public.cybakong_public_notify_clinic_completion();

create or replace function public.cybakong_public_notify_achievement_unlock()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare v_title text; v_xp integer;
begin
  select c.title, c.xp_reward into v_title, v_xp
  from public.cybakong_public_achievement_catalog c
  where c.achievement_key = new.achievement_key;

  perform public.cybakong_public_emit_notification(
    new.user_id, 'achievement_unlocked', 'New achievement unlocked',
    'You unlocked "' || coalesce(v_title, new.achievement_key) || '".' ||
      case when coalesce(v_xp, 0) > 0 then ' You earned ' || v_xp::text || ' XP.' else '' end,
    jsonb_build_object('achievement_key', new.achievement_key, 'achievement_title', v_title,
      'xp_reward', v_xp, 'href', '/cybakong/dashboard'),
    'public-achievement:unlocked:' || new.user_id::text || ':' || new.achievement_key
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_public_notify_achievement_unlock() from public, anon, authenticated;
drop trigger if exists cybakong_public_achievement_unlock_notification on public.cybakong_public_achievements;
create trigger cybakong_public_achievement_unlock_notification
after insert on public.cybakong_public_achievements
for each row execute function public.cybakong_public_notify_achievement_unlock();

create or replace function public.cybakong_public_notify_level_up()
returns trigger language plpgsql security definer set search_path = ''
as $function$
begin
  if new.current_level > old.current_level then
    perform public.cybakong_public_emit_notification(
      new.user_id, 'level_up', 'You reached a new CybaKong level',
      'Congratulations! You advanced from level ' || old.current_level::text ||
        ' to level ' || new.current_level::text || '.',
      jsonb_build_object('previous_level', old.current_level, 'current_level', new.current_level,
        'total_xp', new.total_xp, 'href', '/cybakong/dashboard'),
      'public-level-up:' || new.user_id::text || ':' || new.current_level::text
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_public_notify_level_up() from public, anon, authenticated;
drop trigger if exists cybakong_public_level_up_notification on public.cybakong_public_progress;
create trigger cybakong_public_level_up_notification
after update of current_level on public.cybakong_public_progress
for each row execute function public.cybakong_public_notify_level_up();

create or replace function public.cybakong_public_notify_payment_status()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare v_type text; v_title text; v_body text;
begin
  if new.status is not distinct from old.status then return new; end if;
  if new.status = 'success' then
    v_type := 'premium_payment_success'; v_title := 'Premium payment successful';
    v_body := 'Your CybaKong Premium payment was verified successfully.';
  elsif new.status = 'failed' then
    v_type := 'premium_payment_failed'; v_title := 'Premium payment unsuccessful';
    v_body := 'Your Premium payment could not be completed. Review the payment status before trying again.';
  elsif new.status = 'refunded' then
    v_type := 'premium_payment_refunded'; v_title := 'Premium payment refunded';
    v_body := 'A refund has been recorded for your Premium payment.';
  elsif new.status = 'reversed' then
    v_type := 'premium_payment_reversed'; v_title := 'Premium payment reversed';
    v_body := 'Your Premium payment was reversed. Please review your membership status.';
  else return new;
  end if;
  perform public.cybakong_public_emit_notification(
    new.user_id, v_type, v_title, v_body,
    jsonb_build_object('payment_id', new.id, 'plan_key', new.plan_key, 'status', new.status,
      'href', '/cybakong/premium'),
    'public-premium-payment:' || new.id::text || ':' || new.status
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_public_notify_payment_status() from public, anon, authenticated;
drop trigger if exists cybakong_public_payment_status_notification on public.cybakong_public_payments;
create trigger cybakong_public_payment_status_notification
after update of status on public.cybakong_public_payments
for each row execute function public.cybakong_public_notify_payment_status();

create or replace function public.cybakong_public_notify_subscription_status()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare v_type text; v_title text; v_body text;
begin
  if tg_op = 'INSERT' then
    if new.status <> 'active' then return new; end if;
  elsif new.status is not distinct from old.status then
    return new;
  end if;
  if new.status = 'active' then
    v_type := 'premium_activated'; v_title := 'CybaKong Premium is active';
    v_body := 'Your Premium subscription is now active. Your upgraded platform access is ready.';
  elsif new.status = 'past_due' then
    v_type := 'premium_past_due'; v_title := 'Premium payment needs attention';
    v_body := 'We could not confirm your latest subscription payment. Review your billing details to maintain Premium access.';
  elsif new.status = 'expired' then
    v_type := 'premium_expired'; v_title := 'Your Premium subscription has expired';
    v_body := 'Your Premium subscription has expired. Review your plan and access options.';
  elsif new.status = 'cancelled' then
    v_type := 'premium_cancelled'; v_title := 'Your Premium subscription was cancelled';
    v_body := 'Your Premium subscription has been cancelled.';
  else return new;
  end if;
  perform public.cybakong_public_emit_notification(
    new.user_id, v_type, v_title, v_body,
    jsonb_build_object('subscription_id', new.id, 'plan_key', new.plan_key,
      'current_period_end', new.current_period_end, 'href', '/cybakong/premium'),
    'public-premium-subscription:' || new.id::text || ':' || new.status
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_public_notify_subscription_status() from public, anon, authenticated;
drop trigger if exists cybakong_public_subscription_status_notification on public.cybakong_public_subscriptions;
create trigger cybakong_public_subscription_status_notification
after insert or update of status on public.cybakong_public_subscriptions
for each row execute function public.cybakong_public_notify_subscription_status();
