import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getBillingAdminClient, getPublicPremiumPeriodEnd } from "@/lib/cybakong-public-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function validSignature(rawBody: string, signature: string | null) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !signature) return false;
  const expected = createHmac("sha512", secret).update(rawBody).digest("hex");
  const received = Buffer.from(signature, "utf8");
  const calculated = Buffer.from(expected, "utf8");
  return received.length === calculated.length && timingSafeEqual(received, calculated);
}

export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  if (!validSignature(rawBody, request.headers.get("paystack-signature") || request.headers.get("x-paystack-signature"))) {
    return json({ error: "Invalid webhook signature." }, 401);
  }

  let event: Record<string, any>;
  try {
    event = JSON.parse(rawBody);
    if (!event || typeof event.event !== "string" || !event.data || typeof event.data !== "object") {
      return json({ error: "Invalid webhook payload." }, 400);
    }
  } catch {
    return json({ error: "Invalid webhook payload." }, 400);
  }

  const data = event.data as Record<string, any>;
  const eventKey = `${event.event}:${String(data.id || data.reference || data.subscription_code || "unknown")}`;
  const admin = getBillingAdminClient();
  let inboxId: string | null = null;

  try {
    const { data: inbox, error: insertError } = await admin
      .from("cybakong_public_payment_webhook_events")
      .insert({
        provider_event_key: eventKey,
        event_type: event.event,
        payload: event,
        processing_status: "processing",
        processing_attempts: 1,
      })
      .select("id")
      .maybeSingle();

    if (insertError?.code === "23505") {
      const { data: existingInbox, error: inboxLookupError } = await admin
        .from("cybakong_public_payment_webhook_events")
        .select("id,processing_status,processing_attempts,received_at")
        .eq("provider_event_key", eventKey)
        .maybeSingle();
      if (inboxLookupError) throw inboxLookupError;
      if (!existingInbox) throw new Error("WEBHOOK_DUPLICATE_LOOKUP_FAILED");
      if (existingInbox.processing_status === "processed") {
        return json({ received: true, duplicate: true });
      }

      const ageMs = Date.now() - new Date(existingInbox.received_at).getTime();
      if (existingInbox.processing_status === "processing" && ageMs < 5 * 60 * 1000) {
        return json({ received: true, duplicate: true, processing: true });
      }

      const { data: claimedInbox, error: claimError } = await admin
        .from("cybakong_public_payment_webhook_events")
        .update({
          processing_status: "processing",
          processing_attempts: Number(existingInbox.processing_attempts || 0) + 1,
          last_error: null,
        })
        .eq("id", existingInbox.id)
        .eq("processing_attempts", existingInbox.processing_attempts)
        .select("id")
        .maybeSingle();
      if (claimError) throw claimError;
      if (!claimedInbox) return json({ received: true, duplicate: true, processing: true });
      inboxId = claimedInbox.id;
    } else {
      if (insertError || !inbox) throw insertError || new Error("WEBHOOK_INBOX_WRITE_FAILED");
      inboxId = inbox.id;
    }

    if (event.event === "charge.success" && typeof data.reference === "string") {
      const subscriptionCode = typeof data.subscription?.subscription_code === "string"
        ? data.subscription.subscription_code
        : null;
      const { data: existingPayment, error: paymentError } = await admin
        .from("cybakong_public_payments")
        .select("id,user_id,subscription_id,amount_minor,currency,status,plan_key")
        .eq("reference", data.reference)
        .maybeSingle();
      if (paymentError) throw paymentError;

      let payment = existingPayment;
      const paymentAlreadyProcessed = existingPayment?.status === "success";
      // Paystack creates a new transaction reference for each recurring
      // charge. Those references do not exist in our checkout ledger yet,
      // so associate subsequent charges through the verified subscription code.
      if (!payment && subscriptionCode) {
        const { data: linkedSubscription, error: subscriptionLookupError } = await admin
          .from("cybakong_public_subscriptions")
          .select("id,user_id,plan_key,currency,amount_minor,paystack_customer_code")
          .eq("paystack_subscription_code", subscriptionCode)
          .maybeSingle();
        if (subscriptionLookupError) throw subscriptionLookupError;

        const amountMatches = linkedSubscription &&
          Number(data.amount) === Number(linkedSubscription.amount_minor) &&
          data.currency === linkedSubscription.currency;
        const customerMatches = !linkedSubscription?.paystack_customer_code ||
          !data.customer?.customer_code ||
          data.customer.customer_code === linkedSubscription.paystack_customer_code;

        if (linkedSubscription && data.status === "success" && amountMatches && customerMatches) {
          const { data: insertedPayment, error: insertPaymentError } = await admin
            .from("cybakong_public_payments")
            .insert({
              user_id: linkedSubscription.user_id,
              subscription_id: linkedSubscription.id,
              reference: data.reference,
              provider_transaction_id: data.id ? String(data.id) : null,
              amount_minor: Number(data.amount),
              currency: data.currency,
              plan_key: linkedSubscription.plan_key,
              status: "success",
              paid_at: data.paid_at || new Date().toISOString(),
              verified_at: new Date().toISOString(),
              gateway_response: data.gateway_response || "Successful recurring payment",
              channel: data.channel || null,
              fees_minor: typeof data.fees === "number" ? data.fees : null,
              raw_verification: data,
            })
            .select("id,user_id,subscription_id,amount_minor,currency,status,plan_key")
            .single();
          if (insertPaymentError?.code === "23505") {
            const { data: racedPayment, error: racedLookupError } = await admin
              .from("cybakong_public_payments")
              .select("id,user_id,subscription_id,amount_minor,currency,status,plan_key")
              .eq("reference", data.reference)
              .maybeSingle();
            if (racedLookupError) throw racedLookupError;
            payment = racedPayment;
          } else {
            if (insertPaymentError) throw insertPaymentError;
            payment = insertedPayment;
          }
        }
      }

      if (payment && !paymentAlreadyProcessed && data.status === "success" &&
          Number(data.amount) === Number(payment.amount_minor) &&
          data.currency === payment.currency) {
        const paidAt = data.paid_at || new Date().toISOString();
        const { data: subscription, error: subscriptionLookupError } = payment.subscription_id
          ? await admin.from("cybakong_public_subscriptions")
              .select("id,plan_key,starts_at,current_period_start,current_period_end,next_payment_at,paystack_subscription_code,paystack_customer_code,authorization_code")
              .eq("id", payment.subscription_id)
              .eq("user_id", payment.user_id)
              .maybeSingle()
          : { data: null, error: null };
        if (subscriptionLookupError) throw subscriptionLookupError;

        const planKey = payment.plan_key as "premium_monthly" | "premium_annual";
        const nextPaymentDate = data.subscription?.next_payment_date;
        const parsedNextPayment = typeof nextPaymentDate === "string"
          ? new Date(nextPaymentDate)
          : null;
        const paidAtDate = new Date(paidAt);
        const existingPeriodEnd = subscription?.current_period_end
          ? new Date(subscription.current_period_end)
          : null;
        const periodAnchor = existingPeriodEnd && Number.isFinite(existingPeriodEnd.getTime()) && existingPeriodEnd > paidAtDate
          ? existingPeriodEnd
          : paidAtDate;
        const calculatedPeriodEnd = getPublicPremiumPeriodEnd(periodAnchor, planKey);
        const periodEnd = parsedNextPayment && Number.isFinite(parsedNextPayment.getTime()) &&
          parsedNextPayment.getTime() > paidAtDate.getTime() && parsedNextPayment > calculatedPeriodEnd
          ? parsedNextPayment
          : calculatedPeriodEnd;

        const { error: updatePaymentError } = await admin.from("cybakong_public_payments").update({
          status: "success",
          provider_transaction_id: data.id ? String(data.id) : null,
          paid_at: paidAt,
          verified_at: new Date().toISOString(),
          gateway_response: data.gateway_response || "Successful",
          channel: data.channel || null,
          fees_minor: typeof data.fees === "number" ? data.fees : null,
          raw_verification: data,
        }).eq("id", payment.id);
        if (updatePaymentError) throw updatePaymentError;

        if (payment.subscription_id) {
          const { error: updateSubscriptionError } = await admin
            .from("cybakong_public_subscriptions")
            .update({
              status: "active",
              starts_at: subscription?.starts_at || paidAt,
              current_period_start: subscription?.current_period_start || paidAt,
              current_period_end: periodEnd.toISOString(),
              next_payment_at: parsedNextPayment && Number.isFinite(parsedNextPayment.getTime())
                ? parsedNextPayment.toISOString()
                : subscription?.paystack_subscription_code ? subscription.next_payment_at : periodEnd.toISOString(),
              paystack_subscription_code: subscriptionCode || subscription?.paystack_subscription_code || null,
              paystack_customer_code: data.customer?.customer_code || subscription?.paystack_customer_code || null,
              authorization_code: data.authorization?.reusable === true && data.authorization.authorization_code
                ? data.authorization.authorization_code
                : subscription?.authorization_code || null,
              updated_at: new Date().toISOString(),
            })
            .eq("id", payment.subscription_id)
            .eq("user_id", payment.user_id);
          if (updateSubscriptionError) throw updateSubscriptionError;

          const eventType = !subscription?.current_period_start
            ? "subscription_activated"
            : !subscriptionCode && !data.subscription?.subscription_code
              ? "subscription_extended"
              : "subscription_renewed";
          const { error: entitlementEventError } = await admin
            .from("cybakong_public_entitlement_events")
            .insert({
              user_id: payment.user_id,
              subscription_id: payment.subscription_id,
              payment_id: payment.id,
              event_type: eventType,
              source: "paystack_webhook",
              details: {
                reference: data.reference,
                transaction_id: data.id,
                current_period_end: periodEnd.toISOString(),
              },
            });
          if (entitlementEventError) throw entitlementEventError;
        }
      }
    } else if (event.event === "invoice.payment_failed" && data.subscription?.subscription_code) {
      await admin.from("cybakong_public_subscriptions").update({
        status: "past_due",
        updated_at: new Date().toISOString(),
      }).eq("paystack_subscription_code", data.subscription.subscription_code);
    } else if (event.event === "subscription.disable" && data.subscription_code) {
      // Paystack may send disable after the customer has turned off renewal.
      // Keep the already-paid entitlement active until current_period_end;
      // entitlement checks already enforce that date.
      await admin.from("cybakong_public_subscriptions").update({
        cancel_at_period_end: true,
        cancelled_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }).eq("paystack_subscription_code", data.subscription_code);
    } else if (event.event === "subscription.not_renew" && data.subscription_code) {
      await admin.from("cybakong_public_subscriptions").update({
        cancel_at_period_end: true,
        cancelled_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }).eq("paystack_subscription_code", data.subscription_code);
    }

    await admin.from("cybakong_public_payment_webhook_events").update({
      processing_status: "processed",
      processed_at: new Date().toISOString(),
      last_error: null,
    }).eq("id", inboxId);

    return json({ received: true, processed: true });
  } catch (error) {
    if (inboxId) {
      const message = error instanceof Error ? error.message : "Unknown webhook processing error";
      await admin.from("cybakong_public_payment_webhook_events").update({
        processing_status: "failed",
        last_error: message.slice(0, 1000),
      }).eq("id", inboxId);
    }
    console.error("[CybaKong public Premium] Webhook processing failed:", error);
    return json({ received: true, processed: false }, 500);
  }
}
