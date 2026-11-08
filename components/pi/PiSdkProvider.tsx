"use client";

import { useCallback, useEffect, useState } from "react";
import Script from "next/script";

type PiUser = { uid: string; username: string };
type AuthSession = { uid: string; username: string; expiresAt: number };

declare global {
  interface Window {
    Pi?: {
      init: (config: { version: "2.0"; sandbox?: boolean }) => void;
      authenticate: (
        scopes: string[],
        onIncompletePaymentFound: (payment: unknown) => void,
      ) => Promise<{ accessToken: string; user: PiUser }>;
    };
  }
}

export default function PiSdkProvider() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [session, setSession] = useState<AuthSession | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const refreshSession = useCallback(async () => {
    try {
      const response = await fetch("/api/pi/auth", { method: "GET", cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      setSession(data.authenticated ? data.user : null);
    } catch {
      setMessage("We could not check your CyberTrust session. Please try again.");
    }
  }, []);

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
      const auth = await window.Pi.authenticate(
        ["username"],
        () => {
          // Payment recovery will be connected when CyberTrust payments are implemented.
        },
      );
      if (!auth?.accessToken) throw new Error("Pi did not return an access token.");

      const response = await fetch("/api/pi/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken: auth.accessToken }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not verify your Pi identity.");

      setSession(data.user);
      setMessage("Your Pi identity has been verified. Welcome to CyberTrust.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Pi sign-in was not completed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      await fetch("/api/pi/auth", { method: "DELETE" });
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
            <button className="pi-signin-button pi-signout-button" type="button" onClick={signOut} disabled={busy}>
              {busy ? "Please wait…" : "Sign out"}
            </button>
          </div>
        ) : (
          <button className="pi-signin-button" type="button" onClick={signIn} disabled={status !== "ready" || busy}>
            {busy ? "Verifying with Pi…" : "Sign in with Pi"}
          </button>
        )}
        {message && <p className="pi-auth-message" role="status" aria-live="polite">{message}</p>}
      </div>
    </>
  );
}
