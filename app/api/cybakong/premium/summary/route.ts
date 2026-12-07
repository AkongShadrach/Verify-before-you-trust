import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getBillingAdminClient } from "@/lib/cybakong-public-payments";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await createSupabaseServerClient();
  const { data: { user }, error } = await auth.auth.getUser();
  if (error || !user) return NextResponse.json({ error: "Sign in to view your subscription." }, { status: 401 });

  try {
    const db = getBillingAdminClient();
    const now = new Date().toISOString();
    const isPremium = await hasPublicCybaKongPremium(db, user.id);
    const [activeSubscriptionResult, latestSubscriptionResult, paymentResult] = await Promise.all([
      db.from("cybakong_public_subscriptions")
        .select("id,plan_key,currency,amount_minor,billing_interval,status,starts_at,current_period_start,current_period_end,next_payment_at,cancel_at_period_end,cancelled_at,created_at,paystack_subscription_code")
        .eq("user_id", user.id).in("status", ["active", "past_due"])
        .lte("starts_at", now).gt("current_period_end", now)
        .order("current_period_end", { ascending: false }).limit(1).maybeSingle(),
      db.from("cybakong_public_subscriptions")
        .select("id,plan_key,currency,amount_minor,billing_interval,status,starts_at,current_period_start,current_period_end,next_payment_at,cancel_at_period_end,cancelled_at,created_at,paystack_subscription_code")
        .eq("user_id", user.id).order("created_at", { ascending: false }).limit(1).maybeSingle(),
      db.from("cybakong_public_payments")
        .select("id,reference,amount_minor,currency,status,paid_at,created_at,plan_key")
        .eq("user_id", user.id).order("created_at", { ascending: false }).limit(10),
    ]);
    if (activeSubscriptionResult.error) throw activeSubscriptionResult.error;
    if (latestSubscriptionResult.error) throw latestSubscriptionResult.error;
    if (paymentResult.error) throw paymentResult.error;
    const selectedSubscription = activeSubscriptionResult.data ?? latestSubscriptionResult.data;
    const { paystack_subscription_code: _subscriptionCode, ...safeSubscription } = selectedSubscription || {};
    return NextResponse.json({
      subscription: selectedSubscription
        ? { ...safeSubscription, has_recurring_subscription: Boolean(_subscriptionCode) }
        : null,
      entitlement: { isPremium },
      payments: paymentResult.data ?? [],
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    console.error("[CybaKong Premium] Summary failed:", err);
    return NextResponse.json({ error: "Subscription information is temporarily unavailable." }, { status: 503 });
  }
}
