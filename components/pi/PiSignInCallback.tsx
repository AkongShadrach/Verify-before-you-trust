"use client";

import { useEffect, useState } from "react";

const STATE_KEY = "cybertrust_pi_oauth_state";

export default function PiSignInCallback() {
  const [message, setMessage] = useState("Completing your Pi sign-in…");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function completeSignIn() {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const accessToken = params.get("access_token");
      const returnedState = params.get("state");
      const error = params.get("error");
      const expectedState = sessionStorage.getItem(STATE_KEY);

      // Remove the bearer token from the visible URL and browser history immediately.
      window.history.replaceState(null, "", window.location.pathname);

      if (error) {
        sessionStorage.removeItem(STATE_KEY);
        if (active) {
          setFailed(true);
          setMessage(error === "access_denied"
            ? "You cancelled Pi sign-in. You can return to CyberTrust and try again."
            : "Pi sign-in was not completed. Please return to CyberTrust and try again.");
        }
        return;
      }

      if (!accessToken || !returnedState || !expectedState || returnedState !== expectedState) {
        sessionStorage.removeItem(STATE_KEY);
        if (active) {
          setFailed(true);
          setMessage("We could not validate this Pi sign-in response. Please start again from CyberTrust.");
        }
        return;
      }

      sessionStorage.removeItem(STATE_KEY);
      try {
        const response = await fetch("/api/pi/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accessToken }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Pi identity verification failed.");
        if (active) {
          setMessage("Your Pi identity is verified. You are signed in to CyberTrust.");
          window.location.replace("/");
        }
      } catch (err) {
        if (active) {
          setFailed(true);
          setMessage(err instanceof Error ? err.message : "We could not complete Pi sign-in. Please try again.");
        }
      }
    }

    void completeSignIn();
    return () => { active = false; };
  }, []);

  return (
    <main className="cybertrust-shell">
      <section className="cybertrust-hero">
        <div className="cybertrust-eyebrow">CYBERTRUST · PI SIGN-IN</div>
        <h1>{failed ? "Sign-in paused." : "Verifying your identity."}</h1>
        <p className="cybertrust-intro" role="status" aria-live="polite">{message}</p>
        {failed && <a className="pi-signin-button" href="/">Return to CyberTrust</a>}
      </section>
    </main>
  );
}
