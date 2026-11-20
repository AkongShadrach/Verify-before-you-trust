-- Platform-wide CybaKong Pi notifications for Academy, assessments,
-- Simulation Lab, Cyber Adventure, Security Clinic, community and Premium.

create or replace function public.cybakong_pi_notify_lesson_completion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if new.status = 'completed' and (tg_op = 'INSERT' or old.status is distinct from 'completed') then
    perform public.cybakong_pi_emit_notification(
      new.pi_uid, 'academy_lesson_completed', 'Learning lesson completed',
      'You completed lesson ' || new.lesson_id || '. Your learning progress has been updated.',
      jsonb_build_object('lesson_id', new.lesson_id, 'module_slug', new.module_slug, 'href', '/pi/dashboard/academy'),
      'pi-academy-lesson:completed:' || new.pi_uid || ':' || new.lesson_id
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_lesson_completion() from public, anon, authenticated;
drop trigger if exists cybakong_pi_lesson_completion_notification on public.cybertrust_pi_individual_lesson_progress;
create trigger cybakong_pi_lesson_completion_notification
after insert or update of status on public.cybertrust_pi_individual_lesson_progress
for each row execute function public.cybakong_pi_notify_lesson_completion();

create or replace function public.cybakong_pi_notify_module_completion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if new.completed_at is not null and (
    tg_op = 'INSERT' or old.completed_at is null
  ) then
    perform public.cybakong_pi_emit_notification(
      new.pi_uid, 'academy_module_completed', 'Learning module completed',
      'You completed module ' || new.module_number || '. Your module progress and XP have been recorded.',
      jsonb_build_object('module_slug', new.module_slug, 'module_number', new.module_number, 'xp_awarded', new.xp_awarded, 'href', '/pi/dashboard/academy'),
      'pi-academy-module:completed:' || new.pi_uid || ':' || new.module_slug
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_module_completion() from public, anon, authenticated;
drop trigger if exists cybakong_pi_module_completion_notification on public.cybertrust_pi_lesson_progress;
create trigger cybakong_pi_module_completion_notification
after insert or update of completed_at on public.cybertrust_pi_lesson_progress
for each row execute function public.cybakong_pi_notify_module_completion();

create or replace function public.cybakong_pi_notify_assessment_submission()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if new.status = 'submitted' and old.status is distinct from 'submitted' then
    perform public.cybakong_pi_emit_notification(
      new.pi_uid, 'academy_assessment_submitted', 'Assessment completed',
      'Your ' || new.assessment_mode || ' assessment has been submitted. Your score is ' ||
        coalesce(new.score_percent::text || '%', 'available') || '.',
      jsonb_build_object('attempt_id', new.id, 'assessment_mode', new.assessment_mode,
        'score_percent', new.score_percent, 'xp_awarded', new.xp_awarded, 'href', '/pi/dashboard/assessment'),
      'pi-assessment:submitted:' || new.id::text || ':' || new.pi_uid
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_assessment_submission() from public, anon, authenticated;
drop trigger if exists cybakong_pi_assessment_submission_notification on public.cybertrust_assessment_attempts;
create trigger cybakong_pi_assessment_submission_notification
after update of status on public.cybertrust_assessment_attempts
for each row execute function public.cybakong_pi_notify_assessment_submission();

create or replace function public.cybakong_pi_notify_simulation_completion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_is_adventure boolean;
begin
  if new.status = 'completed' and old.status is distinct from 'completed' then
    v_is_adventure := coalesce(new.metadata ->> 'source', '') = 'cybertrust_adventure'
      or new.scenario_category = 'cybertrust_adventure';

    perform public.cybakong_pi_emit_notification(
      new.pi_uid,
      case when v_is_adventure then 'adventure_episode_completed' else 'simulation_completed' end,
      case when v_is_adventure then 'Adventure episode completed' else 'Simulation completed' end,
      case when v_is_adventure
        then 'You completed ' || coalesce(new.scenario_title, 'your Adventure episode') || '. Your mission report is ready.'
        else 'You completed ' || coalesce(new.scenario_title, 'a Simulation Lab scenario') || '. Your result and XP have been recorded.'
      end,
      jsonb_build_object('attempt_id', new.id, 'scenario_slug', new.scenario_slug,
        'scenario_title', new.scenario_title, 'xp_awarded', new.xp_awarded,
        'href', case when v_is_adventure then '/pi/dashboard/adventure' else '/pi/dashboard/simulations' end),
      'pi-simulation:completed:' || new.id::text || ':' || new.pi_uid
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_simulation_completion() from public, anon, authenticated;
drop trigger if exists cybakong_pi_simulation_completion_notification on public.cybertrust_pi_simulation_attempts;
create trigger cybakong_pi_simulation_completion_notification
after update of status on public.cybertrust_pi_simulation_attempts
for each row execute function public.cybakong_pi_notify_simulation_completion();

create or replace function public.cybakong_pi_notify_personal_clinic_completion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  perform public.cybakong_pi_emit_notification(
    new.pi_uid, 'security_clinic_personal_completed', 'Personal Security Clinic assessment complete',
    'Your personal security assessment is complete. Review your score, strengths and recommended improvements.',
    jsonb_build_object('attempt_id', new.id, 'assessment_scope', new.assessment_scope,
      'overall_score', new.overall_score, 'href', '/pi/dashboard/security'),
    'pi-security-clinic:personal:' || new.id::text || ':' || new.pi_uid
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_personal_clinic_completion() from public, anon, authenticated;
drop trigger if exists cybakong_pi_personal_clinic_completion_notification on public.cybertrust_pi_personal_security_attempts;
create trigger cybakong_pi_personal_clinic_completion_notification
after insert on public.cybertrust_pi_personal_security_attempts
for each row execute function public.cybakong_pi_notify_personal_clinic_completion();

create or replace function public.cybakong_pi_notify_business_clinic_completion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  perform public.cybakong_pi_emit_notification(
    new.pi_uid, 'security_clinic_business_completed', 'Business Security Clinic assessment complete',
    'Your business security assessment for ' || new.organisation_name || ' is complete. Review the findings and recommended improvements.',
    jsonb_build_object('attempt_id', new.id, 'organisation_name', new.organisation_name,
      'assessment_scope', new.assessment_scope, 'overall_score', new.overall_score, 'href', '/pi/dashboard/security/business'),
    'pi-security-clinic:business:' || new.id::text || ':' || new.pi_uid
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_business_clinic_completion() from public, anon, authenticated;
drop trigger if exists cybakong_pi_business_clinic_completion_notification on public.cybertrust_pi_business_security_attempts;
create trigger cybakong_pi_business_clinic_completion_notification
after insert on public.cybertrust_pi_business_security_attempts
for each row execute function public.cybakong_pi_notify_business_clinic_completion();

create or replace function public.cybakong_pi_notify_achievement_unlock()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_title text;
  v_description text;
  v_xp integer;
begin
  select a.title, a.description, a.xp_reward
    into v_title, v_description, v_xp
  from public.cybertrust_pi_achievements a
  where a.id = new.achievement_id;

  perform public.cybakong_pi_emit_notification(
    new.pi_uid, 'achievement_unlocked', 'New achievement unlocked',
    'You unlocked "' || coalesce(v_title, new.achievement_id) || '".' ||
      case when coalesce(v_xp, 0) > 0 then ' You earned ' || v_xp::text || ' XP.' else '' end,
    jsonb_build_object('achievement_id', new.achievement_id, 'achievement_title', v_title,
      'description', v_description, 'xp_reward', v_xp, 'href', '/pi/dashboard/security/progress'),
    'pi-achievement:unlocked:' || new.pi_uid || ':' || new.achievement_id
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_achievement_unlock() from public, anon, authenticated;
drop trigger if exists cybakong_pi_achievement_unlock_notification on public.cybertrust_pi_user_achievements;
create trigger cybakong_pi_achievement_unlock_notification
after insert on public.cybertrust_pi_user_achievements
for each row execute function public.cybakong_pi_notify_achievement_unlock();

create or replace function public.cybakong_pi_notify_level_up()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if new.current_level > old.current_level then
    perform public.cybakong_pi_emit_notification(
      new.pi_uid, 'level_up', 'You reached a new CybaKong level',
      'Congratulations! You advanced from level ' || old.current_level::text ||
        ' to level ' || new.current_level::text || '.',
      jsonb_build_object('previous_level', old.current_level, 'current_level', new.current_level,
        'total_xp', new.total_xp, 'href', '/pi/dashboard/security/progress'),
      'pi-level-up:' || new.pi_uid || ':' || new.current_level::text
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_level_up() from public, anon, authenticated;
drop trigger if exists cybakong_pi_level_up_notification on public.cybertrust_pi_progress;
create trigger cybakong_pi_level_up_notification
after update of current_level on public.cybertrust_pi_progress
for each row execute function public.cybakong_pi_notify_level_up();

create or replace function public.cybakong_pi_notify_community_reply()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_author_uid text;
  v_topic_title text;
begin
  select t.pi_uid, t.title into v_author_uid, v_topic_title
  from public.cybertrust_pi_community_topics t
  where t.id = new.topic_id;

  if v_author_uid is not null and v_author_uid <> new.pi_uid and new.status = 'published' then
    perform public.cybakong_pi_emit_notification(
      v_author_uid, 'community_topic_reply', 'Someone replied to your community post',
      coalesce(new.pi_username, 'A CybaKong member') || ' replied to "' || coalesce(v_topic_title, 'your post') || '".',
      jsonb_build_object('topic_id', new.topic_id, 'reply_id', new.id, 'href', '/pi/dashboard/community/' || new.topic_id::text),
      'pi-community-reply:' || new.id::text || ':' || v_author_uid
    );
  end if;
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_community_reply() from public, anon, authenticated;
drop trigger if exists cybakong_pi_community_reply_notification on public.cybertrust_pi_community_replies;
create trigger cybakong_pi_community_reply_notification
after insert or update of status on public.cybertrust_pi_community_replies
for each row execute function public.cybakong_pi_notify_community_reply();

create or replace function public.cybakong_pi_notify_community_announcement()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_recipient record;
  v_author_name text;
begin
  if new.status <> 'published' then return new; end if;
  select p.pi_username into v_author_name
  from public.cybertrust_pi_profiles p where p.pi_uid = new.author_pi_uid;

  for v_recipient in
    select p.pi_uid from public.cybertrust_pi_profiles p
    where p.pi_uid <> new.author_pi_uid
  loop
    perform public.cybakong_pi_emit_notification(
      v_recipient.pi_uid, 'community_announcement', 'New official CybaKong announcement',
      coalesce(v_author_name, 'The CybaKong team') || ' published: ' || new.title,
      jsonb_build_object('announcement_id', new.id, 'href', '/pi/dashboard/community'),
      'pi-community-announcement:' || new.id::text || ':' || v_recipient.pi_uid
    );
  end loop;
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_community_announcement() from public, anon, authenticated;
drop trigger if exists cybakong_pi_community_announcement_notification on public.cybertrust_pi_community_announcements;
create trigger cybakong_pi_community_announcement_notification
after insert or update of status on public.cybertrust_pi_community_announcements
for each row execute function public.cybakong_pi_notify_community_announcement();

create or replace function public.cybakong_pi_notify_premium_payment()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_type text;
  v_title text;
  v_body text;
begin
  if new.status is not distinct from old.status then return new; end if;
  if new.status = 'approved' then
    v_type := 'premium_payment_approved';
    v_title := 'Premium payment approved';
    v_body := 'Your Pi payment has been approved. Complete the payment in Pi to activate your Premium subscription.';
  elsif new.status = 'verified' then
    v_type := 'premium_payment_verified';
    v_title := 'Premium payment verified';
    v_body := 'Your Pi payment has been verified successfully.';
  elsif new.status = 'failed' then
    v_type := 'premium_payment_failed';
    v_title := 'Premium payment unsuccessful';
    v_body := 'Your Premium payment could not be completed. Review the payment status before trying again.';
  elsif new.status = 'refunded' then
    v_type := 'premium_payment_refunded';
    v_title := 'Premium payment refunded';
    v_body := 'A refund has been recorded for your Premium payment.';
  else
    return new;
  end if;

  perform public.cybakong_pi_emit_notification(
    new.pi_uid, v_type, v_title, v_body,
    jsonb_build_object('payment_id', new.id, 'plan_key', new.plan_key, 'status', new.status,
      'href', '/pi/dashboard/settings'),
    'pi-premium-payment:' || new.id::text || ':' || new.status
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_premium_payment() from public, anon, authenticated;
drop trigger if exists cybakong_pi_premium_payment_notification on public.cybakong_pi_payments;
create trigger cybakong_pi_premium_payment_notification
after update of status on public.cybakong_pi_payments
for each row execute function public.cybakong_pi_notify_premium_payment();

create or replace function public.cybakong_pi_notify_premium_subscription()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_type text;
  v_title text;
  v_body text;
begin
  if tg_op = 'INSERT' then
    if new.status <> 'active' then return new; end if;
  elsif new.status is not distinct from old.status then
    return new;
  end if;

  if new.status = 'active' then
    v_type := 'premium_activated';
    v_title := 'CybaKong Premium is active';
    v_body := 'Your Premium subscription is now active. Your upgraded platform access is ready.';
  elsif new.status = 'expired' then
    v_type := 'premium_expired';
    v_title := 'Your Premium subscription has expired';
    v_body := 'Your Premium subscription has expired. Review your plan and access options in settings.';
  elsif new.status = 'cancelled' then
    v_type := 'premium_cancelled';
    v_title := 'Your Premium subscription was cancelled';
    v_body := 'Your Premium subscription has been cancelled.';
  else
    return new;
  end if;

  perform public.cybakong_pi_emit_notification(
    new.pi_uid, v_type, v_title, v_body,
    jsonb_build_object('subscription_id', new.id, 'plan_key', new.plan_key,
      'expires_at', new.expires_at, 'href', '/pi/dashboard/settings'),
    'pi-premium-subscription:' || new.id::text || ':' || new.status
  );
  return new;
end;
$function$;
revoke all on function public.cybakong_pi_notify_premium_subscription() from public, anon, authenticated;
drop trigger if exists cybakong_pi_premium_subscription_notification on public.cybakong_pi_subscriptions;
create trigger cybakong_pi_premium_subscription_notification
after insert or update of status on public.cybakong_pi_subscriptions
for each row execute function public.cybakong_pi_notify_premium_subscription();
