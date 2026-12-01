"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Wallet, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function WalletVerificationPage() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function continueVerification() {
    if (busy || success) return;
    setBusy(true);
    setMessage("");
    setSuccess(false);

    try {
      if (!window.Pi || typeof window.Pi.authenticate !== "function") {
        throw new Error("Pi Browser authentication is not ready. Reload this page inside Pi Browser and try again.");
      }

      // Pi.init is asynchronous. Share one initialization promise across
      // the app so authentication never races SDK startup.
      if (!window.__cybakongPiSdkInitPromise) {
        window.__cybakongPiSdkInitPromise = window.Pi.init({
          version: "2.0",
          sandbox: process.env.NEXT_PUBLIC_PI_SANDBOX === "true",
        }).then(() => {
          window.__cybakongPiSdkInitialized = true;
        }).catch((error) => {
          window.__cybakongPiSdkInitPromise = undefined;
          throw error;
        });
      }
      await window.__cybakongPiSdkInitPromise;

      setMessage("Please approve the wallet-address permission in Pi Browser. Keep this page open while Pi completes authorization.");

      // Use Pi Browser's native authentication prompt. Do not redirect to OAuth.
      const auth = await Promise.race([
        window.Pi.authenticate(
          ["username", "wallet_address"],
          (payment) => {
            // Wallet verification does not initiate or complete payments.
            console.info("[CybaKong Wallet Verification] Pi reported an incomplete payment callback.");
          }
        ),
        new Promise<never>((_, reject) =>
          window.setTimeout(() => reject(new Error(
            "Pi's permission window did not return a response within 30 seconds. Please try again in Pi Browser."
          )), 30000)
        ),
      ]);

      if (!auth?.accessToken || !auth.user?.uid) {
        throw new Error("Pi did not return a complete authentication response. Please try again.");
      }

      const sdkWalletAddress = typeof auth.user.wallet_address === "string"
        ? auth.user.wallet_address
        : "";

      // Pi's Wallet module can expose the Pioneer-controlled migrated wallet
      // public keys after authentication. These are public addresses only.
      // Do not assume which network an address belongs to; Pi Wallet uses the
      // same Pioneer wallet identity across its Mainnet/Testnet switch.
      let sdkMigratedWalletAddresses: string[] = [];
      let migratedWalletLookup: "available" | "unavailable" | "failed" = "unavailable";
      let migratedWalletError = "";
      try {
        const walletModule = window.Pi?.Wallet;
        if (walletModule && typeof walletModule.getUserMigratedWalletAddresses === "function") {
          const migrated = await walletModule.getUserMigratedWalletAddresses();
          sdkMigratedWalletAddresses = Array.isArray(migrated?.wallets)
            ? [...new Set(migrated.wallets
                .map((wallet) => wallet?.publicKey)
                .filter((address): address is string => typeof address === "string"))]
            : [];
          migratedWalletLookup = "available";
        }
      } catch (walletError) {
        migratedWalletLookup = "failed";
        migratedWalletError = walletError instanceof Error
          ? `${walletError.name}: ${walletError.message}`.slice(0, 400)
          : String(walletError).slice(0, 400);
        console.warn("[CybaKong Wallet Verification] Migrated wallet lookup failed:", migratedWalletError);
      }

      console.info("[CybaKong Wallet Verification] Native Pi authentication completed.", {
        uidPresent: Boolean(auth.user.uid),
        sdkWalletAddressPresent: Boolean(sdkWalletAddress),
        migratedWalletLookup,
        migratedWalletAddressCount: sdkMigratedWalletAddresses.length,
      });

      const response = await fetch("/api/pi/wallet-verification", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accessToken: auth.accessToken,
          sdkWalletAddress,
          sdkWalletAddressPresent: Boolean(sdkWalletAddress),
          sdkMigratedWalletAddresses,
          migratedWalletLookup,
          migratedWalletError,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.verified) {
        const diagnostic = typeof result.diagnostic === "string" ? " " + result.diagnostic : "";
        throw new Error((result.error || "Pi wallet verification could not be completed.") + diagnostic);
      }

      setSuccess(true);
      setMessage("Pi confirmed wallet-address access and CybaKong saved your verification. No payment has been made.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Wallet verification could not be completed. No payment was made.");
    } finally {
      setBusy(false);
    }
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
      {message && <div role="status" aria-live="polite" style={{ marginTop: 16, padding: 14, borderRadius: 12, background: success ? "#10352F" : "#321E25", border: `1px solid ${success ? "#347C70" : "#8D5151"}`, color: success ? "#B8F1E5" : "#F3C4C4", lineHeight: 1.6, display: "flex", gap: 9, alignItems: "flex-start" }}>{success && <CheckCircle2 size={20}/>}<span>{message}</span></div>}
      <p style={{ color: "#8FA8B3", fontSize: 12, textAlign: "center", marginTop: 22 }}>CybaKong will never ask for your Pi wallet passphrase or private key.</p>
    </section>
  </main>;
}
