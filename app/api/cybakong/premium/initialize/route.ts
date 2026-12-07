import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";
import {
  getBillingAdminClient,
  getPaystackPlanCode,
  paystackRequest,
  PUBLIC_PREMIUM_PLANS,
  createPaymentReference,
  type PublicPremiumCurrency,
  type PublicPremiumPlan,
} from "@/lib/cybakong-public-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

type InitializeResponse = {
  authorization_url: string;
  access_code: string;
  reference: string;
};

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return json({ error: "Request origin was not accepted." }, 403);

  const auth = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await auth.auth.getUser();
  if (authError || !user || !user.email) return json({ error: "Sign in with an email address before upgrading." }, 401);

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Choose a valid Premium plan." }, 400);
  const input = body as Record<string, unknown>;
  const plan = input.plan;
  const currency = input.currency;
  if ((plan !== "premium_monthly" && plan !== "premium_annual") ||
      (currency !== "NGN" && currency !== "USD")) {
    return json({ error: "The selected Premium plan or currency is not supported." }, 400);
  }

  const requestedReturnTo = input.returnTo;
  const returnTo = typeof requestedReturnTo === "string" &&
    requestedReturnTo.startsWith("/") && !requestedReturnTo.startsWith("//") &&
    !requestedReturnTo.includes("\\") ? requestedReturnTo : "/cybakong/dashboard";

  const selectedPlan = plan as PublicPremiumPlan;
  const selectedCurrency = currency as PublicPremiumCurrency;
  const extension = input.extension === true;
  const requestedBillingMode = input.billingMode;
  if (requestedBillingMode !== undefined && requestedBillingMode !== "one_time" && requestedBillingMode !== "recurring") {
    return json({ error: "Choose one-time payment or automatic renewal." }, 400);
  }
  const billingMode = extension ? "one_time" : requestedBillingMode === "recurring" ? "recurring" : "one_time";
  const pricing = PUBLIC_PREMIUM_PLANS[selectedCurrency][selectedPlan];
  let planCode: string | null = null;
  if (billingMode === "recurring") {
    try {
      planCode = getPaystackPlanCode(selectedCurrency, selectedPlan);
    } catch {
      return json({ error: "Automatic renewal is not configured for this currency yet. Choose NGN or select one-time payment." }, 400);
    }
  }
  const reference = createPaymentReference();
  const admin = getBillingAdminClient();

  try {
    let subscriptionId: string;

    if (extension) {
      const now = new Date().toISOString();
      const { data: currentSubscription, error: currentSubscriptionError } = await admin
        .from("cybakong_public_subscriptions")
        .select("id,current_period_end")
        .eq("user_id", user.id)
        .in("status", ["active", "past_due"])
        .gt("current_period_end", now)
        .order("current_period_end", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (currentSubscriptionError) throw currentSubscriptionError;
      if (!currentSubscription) {
        return json({ error: "There is no active Premium period to extend. Please choose a new subscription instead." }, 409);
      }
      subscriptionId = currentSubscription.id;
    } else {
      if (await hasPublicCybaKongPremium(admin, user.id)) {
        return json({ error: "Your CybaKong Premium subscription is already active." }, 409);
      }

      const { data: subscription, error: subscriptionError } = await admin
        .from("cybakong_public_subscriptions")
        .insert({
          user_id: user.id,
          plan_key: selectedPlan,
          currency: selectedCurrency,
          amount_minor: pricing.amountMinor,
          billing_interval: pricing.interval,
          status: "pending",
        })
        .select("id")
        .single();
      if (subscriptionError || !subscription) throw subscriptionError || new Error("SUBSCRIPTION_CREATE_FAILED");
      subscriptionId = subscription.id;
    }

    const { error: paymentError } = await admin
      .from("cybakong_public_payments")
      .insert({
        user_id: user.id,
        subscription_id: subscriptionId,
        reference,
        amount_minor: pricing.amountMinor,
        currency: selectedCurrency,
        plan_key: selectedPlan,
        status: "pending",
      });
    if (paymentError) throw paymentError;

    const callback = new URL("/cybakong/premium/complete", request.nextUrl.origin);
    callback.searchParams.set("returnTo", returnTo);
    const callbackUrl = callback.toString();
    const checkout = await paystackRequest<InitializeResponse>("/transaction/initialize", {
      method: "POST",
      body: JSON.stringify({
        email: user.email,
        amount: pricing.amountMinor,
        currency: selectedCurrency,
        reference,
        ...(planCode ? { plan: planCode } : {}),
        callback_url: callbackUrl,
        metadata: {
          product: "cybakong_public_premium",
          user_id: user.id,
          subscription_id: subscriptionId,
          plan_key: selectedPlan,
          currency: selectedCurrency,
          extension,
          billing_mode: billingMode,
        },
      }),
    });

    await admin
      .from("cybakong_public_entitlement_events")
      .insert({
        user_id: user.id,
        subscription_id: subscriptionId,
        event_type: "checkout_initialized",
        source: "system",
        details: { reference, plan_key: selectedPlan, currency: selectedCurrency, extension, billing_mode: billingMode },
      });

    return json({ authorizationUrl: checkout.authorization_url, reference });
  } catch (error) {
    console.error("[CybaKong public Premium] Checkout initialization failed:", error);
    return json({ error: "We could not start your payment. Please try again shortly." }, 503);
  }
}
