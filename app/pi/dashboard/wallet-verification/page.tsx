"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Wallet, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function WalletVerificationPage() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function continueVerification() {
    if (!window.Pi) {
      setMessage("Please open this page inside Pi Browser. The Pi Sign-in service is not available in this browser.");
      return;
    }
    setBusy(true); setMessage(""); setSuccess(false);
    try {
      if (typeof window.Pi.authenticate !== "function") {
        throw new Error("The Pi App authentication function is not available. Please reload this page inside Pi Browser.");
      }

      // This page runs inside Pi Browser as a Pi App. Use the Pi Apps SDK
      // authentication flow rather than the separate website OAuth flow.
      const auth = await window.Pi.authenticate(
        ["username", "wallet_address"],
        (payment) => {
          console.warn("Pi reported an incomplete payment during wallet verification.", payment);
        },
      );
      if (!auth?.accessToken) {
        throw new Error("Pi did not return an authorization token. No payment was made.");
      }

      // Inspect only whether the SDK supplied the scoped field. Never send
      // the client-provided address to the backend or treat it as proof.
      const sdkReturnedWalletAddress =
        typeof auth.user?.wallet_address === "string" &&
        /^G[A-Z2-7]{55}$/.test(auth.user.wallet_address);

      const response = await fetch("/api/pi/wallet-verification", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: auth.accessToken, sdkWalletAddressPresent: sdkReturnedWalletAddress }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.verified !== true) {
        const diagnostic = typeof result.diagnostic === "string" ? " " + result.diagnostic : "";
        const sdkDiagnostic = sdkReturnedWalletAddress
          ? " The Pi SDK returned a wallet address, but the server verification response did not include it."
          : " The Pi SDK authentication response also did not include a wallet address.";
        throw new Error((result.error || "Pi wallet verification could not be completed.") + diagnostic + sdkDiagnostic);
      }

      setSuccess(true);
      setMessage("Pi confirmed your wallet address, and CybaKong saved your verification. No payment was made.");
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : "Verification was not completed. You can safely leave this page.");
    } finally { setBusy(false); }
  }

  return <main style={{ minHeight: "100vh", background: "#061722", color: "#F4F8FA", padding: "28px 16px 56px" }}>
    <section style={{ maxWidth: 760, margin: "0 auto", border: "1px solid #244451", borderRadius: 22, background: "#0D2633", padding: 24 }}>
      <Link href="/pi/dashboard" style={{ color: "#A9BEC8", display: "inline-flex", gap: 8, alignItems: "center", textDecoration: "none" }}><ArrowLeft size={18}/> Back to dashboard</Link>
      <div style={{ color: "#65D3C7", fontWeight: 850, letterSpacing: ".16em", marginTop: 30 }}>CYBAKONG · TESTNET ONLY</div>
      <h1 style={{ fontSize: 30, lineHeight: 1.15, margin: "14px 0", color: "#F4F8FA" }}>Voluntary wallet verification</h1>
      <p style={{ color: "#C5D5DC", lineHeight: 1.7 }}>We are testing CybaKong's Pi App-to-User payment integration. Pi requires your permission to share your current public wallet address with this app so we can identify the correct Testnet receiving address.</p>
      <div style={{ display: "grid", gap: 14, margin: "22px 0" }}>
        <div style={{ background: "#102F3B", border: "1px solid #31515E", borderRadius: 14, padding: 16 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", color: "#E7F8F5", fontWeight: 800 }}><ShieldCheck/> What this permission allows</div>
          <p style={{ color: "#C5D5DC", lineHeight: 1.65, marginBottom: 0 }}>It allows CybaKong to receive your public wallet address from Pi for this app. It does not reveal your wallet passphrase or private keys and does not authorize CybaKong to spend Pi from your personal wallet.</p>
        </div>
        <div style={{ background: "#102F3B", border: "1px solid #31515E", borderRadius: 14, padding: 16 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", color: "#E7F8F5", fontWeight: 800 }}><Wallet/> What the test involves</div>
          <p style={{ color: "#C5D5DC", lineHeight: 1.65, marginBottom: 0 }}>If you separately agree to participate in the qualification test, CybaKong may send 0.01 Test-Pi to your Testnet wallet. Test-Pi is not Mainnet Pi. This is a real Testnet transaction, but no Mainnet Pi will be deducted.</p>
        </div>
      </div>
      <p style={{ color: "#A9BEC8", lineHeight: 1.65 }}>Participation is voluntary. You can decline or leave this page. Granting wallet-address access does not itself initiate a payment. Never enter or share your wallet passphrase or private key with CybaKong or anyone claiming to represent it.</p>
      <button type="button" onClick={() => void continueVerification()} disabled={busy || success} style={{ width: "100%", border: 0, borderRadius: 13, padding: 17, background: "#65D3C7", color: "#06202B", fontWeight: 850, fontSize: 16, opacity: busy || success ? .65 : 1 }}>
        {busy ? "Waiting for Pi permission…" : success ? "Wallet access verified" : "Continue to Pi permission screen"}
      </button>
      {message && <div role="status" style={{ marginTop: 16, padding: 14, borderRadius: 12, background: success ? "#10352F" : "#321E25", border: `1px solid ${success ? "#347C70" : "#8D5151"}`, color: success ? "#B8F1E5" : "#F3C4C4", lineHeight: 1.6, display: "flex", gap: 9, alignItems: "flex-start" }}>{success && <CheckCircle2 size={20}/>}<span>{message}</span></div>}
      <p style={{ color: "#8FA8B3", fontSize: 12, textAlign: "center", marginTop: 22 }}>CybaKong will never ask for your Pi wallet passphrase or private key.</p>
    </section>
  </main>;
}
