import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getBillingAdminClient } from "@/lib/cybakong-public-payments";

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
  if (!validSignature(rawBody, request.headers.get("x-paystack-signature"))) {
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

  try {
    const { data: inbox, error: insertError } = await admin
      .from("cybakong_public_payment_webhook_events")
      .insert({
        provider_event_key: eventKey,
        event_type: event.event,
        payload: event,
        processing_status: "received",
      })
      .select("id")
      .maybeSingle();

    if (insertError?.code === "23505") return json({ received: true, duplicate: true });
    if (insertError || !inbox) throw insertError || new Error("WEBHOOK_INBOX_WRITE_FAILED");

    await admin.from("cybakong_public_payment_webhook_events")
      .update({ processing_status: "processing", processing_attempts: 1 })
      .eq("id", inbox.id);

    if (event.event === "charge.success" && typeof data.reference === "string") {
      const { data: payment, error: paymentError } = await admin
        .from("cybakong_public_payments")
        .select("id,user_id,subscription_id,amount_minor,currency,status")
        .eq("reference", data.reference)
        .maybeSingle();
      if (paymentError) throw paymentError;

      if (payment && data.status === "success" &&
          Number(data.amount) === Number(payment.amount_minor) &&
          data.currency === payment.currency) {
        const paidAt = data.paid_at || new Date().toISOString();
        const end = new Date(paidAt);
        const { data: subscription } = payment.subscription_id
          ? await admin.from("cybakong_public_subscriptions")
              .select("plan_key").eq("id", payment.subscription_id).maybeSingle()
          : { data: null };
        if (subscription?.plan_key === "premium_annual") end.setUTCFullYear(end.getUTCFullYear() + 1);
        else end.setUTCMonth(end.getUTCMonth() + 1);

        await admin.from("cybakong_public_payments").update({
          status: "success",
          provider_transaction_id: String(data.id),
          paid_at: paidAt,
          verified_at: new Date().toISOString(),
          gateway_response: data.gateway_response || "Successful",
          channel: data.channel || null,
          fees_minor: typeof data.fees === "number" ? data.fees : null,
          raw_verification: data,
        }).eq("id", payment.id);

        if (payment.subscription_id) {
          await admin.from("cybakong_public_subscriptions").update({
            status: "active",
            starts_at: paidAt,
            current_period_start: paidAt,
            current_period_end: end.toISOString(),
            next_payment_at: end.toISOString(),
            paystack_customer_code: data.customer?.customer_code || null,
            paystack_subscription_code: data.subscription?.subscription_code || null,
            authorization_code: data.authorization?.authorization_code || null,
            updated_at: new Date().toISOString(),
          }).eq("id", payment.subscription_id);

          await admin.from("cybakong_public_entitlement_events").insert({
            user_id: payment.user_id,
            subscription_id: payment.subscription_id,
            payment_id: payment.id,
            event_type: "subscription_activated",
            source: "paystack_webhook",
            details: { reference: data.reference, transaction_id: data.id },
          });
        }
      }
    } else if (event.event === "invoice.payment_failed" && data.subscription?.subscription_code) {
      await admin.from("cybakong_public_subscriptions").update({
        status: "past_due",
        updated_at: new Date().toISOString(),
      }).eq("paystack_subscription_code", data.subscription.subscription_code);
    } else if (event.event === "subscription.disable" && data.subscription_code) {
      await admin.from("cybakong_public_subscriptions").update({
        status: "cancelled",
        cancel_at_period_end: false,
        cancelled_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }).eq("paystack_subscription_code", data.subscription_code);
    } else if (event.event === "subscription.not_renew" && data.subscription_code) {
      await admin.from("cybakong_public_subscriptions").update({
        cancel_at_period_end: true,
        updated_at: new Date().toISOString(),
      }).eq("paystack_subscription_code", data.subscription_code);
    }

    await admin.from("cybakong_public_payment_webhook_events").update({
      processing_status: "processed",
      processed_at: new Date().toISOString(),
      last_error: null,
    }).eq("id", inbox.id);

    return json({ received: true, processed: true });
  } catch (error) {
    console.error("[CybaKong public Premium] Webhook processing failed:", error);
    return json({ received: true, processed: false }, 500);
  }
}
