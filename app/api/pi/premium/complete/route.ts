import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { assertExpectedPremiumPayment, getExpectedPiNetwork, requestPiPayment } from "@/lib/pi/premium-payments";
import { CYBAKONG_PREMIUM_PLANS } from "@/lib/pi/premium-plans";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin was not accepted." }, { status: 403 });
  }
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") {
    return NextResponse.json({ error: "Please sign in with Pi." }, { status: 401 });
  }
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json({ error: "Please sign in with Pi." }, { status: 401 });

  const body: unknown = await request.json().catch(() => null);
  const paymentId = body && typeof body === "object" ? (body as { paymentId?: unknown }).paymentId : undefined;
  const txid = body && typeof body === "object" ? (body as { txid?: unknown }).txid : undefined;
  if (typeof paymentId !== "string" || !/^[a-zA-Z0-9_-]{1,160}$/.test(paymentId) ||
      typeof txid !== "string" || txid.length < 8 || txid.length > 256) {
    return NextResponse.json({ error: "A valid Pi payment and transaction reference are required." }, { status: 400 });
  }

  try {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) throw new Error("Supabase server credentials are not configured.");
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

    const { data: ledger, error: ledgerError } = await db.from("cybakong_pi_payments")
      .select("id,pi_uid,plan_key,amount,status,subscription_id")
      .eq("pi_payment_id", paymentId).maybeSingle();
    if (ledgerError) throw ledgerError;
    if (!ledger || ledger.pi_uid !== session.uid ||
        Number(ledger.amount) !== CYBAKONG_PREMIUM_PLANS[ledger.plan_key as keyof typeof CYBAKONG_PREMIUM_PLANS]?.amount) {
      return NextResponse.json({ error: "This payment is not registered to your CybaKong account." }, { status: 409 });
    }
    if (!["approved", "completed", "verified"].includes(ledger.status)) {
      return NextResponse.json({ error: "This payment has not been approved by CybaKong yet." }, { status: 409 });
    }

    let payment = await requestPiPayment(encodeURIComponent(paymentId), "GET");
    const intent = assertExpectedPremiumPayment(payment, session.uid);
    if (intent.plan !== ledger.plan_key || payment.identifier !== paymentId) {
      throw new Error("The completed payment did not match the saved Premium order.");
    }

    if (!payment.status?.developer_completed) {
      if (payment.transaction?.txid && payment.transaction.txid !== txid) {
        throw new Error("The transaction reference does not match Pi's payment record.");
      }
      payment = await requestPiPayment(`${encodeURIComponent(paymentId)}/complete`, "POST", { txid });
    }

    if (payment.identifier !== paymentId || payment.status?.developer_completed !== true ||
        payment.transaction?.txid !== txid || payment.transaction?.verified !== true) {
      throw new Error("Pi has not confirmed this transaction as completed and verified.");
    }
    assertExpectedPremiumPayment(payment, session.uid);

    const now = new Date();
    const { data: active, error: activeError } = await db.from("cybakong_pi_subscriptions")
      .select("id,starts_at,expires_at,payment_id")
      .eq("pi_uid", session.uid).eq("status", "active")
      .order("expires_at", { ascending: false }).limit(1).maybeSingle();
    if (activeError) throw activeError;

    let subscriptionId: string;
    if (active?.payment_id === paymentId) {
      subscriptionId = active.id;
    } else {
      const plan = CYBAKONG_PREMIUM_PLANS[intent.plan];
      const activePeriodIsCurrent = Boolean(active?.expires_at && new Date(active.expires_at) > now);
      const periodStart = activePeriodIsCurrent && active?.expires_at ? new Date(active.expires_at) : now;
      const subscriptionStartsAt = activePeriodIsCurrent && active?.starts_at ? active.starts_at : now.toISOString();
      const expiresAt = new Date(periodStart.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);
      if (active) {
        const { data: updated, error: updateSubscriptionError } = await db.from("cybakong_pi_subscriptions")
          .update({
            plan_key: intent.plan,
            starts_at: subscriptionStartsAt,
            expires_at: expiresAt.toISOString(),
            payment_id: paymentId,
            updated_at: now.toISOString(),
          })
          .eq("id", active.id).select("id").single();
        if (updateSubscriptionError) throw updateSubscriptionError;
        subscriptionId = updated.id;
      } else {
        const { data: inserted, error: insertSubscriptionError } = await db.from("cybakong_pi_subscriptions")
          .insert({
            pi_uid: session.uid,
            plan_key: intent.plan,
            status: "active",
            starts_at: now.toISOString(),
            expires_at: expiresAt.toISOString(),
            payment_id: paymentId,
          }).select("id").single();
        if (insertSubscriptionError) throw insertSubscriptionError;
        subscriptionId = inserted.id;
      }
    }

    const { error: paymentUpdateError } = await db.from("cybakong_pi_payments")
      .update({
        status: "verified",
        subscription_id: subscriptionId,
        verified_at: now.toISOString(),
        verification_payload: {
          paymentIdentifier: paymentId,
          network: getExpectedPiNetwork(),
          transactionId: txid,
          transactionVerified: true,
          developerCompleted: true,
          plan: intent.plan,
        },
        updated_at: now.toISOString(),
      })
      .eq("pi_payment_id", paymentId).eq("pi_uid", session.uid);
    if (paymentUpdateError) throw paymentUpdateError;

    if (ledger.status !== "verified") {
      const { error: eventError } = await db.from("cybakong_pi_entitlement_events").insert({
        pi_uid: session.uid,
        event_type: "premium_activated",
        subscription_id: subscriptionId,
        details: { paymentId, plan: intent.plan, transactionId: txid },
      });
      if (eventError) throw eventError;
    }

    return NextResponse.json({ completed: true, premium: true, plan: intent.plan, subscriptionId }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("[CybaKong Premium] Payment completion failed:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Pi could not verify and activate this payment yet. Please retry; do not pay again." }, {
      status: 503, headers: { "Cache-Control": "no-store" },
    });
  }
}
