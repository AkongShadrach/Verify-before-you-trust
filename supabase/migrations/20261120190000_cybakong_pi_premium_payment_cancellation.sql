-- Distinguish Pi server approval from a completed purchase.
-- "approved" only means CybaKong approved the payment request; it is not a charge.
-- Notify users only for verified completion, confirmed cancellation, failure or refund.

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

  if new.status = 'verified' then
    v_type := 'premium_payment_verified';
    v_title := 'Premium payment completed';
    v_body := 'Your Pi payment has been completed and verified successfully. Your Premium access is active.';
  elsif new.status = 'cancelled' then
    v_type := 'premium_payment_cancelled';
    v_title := 'Premium payment cancelled';
    v_body := 'You cancelled the Pi payment. Your Premium subscription was not activated and no completed purchase was recorded.';
  elsif new.status = 'failed' then
    v_type := 'premium_payment_failed';
    v_title := 'Premium payment unsuccessful';
    v_body := 'Your Premium payment could not be completed. Review the payment status before trying again.';
  elsif new.status = 'refunded' then
    v_type := 'premium_payment_refunded';
    v_title := 'Premium payment refunded';
    v_body := 'A refund has been recorded for your Premium payment.';
  else
    -- In particular, "approved" is a server-side handshake, not user payment approval.
    return new;
  end if;

  perform public.cybakong_pi_emit_notification(
    new.pi_uid, v_type, v_title, v_body,
    jsonb_build_object('payment_id', new.id, 'plan_key', new.plan_key, 'status', new.status,
      'href', '/pi/dashboard/premium'),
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
