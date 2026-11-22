"use client";

import { useState } from "react";

type Result = {
  completed?: boolean;
  submitted?: boolean;
  direction?: string;
  network?: string;
  amount?: number;
  paymentId?: string;
  txid?: string;
  message?: string;
  error?: string;
};

export default function PiA2UTestPage() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function runTest() {
    if (busy) return;
    setBusy(true);
    setResult(null);
    try {
      const response = await fetch("/api/pi/a2u/test", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      setResult(data);
    } catch {
      setResult({ error: "The Testnet A2U request could not reach the server. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#071923", color: "#F4F8FA", padding: "48px 20px" }}>
      <section style={{ maxWidth: 620, margin: "0 auto", border: "1px solid #23404D", borderRadius: 20, padding: 24, background: "#0D2532" }}>
        <p style={{ color: "#65D3C7", fontSize: 12, fontWeight: 800, letterSpacing: "0.16em" }}>CYBAKONG · DEVELOPER TEST</p>
        <h1 style={{ fontSize: 28, lineHeight: 1.2, margin: "12px 0" }}>Pi Testnet A2U payment</h1>
        <p style={{ color: "#B6C8D0", lineHeight: 1.6 }}>
          This restricted test sends exactly 0.01 Test-Pi from the CybaKong app wallet to the signed-in developer account.
          It can be run only once for the configured developer Pi UID.
        </p>
        <button
          type="button"
          onClick={runTest}
          disabled={busy}
          style={{
            marginTop: 20,
            width: "100%",
            border: 0,
            borderRadius: 12,
            padding: "14px 18px",
            background: busy ? "#47616A" : "#65D3C7",
            color: "#071923",
            fontWeight: 800,
            cursor: busy ? "wait" : "pointer",
          }}
        >
          {busy ? "Processing Testnet payment…" : "Send 0.01 Test-Pi to my account"}
        </button>
        {result && (
          <div role="status" aria-live="polite" style={{ marginTop: 20, borderRadius: 12, padding: 16, background: "#071923", border: "1px solid #23404D" }}>
            <strong style={{ color: result.completed ? "#65D3C7" : "#F5C77A" }}>
              {result.completed ? "Payment verified" : result.submitted ? "Transaction submitted — completion pending" : "Test result"}
            </strong>
            {result.error && <p style={{ color: "#F4B4A8", marginTop: 8 }}>{result.error}</p>}
            {result.message && <p style={{ color: "#D3E0E5", marginTop: 8 }}>{result.message}</p>}
            {result.network && <p style={{ marginTop: 8 }}>Network: {result.network}</p>}
            {result.direction && <p>Direction: {result.direction}</p>}
            {typeof result.amount === "number" && <p>Amount: {result.amount} Pi</p>}
            {result.paymentId && <p style={{ overflowWrap: "anywhere" }}>Payment ID: {result.paymentId}</p>}
            {result.txid && <p style={{ overflowWrap: "anywhere" }}>Transaction ID: {result.txid}</p>}
            {!result.completed && result.submitted && (
              <p style={{ color: "#F5C77A", marginTop: 10 }}>Do not retry. Reconcile this payment before attempting another payout.</p>
            )}
          </div>
        )}
        <p style={{ color: "#8EA8B3", fontSize: 12, lineHeight: 1.5, marginTop: 20 }}>
          This is a Testnet-only developer utility. The server rejects all other Pi accounts and never accepts a caller-supplied amount or recipient.
        </p>
      </section>
    </main>
  );
}
