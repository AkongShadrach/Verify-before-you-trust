"use client";

import { useState } from "react";
import { createClient } from "@/lib/browser-client";

export default function ForgotPassword() {
  const isPublicCybaKong = typeof window !== "undefined" && (new URLSearchParams(window.location.search).get("app") === "cybakong" || window.location.hostname.endsWith(".vercel.app") || window.location.hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase());
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setBusy(true);
    setMsg("");
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: isPublicCybaKong ? `${window.location.origin}/reset-password` : `${window.location.origin}/reset-password`,
        },
      );

      if (error) {
        throw error;
      }

      setMsg(
  "If an account exists with this email address, we've sent a secure password-reset link to your inbox. Check your email and follow the link to create a new password.",
);
    } catch (err) {
      console.error(err);

      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";

      setError(message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <section className="section narrow">
        <form className="form auth-form" onSubmit={handleSubmit}>
          <div className="eyebrow">{isPublicCybaKong ? "CYBAKONG" : "SECURITY HUB"}</div>

          <h1>Reset your password.</h1>

          <p>
            {isPublicCybaKong ? "Enter the email address linked to your CybaKong account. We will send you a secure link to choose a new password." : "Enter the email address associated with your Security Hub account. We will send you a secure link to create a new password."}
          </p>

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          {error && (
            <div className="notice" role="alert">
              <strong>We couldn't complete that.</strong>
              <p>{error}</p>
            </div>
          )}

          {msg && (
  <div className="reset-success" role="status">
    <div className="reset-success-icon" aria-hidden="true">
      ✓
    </div>

    <div className="reset-success-content">
      <strong>Reset link sent</strong>
      <p>{msg}</p>
    </div>
  </div>
)}

          <button
            type="submit"
            className="button primary auth-submit"
            disabled={busy}
          >
            {busy ? "Sending reset link…" : "Send reset link"}
          </button>

          <div className="auth-switch">
            <span>Remember your password?</span>

            <button
              type="button"
              className="button primary auth-switch-button"
              onClick={() => {
                window.location.href = isPublicCybaKong ? "/login?app=cybakong" : "/login";
              }}
            >
              Back to sign in
            </button>
          </div>

          <div className="auth-safety">
            <strong>Security reminder</strong>

            <p>
              {isPublicCybaKong ? "CybaKong will never ask you to share your password, PIN, OTP or recovery phrase with anyone." : "VERIFY BEFORE YOU TRUST. We will never ask you to provide a password, PIN, OTP, recovery phrase or private key belonging to another account."}
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}