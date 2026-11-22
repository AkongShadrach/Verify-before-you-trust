"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STATE_KEY = "cybertrust_pi_oauth_state";

export default function PiSignInCallback() {
  const [message, setMessage] = useState("Completing secure Pi wallet authorization…");
  const [failed, setFailed] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let active = true;

    async function completeWalletVerification() {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const accessToken = params.get("access_token");
      const returnedState = params.get("state");
      const error = params.get("error");
      let expectedState: string | null = null;
      try { expectedState = window.sessionStorage.getItem(STATE_KEY); } catch { /* state validation will fail closed */ }

      // Remove the bearer token from the visible URL and browser history immediately.
      window.history.replaceState(null, "", window.location.pathname);

      try { window.sessionStorage.removeItem(STATE_KEY); } catch { /* no-op */ }

      if (error) {
        if (active) {
          setFailed(true);
          setMessage(error === "access_denied"
            ? "You declined the Pi wallet-address permission. No payment was made."
            : "Pi did not complete wallet authorization. No payment was made. Please return to CybaKong and try again.");
        }
        return;
      }

      if (!accessToken || !returnedState || !expectedState || returnedState !== expectedState) {
        if (active) {
          setFailed(true);
          setMessage("We could not validate this Pi authorization response. No payment was made. Please start again from CybaKong.");
        }
        return;
      }

      try {
        const response = await fetch("/api/pi/wallet-verification", {
          method: "POST",
          credentials: "same-origin",
          cache: "no-store",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accessToken }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          const diagnostic = typeof result.diagnostic === "string" ? " " + result.diagnostic : "";
          throw new Error((result.error || "Pi wallet verification failed.") + diagnostic);
        }
        if (active) {
          setComplete(true);
          setMessage("Pi confirmed wallet-address access and CybaKong saved your verification. No payment has been made.");
        }
      } catch (err) {
        if (active) {
          setFailed(true);
          setMessage(err instanceof Error ? err.message : "Wallet verification could not be completed. No payment was made.");
        }
      }
    }

    void completeWalletVerification();
    return () => { active = false; };
  }, []);

  return (
    <main style={{ minHeight: "100vh", background: "#061722", color: "#F4F8FA", padding: "36px 18px" }}>
      <section style={{ maxWidth: 620, margin: "0 auto", padding: 24, border: "1px solid #244451", borderRadius: 20, background: "#0D2633" }}>
        <div style={{ color: "#65D3C7", fontWeight: 850, letterSpacing: ".14em" }}>CYBAKONG · PI TESTNET</div>
        <h1 style={{ fontSize: 28, margin: "18px 0 12px" }}>{complete ? "Wallet access verified" : failed ? "Verification not completed" : "Verifying wallet access"}</h1>
        <p role="status" aria-live="polite" style={{ color: failed ? "#F3C4C4" : "#C5D5DC", lineHeight: 1.7 }}>{message}</p>
        {(failed || complete) && <Link href="/pi/dashboard" style={{ display: "inline-block", marginTop: 18, borderRadius: 12, padding: "13px 18px", background: "#65D3C7", color: "#06202B", fontWeight: 800, textDecoration: "none" }}>Return to CybaKong dashboard</Link>}
        <p style={{ color: "#8FA8B3", fontSize: 12, marginTop: 24 }}>CybaKong will never ask for your Pi wallet passphrase or private key.</p>
      </section>
    </main>
  );
}
