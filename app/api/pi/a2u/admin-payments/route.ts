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

async function createA2UPaymentDirect(
  apiKey: string,
  payload: { amount: number; memo: string; metadata: Record<string, unknown>; uid: string },
): Promise<string> {
  const response = await fetch("https://api.minepi.com/v2/payments", {
    method: "POST",
    headers: {
      Authorization: `Key ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ payment: payload }),
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
  const responseText = await response.text();
  let body: Record<string, unknown> = {};
  try { body = responseText ? JSON.parse(responseText) as Record<string, unknown> : {}; }
  catch { body = { raw: responseText.slice(0, 240) }; }
  if (!response.ok) {
    const detail = typeof body.error === "string" ? body.error
      : typeof body.message === "string" ? body.message
      : `Pi Platform API returned HTTP ${response.status}`;
    throw new Error(`PI_CREATE_HTTP_${response.status}: ${detail}`);
  }
  const payment = body.payment && typeof body.payment === "object"
    ? body.payment as Record<string, unknown>
    : body;
  const identifier = payment.identifier ?? payment.payment_id ?? payment.id;
  if (typeof identifier !== "string" || !identifier) {
    throw new Error("PI_CREATE_RESPONSE_MISSING_PAYMENT_IDENTIFIER");
  }
  return identifier;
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
    const [{ data: rows, error }, { data: selfTest, error: selfTestError }, { data: subscriptions, error: subscribersError }] = await Promise.all([
      db.from("cybakong_pi_a2u_admin_payments")
        .select("id,recipient_pi_uid,recipient_wallet_address,amount,memo,status,pi_payment_id,txid,error_code,created_at,completed_at")
        .order("created_at", { ascending: false }).limit(50),
      db.from("cybakong_pi_a2u_payments")
        .select("pi_payment_id,txid,status,amount")
        .eq("pi_uid", session.uid).eq("purpose", "integration_test")
        .eq("status", "completed").maybeSingle(),
      db.from("cybakong_pi_subscriptions")
        .select("pi_uid,plan_key,status,expires_at,created_at")
        .eq("status", "active").order("created_at", { ascending: false }).limit(100),
    ]);
    if (error || selfTestError || subscribersError) {
      console.error("[CybaKong A2U admin] Read failed:", error?.message, selfTestError?.message, subscribersError?.message);
      return reply({ error: "The A2U console data could not be loaded." }, 503);
    }

    const unique = new Map<string, { piUid: string; planKey: string; expiresAt: string | null; username: string | null }>();
    for (const sub of subscriptions ?? []) {
      if (!sub.pi_uid || sub.pi_uid === session.uid || unique.has(sub.pi_uid) || (sub.expires_at && new Date(sub.expires_at).getTime() <= Date.now())) continue;
      unique.set(sub.pi_uid, { piUid: sub.pi_uid, planKey: sub.plan_key, expiresAt: sub.expires_at, username: null });
    }
    const profileUids = [...unique.keys()];
    if (profileUids.length) {
      const { data: profiles, error: profilesError } = await db.from("cybertrust_pi_profiles")
        .select("pi_uid,pi_username").in("pi_uid", profileUids);
      if (profilesError) console.warn("[CybaKong A2U admin] Subscriber usernames unavailable:", profilesError.message);
      for (const profile of profiles ?? []) {
        const entry = unique.get(profile.pi_uid);
        if (entry) entry.username = profile.pi_username || null;
      }
    }

    let firstWallet: { address: string; paymentId: string; txid: string } | null = null;
    if (selfTest?.pi_payment_id && selfTest.txid) {
      try {
        const payment = await pi.getPayment(selfTest.pi_payment_id);
        if (payment.direction === "app_to_user" && payment.network === "Pi Testnet" &&
          payment.status?.developer_completed === true && payment.status?.transaction_verified === true &&
          payment.transaction?.verified === true && payment.transaction?.txid === selfTest.txid &&
          typeof payment.to_address === "string" && ADDRESS_PATTERN.test(payment.to_address)) {
          firstWallet = { address: payment.to_address, paymentId: selfTest.pi_payment_id, txid: selfTest.txid };
        }
      } catch (cause) {
        console.warn("[CybaKong A2U admin] Existing self-test could not be re-read:", cause instanceof Error ? cause.message : "unknown");
      }
    }
    const completedAddresses = new Set<string>();
    if (firstWallet) completedAddresses.add(firstWallet.address);
    for (const row of (rows ?? []) as LedgerRow[]) {
      if (row.status === "completed" && row.pi_payment_id && row.txid && ADDRESS_PATTERN.test(row.recipient_wallet_address)) completedAddresses.add(row.recipient_wallet_address);
    }

    return reply({
      network: "Pi Testnet", qualificationAmount: QUALIFICATION_AMOUNT, targetUniqueWallets: 5,
      completedUniqueWallets: completedAddresses.size, developerTestWallet: firstWallet,
      subscribers: [...unique.values()], payments: rows ?? [],
      message: "Select an active Premium subscriber or enter a Pi UID. Wallet addresses are resolved by Pi when preparing a payout.",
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

  let input: { action?: unknown; recipientPiUid?: unknown; ledgerId?: unknown; memo?: unknown; recipientConsent?: unknown };
  try { input = await request.json(); } catch { return reply({ error: "A valid request is required." }, 400); }
  const action = input.action;

  // Read-only reconciliation: this branch only retrieves the existing Pi payment.
  // It never submits, completes, cancels, or updates the local ledger.
  if (action === "status") {
    if (typeof input.ledgerId !== "string" || !/^[0-9a-f-]{36}$/i.test(input.ledgerId)) {
      return reply({ error: "A valid prepared payment reference is required." }, 400);
    }
    try {
      const { apiKey, walletSeed, db } = getServerConfig();
      const { data: row, error } = await db.from("cybakong_pi_a2u_admin_payments")
        .select("id,recipient_pi_uid,recipient_wallet_address,amount,pi_payment_id,status")
        .eq("id", input.ledgerId).maybeSingle();
      if (error || !row || !row.pi_payment_id) return reply({ error: "The existing Pi payment record could not be found." }, 404);
      const pi = new PiNetwork(apiKey, walletSeed);
      const payment = await pi.getPayment(row.pi_payment_id);
      const matches = payment.identifier === row.pi_payment_id &&
        payment.user_uid === row.recipient_pi_uid &&
        payment.direction === "app_to_user" && payment.network === "Pi Testnet" &&
        payment.amount === row.amount && payment.to_address === row.recipient_wallet_address;
      if (!matches) {
        return reply({ verified: false, classification: "unverified", message: "Pi returned a payment that does not match this ledger record. Do not retry or send another payment." }, 409);
      }
      const status = payment.status ?? {};
      const txid = typeof payment.transaction?.txid === "string" ? payment.transaction.txid : null;
      const developerCompleted = status.developer_completed === true;
      const transactionVerified = status.transaction_verified === true && payment.transaction?.verified === true;
      const cancelled = status.cancelled === true || status.user_cancelled === true;
      const classification = developerCompleted && transactionVerified ? "completed"
        : cancelled ? "cancelled"
        : txid || status.submitted === true ? "submitted"
        : "created_or_pending";
      return reply({
        verified: true, classification, paymentId: row.pi_payment_id, txid,
        status: {
          developerCompleted, transactionVerified,
          cancelled: status.cancelled === true, userCancelled: status.user_cancelled === true,
          submitted: status.submitted === true,
        },
        message: classification === "completed"
          ? "Pi reports this payment as completed and transaction-verified."
          : classification === "submitted"
            ? "Pi indicates a transaction was submitted. Do not retry."
            : classification === "cancelled"
              ? "Pi reports this payment as cancelled. Verify the audit trail before preparing anything else."
              : "Pi returned the existing payment, but no completed or submitted transaction is confirmed. Keep it reserved; do not create another payment yet.",
      });
    } catch (cause) {
      console.error("[CybaKong A2U admin] Read-only payment status check failed:", cause instanceof Error ? cause.message : "unknown");
      return reply({ verified: false, classification: "unverified", error: "Pi could not verify the existing payment status. Do not retry or create another payment." }, 503);
    }
  }
  if (action === "notify_wallet_verification") {
    try {
      const { apiKey, db } = getServerConfig();
      const [{ data: subscriptions, error: subscriptionsError }, { data: existingInvites, error: invitesError }] = await Promise.all([
        db.from("cybakong_pi_subscriptions").select("pi_uid,expires_at").eq("status", "active").limit(100),
        db.from("cybakong_pi_notifications").select("pi_uid").eq("type", "wallet_verification_invitation").limit(100),
      ]);
      if (subscriptionsError || invitesError) return reply({ error: "Could not load the subscriber invitation list." }, 503);
      const alreadyInvited = new Set((existingInvites ?? []).map((row: { pi_uid: string }) => row.pi_uid));
      const recipients = [...new Set((subscriptions ?? [])
        .filter((row: { pi_uid: string; expires_at: string | null }) =>
          row.pi_uid && row.pi_uid !== session.uid && (!row.expires_at || new Date(row.expires_at).getTime() > Date.now()))
        .map((row: { pi_uid: string }) => row.pi_uid))].filter(uid => !alreadyInvited.has(uid));
      if (!recipients.length) return reply({ queued: 0, message: "All currently eligible subscribers have already been invited." });
      if (recipients.length > 20) return reply({ error: "This initial Pi notification campaign is limited to 20 recipients. Request Pi approval before expanding it." }, 400);
      const title = "Action Requested: Testnet Wallet Verification";
      const body = "CybaKong is inviting you to a voluntary Pi Testnet wallet verification exercise. This helps identify your current Testnet receiving address for a 0.01 Test-Pi test transaction. It does not request your passphrase or private keys and does not authorize access to spend from your personal wallet. No Mainnet Pi will be deducted. Participation is optional. Tap to read the full explanation before deciding.";
      const results: { uid: string; status: string }[] = [];
      for (const uid of recipients) {
        const { data: localNotice, error: insertError } = await db.from("cybakong_pi_notifications").insert({
          pi_uid: uid, type: "wallet_verification_invitation", title, body,
          data: { href: "/pi/dashboard/wallet-verification", campaign: "cybakong_testnet_wallet_verification_2026_11" },
        }).select("id").single();
        if (insertError || !localNotice) {
          results.push({ uid, status: "local_record_failed" });
          continue;
        }
        const response = await fetch("https://api.minepi.com/v2/in_app_notifications/notify", {
          method: "POST",
          headers: { Authorization: `Key ${apiKey}`, Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({ notifications: [{ title, body, user_uid: uid, subroute: "/pi/dashboard/wallet-verification" }] }),
          cache: "no-store", signal: AbortSignal.timeout(12000),
        });
        const payload = await response.json().catch(() => ({})) as { delivered_notifications?: Array<{ id?: string; user_uid?: string }> ; error?: string };
        const delivered = response.ok && (payload.delivered_notifications ?? []).some(item => item.user_uid === uid);
        await db.from("cybakong_pi_notifications").update({
          platform_delivery_status: delivered ? "sent" : response.ok ? "not_delivered" : "failed",
          platform_delivery_id: delivered ? (payload.delivered_notifications ?? []).find(item => item.user_uid === uid)?.id ?? null : null,
          platform_sent_at: delivered ? new Date().toISOString() : null,
          platform_delivery_attempts: 1,
          platform_last_error: delivered ? null : response.ok ? "Pi did not deliver; recipient may not have granted in-app notification consent." : `Pi notification API HTTP ${response.status}: ${payload.error ?? "delivery failed"}`,
        }).eq("id", localNotice.id);
        results.push({ uid, status: delivered ? "sent" : response.ok ? "not_delivered" : `failed_http_${response.status}` });
        if (!response.ok && (response.status === 403 || response.status === 429)) break;
      }
      return reply({ queued: results.length, results, message: "Invitation campaign processed. Delivery is best-effort; users who have not enabled in-app notifications may not receive a Pi notification." });
    } catch (cause) {
      console.error("[CybaKong A2U admin] Wallet verification invitation failed:", cause instanceof Error ? cause.message : "unknown");
      return reply({ error: "The wallet verification invitation campaign could not be completed." }, 503);
    }
  }
  if (action !== "prepare" && action !== "confirm" && action !== "cancel") return reply({ error: "Choose prepare, confirm, cancel, status, or notify_wallet_verification." }, 400);
  if (input.recipientConsent !== true) return reply({ error: "Confirm that the recipient agreed to receive this Test-Pi payment." }, 400);

  let config: ReturnType<typeof getServerConfig>;
  try { config = getServerConfig(); } catch (cause) {
    return reply({ error: cause instanceof Error && cause.message === "TESTNET_ONLY" ? "A2U admin payments are disabled outside Pi Testnet." : "A2U admin server configuration is incomplete." }, 503);
  }
  const { apiKey, walletSeed, db } = config;
  const pi = new PiNetwork(apiKey, walletSeed);

  if (action === "prepare") {
    if (typeof input.recipientPiUid !== "string" || !UID_PATTERN.test(input.recipientPiUid)) return reply({ error: "Enter a valid recipient Pi UID." }, 400);
    const recipientUid = input.recipientPiUid.trim();
    if (recipientUid === session.uid) return reply({ error: "Use the separate developer self-test for your own account." }, 400);
    const memo = typeof input.memo === "string" ? input.memo.trim() : "CybaKong Testnet wallet qualification";
    if (!memo || memo.length > 100) return reply({ error: "Payment memo must contain 1 to 100 characters." }, 400);

    const { data: existing, error: existingError } = await db.from("cybakong_pi_a2u_admin_payments")
      .select("id,status,pi_payment_id,txid").eq("recipient_pi_uid", recipientUid).maybeSingle();
    if (existingError) return reply({ error: "Could not check the recipient payment history." }, 503);
    if (existing && (existing.status !== "failed" || existing.pi_payment_id || existing.txid)) {
      return reply({ error: "This UID already has a payment reservation. Review its status before proceeding." }, 409);
    }

    let paymentId: string | null = null;
    let prepareStage = "checking_incomplete_payments";
    try {
      const incomplete = await pi.getIncompleteServerPayments();
      if (incomplete.length > 0) return reply({ error: "The app wallet has an incomplete server payment. Reconcile it before preparing another payout." }, 409);
      prepareStage = "creating_payment";
      paymentId = await createA2UPaymentDirect(apiKey, {
        amount: QUALIFICATION_AMOUNT,
        memo,
        metadata: { purpose: "five_unique_wallet_qualification", admin_pi_uid: session.uid, recipient_pi_uid: recipientUid },
        uid: recipientUid,
      });
      prepareStage = "reading_created_payment";
      const payment = await pi.getPayment(paymentId);
      prepareStage = "validating_recipient_wallet";
      const matches = payment.identifier === paymentId && payment.user_uid === recipientUid &&
        payment.direction === "app_to_user" && payment.network === "Pi Testnet" &&
        payment.amount === QUALIFICATION_AMOUNT && typeof payment.to_address === "string" &&
        ADDRESS_PATTERN.test(payment.to_address) && payment.status?.cancelled !== true &&
        payment.status?.user_cancelled !== true;
      if (!matches) {
        await pi.cancelPayment(paymentId).catch(() => null);
        return reply({ error: "Pi did not return a valid Testnet recipient wallet for this UID. The unsubmitted payment was cancelled where possible." }, 409);
      }
      prepareStage = "saving_payment_reservation";
      const payload = {
        admin_pi_uid: session.uid, recipient_pi_uid: recipientUid,
        recipient_wallet_address: payment.to_address, amount: QUALIFICATION_AMOUNT, memo,
        network: "Pi Testnet", pi_payment_id: paymentId, status: "created",
        metadata: { purpose: "five_unique_wallet_qualification", recipient_consent_confirmed: true, prepared_at: new Date().toISOString() },
      };
      let ledgerId: string;
      if (existing) {
        const { data: recovered, error } = await db.from("cybakong_pi_a2u_admin_payments")
          .update({ ...payload, txid: null, error_code: null, updated_at: new Date().toISOString() })
          .eq("id", existing.id).eq("status", "failed").is("pi_payment_id", null).is("txid", null)
          .select("id").maybeSingle();
        if (error || !recovered) {
          await pi.cancelPayment(paymentId).catch(() => null);
          return reply({ error: "Could not safely reserve this prepared payment. No transfer was submitted." }, 409);
        }
        ledgerId = recovered.id;
      } else {
        const { data: reserved, error } = await db.from("cybakong_pi_a2u_admin_payments")
          .insert(payload).select("id").single();
        if (error || !reserved) {
          await pi.cancelPayment(paymentId).catch(() => null);
          return reply({ error: error?.code === "23505" ? "This UID or wallet already has a payment reservation." : "Could not save the prepared payment. No transfer was submitted." }, error?.code === "23505" ? 409 : 503);
        }
        ledgerId = reserved.id;
      }
      return reply({ prepared: true, ledgerId, recipientPiUid: recipientUid, recipientWalletAddress: payment.to_address, amount: QUALIFICATION_AMOUNT, paymentId, memo });
    } catch (cause) {
      const detail = cause instanceof Error ? cause.message : "unknown";
      let cancellation = "not_needed";
      if (paymentId) {
        try { await pi.cancelPayment(paymentId); cancellation = "cancelled"; }
        catch { cancellation = "cancellation_unconfirmed"; }
      }
      console.error("[CybaKong A2U admin] Prepare failed:", {
        stage: prepareStage, error: detail, paymentIdPresent: Boolean(paymentId), cancellation,
        recipientUid,
      });
      return reply({
        error: cancellation === "cancellation_unconfirmed"
          ? "Pi created a pending payment but the app could not confirm its cancellation. Do not retry; the app wallet may need payment reconciliation."
          : `Wallet preparation failed during ${prepareStage.replaceAll("_", " ")}: ${detail.slice(0, 240)}. No blockchain transfer was submitted.`,
        diagnostic: prepareStage,
        pendingPaymentMayNeedReconciliation: cancellation === "cancellation_unconfirmed",
      }, 503);
    }
  }

  if (typeof input.ledgerId !== "string" || !/^[0-9a-f-]{36}$/i.test(input.ledgerId)) return reply({ error: "A valid prepared payment reference is required." }, 400);
  const { data: row, error: rowError } = await db.from("cybakong_pi_a2u_admin_payments")
    .select("id,recipient_pi_uid,recipient_wallet_address,amount,memo,status,pi_payment_id,txid")
    .eq("id", input.ledgerId).maybeSingle();
  if (rowError || !row) return reply({ error: "Prepared payment was not found." }, 404);
  if (row.status !== "created" || !row.pi_payment_id) return reply({ error: "This payment is no longer awaiting confirmation. Check the audit trail." }, 409);

  const { data: claimed, error: claimError } = await db.from("cybakong_pi_a2u_admin_payments")
    .update({ status: "initiating", updated_at: new Date().toISOString() })
    .eq("id", row.id).eq("status", "created").select("id").maybeSingle();
  if (claimError || !claimed) return reply({ error: "This prepared payment is already being processed or is no longer available. Refresh the audit trail." }, 409);

  if (action === "cancel") {
    try {
      await pi.cancelPayment(row.pi_payment_id);
      await db.from("cybakong_pi_a2u_admin_payments")
        .update({ status: "cancelled", error_code: null, updated_at: new Date().toISOString() }).eq("id", row.id).eq("status", "initiating");
      return reply({ cancelled: true });
    } catch {
      await db.from("cybakong_pi_a2u_admin_payments")
        .update({ status: "created", error_code: "CANCEL_NOT_CONFIRMED", updated_at: new Date().toISOString() }).eq("id", row.id).eq("status", "initiating");
      return reply({ error: "Pi could not confirm cancellation. The payment remains reserved; refresh before proceeding." }, 503);
    }
  }

  let submittedTxid: string | null = null;
  let confirmStage = "get_payment";
  try {
    const payment = await pi.getPayment(row.pi_payment_id);
    const matches = payment.identifier === row.pi_payment_id && payment.user_uid === row.recipient_pi_uid &&
      payment.direction === "app_to_user" && payment.network === "Pi Testnet" &&
      payment.amount === QUALIFICATION_AMOUNT && payment.to_address === row.recipient_wallet_address &&
      payment.status?.cancelled !== true && payment.status?.user_cancelled !== true;
    if (!matches) {
      await db.from("cybakong_pi_a2u_admin_payments").update({ status: "created", error_code: "PREPARED_PAYMENT_MISMATCH", updated_at: new Date().toISOString() }).eq("id", row.id).eq("status", "initiating");
      return reply({ error: "The prepared payment no longer matches its recorded recipient. No transfer was submitted." }, 409);
    }

    confirmStage = "get_incomplete_server_payments";
    const incompleteResult: unknown = await pi.getIncompleteServerPayments();
    // pi-backend versions may expose either the payment array directly or
    // the Platform API response envelope. Normalize both without weakening
    // the incomplete-payment safety check.
    const incomplete = Array.isArray(incompleteResult)
      ? incompleteResult
      : incompleteResult && typeof incompleteResult === "object" &&
          Array.isArray((incompleteResult as { incomplete_server_payments?: unknown }).incomplete_server_payments)
        ? (incompleteResult as { incomplete_server_payments: unknown[] }).incomplete_server_payments
        : null;
    if (!incomplete) {
      await db.from("cybakong_pi_a2u_admin_payments")
        .update({ status: "created", error_code: "INCOMPLETE_PAYMENTS_RESPONSE_INVALID", updated_at: new Date().toISOString() })
        .eq("id", row.id).eq("status", "initiating");
      return reply({ error: "Pi returned an unexpected incomplete-payments response. The prepared payment remains reserved; no transfer was submitted." }, 502);
    }
    confirmStage = "filter_incomplete_server_payments";
    const otherIncomplete = incomplete.filter((item) =>
      !item || typeof item !== "object" ||
      (item as { identifier?: unknown }).identifier !== row.pi_payment_id
    );
    if (otherIncomplete.length > 0) {
      await db.from("cybakong_pi_a2u_admin_payments").update({ status: "created", error_code: "OTHER_INCOMPLETE_PAYMENT", updated_at: new Date().toISOString() }).eq("id", row.id).eq("status", "initiating");
      return reply({ error: "Another incomplete server payment must be reconciled first. This prepared payment remains reserved." }, 409);
    }

    confirmStage = "submit_payment";
    const txid = await pi.submitPayment(row.pi_payment_id);
    submittedTxid = txid;
    await db.from("cybakong_pi_a2u_admin_payments")
      .update({ txid, status: "submitted", updated_at: new Date().toISOString() }).eq("id", row.id);
    confirmStage = "complete_payment";
    const completed = await pi.completePayment(row.pi_payment_id, txid);
    confirmStage = "verify_completed_payment";
    const verified = completed.identifier === row.pi_payment_id && completed.user_uid === row.recipient_pi_uid &&
      completed.direction === "app_to_user" && completed.network === "Pi Testnet" &&
      completed.amount === QUALIFICATION_AMOUNT && completed.to_address === row.recipient_wallet_address &&
      completed.status?.developer_completed === true && completed.status?.transaction_verified === true &&
      completed.transaction?.verified === true && completed.transaction?.txid === txid;
    if (!verified) return reply({ submitted: true, paymentId: row.pi_payment_id, txid, message: "Pi received the transaction, but final verification is pending. Do not retry." }, 202);
    const now = new Date().toISOString();
    const { error: updateError } = await db.from("cybakong_pi_a2u_admin_payments")
      .update({ status: "completed", completed_at: now, updated_at: now, error_code: null }).eq("id", row.id);
    if (updateError) return reply({ submitted: true, paymentId: row.pi_payment_id, txid, message: "Pi verified the transfer, but the local ledger update needs reconciliation. Do not retry." }, 202);
    return reply({ completed: true, recipientPiUid: row.recipient_pi_uid, recipientWalletAddress: row.recipient_wallet_address, amount: QUALIFICATION_AMOUNT, paymentId: row.pi_payment_id, txid });
  } catch (cause) {
    const code = cause instanceof Error ? cause.message : "A2U_CONFIRM_ERROR";
    const diagnostic = `confirm:${confirmStage}:${code}`.slice(0, 120);
    console.error("[CybaKong A2U admin] Confirm failed:", code);
    if (submittedTxid) await db.from("cybakong_pi_a2u_admin_payments").update({ status: "submitted", txid: submittedTxid, error_code: diagnostic, updated_at: new Date().toISOString() }).eq("id", row.id).eq("status", "initiating");
    else await db.from("cybakong_pi_a2u_admin_payments").update({ status: "created", error_code: diagnostic, updated_at: new Date().toISOString() }).eq("id", row.id).eq("status", "initiating");
    return reply({ error: "The payment confirmation did not complete. Refresh the audit trail and do not retry if a transaction was submitted." }, 503);
  }
}
