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
  const [recipientWalletAddress, setRecipientWalletAddress] = useState("");
  const [amount, setAmount] = useState("0.01");
  const [memo, setMemo] = useState("CybaKong Testnet wallet qualification");
  const [recipientConsent, setRecipientConsent] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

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

  async function sendPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!recipientConsent) { setError("Confirm that the recipient explicitly agreed to receive this Test-Pi payment."); return; }
    if (!confirmed) { setError("Review the recipient and amount, then confirm the payment."); return; }
    setBusy(true);
    try {
      const response = await fetch("/api/pi/a2u/admin-payments", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientPiUid,
          recipientWalletAddress,
          amount: Number(amount),
          memo,
          recipientConsent,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "The A2U payment could not be completed.");
      if (result.completed) {
        setNotice("Payment completed and verified by Pi. The recipient wallet has been recorded.");
        setRecipientPiUid("");
        setRecipientWalletAddress("");
        setMemo("CybaKong Testnet wallet qualification");
        setRecipientConsent(false);
        setConfirmed(false);
        await load();
      } else {
        setNotice(result.message || "Pi has accepted the request. Do not retry until its status has been reconciled.");
        await load();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The A2U payment could not be completed.");
      await load();
    } finally {
      setBusy(false);
    }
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

          <form onSubmit={sendPayment} style={{ display: "grid", gap: 15, marginTop: 25 }}>
            <h2 style={{ color: "#F4F8FA", fontSize: 20, margin: 0 }}>Prepare a recipient payment</h2>
            <label>
              <span style={label}>Recipient Pi UID</span>
              <input autoComplete="off" value={recipientPiUid} onChange={e => setRecipientPiUid(e.target.value.trim())} placeholder="Paste the recipient's Pi UID" style={field} required maxLength={128}/>
              <small style={muted}>A2U is addressed by Pi UID. A wallet address alone is not sufficient for the Pi A2U API.</small>
            </label>
            <label>
              <span style={label}>Recipient Testnet wallet address</span>
              <input autoComplete="off" value={recipientWalletAddress} onChange={e => setRecipientWalletAddress(e.target.value.trim().toUpperCase())} placeholder="G… (56-character public address)" style={field} required maxLength={56}/>
              <small style={muted}>The Pi payment response must resolve to this exact address before the server submits the transaction.</small>
            </label>
            <label>
              <span style={label}>Amount (Test-Pi)</span>
              <input type="number" min="0.01" max="0.01" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} style={field} required/>
              <small style={muted}>Fixed at 0.01 Test-Pi for the five-unique-wallet qualification run.</small>
            </label>
            <label>
              <span style={label}>Payment memo</span>
              <input value={memo} onChange={e => setMemo(e.target.value)} style={field} maxLength={100} required/>
            </label>
            <label style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#C5D5DC", fontSize: 13, lineHeight: 1.5 }}>
              <input type="checkbox" checked={recipientConsent} onChange={e => setRecipientConsent(e.target.checked)} style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0 }}/>
              I confirm the recipient knowingly provided this Pi UID and Testnet wallet address and explicitly agreed to receive 0.01 Test-Pi.
            </label>
            <label style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#C5D5DC", fontSize: 13, lineHeight: 1.5 }}>
              <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} style={{ marginTop: 3, width: 18, height: 18, flexShrink: 0 }}/>
              I have checked the recipient UID, wallet address and amount. I understand that a confirmed blockchain transfer cannot be reversed.
            </label>
            {error && <div role="alert" style={{ border: "1px solid #8D5151", background: "#321E25", color: "#F3C4C4", padding: 13, borderRadius: 10 }}>{error}</div>}
            {notice && <div role="status" style={{ border: "1px solid #347C70", background: "#10352F", color: "#B8F1E5", padding: 13, borderRadius: 10 }}>{notice}</div>}
            <button type="submit" disabled={busy || loading || !recipientConsent || !confirmed} style={{ border: 0, borderRadius: 13, padding: "17px 18px", background: busy ? "#397F79" : "#65D3C7", color: "#06202B", fontWeight: 850, fontSize: 16, cursor: busy ? "wait" : "pointer", opacity: busy || !recipientConsent || !confirmed ? .65 : 1 }}>
              <span style={{ display: "inline-flex", gap: 9, alignItems: "center" }}><Send size={18}/>{busy ? "Processing and verifying…" : "Send 0.01 Test-Pi"}</span>
            </button>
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
