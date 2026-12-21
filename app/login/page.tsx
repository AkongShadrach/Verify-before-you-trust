"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";

function EyeIcon({ hidden }: { hidden: boolean }) {
  if (hidden) {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 3l18 18" />
        <path d="M10.58 10.58a2 2 0 0 0 2.83 2.83" />
        <path d="M9.88 4.24A9.77 9.77 0 0 1 12 4c7 0 10 8 10 8a16.7 16.7 0 0 1-3.04 4.42" />
        <path d="M6.61 6.61C3.51 8.61 2 12 2 12s3 8 10 8a9.77 9.77 0 0 0 3.18-.53" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [usernameTaken, setUsernameTaken] = useState(false);
  const [password, setPassword] = useState("");
  const isPublicCybaKong = typeof window !== "undefined" && (
    searchParams.get("app") === "cybakong" ||
    searchParams.get("next")?.startsWith("/cybakong") === true ||
    window.location.hostname === "cybakong.verifybeforeyoutrust.com" ||
    window.location.hostname.endsWith(".vercel.app") ||
    window.location.hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase()
  );
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [verificationSent, setVerificationSent] = useState(false);

  useEffect(() => {
    const confirmation = searchParams.get("confirmation");
    const code = searchParams.get("code");

    if (confirmation === "pending" && code) {
      let active = true;
      (async () => {
        try {
          // Complete the PKCE exchange in the browser, where the verifier
          // created by signUp is stored by the Supabase browser client.
          const supabase = createClient();
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
          if (exchangeError) throw exchangeError;
          if (active) {
            setError("");
            setMsg("Your email address has been verified. Sign in to continue to CybaKong.");
            const cleanUrl = new URL(window.location.href);
            cleanUrl.searchParams.delete("code");
            cleanUrl.searchParams.set("confirmation", "success");
            window.history.replaceState({}, "", cleanUrl.toString());
          }
        } catch (exchangeError) {
          console.error("[CybaKong email confirmation] Browser PKCE exchange failed:", exchangeError);
          if (active) {
            // Supabase may already have marked the email as verified even
            // when this browser cannot complete the PKCE session exchange.
            setMsg("We received your confirmation link, but couldn't complete this browser session. Try signing in. If sign-in is not available yet, request a fresh confirmation email.");
          }
        }
      })();
      return () => { active = false; };
    }

    if (confirmation === "success") {
      setMsg("Your email address has been verified. Sign in to continue to CybaKong.");
    } else if (confirmation === "invalid") {
      setError("We couldn't complete this confirmation in this browser. Try signing in first; if your email is not verified, request a new confirmation email.");
    }
  }, [searchParams]);

  useEffect(() => {
    if (mode !== "signup" || !isPublicCybaKong) { setUsernameTaken(false); return; }
    const cleanUsername = username.trim();
    if (!/^[A-Za-z0-9_]{3,20}$/.test(cleanUsername)) { setUsernameTaken(false); return; }
    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/cybakong/username-availability", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", cache: "no-store", body: JSON.stringify({ username: cleanUsername }) });
        const result = await response.json();
        if (active && response.ok) setUsernameTaken(result.available === false);
      } catch { /* Keep the field quiet if availability cannot be checked. */ }
    }, 350);
    return () => { active = false; window.clearTimeout(timer); };
  }, [username, mode, isPublicCybaKong]);

  function getSafeNextPath() {
    const next = searchParams.get("next");

    if (next && next.startsWith("/") && !next.startsWith("//")) {
      return next;
    }

    const isPublicHost = window.location.hostname === "cybakong.verifybeforeyoutrust.com" ||
      window.location.hostname.endsWith(".vercel.app") ||
      window.location.hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    return isPublicHost ? "/cybakong/dashboard" : "/security-hub";
  }

  function switchMode(nextMode: "signin" | "signup") {
    setMode(nextMode);
    setMsg("");
    setError("");
    setPassword("");
    setConfirmPassword("");
    setUsername("");
    setUsernameTaken(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setVerificationSent(false);
  }

  const passwordRequirements = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const requirementCount = Object.values(passwordRequirements).filter(
    Boolean,
  ).length;

  let strengthScore = 0;

  if (password.length >= 8) strengthScore++;
  if (password.length >= 12) strengthScore++;
  if (password.length >= 16) strengthScore++;
  if (passwordRequirements.uppercase) strengthScore++;
  if (passwordRequirements.lowercase) strengthScore++;
  if (passwordRequirements.number) strengthScore++;
  if (passwordRequirements.special) strengthScore++;

  const strengthPercent = Math.min((strengthScore / 7) * 100, 100);

  let strengthLabel = "Start typing";
  let strengthClass = "empty";

  if (password.length > 0) {
    if (strengthScore <= 2) {
      strengthLabel = "Weak";
      strengthClass = "weak";
    } else if (strengthScore <= 4) {
      strengthLabel = "Fair";
      strengthClass = "fair";
    } else if (strengthScore <= 6) {
      strengthLabel = "Strong";
      strengthClass = "strong";
    } else {
      strengthLabel = "Very strong";
      strengthClass = "very-strong";
    }
  }

  const passwordIsStrong =
    passwordRequirements.length &&
    passwordRequirements.uppercase &&
    passwordRequirements.lowercase &&
    passwordRequirements.number &&
    passwordRequirements.special;

  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setBusy(true);
    setMsg("");
    setError("");

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      setBusy(false);
      return;
    }

    if (mode === "signup") {
      if (isPublicCybaKong && !/^[a-zA-Z0-9_]{3,20}$/.test(username.trim())) {
        setError("Choose a username between 3 and 20 characters using only letters, numbers or underscores.");
        setBusy(false);
        return;
      }
      if (isPublicCybaKong) {
        const response = await fetch("/api/cybakong/username-availability", { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin", cache: "no-store", body: JSON.stringify({ username: username.trim() }) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "We couldn't check that username. Please try again.");
        if (!result.available) { setUsernameTaken(true); setBusy(false); return; }
        setUsernameTaken(false);
      }

      if (!passwordIsStrong) {
        setError(
          "Please meet all of the password requirements before creating your account.",
        );
        setBusy(false);
        return;
      }

      if (password !== confirmPassword) {
        setError("The passwords do not match.");
        setBusy(false);
        return;
      }
    }

    if (mode === "signin" && password.length === 0) {
      setError("Please enter your password.");
      setBusy(false);
      return;
    }

    try {
      const supabase = createClient();

      /*
       * CREATE ACCOUNT
       */
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: isPublicCybaKong ? `${window.location.origin}/auth/confirm` : `${window.location.origin}${getSafeNextPath()}`,
            ...(isPublicCybaKong ? {
              data: {
                username: username.trim(),
                app_origin: "cybakong",
                cybakong_redirect_to: `${window.location.origin}/auth/confirm`,
              },
            } : {}),
          },
        });

        if (error) {
          throw error;
        }

        /*
         * Existing account detection
         */
        if (
          data.user &&
          Array.isArray(data.user.identities) &&
          data.user.identities.length === 0
        ) {
          setError(
            "An account with this email already exists. Please sign in instead.",
          );
          setMode("signin");
          setPassword("");
          setConfirmPassword("");
          setShowPassword(false);
          setShowConfirmPassword(false);
          return;
        }

        /*
         * If email confirmation is disabled,
         * Supabase may return a session immediately.
         */
        if (data.session) {
          if (isPublicCybaKong) {
            const sessionResponse = await fetch("/api/cybakong/session", {
              method: "POST",
              headers: { "x-cybakong-explicit-login": "1" },
              credentials: "same-origin",
              cache: "no-store",
            });
            if (!sessionResponse.ok) throw new Error("Your account was created, but CybaKong could not prepare your session. Please sign in again.");
            window.localStorage.removeItem("cybakong_public_explicitly_signed_out");
          }
          router.push(getSafeNextPath());
          router.refresh();
          return;
        }

        /*
         * Successful signup requiring email verification.
         */
        setVerificationSent(true);
        setPassword("");
        setConfirmPassword("");
        setShowPassword(false);
        setShowConfirmPassword(false);

        return;
      }

      /*
       * SIGN IN
       */
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        throw error;
      }

      if (isPublicCybaKong) {
        const sessionResponse = await fetch("/api/cybakong/session", {
          method: "POST",
          headers: { "x-cybakong-explicit-login": "1" },
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!sessionResponse.ok) {
          const sessionError = await sessionResponse.json().catch(() => ({}));
          throw new Error(sessionError.error || "Your email was verified, but CybaKong could not prepare your session. Please try signing in again.");
        }
        window.localStorage.removeItem("cybakong_public_explicitly_signed_out");
      }

      router.push(getSafeNextPath());
      router.refresh();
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

  /*
   * Dedicated verification success screen
   */
  if (verificationSent) {
    return (
      <section className="section narrow">
        <div className="form auth-form auth-success-card">
          <div className="auth-success-icon" aria-hidden="true">
            ✓
          </div>

          <div className="eyebrow">{isPublicCybaKong ? "CYBAKONG" : "SECURITY HUB"}</div>

          <h1>Verification email sent</h1>

          <p className="auth-success-message">
            We've sent a verification link to:
          </p>

          <p className="auth-success-email">{email}</p>

          <p className="auth-success-description">
            Check your inbox and click the verification link to confirm your
            email address. Once your email is verified, you can sign in to your
            {isPublicCybaKong ? " CybaKong" : " Security Hub"} account.
          </p>

          <div className="auth-success-note">
            <strong>Didn't receive the email?</strong>
            <p>
              Check your spam or junk folder and make sure the email address
              above is correct.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section narrow">
      <form className="form auth-form" onSubmit={go}>
        <div className="eyebrow">{isPublicCybaKong ? "CYBAKONG" : "SECURITY HUB"}</div>

        <h1>
          {mode === "signin"
            ? "Welcome back."
            : isPublicCybaKong ? "Create your CybaKong account." : "Create your Security Hub account."}
        </h1>

        <p>
          {mode === "signin"
            ? "Sign in to access your saved security activity, assessments, simulations and protected tools."
            : isPublicCybaKong ? "Choose a username and create your free CybaKong account with your email and a strong password." : "Create a free account with your email and a strong password. Your Security Hub keeps your personal security activity connected to your account."}
        </p>

        {mode === "signup" && isPublicCybaKong && (
          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, "").slice(0, 20));
                setUsernameTaken(false);
              }}
              autoComplete="username"
              minLength={3}
              maxLength={20}
              pattern="[A-Za-z0-9_]{3,20}"
              placeholder="e.g. akong"
              required
            />
            {usernameTaken && <small className="username-taken-error" role="alert">This username has already been taken. Please choose another one.</small>}
            <small>3–20 characters. Letters, numbers and underscores only.</small>
          </label>
        )}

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

        <label>
          Password

          <div className="password-input-wrap">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={
                mode === "signin" ? "current-password" : "new-password"
              }
              minLength={mode === "signup" ? 8 : undefined}
              required
            />

            <button
              type="button"
              className="password-eye"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              title={showPassword ? "Hide password" : "Show password"}
            >
              <EyeIcon hidden={showPassword} />
            </button>
          </div>
        </label>

        {mode === "signin" && (
          <div className="auth-forgot-row">
            <button
              type="button"
              className="button primary auth-forgot-button"
              onClick={() => router.push(isPublicCybaKong ? "/forgot-password?app=cybakong" : "/forgot-password")}
            >
              Forgot password?
            </button>
          </div>
        )}

        {mode === "signup" && (
          <div className="password-guidance">
            <div className="password-strength">
              <div className="password-strength-heading">
                <strong>Password strength</strong>

                <span className={`strength-label ${strengthClass}`}>
                  {strengthLabel}
                </span>
              </div>

              <div
                className="password-strength-track"
                aria-label={`Password strength: ${strengthLabel}`}
              >
                <div
                  className={`password-strength-fill ${strengthClass}`}
                  style={{ width: `${strengthPercent}%` }}
                />
              </div>
            </div>

            <div className="password-requirements">
              <div className="password-requirements-heading">
                <strong>Password requirements</strong>

                <span>
                  {passwordIsStrong
                    ? "All requirements met"
                    : `${requirementCount}/5 requirements met`}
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

                  <span className="requirement-text">
                    At least 1 special character

                    <small className="special-character-examples">
                      Try: ! @ # $ % &amp; * ? /
                    </small>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {mode === "signup" && (
          <label>
            Confirm password

            <div className="password-input-wrap">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="password-eye"
                onClick={() =>
                  setShowConfirmPassword((current) => !current)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirmed password"
                    : "Show confirmed password"
                }
                title={
                  showConfirmPassword
                    ? "Hide confirmed password"
                    : "Show confirmed password"
                }
              >
                <EyeIcon hidden={showConfirmPassword} />
              </button>
            </div>
          </label>
        )}

        {error && (
          <div className="notice" role="alert">
            <strong>We couldn't complete that.</strong>
            <p>{error}</p>

            {error.includes("already exists") && (
              <button
                type="button"
                className="button primary auth-notice-button"
                onClick={() => switchMode("signin")}
              >
                Sign in
              </button>
            )}
          </div>
        )}

        {msg && (
          <div className="notice" role="status">
            <strong>{searchParams.get("confirmation") === "success" ? "Email verified." : "Email confirmation"}</strong>
            <p>{msg}</p>
          </div>
        )}

        <button
          type="submit"
          className="button primary auth-submit"
          disabled={busy}
        >
          {busy
            ? mode === "signin"
              ? "Signing in…"
              : "Creating account…"
            : mode === "signin"
              ? "Sign in"
              : "Create account"}
        </button>

        <div className="auth-switch">
          {mode === "signin" ? (
            <>
              <span>Don't have an account?</span>

              <button
                type="button"
                className="button primary auth-switch-button"
                onClick={() => switchMode("signup")}
              >
                Create account
              </button>
            </>
          ) : (
            <>
              <span>Already have an account?</span>

              <button
                type="button"
                className="button primary auth-switch-button"
                onClick={() => switchMode("signin")}
              >
                Sign in
              </button>
            </>
          )}
        </div>

        <div className="auth-safety">
          <strong>Security reminder</strong>

          <p>
            {isPublicCybaKong ? "Your security journey starts with safer decisions. CybaKong will never ask for another account's password, PIN, OTP or recovery phrase." : "VERIFY BEFORE YOU TRUST. We will never ask you to provide a password, PIN, OTP, recovery phrase or private key belonging to another account."}
          </p>
        </div>
      </form>
    </section>
  );
}

export default function Login() {
  return (
    <main>
      <Suspense
        fallback={
          <section className="section narrow">
            <div className="form">
              <p>Loading secure sign-in…</p>
            </div>
          </section>
        }
      >
        <LoginForm />
      </Suspense>
    </main>
  );
}
