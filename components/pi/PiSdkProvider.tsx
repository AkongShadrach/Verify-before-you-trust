"use client";

import { useCallback, useEffect, useState } from "react";
import Script from "next/script";

type PiUser = { uid: string; username: string };
type AuthSession = { uid: string; username: string; expiresAt: number };

declare global {
  interface Window {
    Pi?: {
      init: (config: { version: "2.0"; sandbox?: boolean }) => void;
      signIn: (options: {
        clientId: string;
        redirectUri: string;
        scopes?: string[];
        state?: string;
      }) => void;
    };
  }
}

const CALLBACK_URI = "https://verify-before-you-trust-pi.vercel.app/signin/callback";
const STATE_KEY = "cybertrust_pi_oauth_state";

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

  function signIn() {
    const clientId = process.env.NEXT_PUBLIC_PI_CLIENT_ID;
    if (!window.Pi || status !== "ready" || busy) return;
    if (!clientId) {
      setMessage("Pi Sign-In is not fully configured. Please contact the app team.");
      return;
    }

    try {
      setBusy(true);
      setMessage("");
      const state = crypto.randomUUID();
      sessionStorage.setItem(STATE_KEY, state);

      // Use Pi's documented OAuth implicit flow directly. This avoids
      // depending on the SDK signIn helper to perform the browser redirect.
      const authorizationUrl = new URL("https://accounts.pinet.com/oauth/authorize");
      authorizationUrl.searchParams.set("response_type", "token");
      authorizationUrl.searchParams.set("client_id", clientId);
      authorizationUrl.searchParams.set("redirect_uri", CALLBACK_URI);
      authorizationUrl.searchParams.set("scope", "username");
      authorizationUrl.searchParams.set("state", state);

      window.location.assign(authorizationUrl.toString());
    } catch {
      sessionStorage.removeItem(STATE_KEY);
      setBusy(false);
      setMessage("Pi sign-in could not be started. Please try again in Pi Browser.");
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
            {busy ? "Opening Pi sign-in…" : "Sign in with Pi"}
          </button>
        )}
        {message && <p className="pi-auth-message" role="status" aria-live="polite">{message}</p>}
      </div>
    </>
  );
}
