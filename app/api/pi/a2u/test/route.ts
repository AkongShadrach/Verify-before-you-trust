import PiNetwork from "pi-backend";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { getExpectedPiNetwork } from "@/lib/pi/premium-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TEST_AMOUNT = 0.01;
const TEST_MEMO = "CybaKong Testnet A2U integration test";

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(request: NextRequest) {
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") {
    return jsonError("Please sign in with Pi.", 401);
  }
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return jsonError("Please sign in with Pi.", 401);

  const allowedUid = process.env.PI_A2U_TEST_UID;
  if (!allowedUid || session.uid !== allowedUid) {
    return jsonError("This diagnostic is restricted to the configured developer Pi account.", 403);
  }
  try {
    if (getExpectedPiNetwork() !== "Pi Testnet") {
      return jsonError("A2U diagnostics are restricted to Pi Testnet.", 403);
    }
  } catch {
    return jsonError("Set PI_EXPECTED_NETWORK to Pi Testnet for this preview deployment.", 503);
  }

  const apiKey = process.env.PI_API_KEY;
  const walletSeed = process.env.PI_APP_WALLET_PRIVATE_SEED;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SECRET_KEY;
  if (!apiKey || !walletSeed || !supabaseUrl || !supabaseKey) {
    return jsonError("A2U server configuration is incomplete.", 503);
  }

  try {
    // Constructor validates the seed's Stellar secret format. This GET route
    // performs read-only checks only: it never creates or submits a payment.
    const pi = new PiNetwork(apiKey, walletSeed);
    const db = createClient(supabaseUrl, supabaseKey, {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    });
    const { data: ledger, error: ledgerError } = await db
      .from("cybakong_pi_a2u_payments")
      .select("status, pi_payment_id, txid")
      .eq("pi_uid", session.uid)
      .eq("purpose", "integration_test")
      .maybeSingle();
    if (ledgerError) {
      console.error("[CybaKong A2U] Read-only diagnostic database check failed:", ledgerError.message);
      return jsonError("Supabase server credentials could not read the A2U test ledger.", 503);
    }

    // Call the documented read-only Platform API endpoint directly so the
    // diagnostic preserves the HTTP status instead of the SDK masking it.
    const piResponse = await fetch("https://api.minepi.com/v2/payments/incomplete_server_payments", {
      method: "GET",
      headers: { Authorization: `Key ${apiKey}`, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (!piResponse.ok) {
      console.error("[CybaKong A2U] Read-only Pi API check rejected:", { httpStatus: piResponse.status });
      return jsonError(
        piResponse.status === 401
          ? "Pi rejected the Server API Key (HTTP 401). Confirm the Preview value matches this Testnet app's current Server API Key."
          : `Pi read-only API check failed with HTTP ${piResponse.status}.`,
        503,
      );
    }
    const piData = await piResponse.json() as { incomplete_server_payments?: unknown[] };
    const incomplete = Array.isArray(piData.incomplete_server_payments)
      ? piData.incomplete_server_payments
      : [];
    return NextResponse.json({
      readOnly: true,
      network: "Pi Testnet",
      checks: {
        piApiAuthentication: "passed",
        walletSeedFormat: "passed",
        supabaseServerAccess: "passed",
      },
      incompleteServerPaymentCount: incomplete.length,
      reservation: ledger ? {
        status: ledger.status,
        hasPaymentId: Boolean(ledger.pi_payment_id),
        hasTransactionId: Boolean(ledger.txid),
      } : null,
      message: incomplete.length > 0
        ? "Pi reports an incomplete A2U payment. Reconcile it before any new payout."
        : "Read-only checks passed. No incomplete A2U payments were reported by Pi.",
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "A2U_DIAGNOSTIC_FAILED";
    const safeMessage = message.includes("401")
      ? "Pi rejected the Server API Key (HTTP 401). Confirm the Preview value matches this Testnet app's current Server API Key."
      : message.slice(0, 180);
    console.error("[CybaKong A2U] Read-only Pi diagnostic failed:", safeMessage);
    return jsonError(safeMessage, 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return jsonError("Request origin was not accepted.", 403);
  }
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") {
    return jsonError("Please sign in with Pi.", 401);
  }
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return jsonError("Please sign in with Pi.", 401);

  const allowedUid = process.env.PI_A2U_TEST_UID;
  if (!allowedUid || session.uid !== allowedUid) {
    return jsonError("This one-time A2U integration test is restricted to the configured developer Pi account.", 403);
  }

  // This endpoint is deliberately a tiny, one-time self-test. It cannot be used
  // to pay arbitrary users or run against Mainnet.
  try {
    if (getExpectedPiNetwork() !== "Pi Testnet") {
      return jsonError("A2U integration testing is restricted to Pi Testnet.", 403);
    }
  } catch {
    return jsonError("Set PI_EXPECTED_NETWORK to Pi Testnet for this preview deployment.", 503);
  }

  const apiKey = process.env.PI_API_KEY;
  const walletSeed = process.env.PI_APP_WALLET_PRIVATE_SEED;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SECRET_KEY;
  if (!apiKey || !walletSeed || !supabaseUrl || !supabaseKey) {
    return jsonError("A2U server configuration is incomplete. Check the Pi API key, app wallet seed and Supabase server credentials.", 503);
  }
  if (!walletSeed.startsWith("S")) {
    return jsonError("The configured app wallet private seed is invalid.", 503);
  }

  const db = createClient(supabaseUrl, supabaseKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });

  // Permit exactly one safe recovery of a failed attempt only when Pi never
  // returned a payment ID or transaction ID. The conditional update is atomic;
  // the unique (pi_uid, purpose) constraint still blocks concurrent/repeated runs.
  const retryReservation = await db.from("cybakong_pi_a2u_payments")
    .update({
      status: "initiating",
      error_code: null,
      metadata: { network: "Pi Testnet", test: true, recovered_failed_attempt: true },
      updated_at: new Date().toISOString(),
    })
    .eq("pi_uid", session.uid)
    .eq("purpose", "integration_test")
    .eq("status", "failed")
    .is("pi_payment_id", null)
    .is("txid", null)
    .select("id")
    .maybeSingle();

  if (retryReservation.error) {
    console.error("[CybaKong A2U] Could not recover failed reservation:", retryReservation.error.message);
    return jsonError("The previous A2U reservation could not be safely recovered.", 503);
  }

  if (!retryReservation.data) {
    const { error: reservationError } = await db.from("cybakong_pi_a2u_payments").insert({
      pi_uid: session.uid,
      purpose: "integration_test",
      amount: TEST_AMOUNT,
      memo: TEST_MEMO,
      status: "initiating",
      metadata: { network: "Pi Testnet", test: true },
    });
    if (reservationError) {
      if (reservationError.code === "23505") {
        return jsonError("The one-time A2U test has already been reserved for this Pi account. Check its payment status before retrying.", 409);
      }
      console.error("[CybaKong A2U] Could not reserve the test payout:", reservationError.message);
      return jsonError("The A2U test could not be reserved. Please try again.", 503);
    }
  }

  const pi = new PiNetwork(apiKey, walletSeed);
  let paymentId: string | null = null;
  let txid: string | null = null;
  let stage = "checking_incomplete_payments";

  try {
    const incomplete = await pi.getIncompleteServerPayments();
    if (incomplete.length > 0) {
      await db.from("cybakong_pi_a2u_payments")
        .update({ status: "blocked", error_code: "INCOMPLETE_SERVER_PAYMENT", updated_at: new Date().toISOString() })
        .eq("pi_uid", session.uid).eq("purpose", "integration_test");
      return jsonError("The app wallet has an unfinished A2U payment. Reconcile that payment before creating another payout.", 409);
    }

    stage = "creating_a2u_payment";
    paymentId = await pi.createPayment({
      amount: TEST_AMOUNT,
      memo: TEST_MEMO,
      metadata: { purpose: "integration_test", test: true, pi_uid: session.uid },
      uid: session.uid,
    });

    const { error: createdError } = await db.from("cybakong_pi_a2u_payments")
      .update({
        pi_payment_id: paymentId,
        status: "created",
        updated_at: new Date().toISOString(),
      })
      .eq("pi_uid", session.uid).eq("purpose", "integration_test");
    if (createdError) throw new Error("A2U_PAYMENT_LEDGER_CREATE_FAILED");

    stage = "submitting_a2u_transaction";
    txid = await pi.submitPayment(paymentId);
    const { error: submittedError } = await db.from("cybakong_pi_a2u_payments")
      .update({
        txid,
        status: "submitted",
        updated_at: new Date().toISOString(),
      })
      .eq("pi_uid", session.uid).eq("purpose", "integration_test");
    if (submittedError) throw new Error("A2U_PAYMENT_LEDGER_SUBMIT_FAILED");

    stage = "completing_a2u_payment";
    const completed = await pi.completePayment(paymentId, txid);
    const verified = completed.identifier === paymentId &&
      completed.direction === "app_to_user" &&
      completed.network === "Pi Testnet" &&
      completed.status?.developer_completed === true &&
      completed.status?.transaction_verified === true &&
      completed.transaction?.verified === true &&
      completed.transaction?.txid === txid;

    if (!verified) {
      return NextResponse.json({
        completed: false,
        submitted: true,
        paymentId,
        txid,
        message: "Pi received the transaction, but final verification is not confirmed yet. Do not create another payout.",
      }, { status: 202, headers: { "Cache-Control": "no-store" } });
    }

    const now = new Date().toISOString();
    const { error: completedError } = await db.from("cybakong_pi_a2u_payments")
      .update({ status: "completed", completed_at: now, updated_at: now })
      .eq("pi_uid", session.uid).eq("purpose", "integration_test");
    if (completedError) throw new Error("A2U_PAYMENT_LEDGER_COMPLETE_FAILED");

    await db.rpc("cybakong_pi_emit_notification", {
      p_pi_uid: session.uid,
      p_type: "a2u_test_payment_completed",
      p_title: "Pi Testnet payout received",
      p_body: "Your one-time 0.01 Pi Testnet A2U integration payment was verified.",
      p_data: { payment_id: paymentId, txid, href: "/pi/dashboard/settings" },
      p_dedupe_key: "pi-a2u-test:" + session.uid,
    });

    return NextResponse.json({
      completed: true,
      direction: "app_to_user",
      network: "Pi Testnet",
      amount: TEST_AMOUNT,
      paymentId,
      txid,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const errorObject = error && typeof error === "object"
      ? error as { code?: unknown; response?: { status?: unknown; data?: { error?: unknown } } }
      : null;
    const httpStatus = typeof errorObject?.response?.status === "number"
      ? errorObject.response.status
      : null;
    const sdkCode = typeof errorObject?.code === "string"
      ? errorObject.code
      : error instanceof Error ? error.message : "A2U_UNKNOWN_ERROR";
    const errorCode = `${stage}:${httpStatus ? `HTTP_${httpStatus}` : sdkCode}`.slice(0, 120);
    // Preserve every identifier obtained from Pi. If payment creation succeeded
    // but a later step failed, keep the row in a non-retryable state.
    await db.from("cybakong_pi_a2u_payments")
      .update({
        ...(paymentId ? { pi_payment_id: paymentId } : {}),
        ...(txid ? { txid } : {}),
        status: txid ? "submitted" : paymentId ? "created" : "failed",
        error_code: errorCode,
        updated_at: new Date().toISOString(),
      })
      .eq("pi_uid", session.uid).eq("purpose", "integration_test");

    console.error("[CybaKong A2U] Test payout failed:", {
      stage,
      errorCode,
      httpStatus,
      piErrorCode: typeof errorObject?.code === "string" ? errorObject.code : null,
      paymentIdPresent: Boolean(paymentId),
      txidPresent: Boolean(txid),
    });
    return jsonError(txid
      ? "The payout was submitted to Pi but completion is still pending. Do not retry or create another payout."
      : paymentId
        ? "Pi created the A2U payment, but a later step failed. The payment is preserved for reconciliation; do not retry."
        : `The A2U test failed during ${stage.replaceAll("_", " ")}. No Pi payment ID was returned. Check the deployment logs for the safe diagnostic code.`, 503);
  }
}
