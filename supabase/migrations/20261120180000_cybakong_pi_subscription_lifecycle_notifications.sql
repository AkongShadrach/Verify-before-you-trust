-- Process CybaKong Premium subscription lifecycle.
-- Sends a one-time 3-day expiry reminder and transitions elapsed active subscriptions
-- to expired; the existing status trigger emits the expiration notification.

create or replace function public.cybakong_pi_process_subscription_lifecycle()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_expired integer := 0;
  v_reminders integer := 0;
  v_subscription record;
begin
  update public.cybakong_pi_subscriptions
  set status = 'expired',
      updated_at = now()
  where status = 'active'
    and expires_at is not null
    and expires_at <= now();

  get diagnostics v_expired = row_count;

  for v_subscription in
    select s.id, s.pi_uid, s.plan_key, s.expires_at
    from public.cybakong_pi_subscriptions s
    where s.status = 'active'
      and s.expires_at > now()
      and s.expires_at <= now() + interval '3 days'
  loop
    perform public.cybakong_pi_emit_notification(
      v_subscription.pi_uid,
      'premium_expiry_reminder',
      'Your CybaKong Premium subscription expires soon',
      'Your ' || v_subscription.plan_key || ' Premium subscription is due to expire on ' ||
        to_char(v_subscription.expires_at at time zone 'UTC', 'DD Mon YYYY "at" HH24:MI') ||
        ' UTC. Renew in settings to keep your Premium access.',
      jsonb_build_object(
        'subscription_id', v_subscription.id,
        'plan_key', v_subscription.plan_key,
        'expires_at', v_subscription.expires_at,
        'href', '/pi/dashboard/settings'
      ),
      'pi-premium-subscription:' || v_subscription.id::text || ':expiry-reminder-3d'
    );
    v_reminders := v_reminders + 1;
  end loop;

  return jsonb_build_object(
    'expired_subscriptions', v_expired,
    'expiry_reminders_attempted', v_reminders,
    'processed_at', now()
  );
end;
$function$;

revoke all on function public.cybakong_pi_process_subscription_lifecycle() from public, anon, authenticated;
grant execute on function public.cybakong_pi_process_subscription_lifecycle() to service_role;
