"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Script from "next/script";

type PiUser = { uid: string; username: string };
type AuthSession = { uid: string; username: string; expiresAt: number };

declare global {
  interface Window {
    __cybakongPiSdkInitialized?: boolean;
    __cybakongPiSdkInitPromise?: Promise<void>;
    Pi?: {
      init: (config: { version: "2.0"; sandbox?: boolean }) => Promise<void>;
      authenticate: (
        scopes: string[],
        onIncompletePaymentFound: (payment: unknown) => void
      ) => Promise<{
        accessToken: string;
        user: { uid: string; username: string; wallet_address?: string };
      }>;
      Wallet?: {
        getUserMigratedWalletAddresses?: () => Promise<{
          wallets?: Array<{ publicKey?: string }>;
        }>;
      };
      signIn: (options: {
        clientId: string;
        redirectUri: string;
        scopes?: string[];
        state?: string;
      }) => void;
      createPayment: (
        paymentData: { amount: number; memo: string; metadata: Record<string, unknown> },
        callbacks: {
          onReadyForServerApproval: (paymentId: string) => void;
          onReadyForServerCompletion: (paymentId: string, txid: string) => void;
          onCancel: (paymentId: string) => void;
          onError: (error: Error, payment?: unknown) => void;
        },
      ) => void;
    };
  }
}

const CALLBACK_URI = "https://verify-before-you-trust-pi.vercel.app/signin/callback";
const STATE_KEY = "cybertrust_pi_oauth_state";
const RETURN_PATH_KEY = "cybertrust_pi_return_path";
const SIGNED_OUT_KEY = "cybertrust_pi_explicitly_signed_out";

export default function PiSdkProvider() {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [session, setSession] = useState<AuthSession | null>(null);
  // Keep the public landing page covered until the existing session check decides
  // whether this visitor should see the landing page or return to the workspace.
  const [sessionCheckPending, setSessionCheckPending] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const refreshSession = useCallback(async () => {
    // Pi Browser may retain an older HTTP-only cookie after a navigation.
    // Respect the user's explicit logout on this device before attempting
    // session restoration; Pi SDK initialization must never sign in a user.
    try {
      if (window.localStorage.getItem(SIGNED_OUT_KEY) === "1") {
        setSession(null);
        setSessionCheckPending(false);
        return;
      }
    } catch {
      // The server-side signed-out cookie remains the fallback.
    }

    try {
      const response = await fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" });
      if (!response.ok) {
        setSessionCheckPending(false);
        return;
      }
      const data = await response.json();
      if (data.authenticated && data.user) {
        setSession(data.user);
        let destination = "/pi/dashboard";
        try {
          const savedPath = window.sessionStorage.getItem(RETURN_PATH_KEY);
          if (savedPath && savedPath.startsWith("/pi/dashboard") && !savedPath.startsWith("//")) {
            destination = savedPath;
          }
        } catch {
          // Fall back to the dashboard overview when storage is unavailable.
        }
        // The OAuth callback must process the returned access token before any
        // authenticated-session redirect can navigate away from it.
        if (pathname !== "/signin/callback") router.replace(destination);
      } else {
        setSession(null);
        setSessionCheckPending(false);
      }
    } catch {
      setMessage("We could not check your CybaKong session. Please try again.");
      setSessionCheckPending(false);
    }
  }, [router, pathname]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  async function initializePiSdk() {
    try {
      if (!window.Pi) throw new Error("Pi SDK did not expose its browser interface.");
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
      // Authentication and payments are separate Pi SDK capabilities.
      // A missing payment method must not disable the Sign in button.
      if (typeof window.Pi.authenticate !== "function") {
        throw new Error("Pi authentication is not available.");
      }
      window.dispatchEvent(new Event("cybakong:pi-sdk-ready"));
      setStatus("ready");
    } catch (error) {
      console.error("[CybaKong Pi SDK] Initialization failed:", error);
      setStatus("error");
    }
  }

  async function signIn() {
    if (busy) return;

    setBusy(true);
    setMessage("");
    try {
      if (!window.Pi || typeof window.Pi.authenticate !== "function") {
        throw new Error("Pi sign-in is not available yet. Please wait a moment and try again inside Pi Browser.");
      }
      // Retry SDK initialization from the explicit user action if its script
      // loaded but the ready callback did not update the provider state.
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
      setStatus("ready");
      // This is the only user action that clears the local sign-out guard.
      window.localStorage.removeItem(SIGNED_OUT_KEY);
      // Pi Apps authenticate users inside Pi Browser. OAuth Pi Sign-In is
      // a separate flow intended for ordinary browsers, not Pi Apps.
      const auth = await window.Pi.authenticate(
        ["username", "payments", "wallet_address", "in_app_notifications"],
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
        throw new Error(result.error || "CybaKong could not verify your Pi identity.");
      }

      // Confirm the browser accepted and returned the HTTP-only session cookie.
      const sessionResponse = await fetch("/api/pi/auth", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });
      const persisted = await sessionResponse.json().catch(() => ({}));
      if (!sessionResponse.ok || !persisted.authenticated || !persisted.user?.username) {
        const diagnostic = typeof persisted.diagnostic === "string" ? persisted.diagnostic : "session_check_failed";
        const diagnosticMessages: Record<string, string> = {
          cookie_not_received: "The sign-in request succeeded, but Pi Browser did not send the CybaKong session cookie back. Check that cookies are enabled for this site in Pi Browser.",
          cookie_present_but_invalid: "Pi Browser returned a session cookie, but CybaKong could not validate it. This may indicate a session-secret mismatch between deployments.",
          explicitly_signed_out: "CybaKong still sees a signed-out marker after sign-in. The browser may be retaining an older sign-out cookie.",
          session_check_failed: "The session verification request did not complete successfully. Please retry sign-in.",
        };
        console.error("[CyberTrust Pi Auth] Session persistence check failed:", {
          httpStatus: sessionResponse.status,
          diagnostic,
          authenticated: Boolean(persisted.authenticated),
          userReturned: Boolean(persisted.user?.username),
        });
        throw new Error(diagnosticMessages[diagnostic] || diagnosticMessages.session_check_failed);
      }

      window.localStorage.removeItem(SIGNED_OUT_KEY);
      setSession(persisted.user);
      setMessage("");
      try {
        window.sessionStorage.setItem(RETURN_PATH_KEY, "/pi/dashboard");
      } catch {
        // Authentication still succeeds when browser storage is unavailable.
      }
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
    setMessage("");
    // Set the local guard before navigating. This prevents a retained Pi
    // session cookie from immediately restoring the account on the landing page.
    try {
      window.localStorage.setItem(SIGNED_OUT_KEY, "1");
    } catch {
      // The API also sets an HTTP-only signed-out cookie.
    }
    try {
      const response = await fetch("/api/pi/auth", {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) throw new Error("CybaKong could not complete sign-out. Please try again.");
      try {
        window.sessionStorage.removeItem(RETURN_PATH_KEY);
      } catch {
        // The server-side signed-out marker remains authoritative.
      }
      document.cookie = `${RETURN_PATH_KEY}=; Path=/; Max-Age=0; SameSite=Lax`;
      setSession(null);
      setMessage("You have signed out of CybaKong. Sign in with Pi whenever you are ready.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Sign-out could not be completed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {sessionCheckPending && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Restoring your CybaKong session"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: 16,
            padding: 24,
            background: "#061722",
            color: "#F4F8FA",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.2em", color: "#65D3C7" }}>
            CYBAKONG
          </div>
          <div style={{ fontSize: 25, fontWeight: 800 }}>Restoring your workspace</div>
          <div style={{ fontSize: 14, color: "#A9BEC8" }}>Checking your secure Pi session…</div>
          <div style={{ width: "min(280px, 78vw)", height: 5, borderRadius: 99, background: "#183443", overflow: "hidden" }}>
            <div style={{ width: "45%", height: "100%", borderRadius: 99, background: "#4CC4B8" }} />
          </div>
        </div>
      )}
      <Script
        src="https://sdk.minepi.com/pi-sdk.js"
        strategy="afterInteractive"
        onLoad={initializePiSdk}
        onError={() => setStatus("error")}
      />
      <div className="pi-auth-controls">
        {status === "error" && (
          <span className="pi-sdk-status" role="alert">
            Pi sign-in could not be loaded. Open this page in Pi Browser and try again.
          </span>
        )}
        {session ? (
          <div className="pi-authenticated">
            <p className="pi-auth-welcome">Signed in as <strong>{session.username}</strong></p>
            <button className="pi-signin-button" type="button" onClick={() => router.push("/pi/dashboard")}>Open CybaKong dashboard</button>
            <button className="pi-signin-button pi-signout-button" type="button" onClick={signOut} disabled={busy}>Sign out</button>
          </div>
        ) : (
          <>
            <button className="pi-signin-button" type="button" onClick={signIn} disabled={busy} aria-busy={busy}>
              {busy ? "Verifying your Pi account…" : "Sign in with Pi"}
            </button>
            {message && <p className="pi-auth-message" role="status" aria-live="polite">{message}</p>}
          </>
        )}
      </div>
    </>
  );
}
