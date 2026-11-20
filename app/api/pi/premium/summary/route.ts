import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { CYBAKONG_PREMIUM_PLANS } from "@/lib/pi/premium-plans";
import { getCybaKongEntitlement, CYBAKONG_FREE_LIMITS } from "@/lib/pi/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function fail(message: string, status: number) {
  return NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") {
    return fail("Please sign in with Pi.", 401);
  }
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return fail("Your Pi session has expired. Sign in again.", 401);

  try {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) throw new Error("Supabase server credentials are not configured.");
    const db = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    });

    const [entitlement, subscriptionResult, paymentResult] = await Promise.all([
      getCybaKongEntitlement(db, session.uid),
      db.from("cybakong_pi_subscriptions")
        .select("id,plan_key,status,starts_at,expires_at,created_at,updated_at")
        .eq("pi_uid", session.uid)
        .order("created_at", { ascending: false })
        .limit(20),
      db.from("cybakong_pi_payments")
        .select("id,pi_payment_id,plan_key,amount,currency,status,verified_at,created_at")
        .eq("pi_uid", session.uid)
        .order("created_at", { ascending: false })
        .limit(20),
    ]);
    if (subscriptionResult.error) throw subscriptionResult.error;
    if (paymentResult.error) throw paymentResult.error;

    const subscriptions = (subscriptionResult.data ?? []).map((item) => ({
      id: item.id,
      planKey: item.plan_key,
      planLabel: CYBAKONG_PREMIUM_PLANS[item.plan_key as keyof typeof CYBAKONG_PREMIUM_PLANS]?.label ?? "Premium",
      status: item.status,
      startsAt: item.starts_at,
      expiresAt: item.expires_at,
      createdAt: item.created_at,
    }));
    const payments = (paymentResult.data ?? []).map((item) => ({
      id: item.id,
      paymentReference: item.pi_payment_id,
      planKey: item.plan_key,
      planLabel: CYBAKONG_PREMIUM_PLANS[item.plan_key as keyof typeof CYBAKONG_PREMIUM_PLANS]?.label ?? "Premium",
      amount: Number(item.amount),
      currency: item.currency,
      status: item.status,
      verifiedAt: item.verified_at,
      createdAt: item.created_at,
    }));

    return NextResponse.json({
      membership: {
        plan: entitlement.plan,
        status: entitlement.plan === "premium" ? "active" : "free",
        subscription: entitlement.subscription,
      },
      subscriptions,
      payments,
      freeLimits: CYBAKONG_FREE_LIMITS,
      planOptions: Object.entries(CYBAKONG_PREMIUM_PLANS).map(([key, plan]) => ({
        key, label: plan.label, amount: plan.amount, durationDays: plan.durationDays,
      })),
    }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[CybaKong Premium Management] Summary read failed:", error);
    return fail("Your Premium account details are temporarily unavailable. Please try again.", 503);
  }
}
