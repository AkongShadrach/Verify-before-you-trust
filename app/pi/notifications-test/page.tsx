"use client";

import { useState } from "react";

type Result = { success?: boolean; delivered?: boolean; message?: string; error?: string; httpStatus?: number };

export default function PiNotificationTestPage() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function sendTest() {
    if (busy) return;
    setBusy(true);
    setResult(null);
    try {
      const response = await fetch("/api/pi/notifications/test", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });
      const payload = await response.json().catch(() => ({}));
      setResult({ ...payload, success: response.ok && Boolean(payload.success) });
    } catch {
      setResult({ success: false, error: "The request could not reach the server. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#061722", color: "#F4F8FA", padding: "32px 20px", display: "grid", placeItems: "center" }}>
      <section style={{ width: "100%", maxWidth: 560, border: "1px solid #244451", borderRadius: 24, padding: 28, background: "#0D2633" }}>
        <p style={{ color: "#65D3C7", fontWeight: 800, letterSpacing: "0.18em", fontSize: 12 }}>CYBAKONG · DEVELOPER TEST</p>
        <h1 style={{ fontSize: 30, lineHeight: 1.15, margin: "18px 0", fontWeight: 800 }}>Pi Notification Center test</h1>
        <p style={{ color: "#B8C9D0", lineHeight: 1.7 }}>
          This sends the already-queued A2U payment confirmation to your signed-in developer Pi account only.
          It does not create a payment or send Pi.
        </p>
        <button type="button" onClick={sendTest} disabled={busy} style={{ width: "100%", marginTop: 24, padding: "18px 20px", border: 0, borderRadius: 16, background: busy ? "#438E88" : "#65D3C7", color: "#06202B", fontSize: 17, fontWeight: 800, opacity: busy ? 0.7 : 1 }}>
          {busy ? "Sending test notification…" : "Send test notification"}
        </button>
        {result && (
          <div role="status" aria-live="polite" style={{ marginTop: 24, padding: 20, borderRadius: 16, background: "#071A24", border: "1px solid #244451" }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: result.delivered ? "#65D3C7" : result.success ? "#F0C879" : "#F0A6A6" }}>
              {result.delivered ? "Notification delivered" : result.success ? "Delivery not confirmed" : "Test could not be completed"}
            </h2>
            <p style={{ marginTop: 10, lineHeight: 1.6, color: "#D4E0E5" }}>{result.message || result.error}</p>
            {result.httpStatus && <p style={{ marginTop: 8, color: "#A9BEC8" }}>Pi API status: {result.httpStatus}</p>}
          </div>
        )}
        <p style={{ color: "#8FA8B4", fontSize: 13, lineHeight: 1.6, marginTop: 22 }}>
          Testnet only. Restricted to the configured developer Pi UID. Uses the server-side Pi API key; no secret is exposed to the browser.
        </p>
      </section>
    </main>
  );
}
