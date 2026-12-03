import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getBillingAdminClient, getPublicPremiumPeriodEnd, paystackRequest } from "@/lib/cybakong-public-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

type VerifiedTransaction = {
  id: number;
  status: string;
  reference: string;
  amount: number;
  currency: string;
  paid_at?: string;
  gateway_response?: string;
  channel?: string;
  fees?: number;
  customer?: { email?: string; customer_code?: string };
  authorization?: { authorization_code?: string };
  plan_object?: { plan_code?: string };
  subscription?: { subscription_code?: string; next_payment_date?: string };
};

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);

  const auth = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await auth.auth.getUser();
  if (authError || !user) return json({ error: "Sign in to verify your payment." }, 401);

  const body: unknown = await request.json().catch(() => null);
  const reference = body && typeof body === "object" && !Array.isArray(body)
    ? (body as Record<string, unknown>).reference : null;
  if (typeof reference !== "string" || !/^CBK-[A-Za-z0-9-]{10,100}$/.test(reference)) {
    return json({ error: "A valid payment reference is required." }, 400);
  }

  const admin = getBillingAdminClient();
  try {
    const { data: payment, error: paymentLookupError } = await admin
      .from("cybakong_public_payments")
      .select("id,user_id,subscription_id,reference,amount_minor,currency,plan_key,status")
      .eq("reference", reference)
      .eq("user_id", user.id)
      .maybeSingle();
    if (paymentLookupError) throw paymentLookupError;
    if (!payment) return json({ error: "This payment reference was not found for your account." }, 404);

    const transaction = await paystackRequest<VerifiedTransaction>(
      `/transaction/verify/${encodeURIComponent(reference)}`
    );
    const wasAlreadyVerified = payment.status === "success";
    if (transaction.reference !== reference ||
        transaction.status !== "success" ||
        transaction.amount !== Number(payment.amount_minor) ||
        transaction.currency !== payment.currency ||
        (transaction.customer?.email && transaction.customer.email.toLowerCase() !== user.email?.toLowerCase())) {
      await admin.from("cybakong_public_payments").update({
        status: transaction.status === "success" ? "failed" : "failed",
        verified_at: new Date().toISOString(),
        gateway_response: transaction.gateway_response || "Payment verification did not match expected details.",
        raw_verification: transaction,
      }).eq("id", payment.id);
      return json({ error: "The payment could not be verified against this account and plan." }, 402);
    }

    const now = new Date(transaction.paid_at || Date.now());
    const calculatedEnd = getPublicPremiumPeriodEnd(
      now,
      payment.plan_key as "premium_monthly" | "premium_annual",
    );
    const nextPaymentDate = transaction.subscription?.next_payment_date;
    const parsedNextPayment = typeof nextPaymentDate === "string" ? new Date(nextPaymentDate) : null;
    const end = parsedNextPayment && Number.isFinite(parsedNextPayment.getTime()) &&
      parsedNextPayment.getTime() > now.getTime()
      ? parsedNextPayment
      : calculatedEnd;

    const { error: updatePaymentError } = await admin
      .from("cybakong_public_payments")
      .update({
        status: "success",
        provider_transaction_id: String(transaction.id),
        paid_at: transaction.paid_at || now.toISOString(),
        verified_at: new Date().toISOString(),
        gateway_response: transaction.gateway_response || "Successful",
        channel: transaction.channel || null,
        fees_minor: typeof transaction.fees === "number" ? transaction.fees : null,
        raw_verification: transaction,
      })
      .eq("id", payment.id);
    if (updatePaymentError) throw updatePaymentError;

    if (payment.subscription_id) {
      const { error: subscriptionError } = await admin
        .from("cybakong_public_subscriptions")
        .update({
          status: "active",
          starts_at: now.toISOString(),
          current_period_start: now.toISOString(),
          current_period_end: end.toISOString(),
          next_payment_at: end.toISOString(),
          paystack_customer_code: transaction.customer?.customer_code || null,
          paystack_subscription_code: transaction.subscription?.subscription_code || null,
          authorization_code: transaction.authorization?.authorization_code || null,
          updated_at: new Date().toISOString(),
        })
        .eq("id", payment.subscription_id)
        .eq("user_id", user.id);
      if (subscriptionError) throw subscriptionError;

      if (!wasAlreadyVerified) {
        const { error: eventError } = await admin.from("cybakong_public_entitlement_events").insert([
          {
            user_id: user.id,
            subscription_id: payment.subscription_id,
            payment_id: payment.id,
            event_type: "payment_verified",
            source: "system",
            details: { reference, transaction_id: transaction.id },
          },
          {
            user_id: user.id,
            subscription_id: payment.subscription_id,
            payment_id: payment.id,
            event_type: "subscription_activated",
            source: "system",
            details: { current_period_end: end.toISOString() },
          },
        ]);
        if (eventError) throw eventError;
      }
    }

    return json({ verified: true, status: "active", reference });
  } catch (error) {
    console.error("[CybaKong public Premium] Payment verification failed:", error);
    return json({ error: "Payment verification is temporarily unavailable. Please try again." }, 503);
  }
}
