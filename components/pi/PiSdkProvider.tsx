"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";

type PiUser = { uid: string; username: string };
type AuthSession = { uid: string; username: string; expiresAt: number };

declare global {
  interface Window {
    Pi?: {
      init: (config: { version: "2.0"; sandbox?: boolean }) => void;
      authenticate: (
        scopes: string[],
        onIncompletePaymentFound: (payment: unknown) => void
      ) => Promise<{
        accessToken: string;
        user: { uid: string; username: string };
      }>;
    };
  }
}

const CALLBACK_URI = "https://verify-before-you-trust-pi.vercel.app/signin/callback";
const STATE_KEY = "cybertrust_pi_oauth_state";

export default function PiSdkProvider() {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [session, setSession] = useState<AuthSession | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const refreshSession = useCallback(async () => {
    try {
      const response = await fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" });
      if (!response.ok) return;
      const data = await response.json();
      if (data.authenticated && data.user) {
        setSession(data.user);
        router.replace("/pi/dashboard");
      } else {
        setSession(null);
      }
    } catch {
      setMessage("We could not check your CyberTrust session. Please try again.");
    }
  }, [router]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  function initializePiSdk() {
    try {
      if (!window.Pi) throw new Error("Pi SDK did not expose its browser interface.");
      window.Pi.init({
        version: "2.0",
        sandbox: process.env.NEXT_PUBLIC_PI_SANDBOX !== "false",
      });
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  async function signIn() {
    if (!window.Pi || status !== "ready" || busy) return;

    setBusy(true);
    setMessage("");
    try {
      // Pi Apps authenticate users inside Pi Browser. OAuth Pi Sign-In is
      // a separate flow intended for ordinary browsers, not Pi Apps.
      const auth = await window.Pi.authenticate(
        ["username"],
        (payment) => {
          console.warn("Pi reported an incomplete payment during sign-in.", payment);
        }
      );

      if (!auth?.accessToken) {
        throw new Error("Pi did not return an access token. Please try again.");
      }

      const response = await fetch("/api/pi/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: auth.accessToken }),
        cache: "no-store",
        credentials: "same-origin",
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.authenticated || !result.user?.username) {
        throw new Error(result.error || "CyberTrust could not verify your Pi identity.");
      }

      // Confirm the browser accepted and returned the HTTP-only session cookie.
      const sessionResponse = await fetch("/api/pi/auth", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });
      const persisted = await sessionResponse.json().catch(() => ({}));
      if (!sessionResponse.ok || !persisted.authenticated || !persisted.user?.username) {
        throw new Error("Pi identity was verified, but this browser did not retain the CyberTrust session. Please allow site cookies in Pi Browser and try again.");
      }

      setSession(persisted.user);
      setMessage("");
      router.push("/pi/dashboard");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Pi sign-in could not be completed. Please try again in Pi Browser."
      );
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      await fetch("/api/pi/auth", { method: "DELETE", credentials: "same-origin" });
      setSession(null);
      setMessage("You have signed out of CyberTrust.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Script
        src="https://sdk.minepi.com/pi-sdk.js"
        strategy="afterInteractive"
        onLoad={initializePiSdk}
        onError={() => setStatus("error")}
      />
      <div className="pi-auth-controls">
        <span className="pi-sdk-status" role="status" aria-live="polite">
          {status === "ready"
            ? "Pi SDK initialized"
            : status === "error"
              ? "Pi SDK could not be initialized. Open this page in Pi Browser and try again."
              : "Loading Pi development tools…"}
        </span>
        {session ? (
          <div className="pi-authenticated">
            <p className="pi-auth-welcome">Signed in as <strong>{session.username}</strong></p>
            <button className="pi-signin-button" type="button" onClick={() => router.push("/pi/dashboard")}>Open CyberTrust dashboard</button>
            <button className="pi-signin-button pi-signout-button" type="button" onClick={signOut} disabled={busy}>Sign out</button>
          </div>
        ) : (
          <>
            <button className="pi-signin-button" type="button" onClick={signIn} disabled={status !== "ready" || busy}>
              {busy ? "Verifying your Pi account…" : "Sign in with Pi"}
            </button>
            {message && <p className="pi-auth-message" role="status" aria-live="polite">{message}</p>}
          </>
        )}
      </div>
    </>
  );
}
