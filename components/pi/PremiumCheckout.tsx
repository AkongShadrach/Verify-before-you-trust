"use client";

import { useEffect, useState } from "react";

type PlanKey = "premium_monthly" | "premium_annual";

export default function PremiumCheckout({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [busy, setBusy] = useState<PlanKey | null>(null);
  const [sdkReady, setSdkReady] = useState(false);

  useEffect(() => {
    const checkReady = () => setSdkReady(Boolean(window.Pi && typeof window.Pi.createPayment === "function"));
    checkReady();
    window.addEventListener("cybakong:pi-sdk-ready", checkReady);
    window.addEventListener("focus", checkReady);
    return () => {
      window.removeEventListener("cybakong:pi-sdk-ready", checkReady);
      window.removeEventListener("focus", checkReady);
    };
  }, []);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function startPayment(plan: PlanKey) {
    if (busy) return;
    if (!window.Pi?.createPayment) {
      setMessage("Pi checkout is still preparing. Please wait a moment and try again.");
      return;
    }
    setBusy(plan);
    setMessage("");
    try {
      const intentResponse = await fetch("/api/pi/premium/intent", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const intent = await intentResponse.json().catch(() => ({}));
      if (!intentResponse.ok) throw new Error(intent.error || "Premium checkout could not be started.");

      // A restored CybaKong web session does not prove that the current Pi SDK
      // session has the payments permission. Re-authenticate immediately before
      // opening the wallet so Pi can request any missing scope from the Pioneer.
      let incompletePaymentFound = false;
      const piAuth = await window.Pi.authenticate(
        ["username", "payments"],
        (payment) => {
          incompletePaymentFound = true;
          console.warn("Pi found an incomplete payment that must be resolved first.", payment);
        },
      );
      if (!piAuth?.accessToken || !piAuth.user?.uid) {
        throw new Error("Pi could not confirm payment permission. Please approve the payments permission and try again.");
      }
      if (piAuth.user.uid !== intent.uid) {
        throw new Error("The active Pi account does not match your CybaKong session. Sign out and sign in with the same Pi account.");
      }
      if (incompletePaymentFound) {
        throw new Error("Pi found an earlier payment that still needs verification. Please contact CybaKong support before starting another payment.");
      }

      window.Pi.createPayment({
        amount: intent.amount,
        memo: intent.memo,
        metadata: intent.metadata,
      }, {
        onReadyForServerApproval: async (paymentId) => {
          try {
            const response = await fetch("/api/pi/premium/approve", {
              method: "POST",
              credentials: "same-origin",
              cache: "no-store",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId }),
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(result.error || "Pi payment approval failed.");
          } catch (error) {
            setMessage(error instanceof Error ? error.message : "Pi payment approval failed. Please retry.");
            setBusy(null);
          }
        },
        onReadyForServerCompletion: async (paymentId, txid) => {
          try {
            const response = await fetch("/api/pi/premium/complete", {
              method: "POST",
              credentials: "same-origin",
              cache: "no-store",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId, txid }),
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || result.premium !== true) {
              throw new Error(result.error || "Payment is complete but Premium activation is still being verified. Please retry.");
            }
            setSuccess(true);
            setMessage("Payment verified. CybaKong Premium is now active.");
            onSuccess();
          } catch (error) {
            setMessage(error instanceof Error ? error.message : "Premium activation is pending. Please retry without paying again.");
          } finally {
            setBusy(null);
          }
        },
        onCancel: async (paymentId) => {
          setBusy(null);
          setMessage("Payment cancelled. Confirming the status with Pi…");
          try {
            const response = await fetch("/api/pi/premium/cancel", {
              method: "POST",
              credentials: "same-origin",
              cache: "no-store",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId }),
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || result.cancelled !== true) {
              throw new Error(result.error || "Pi has not yet confirmed the cancellation. Refresh your payment history shortly.");
            }
            setMessage("Payment cancelled. Your Premium subscription was not activated and no completed payment was recorded.");
          } catch (error) {
            setMessage(error instanceof Error ? error.message : "Payment cancellation could not yet be confirmed. Please refresh your payment history.");
          }
        },
        onError: (error) => {
          setBusy(null);
          setMessage(error?.message || "Pi checkout encountered an error.");
        },
      });
    } catch (error) {
      setBusy(null);
      setMessage(error instanceof Error ? error.message : "Premium checkout could not be started.");
    }
  }

  return (
    <div style={{ marginTop: 16, padding: 16, borderRadius: 14, background: "rgba(5,16,27,.72)", border: "1px solid rgba(245,213,139,.25)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <strong style={{ color: "#F5D58B", fontSize: 14 }}>Choose your Premium plan</strong>
        {!success && <button type="button" onClick={onClose} disabled={Boolean(busy)} style={{ background: "transparent", color: "#B8CBD4", border: 0, cursor: "pointer" }}>Close</button>}
      </div>
      <p style={{ color: "#B8CBD4", fontSize: 12, lineHeight: 1.5 }}>One-time Pi payment. Your plan starts after Pi confirms payment completion. Renewal is manual.</p>
      <div style={{ display: "grid", gap: 9 }}>
        <button type="button" onClick={() => void startPayment("premium_monthly")} disabled={Boolean(busy) || success || !sdkReady} style={{ minHeight: 82, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, borderRadius: 10, border: "1px solid rgba(245,213,139,.5)", background: "rgba(245,213,139,.12)", color: "#F5D58B", fontWeight: 800, cursor: "pointer" }}>
          {busy === "premium_monthly" ? <span>Opening Pi checkout…</span> : !sdkReady ? <span>Preparing Pi checkout…</span> : <>
            <strong style={{ color: "#F5D58B", fontSize: 17, fontWeight: 850, lineHeight: 1.2 }}>Monthly</strong>
            <span style={{ color: "#F5D58B", fontSize: 14, fontWeight: 750, lineHeight: 1.25 }}>5 Pi (30 days)</span>
          </>}
        </button>
        <button type="button" onClick={() => void startPayment("premium_annual")} disabled={Boolean(busy) || success || !sdkReady} style={{ minHeight: 96, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, borderRadius: 10, border: "1px solid rgba(245,213,139,.5)", background: "linear-gradient(100deg,#E7C36E,#F2D99B)", color: "#172631", fontWeight: 850, cursor: "pointer" }}>
          {busy === "premium_annual" ? <span>Opening Pi checkout…</span> : !sdkReady ? <span>Preparing Pi checkout…</span> : <>
            <strong style={{ color: "#172631", fontSize: 17, fontWeight: 900, lineHeight: 1.2 }}>Annual</strong>
            <span style={{ color: "#172631", fontSize: 14, fontWeight: 800, lineHeight: 1.25 }}>50 Pi (365 days)</span>
            <span style={{ color: "#172631", fontSize: 12, fontWeight: 900, lineHeight: 1.2 }}>Save 10 Pi</span>
          </>}
        </button>
      </div>
      {message && <p role="status" aria-live="polite" style={{ margin: "12px 0 0", color: success ? "#83D9C9" : "#F4DCA6", fontSize: 12, lineHeight: 1.55 }}>{message}</p>}
    </div>
  );
}
