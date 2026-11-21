import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { assertExpectedPremiumPayment, getExpectedPiNetwork, requestPiPayment } from "@/lib/pi/premium-payments";
import { CYBAKONG_PREMIUM_PLANS } from "@/lib/pi/premium-plans";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ error: "Request origin was not accepted." }, { status: 403 });
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") return NextResponse.json({ error: "Please sign in with Pi." }, { status: 401 });
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json({ error: "Please sign in with Pi." }, { status: 401 });
  const body: unknown = await request.json().catch(() => null);
  const paymentId = body && typeof body === "object" ? (body as { paymentId?: unknown }).paymentId : undefined;
  if (typeof paymentId !== "string" || !/^[a-zA-Z0-9_-]{1,160}$/.test(paymentId)) {
    return NextResponse.json({ error: "Invalid Pi payment identifier." }, { status: 400 });
  }
  try {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) throw new Error("Supabase server credentials are not configured.");
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const payment = await requestPiPayment(encodeURIComponent(paymentId), "GET");
    if (payment.identifier !== paymentId || payment.status?.developer_completed || payment.status?.transaction_verified) {
      throw new Error("Payment is not eligible for new approval.");
    }
    const intent = assertExpectedPremiumPayment(payment, session.uid);
    const { data: existing, error: readError } = await db.from("cybakong_pi_payments")
      .select("pi_uid,plan_key,amount,status").eq("pi_payment_id", paymentId).maybeSingle();
    if (readError) throw readError;
    if (existing && (existing.pi_uid !== session.uid || existing.plan_key !== intent.plan ||
        Number(existing.amount) !== CYBAKONG_PREMIUM_PLANS[intent.plan].amount ||
        !["pending", "approved"].includes(existing.status))) {
      throw new Error("This payment cannot be approved for the requested order.");
    }
    if (!existing) {
      const { error: insertError } = await db.from("cybakong_pi_payments").insert({
        pi_uid: session.uid,
        pi_payment_id: paymentId,
        plan_key: intent.plan,
        amount: CYBAKONG_PREMIUM_PLANS[intent.plan].amount,
        currency: "Pi",
        status: "pending",
        verification_payload: { paymentIdentifier: paymentId, intentNonce: intent.nonce, network: getExpectedPiNetwork() },
      });
      if (insertError) throw insertError;
    }
    const approved = await requestPiPayment(`${encodeURIComponent(paymentId)}/approve`, "POST");
    if (approved.identifier !== paymentId || approved.status?.developer_approved !== true) {
      throw new Error("Pi did not confirm payment approval.");
    }
    assertExpectedPremiumPayment(approved, session.uid);
    const { error: updateError } = await db.from("cybakong_pi_payments")
      .update({ status: "approved", updated_at: new Date().toISOString() })
      .eq("pi_payment_id", paymentId).eq("pi_uid", session.uid).in("status", ["pending", "approved"]);
    if (updateError) throw updateError;
    return NextResponse.json({ approved: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[CybaKong Premium] Payment approval failed:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Pi payment approval could not be completed. Please retry." }, { status: 503 });
  }
}
