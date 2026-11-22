import PiNetwork from "pi-backend";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { getExpectedPiNetwork } from "@/lib/pi/premium-payments";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const QUALIFICATION_AMOUNT = 0.01;
const ADDRESS_PATTERN = /^G[A-Z2-7]{55}$/;
const UID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;

type LedgerRow = {
  id: string;
  recipient_pi_uid: string;
  recipient_wallet_address: string;
  amount: number;
  memo: string;
  status: string;
  pi_payment_id: string | null;
  txid: string | null;
  error_code: string | null;
  created_at: string;
  completed_at: string | null;
};

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function getAdminSession(request: NextRequest) {
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") return null;
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  const adminUid = process.env.PI_A2U_TEST_UID;
  if (!session || !adminUid || session.uid !== adminUid) return null;
  return session;
}

function getServerConfig() {
  if (getExpectedPiNetwork() !== "Pi Testnet") throw new Error("TESTNET_ONLY");
  const apiKey = process.env.PI_API_KEY;
  const walletSeed = process.env.PI_APP_WALLET_PRIVATE_SEED;
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SECRET_KEY;
  if (!apiKey || !walletSeed || !url || !serviceKey) throw new Error("SERVER_CONFIG_INCOMPLETE");
  return {
    apiKey,
    walletSeed,
    db: createClient(url, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
    }),
  };
}

export async function GET(request: NextRequest) {
  const session = getAdminSession(request);
  if (!session) return reply({ error: "This payment console is restricted to the configured developer account." }, 403);

  try {
    const { apiKey, walletSeed, db } = getServerConfig();
    const pi = new PiNetwork(apiKey, walletSeed);
    const [{ data: rows, error }, { data: selfTest, error: selfTestError }] = await Promise.all([
      db.from("cybakong_pi_a2u_admin_payments")
        .select("id,recipient_pi_uid,recipient_wallet_address,amount,memo,status,pi_payment_id,txid,error_code,created_at,completed_at")
        .order("created_at", { ascending: false })
        .limit(20),
      db.from("cybakong_pi_a2u_payments")
        .select("pi_payment_id,txid,status,amount")
        .eq("pi_uid", session.uid)
        .eq("purpose", "integration_test")
        .eq("status", "completed")
        .maybeSingle(),
    ]);
    if (error || selfTestError) {
      console.error("[CybaKong A2U admin] Ledger read failed:", error?.message, selfTestError?.message);
      return reply({ error: "The A2U payment ledger could not be loaded. Apply the admin-console database migration first." }, 503);
    }

    let firstWallet: { address: string; paymentId: string; txid: string } | null = null;
    if (selfTest?.pi_payment_id && selfTest.txid) {
      try {
        const payment = await pi.getPayment(selfTest.pi_payment_id);
        if (
          payment.direction === "app_to_user" &&
          payment.network === "Pi Testnet" &&
          payment.status?.developer_completed === true &&
          payment.status?.transaction_verified === true &&
          payment.transaction?.verified === true &&
          payment.transaction?.txid === selfTest.txid &&
          typeof payment.to_address === "string" &&
          ADDRESS_PATTERN.test(payment.to_address)
        ) {
          firstWallet = { address: payment.to_address, paymentId: selfTest.pi_payment_id, txid: selfTest.txid };
        }
      } catch (cause) {
        console.warn("[CybaKong A2U admin] Existing developer test payment could not be re-read:", cause instanceof Error ? cause.message : "unknown");
      }
    }

    const completedAddresses = new Set<string>();
    if (firstWallet) completedAddresses.add(firstWallet.address);
    for (const row of (rows ?? []) as LedgerRow[]) {
      if (row.status === "completed" && row.pi_payment_id && row.txid && ADDRESS_PATTERN.test(row.recipient_wallet_address)) {
        completedAddresses.add(row.recipient_wallet_address);
      }
    }

    return reply({
      network: "Pi Testnet",
      qualificationAmount: QUALIFICATION_AMOUNT,
      targetUniqueWallets: 5,
      completedUniqueWallets: completedAddresses.size,
      developerTestWallet: firstWallet,
      payments: rows ?? [],
      message: "This console can send only 0.01 Test-Pi per recipient and is restricted to the configured developer Pi account.",
    });
  } catch (cause) {
    const code = cause instanceof Error ? cause.message : "UNKNOWN";
    return reply({ error: code === "TESTNET_ONLY" ? "A2U admin payments are disabled outside Pi Testnet." : "A2U admin server configuration is incomplete." }, 503);
  }
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return reply({ error: "Request origin was not accepted." }, 403);

  const session = getAdminSession(request);
  if (!session) return reply({ error: "This payment console is restricted to the configured developer account." }, 403);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ error: "A valid payment request is required." }, 400);
  }

  const input = body as {
    recipientPiUid?: unknown;
    recipientWalletAddress?: unknown;
    amount?: unknown;
    memo?: unknown;
    recipientConsent?: unknown;
  };

  if (typeof input.recipientPiUid !== "string" || !UID_PATTERN.test(input.recipientPiUid)) {
    return reply({ error: "Enter the recipient's Pi UID. A wallet address alone cannot identify an A2U recipient." }, 400);
  }
  if (input.recipientPiUid === session.uid) return reply({ error: "Use the separate developer self-test for your own account." }, 400);
  if (typeof input.recipientWalletAddress !== "string" || !ADDRESS_PATTERN.test(input.recipientWalletAddress)) {
    return reply({ error: "Enter a valid Pi Testnet public wallet address beginning with G." }, 400);
  }
  if (input.amount !== QUALIFICATION_AMOUNT) {
    return reply({ error: "The five-wallet qualification test is fixed at exactly 0.01 Test-Pi per recipient." }, 400);
  }
  if (input.recipientConsent !== true) {
    return reply({ error: "Confirm that the recipient explicitly agreed to receive this Test-Pi payment." }, 400);
  }
  const memo = typeof input.memo === "string" ? input.memo.trim() : "";
  if (!memo || memo.length > 100) return reply({ error: "Enter a payment memo between 1 and 100 characters." }, 400);

  let config: ReturnType<typeof getServerConfig>;
  try {
    config = getServerConfig();
  } catch (cause) {
    return reply({ error: cause instanceof Error && cause.message === "TESTNET_ONLY" ? "A2U admin payments are disabled outside Pi Testnet." : "A2U admin server configuration is incomplete." }, 503);
  }

  const { apiKey, walletSeed, db } = config;
  const recipientUid = input.recipientPiUid;
  const recipientAddress = input.recipientWalletAddress;
  const pi = new PiNetwork(apiKey, walletSeed);

  const { data: existing, error: existingError } = await db.from("cybakong_pi_a2u_admin_payments")
    .select("id,status,pi_payment_id,txid")
    .eq("recipient_pi_uid", recipientUid)
    .maybeSingle();
  if (existingError) {
    console.error("[CybaKong A2U admin] Duplicate check failed:", existingError.message);
    return reply({ error: "Could not verify whether this recipient has already been paid." }, 503);
  }

  let ledgerId: string;
  if (existing) {
    if (existing.status !== "failed" || existing.pi_payment_id || existing.txid) {
      return reply({ error: "This Pi UID already has a payment record. Check its status; do not create another payout." }, 409);
    }
    const { data: recovered, error: recoveryError } = await db.from("cybakong_pi_a2u_admin_payments")
      .update({
        recipient_wallet_address: recipientAddress,
        amount: QUALIFICATION_AMOUNT,
        memo,
        status: "initiating",
        error_code: null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id)
      .eq("status", "failed")
      .is("pi_payment_id", null)
      .is("txid", null)
      .select("id")
      .maybeSingle();
    if (recoveryError || !recovered) return reply({ error: "The failed reservation could not be safely recovered." }, 409);
    ledgerId = recovered.id;
  } else {
    const { data: reserved, error: reserveError } = await db.from("cybakong_pi_a2u_admin_payments")
      .insert({
        admin_pi_uid: session.uid,
        recipient_pi_uid: recipientUid,
        recipient_wallet_address: recipientAddress,
        amount: QUALIFICATION_AMOUNT,
        memo,
        network: "Pi Testnet",
        status: "initiating",
        metadata: { purpose: "five_unique_wallet_qualification", recipient_consent_confirmed: true },
      })
      .select("id")
      .single();
    if (reserveError || !reserved) {
      const duplicate = reserveError?.code === "23505";
      return reply({ error: duplicate ? "This Pi UID or wallet address already has a payment reservation." : "Could not reserve this A2U payment." }, duplicate ? 409 : 503);
    }
    ledgerId = reserved.id;
  }

  let paymentId: string | null = null;
  let txid: string | null = null;
  let stage = "checking_incomplete_payments";
  try {
    const incomplete = await pi.getIncompleteServerPayments();
    if (incomplete.length > 0) {
      await db.from("cybakong_pi_a2u_admin_payments")
        .update({ status: "blocked", error_code: "INCOMPLETE_SERVER_PAYMENT", updated_at: new Date().toISOString() })
        .eq("id", ledgerId);
      return reply({ error: "The app wallet has an incomplete A2U payment. Reconcile it before sending another payment." }, 409);
    }

    stage = "creating_payment";
    paymentId = await pi.createPayment({
      amount: QUALIFICATION_AMOUNT,
      memo,
      metadata: { purpose: "five_unique_wallet_qualification", admin_pi_uid: session.uid, recipient_pi_uid: recipientUid },
      uid: recipientUid,
    });
    const { error: createdError } = await db.from("cybakong_pi_a2u_admin_payments")
      .update({ pi_payment_id: paymentId, status: "created", updated_at: new Date().toISOString() })
      .eq("id", ledgerId);
    if (createdError) throw new Error("PAYMENT_ID_LEDGER_WRITE_FAILED");

    stage = "verifying_recipient";
    const payment = await pi.getPayment(paymentId);
    const paymentMatches = payment.identifier === paymentId &&
      payment.user_uid === recipientUid &&
      payment.direction === "app_to_user" &&
      payment.network === "Pi Testnet" &&
      payment.amount === QUALIFICATION_AMOUNT &&
      payment.to_address === recipientAddress &&
      payment.status?.cancelled !== true &&
      payment.status?.user_cancelled !== true;

    if (!paymentMatches) {
      await pi.cancelPayment(paymentId).catch(() => null);
      await db.from("cybakong_pi_a2u_admin_payments")
        .update({ status: "cancelled", error_code: "RECIPIENT_OR_PAYMENT_MISMATCH", updated_at: new Date().toISOString() })
        .eq("id", ledgerId);
      return reply({ error: "Pi's verified payment recipient did not match the UID and wallet address entered. The unsubmitted payment was cancelled where possible. No Pi was sent." }, 409);
    }

    stage = "submitting_transaction";
    txid = await pi.submitPayment(paymentId);
    const { error: submittedError } = await db.from("cybakong_pi_a2u_admin_payments")
      .update({ txid, status: "submitted", updated_at: new Date().toISOString() })
      .eq("id", ledgerId);
    if (submittedError) throw new Error("TRANSACTION_ID_LEDGER_WRITE_FAILED");

    stage = "completing_payment";
    const completed = await pi.completePayment(paymentId, txid);
    const verified = completed.identifier === paymentId &&
      completed.user_uid === recipientUid &&
      completed.direction === "app_to_user" &&
      completed.network === "Pi Testnet" &&
      completed.amount === QUALIFICATION_AMOUNT &&
      completed.to_address === recipientAddress &&
      completed.status?.developer_completed === true &&
      completed.status?.transaction_verified === true &&
      completed.transaction?.verified === true &&
      completed.transaction?.txid === txid;

    if (!verified) {
      return reply({
        success: false,
        submitted: true,
        paymentId,
        txid,
        message: "Pi received the transaction, but final verification is pending. Do not retry this recipient.",
      }, 202);
    }

    const now = new Date().toISOString();
    const { error: completeError } = await db.from("cybakong_pi_a2u_admin_payments")
      .update({ status: "completed", completed_at: now, updated_at: now, error_code: null })
      .eq("id", ledgerId);
    if (completeError) throw new Error("COMPLETION_LEDGER_WRITE_FAILED");

    return reply({
      success: true,
      completed: true,
      network: "Pi Testnet",
      amount: QUALIFICATION_AMOUNT,
      recipientPiUid: recipientUid,
      recipientWalletAddress: recipientAddress,
      paymentId,
      txid,
    });
  } catch (cause) {
    const code = cause instanceof Error ? cause.message : "A2U_UNKNOWN_ERROR";
    await db.from("cybakong_pi_a2u_admin_payments")
      .update({
        ...(paymentId ? { pi_payment_id: paymentId } : {}),
        ...(txid ? { txid } : {}),
        status: txid ? "submitted" : paymentId ? "created" : "failed",
        error_code: `${stage}:${code}`.slice(0, 120),
        updated_at: new Date().toISOString(),
      })
      .eq("id", ledgerId);
    console.error("[CybaKong A2U admin] Payment failed:", {
      stage,
      code,
      paymentIdPresent: Boolean(paymentId),
      txidPresent: Boolean(txid),
      recipientUid,
    });
    return reply({
      error: txid
        ? "The transaction was submitted but completion is pending. Do not retry."
        : paymentId
          ? "Pi created a payment but a later step failed. The record is preserved for reconciliation. Do not retry."
          : `The A2U payment failed during ${stage.replaceAll("_", " ")}. No payment ID was returned.`,
    }, 503);
  }
}
