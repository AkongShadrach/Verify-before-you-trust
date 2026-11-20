import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { requestPiPayment, verifyPremiumPaymentIntent } from "@/lib/pi/premium-payments";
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
  if (typeof paymentId !== "string" || !/^[a-zA-Z0-9_-]{1,160}$/.test(paymentId)) {
    return NextResponse.json({ error: "Invalid Pi payment identifier." }, { status: 400 });
  }

  try {
    const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) throw new Error("Supabase server credentials are not configured.");
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

    const { data: ledger, error: ledgerError } = await db.from("cybakong_pi_payments")
      .select("id,pi_uid,plan_key,status,pi_payment_id")
      .eq("pi_payment_id", paymentId).maybeSingle();
    if (ledgerError) throw ledgerError;
    if (!ledger || ledger.pi_uid !== session.uid || ledger.pi_payment_id !== paymentId) {
      return NextResponse.json({ error: "This payment is not registered to your CybaKong account." }, { status: 404 });
    }
    if (["completed", "verified", "refunded"].includes(ledger.status)) {
      return NextResponse.json({ error: "This payment has already been completed and cannot be marked as cancelled." }, { status: 409 });
    }
    if (ledger.status === "cancelled") {
      return NextResponse.json({ cancelled: true }, { headers: { "Cache-Control": "no-store" } });
    }

    let payment = await requestPiPayment(encodeURIComponent(paymentId), "GET");
    const intent = verifyPremiumPaymentIntent(payment.metadata?.cybakongPremiumIntent, session.uid);
    if (!intent || intent.plan !== ledger.plan_key || payment.identifier !== paymentId ||
        payment.user_uid !== session.uid || payment.direction !== "user_to_app" ||
        payment.amount !== CYBAKONG_PREMIUM_PLANS[intent.plan].amount) {
      return NextResponse.json({ error: "The Pi payment does not match this Premium order." }, { status: 409 });
    }
    if (payment.transaction?.txid || payment.status?.transaction_verified || payment.status?.developer_completed) {
      return NextResponse.json({ error: "Pi shows a submitted or completed transaction. The payment cannot safely be marked as cancelled." }, { status: 409 });
    }

    if (!payment.status?.cancelled && !payment.status?.user_cancelled) {
      payment = await requestPiPayment(`${encodeURIComponent(paymentId)}/cancel`, "POST");
    }
    if (payment.identifier !== paymentId || (!payment.status?.cancelled && !payment.status?.user_cancelled)) {
      payment = await requestPiPayment(encodeURIComponent(paymentId), "GET");
    }
    if (payment.identifier !== paymentId || (!payment.status?.cancelled && !payment.status?.user_cancelled) ||
        payment.transaction?.txid || payment.status?.developer_completed) {
      return NextResponse.json({ error: "Pi has not confirmed that this payment was cancelled. Please refresh shortly." }, { status: 409 });
    }

    const { data: updated, error: updateError } = await db.from("cybakong_pi_payments")
      .update({
        status: "cancelled",
        verification_payload: {
          paymentIdentifier: paymentId,
          cancelled: Boolean(payment.status?.cancelled),
          userCancelled: Boolean(payment.status?.user_cancelled),
          cancellationConfirmedByPi: true,
        },
        updated_at: new Date().toISOString(),
      })
      .eq("pi_payment_id", paymentId)
      .eq("pi_uid", session.uid)
      .in("status", ["pending", "approved"])
      .select("id")
      .maybeSingle();
    if (updateError) throw updateError;
    if (!updated && ledger.status !== "cancelled") {
      return NextResponse.json({ error: "The payment status changed while cancellation was being confirmed. Refresh your payment history." }, { status: 409 });
    }
    return NextResponse.json({ cancelled: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[CybaKong Premium] Payment cancellation failed:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ error: "Pi payment cancellation could not be confirmed. Please refresh your payment history." }, { status: 503 });
  }
}
