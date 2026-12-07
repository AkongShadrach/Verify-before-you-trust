import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import {
  getBillingAdminClient,
  getPaystackPlanCode,
  paystackRequest,
  type PublicPremiumCurrency,
  type PublicPremiumPlan,
} from "@/lib/cybakong-public-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

type PaystackSubscriptionDetails = {
  subscription_code?: string;
  status?: string;
  next_payment_date?: string;
  email_token?: string;
};

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);

  const auth = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await auth.auth.getUser();
  if (authError || !user) return json({ error: "Sign in to manage Premium." }, 401);

  try {
    const admin = getBillingAdminClient();
    const now = new Date();
    const { data: subscription, error } = await admin
      .from("cybakong_public_subscriptions")
      .select("id,plan_key,currency,current_period_end,status,paystack_customer_code,paystack_subscription_code,authorization_code,cancel_at_period_end")
      .eq("user_id", user.id)
      .in("status", ["active", "past_due"])
      .gt("current_period_end", now.toISOString())
      .order("current_period_end", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error) throw error;
    if (!subscription) return json({ error: "No active Premium access was found." }, 404);

    if (subscription.paystack_subscription_code && !subscription.cancel_at_period_end) {
      return json({ enabled: true, alreadyEnabled: true });
    }

    // If the customer previously cancelled through Paystack's secure portal,
    // re-enable that existing subscription instead of creating a duplicate.
    if (subscription.paystack_subscription_code && subscription.cancel_at_period_end) {
      const existing = await paystackRequest<PaystackSubscriptionDetails>(
        `/subscription/${encodeURIComponent(subscription.paystack_subscription_code)}`,
      );
      if (!existing.email_token) throw new Error("PAYSTACK_SUBSCRIPTION_TOKEN_MISSING");
      await paystackRequest<Record<string, unknown>>("/subscription/enable", {
        method: "POST",
        body: JSON.stringify({
          code: subscription.paystack_subscription_code,
          token: existing.email_token,
        }),
      });
      const { error: reenableError } = await admin
        .from("cybakong_public_subscriptions")
        .update({
          cancel_at_period_end: false,
          cancelled_at: null,
          status: "active",
          next_payment_at: existing.next_payment_date || subscription.current_period_end,
          updated_at: new Date().toISOString(),
        })
        .eq("id", subscription.id)
        .eq("user_id", user.id);
      if (reenableError) throw reenableError;
      await admin.from("cybakong_public_entitlement_events").insert({
        user_id: user.id,
        subscription_id: subscription.id,
        event_type: "auto_renewal_enabled",
        source: "user",
        details: { reenabled_existing_subscription: true, first_charge_at: existing.next_payment_date || subscription.current_period_end },
      });
      return json({ enabled: true, next_payment_at: existing.next_payment_date || subscription.current_period_end });
    }

    if (!subscription.authorization_code || !subscription.paystack_customer_code) {
      return json({
        code: "AUTHORIZATION_REQUIRED",
        error: "This Premium purchase does not have a reusable card or direct-debit authorization. To turn on automatic renewal, you must first complete a Paystack payment using an eligible card or Nigerian direct-debit method. Bank transfer cannot be used for automatic renewal.",
      }, 409);
    }

    const planCode = getPaystackPlanCode(
      subscription.currency as PublicPremiumCurrency,
      subscription.plan_key as PublicPremiumPlan,
    );

    // Schedule the first recurring debit at the end of the already-paid period.
    // Creating the subscription from an existing reusable authorization avoids
    // charging the customer immediately when they switch auto-renewal on.
    const created = await paystackRequest<PaystackSubscriptionDetails>("/subscription", {
      method: "POST",
      body: JSON.stringify({
        customer: subscription.paystack_customer_code,
        plan: planCode,
        authorization: subscription.authorization_code,
        start_date: subscription.current_period_end,
      }),
    });

    if (!created.subscription_code) throw new Error("PAYSTACK_SUBSCRIPTION_CODE_MISSING");

    const { error: updateError } = await admin
      .from("cybakong_public_subscriptions")
      .update({
        paystack_subscription_code: created.subscription_code,
        next_payment_at: created.next_payment_date || subscription.current_period_end,
        cancel_at_period_end: false,
        cancelled_at: null,
        status: "active",
        updated_at: new Date().toISOString(),
      })
      .eq("id", subscription.id)
      .eq("user_id", user.id);
    if (updateError) throw updateError;

    const { error: eventError } = await admin.from("cybakong_public_entitlement_events").insert({
      user_id: user.id,
      subscription_id: subscription.id,
      event_type: "auto_renewal_enabled",
      source: "user",
      details: {
        first_charge_at: created.next_payment_date || subscription.current_period_end,
        provider: "paystack",
      },
    });
    if (eventError) throw eventError;

    return json({ enabled: true, next_payment_at: created.next_payment_date || subscription.current_period_end });
  } catch (cause) {
    console.error("[CybaKong Premium] Auto-renewal activation failed:", cause);
    return json({ error: "We could not turn on automatic renewal. No new payment has been taken. Please try again." }, 503);
  }
}
