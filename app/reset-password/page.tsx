"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isPublicCybaKong = searchParams.get("app") === "cybakong" || (typeof window !== "undefined" && (window.location.hostname.endsWith(".vercel.app") || window.location.hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase()));

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const passwordRequirements = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const passwordIsStrong =
    passwordRequirements.length &&
    passwordRequirements.uppercase &&
    passwordRequirements.lowercase &&
    passwordRequirements.number &&
    passwordRequirements.special;

  useEffect(() => {
    const supabase = createClient();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setReady(true);
      }
    });

    async function checkSession() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        setReady(true);
      }
    }

    checkSession();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setMsg("");

    if (!passwordIsStrong) {
      setError(
        "Please meet all of the password requirements before saving your new password.",
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        throw error;
      }

      setMsg(
        "Your password has been updated successfully. You can now sign in with your new password.",
      );

      setPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        router.push(isPublicCybaKong ? "/login?app=cybakong" : "/login");
        router.refresh();
      }, 1800);
    } catch (err) {
      console.error(err);

      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";

      if (
        message.toLowerCase().includes("new password should be different")
      ) {
        setError(
          "Your new password must be different from your previous password. Please choose another strong password.",
        );
      } else {
        setError(message);
      }
    } finally {
      setBusy(false);
    }
  }

  if (!ready) {
    return (
      <main>
        <section className="section narrow">
          <div className="form auth-form">
            <div className="eyebrow">{isPublicCybaKong ? "CYBAKONG" : "SECURITY HUB"}</div>

            <h1>Preparing secure password reset.</h1>

            <p>
              Please open this page using the password reset link sent to your
              email.
            </p>

            <button
              type="button"
              className="button primary auth-submit"
              onClick={() => router.push("/forgot-password")}
            >
              Request a new reset link
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="section narrow">
        <form className="form auth-form" onSubmit={handleSubmit}>
          <div className="eyebrow">{isPublicCybaKong ? "CYBAKONG" : "SECURITY HUB"}</div>

          <h1>Create a new password.</h1>

          <p>
            Choose a strong password that you do not reuse on another account.
          </p>

          <label>
            New password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>

          <div className="password-requirements">
            <div className="password-requirements-heading">
              <strong>Password requirements</strong>

              <span>
                {passwordIsStrong
                  ? "Strong password"
                  : "Build a strong password"}
              </span>
            </div>

            <ul>
              <li className={passwordRequirements.length ? "valid" : ""}>
                <span className="requirement-icon">
                  {passwordRequirements.length ? "✓" : "○"}
                </span>
                At least 8 characters
              </li>

              <li className={passwordRequirements.uppercase ? "valid" : ""}>
                <span className="requirement-icon">
                  {passwordRequirements.uppercase ? "✓" : "○"}
                </span>
                At least 1 uppercase letter
              </li>

              <li className={passwordRequirements.lowercase ? "valid" : ""}>
                <span className="requirement-icon">
                  {passwordRequirements.lowercase ? "✓" : "○"}
                </span>
                At least 1 lowercase letter
              </li>

              <li className={passwordRequirements.number ? "valid" : ""}>
                <span className="requirement-icon">
                  {passwordRequirements.number ? "✓" : "○"}
                </span>
                At least 1 number
              </li>

              <li className={passwordRequirements.special ? "valid" : ""}>
                <span className="requirement-icon">
                  {passwordRequirements.special ? "✓" : "○"}
                </span>

                <span>
                  At least 1 special character

                  <small className="special-character-examples">
                    Try: @ # $ % &amp; * ? ! /
                  </small>
                </span>
              </li>
            </ul>
          </div>

          <label>
            Confirm new password
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>

          {error && (
            <div className="notice" role="alert">
              <strong>We couldn't update your password.</strong>
              <p>{error}</p>
            </div>
          )}

          {msg && (
            <div className="notice" role="status">
              <strong>Password updated.</strong>
              <p>{msg}</p>
            </div>
          )}

          <button
            type="submit"
            className="button primary auth-submit"
            disabled={busy}
          >
            {busy ? "Updating password…" : "Update password"}
          </button>

          <div className="auth-safety">
            <strong>Security reminder</strong>

            <p>
              {isPublicCybaKong ? "Keep your CybaKong account secure. Never share your password or recovery codes with anyone." : "VERIFY BEFORE YOU TRUST. Never share your password, OTP, recovery phrase or private key with anyone."}
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}
