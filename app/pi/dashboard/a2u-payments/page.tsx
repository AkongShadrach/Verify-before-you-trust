"use client";

import { useCallback, useEffect, useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, LockKeyhole, RefreshCw, Send, ShieldCheck } from "lucide-react";

type PaymentRow = {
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
type ConsoleData = {
  network: string;
  qualificationAmount: number;
  targetUniqueWallets: number;
  completedUniqueWallets: number;
  developerTestWallet: { address: string; paymentId: string; txid: string } | null;
  payments: PaymentRow[];
  message: string;
  subscribers: { piUid: string; username: string | null; planKey: string; expiresAt: string | null }[];
};

const shell: CSSProperties = { minHeight: "100vh", background: "#061722", color: "#F4F8FA", padding: "28px 16px 56px" };
const panel: React.CSSProperties = { width: "100%", maxWidth: 920, margin: "0 auto", border: "1px solid #244451", borderRadius: 22, background: "#0D2633", padding: 22 };
const field: React.CSSProperties = { width: "100%", boxSizing: "border-box", background: "#071A24", color: "#F4F8FA", border: "1px solid #31515E", borderRadius: 12, padding: "14px 13px", fontSize: 15, outlineOffset: 2 };
const label: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 750, color: "#C5D5DC", marginBottom: 8 };
const muted: React.CSSProperties = { color: "#9FB5BF", fontSize: 13, lineHeight: 1.6 };

function short(value: string | null) { return value ? value.slice(0, 10) + "…" + value.slice(-7) : "—"; }
function date(value: string) { return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }

export default function A2UPaymentsAdminPage() {
  const [data, setData] = useState<ConsoleData | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [recipientPiUid, setRecipientPiUid] = useState("");
  const [memo, setMemo] = useState("CybaKong Testnet wallet qualification");
  const [recipientConsent, setRecipientConsent] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [prepared, setPrepared] = useState<{ ledgerId: string; recipientPiUid: string; recipientWalletAddress: string; paymentId: string; memo: string } | null>(null);
  const [campaignBusy, setCampaignBusy] = useState(false);
  const [campaignResult, setCampaignResult] = useState("");
  const [statusCheckBusy, setStatusCheckBusy] = useState("");
  const [statusResults, setStatusResults] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/pi/a2u/admin-payments", { method: "GET", credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "The payment console could not be loaded.");
      setData(result as ConsoleData);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The payment console could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function sendWalletVerificationInvitations() {
    if (!window.confirm("Send the voluntary Testnet wallet-verification invitation to eligible active Premium subscribers who have not already been invited? No payment will be made.")) return;
    setCampaignBusy(true); setCampaignResult(""); setError("");
    try {
      const response = await fetch("/api/pi/a2u/admin-payments", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "notify_wallet_verification" }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Invitation campaign failed.");
      const sent = (result.results || []).filter((row: { status: string }) => row.status === "sent").length;
      const notSent = (result.results || []).length - sent;
      setCampaignResult(result.queued === 0 ? result.message : `Campaign processed: ${sent} notification(s) delivered, ${notSent} not delivered or failed. Pi notification delivery is best-effort.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Invitation campaign failed.");
    } finally { setCampaignBusy(false); }
  }

  async function preparePayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setNotice(""); setPrepared(null);
    if (!recipientConsent) { setError("Confirm that the recipient explicitly agreed to receive this Test-Pi payment."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/pi/a2u/admin-payments", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "prepare", recipientPiUid, memo, recipientConsent }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Pi could not prepare this payment.");
      setPrepared({ ledgerId: result.ledgerId, recipientPiUid: result.recipientPiUid, recipientWalletAddress: result.recipientWalletAddress, paymentId: result.paymentId, memo: result.memo });
      setConfirmed(false);
      setNotice("Pi resolved the recipient wallet. Review the details below; no blockchain transfer has been submitted.");
      await load();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Payment preparation failed.";
      await load();
      setError(message);
    } finally { setBusy(false); }
  }

  async function checkPaymentStatus(row: PaymentRow) {
    if (!row.pi_payment_id) return;
    setStatusCheckBusy(row.id);
    setStatusResults(current => ({ ...current, [row.id]: "Checking the existing payment with Pi…" }));
    try {
      const response = await fetch("/api/pi/a2u/admin-payments", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "status", ledgerId: row.id }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.verified !== true) {
        setStatusResults(current => ({ ...current, [row.id]: result.error || result.message || "Status is unverified. Do not retry." }));
      } else {
        const detail = result.txid ? ` · Transaction: ${short(result.txid)}` : "";
        setStatusResults(current => ({ ...current, [row.id]: `Pi status: ${String(result.classification).replaceAll("_", " ")}${detail}. ${result.message}` }));
      }
      await load();
    } catch (cause) {
      setStatusResults(current => ({ ...current, [row.id]: cause instanceof Error ? cause.message : "Status is unverified. Do not retry." }));
    } finally {
      setStatusCheckBusy("");
    }
  }

  function resumePreparedPayment(row: PaymentRow) {
    if (row.status !== "created" || !row.pi_payment_id || !row.recipient_wallet_address) return;
    setPrepared({
      ledgerId: row.id,
      recipientPiUid: row.recipient_pi_uid,
      recipientWalletAddress: row.recipient_wallet_address,
      paymentId: row.pi_payment_id,
      memo: row.memo,
    });
    setRecipientPiUid(row.recipient_pi_uid);
    setRecipientConsent(true);
    setConfirmed(false);
    setError("");
    setNotice("Existing prepared payment restored from the audit trail. Verify the recipient and wallet again before sending. No new payment was created.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function confirmPreparedPayment() {
    if (!prepared || !confirmed) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/a2u/admin-payments", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "confirm", ledgerId: prepared.ledgerId, recipientConsent: true }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Payment confirmation failed.");
      if (result.completed) {
        setNotice("Payment completed and verified by Pi. The recipient wallet has been recorded.");
        setPrepared(null); setRecipientPiUid("");
        setRecipientConsent(false); setConfirmed(false);
      } else {
        setNotice(result.message || "The transaction was submitted. Do not retry; refresh the audit trail for reconciliation.");
        setPrepared(null);
      }
      await load();
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Payment confirmation failed. Do not retry until reconciled.";
      await load();
      setError(message);
    } finally { setBusy(false); }
  }

  async function cancelPreparedPayment() {
    if (!prepared) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/a2u/admin-payments", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "cancel", ledgerId: prepared.ledgerId, recipientConsent: true }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Pi could not cancel the prepared payment.");
      setPrepared(null); setConfirmed(false);
      setNotice("Prepared payment cancelled. No blockchain transfer was submitted.");
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Cancellation could not be confirmed.");
    } finally { setBusy(false); }
  }

  return (
    <main style={shell}>
      <div style={panel}>
        <Link href="/pi/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#9FCBCB", textDecoration: "none", fontSize: 14, marginBottom: 22 }}>
          <ArrowLeft size={17}/> Back to Command Centre
        </Link>
        <div style={{ color: "#65D3C7", fontSize: 12, fontWeight: 850, letterSpacing: ".18em" }}>CYBAKONG · RESTRICTED DEVELOPER TOOL</div>
        <h1 style={{ color: "#F4F8FA", fontSize: 30, lineHeight: 1.15, margin: "12px 0 8px" }}>A2U Payment Console</h1>
        <p style={{ ...muted, margin: 0 }}>Manually initiate controlled Testnet App-to-User payments. The browser sends the request; the server signs and submits the Pi transaction.</p>

        {loading && <p role="status" style={{ ...muted, marginTop: 24 }}>Loading the secure payment ledger…</p>}
        {!loading && error && !data && (
          <div role="alert" style={{ marginTop: 22, border: "1px solid #8D5151", background: "#321E25", borderRadius: 12, padding: 15 }}>
            <strong>Console unavailable</strong><p style={{ marginBottom: 0 }}>{error}</p>
            <button type="button" onClick={() => void load()} style={{ ...field, width: "auto", marginTop: 12, cursor: "pointer" }}>Try again</button>
          </div>
        )}

        {data && <>
          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 10, marginTop: 24 }}>
            <div style={{ background: "#071A24", border: "1px solid #244451", borderRadius: 14, padding: 15 }}>
              <span style={muted}>Network</span><strong style={{ display: "block", marginTop: 6, color: "#F4F8FA" }}>Pi Testnet</strong>
            </div>
            <div style={{ background: "#071A24", border: "1px solid #244451", borderRadius: 14, padding: 15 }}>
              <span style={muted}>Unique wallets verified</span><strong style={{ display: "block", marginTop: 6, fontSize: 24, color: "#F4F8FA" }}>{data.completedUniqueWallets}/{data.targetUniqueWallets}</strong>
            </div>
            <div style={{ background: "#071A24", border: "1px solid #244451", borderRadius: 14, padding: 15 }}>
              <span style={muted}>Qualification amount</span><strong style={{ display: "block", marginTop: 6, color: "#F4F8FA" }}>0.01 Test-Pi</strong>
            </div>
          </section>

          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: 14, marginTop: 18, background: "#102F3B", borderRadius: 12, color: "#C5DDE3" }}>
            <ShieldCheck size={20} color="#65D3C7" style={{ flexShrink: 0, marginTop: 2 }}/>
            <p style={{ ...muted, margin: 0 }}>Only the Pi account configured as PI_A2U_TEST_UID can use this console. The app wallet seed and Pi API key remain on the server. This qualification console is locked to 0.01 Test-Pi per recipient.</p>
          </div>

          <section style={{ marginTop: 24, padding: 17, borderRadius: 14, border: "1px solid #31515E", background: "#102F3B" }}>
            <h2 style={{ color: "#F4F8FA", fontSize: 19, margin: "0 0 8px" }}>Premium subscriber wallet-verification invitation</h2>
            <p style={{ ...muted, margin: "0 0 13px" }}>Send a clear, voluntary explanation to eligible active Premium subscribers. The invitation asks them to review the Testnet purpose before they decide whether to grant wallet-address access. It does not initiate a payment.</p>
            <button type="button" onClick={() => void sendWalletVerificationInvitations()} disabled={campaignBusy} style={{ ...field, background: "#65D3C7", color: "#06202B", border: 0, fontWeight: 850, cursor: campaignBusy ? "wait" : "pointer", opacity: campaignBusy ? .65 : 1 }}>
              {campaignBusy ? "Processing invitations…" : "Send wallet-verification invitations"}
            </button>
            {campaignResult && <p role="status" style={{ color: "#B8F1E5", lineHeight: 1.6, marginBottom: 0 }}>{campaignResult}</p>}
          </section>

          <form onSubmit={preparePayment} style={{ display: "grid", gap: 15, marginTop: 25 }}>
            <h2 style={{ color: "#F4F8FA", fontSize: 20, margin: 0 }}>Prepare a recipient payment</h2>
            <label>
              <span style={label}>Select an active Premium subscriber</span>
              <select value={recipientPiUid} onChange={e => setRecipientPiUid(e.target.value)} style={field}>
                <option value="">Choose a subscriber or enter a UID below</option>
                {(data.subscribers || []).map(sub => <option key={sub.piUid} value={sub.piUid}>{sub.username || "Pi Pioneer"} · {sub.planKey.replace("premium_", "")}</option>)}
              </select>
            </label>
            <label>
              <span style={label}>Recipient Pi UID</span>
              <input autoComplete="off" value={recipientPiUid} onChange={e => setRecipientPiUid(e.target.value.trim())} placeholder="Select above or paste a Pi UID" style={field} required maxLength={128}/>
              <small style={muted}>Pi resolves the current Testnet wallet address from this UID when the payment is prepared.</small>
            </label>
            <label>
              <span style={label}>Amount (Test-Pi)</span>
              <input value="0.01" readOnly style={{ ...field, opacity: .8 }}/>
              <small style={muted}>Fixed at 0.01 Test-Pi for the five-unique-wallet qualification run.</small>
            </label>
            <label>
              <span style={label}>Payment memo</span>
              <input value={memo} onChange={e => setMemo(e.target.value)} style={field} maxLength={100} required/>
            </label>
            <label style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#C5D5DC", fontSize: 13, lineHeight: 1.5 }}>
              <input type="checkbox" checked={recipientConsent} onChange={e => setRecipientConsent(e.target.checked)} style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0 }}/>
              I confirm the recipient knowingly provided their Pi UID and agreed to receive 0.01 Test-Pi.
            </label>
            {prepared && <div style={{ background: "#102F3B", border: "1px solid #65D3C7", borderRadius: 12, padding: 15, display: "grid", gap: 8 }}>
              <strong style={{ color: "#F4F8FA" }}>Recipient resolved by Pi — review before sending</strong>
              <span style={muted}>Pi UID</span><code style={{ color: "#E7F8F5", overflowWrap: "anywhere" }}>{prepared.recipientPiUid}</code>
              <span style={muted}>Current Testnet wallet address</span><code style={{ color: "#E7F8F5", overflowWrap: "anywhere" }}>{prepared.recipientWalletAddress}</code>
              <span style={muted}>Amount: 0.01 Test-Pi</span>
              <small style={muted}>A pending payment has been prepared with Pi. No blockchain transfer has been submitted yet.</small>
              <label style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#E7F8F5", fontSize: 13, lineHeight: 1.5 }}>
                <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0 }}/>
                I have verified this exact wallet address and authorize sending 0.01 Test-Pi. I understand the transfer cannot be reversed.
              </label>
              <button type="button" onClick={() => void confirmPreparedPayment()} disabled={busy || !confirmed} style={{ border: 0, borderRadius: 12, padding: "15px", background: "#65D3C7", color: "#06202B", fontWeight: 850, opacity: busy || !confirmed ? .6 : 1 }}>Confirm and send 0.01 Test-Pi</button>
              <button type="button" onClick={() => void cancelPreparedPayment()} disabled={busy} style={{ border: "1px solid #78939D", borderRadius: 12, padding: "12px", background: "transparent", color: "#D8E6EB" }}>Cancel prepared payment</button>
            </div>}
            {error && <div role="alert" style={{ border: "1px solid #8D5151", background: "#321E25", color: "#F3C4C4", padding: 13, borderRadius: 10 }}>{error}</div>}
            {notice && <div role="status" style={{ border: "1px solid #347C70", background: "#10352F", color: "#B8F1E5", padding: 13, borderRadius: 10 }}>{notice}</div>}
            {!prepared && <button type="submit" disabled={busy || loading || !recipientConsent || !recipientPiUid} style={{ border: 0, borderRadius: 13, padding: "17px 18px", background: "#65D3C7", color: "#06202B", fontWeight: 850, fontSize: 16, cursor: busy ? "wait" : "pointer", opacity: busy || !recipientConsent || !recipientPiUid ? .65 : 1 }}>
              <span style={{ display: "inline-flex", gap: 9, alignItems: "center" }}><Send size={18}/>{busy ? "Resolving recipient…" : "Resolve wallet and prepare payment"}</span>
            </button>}
          </form>

          <section style={{ marginTop: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <h2 style={{ color: "#F4F8FA", fontSize: 20, margin: 0 }}>Payment audit trail</h2>
              <button type="button" onClick={() => void load()} disabled={loading || busy} aria-label="Refresh payment ledger" style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "#9FCBCB", background: "transparent", border: "1px solid #31515E", borderRadius: 9, padding: "9px 11px" }}><RefreshCw size={15}/> Refresh</button>
            </div>
            {data.developerTestWallet && <article style={{ background: "#10352F", border: "1px solid #347C70", borderRadius: 12, padding: 14, marginBottom: 10 }}>
              <strong style={{ display: "flex", alignItems: "center", gap: 8, color: "#E7F8F5" }}><CheckCircle2 size={17} color="#65D3C7"/> Developer self-test · Completed</strong>
              <p style={{ ...muted, overflowWrap: "anywhere", marginBottom: 4 }}>Recipient wallet: {data.developerTestWallet.address}</p>
              <small style={muted}>Payment: {short(data.developerTestWallet.paymentId)} · Transaction: {short(data.developerTestWallet.txid)}</small>
            </article>}
            {data.payments.length === 0 && <p style={muted}>No additional recipient payments have been recorded yet.</p>}
            <div style={{ display: "grid", gap: 10 }}>
              {data.payments.map(row => <article key={row.id} style={{ background: "#071A24", border: "1px solid #244451", borderRadius: 12, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <strong style={{ color: "#F4F8FA" }}>{row.amount} Test-Pi</strong>
                  <span style={{ fontSize: 12, fontWeight: 800, color: row.status === "completed" ? "#65D3C7" : row.status === "submitted" ? "#F0C879" : "#B9C9D0" }}>{row.status.toUpperCase()}</span>
                </div>
                <p style={{ ...muted, overflowWrap: "anywhere", margin: "8px 0 3px" }}>Wallet: {row.recipient_wallet_address}</p>
                <p style={{ ...muted, margin: "3px 0" }}>Pi UID: {short(row.recipient_pi_uid)} · {date(row.created_at)}</p>
                {row.pi_payment_id && <p style={{ ...muted, margin: "3px 0" }}>Payment ID: {short(row.pi_payment_id)}</p>}
                {row.txid && <p style={{ ...muted, margin: "3px 0" }}>Transaction ID: {short(row.txid)}</p>}
                {row.error_code && <p style={{ color: "#E6B1B1", fontSize: 12, overflowWrap: "anywhere" }}>Diagnostic: {row.error_code}</p>}
                {row.pi_payment_id && <button type="button" onClick={() => void checkPaymentStatus(row)} disabled={busy || loading || statusCheckBusy === row.id} style={{ marginTop: 10, width: "100%", border: "1px solid #D8B76A", borderRadius: 10, padding: "12px", background: "#2B281C", color: "#F7E7B4", fontWeight: 800, cursor: busy || loading || statusCheckBusy === row.id ? "wait" : "pointer" }}>{statusCheckBusy === row.id ? "Checking with Pi…" : "Check status with Pi (read-only)"}</button>}{statusResults[row.id] && <p role="status" style={{ color: "#D7E7E9", fontSize: 12, lineHeight: 1.6, overflowWrap: "anywhere" }}>{statusResults[row.id]}</p>}{row.status === "created" && row.pi_payment_id && row.recipient_wallet_address?.trim() && <button type="button" onClick={() => resumePreparedPayment(row)} disabled={busy || loading} style={{ marginTop: 10, width: "100%", border: "1px solid #65D3C7", borderRadius: 10, padding: "12px", background: "#102F3B", color: "#DFF8F3", fontWeight: 800, cursor: busy || loading ? "wait" : "pointer" }}>Restore prepared payment for review</button>}
              </article>)}
            </div>
          </section>
        </>}

        <footer style={{ borderTop: "1px solid #244451", paddingTop: 18, marginTop: 28, display: "flex", gap: 10, alignItems: "center", ...muted }}>
          <LockKeyhole size={16}/> Server-signed payments · Testnet only · No wallet secrets in the browser
        </footer>
      </div>
    </main>
  );
}
