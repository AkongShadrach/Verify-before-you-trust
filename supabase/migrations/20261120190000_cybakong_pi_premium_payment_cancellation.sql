-- Distinguish Pi server approval from a completed purchase.
-- "approved" is an intermediate server-side handshake, not a completed charge.
-- A checkout cancellation must also correct any misleading approval notification
-- already created for that same payment.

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
  v_updated integer := 0;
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

    -- Correct the earlier "approved" notification for this exact payment.
    -- Preserve its read state and timestamp so the notification history stays coherent.
    update public.cybakong_pi_notifications n
    set type = v_type,
        title = v_title,
        body = v_body,
        data = coalesce(n.data, '{}'::jsonb) || jsonb_build_object('status', 'cancelled')
    where n.pi_uid = new.pi_uid
      and n.type = 'premium_payment_approved'
      and n.data ->> 'payment_id' = new.id::text;

    get diagnostics v_updated = row_count;
    if v_updated > 0 then
      return new;
    end if;
  elsif new.status = 'failed' then
    v_type := 'premium_payment_failed';
    v_title := 'Premium payment unsuccessful';
    v_body := 'Your Premium payment could not be completed. Review the payment status before trying again.';
  elsif new.status = 'refunded' then
    v_type := 'premium_payment_refunded';
    v_title := 'Premium payment refunded';
    v_body := 'A refund has been recorded for your Premium payment.';
  else
    -- In particular, "approved" must never generate a user-facing notification.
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

-- Backfill historical cancellations created before this trigger correction.
-- Only notifications linked to a payment row already marked cancelled are changed.
update public.cybakong_pi_notifications n
set type = 'premium_payment_cancelled',
    title = 'Premium payment cancelled',
    body = 'You cancelled the Pi payment. Your Premium subscription was not activated and no completed purchase was recorded.',
    data = coalesce(n.data, '{}'::jsonb) || jsonb_build_object('status', 'cancelled')
where n.type = 'premium_payment_approved'
  and exists (
    select 1
    from public.cybakong_pi_payments p
    where p.id::text = n.data ->> 'payment_id'
      and p.pi_uid = n.pi_uid
      and p.status = 'cancelled'
  );
