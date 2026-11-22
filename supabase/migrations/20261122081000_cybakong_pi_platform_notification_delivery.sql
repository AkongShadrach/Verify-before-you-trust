-- Queue selected high-value internal notifications for delivery to Pi's
-- in-app Notification Center. Existing notification history is not backfilled.
alter table public.cybakong_pi_notifications
  add column if not exists platform_delivery_status text not null default 'not_queued'
    check (platform_delivery_status in ('not_queued','pending','sent','not_delivered','failed')),
  add column if not exists platform_delivery_id text,
  add column if not exists platform_sent_at timestamptz,
  add column if not exists platform_delivery_attempts integer not null default 0,
  add column if not exists platform_last_error text;

create index if not exists cybakong_pi_notifications_platform_pending_idx
  on public.cybakong_pi_notifications(created_at asc)
  where platform_delivery_status = 'pending';

create or replace function public.cybakong_pi_queue_platform_notification()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if new.type in (
    'competition_invitation_received',
    'competition_invitation_accepted',
    'competition_invitation_declined',
    'competition_match_completed',
    'achievement_unlocked',
    'level_up',
    'academy_module_completed',
    'academy_assessment_submitted',
    'simulation_completed',
    'adventure_episode_completed',
    'security_clinic_personal_completed',
    'security_clinic_business_completed',
    'premium_payment_verified',
    'premium_activated',
    'premium_expired',
    'premium_cancelled',
    'a2u_test_payment_completed'
  ) then
    new.platform_delivery_status := 'pending';
  else
    new.platform_delivery_status := 'not_queued';
  end if;
  return new;
end;
$function$;

revoke all on function public.cybakong_pi_queue_platform_notification() from public, anon, authenticated;
drop trigger if exists cybakong_pi_queue_platform_notification on public.cybakong_pi_notifications;
create trigger cybakong_pi_queue_platform_notification
before insert on public.cybakong_pi_notifications
for each row execute function public.cybakong_pi_queue_platform_notification();
