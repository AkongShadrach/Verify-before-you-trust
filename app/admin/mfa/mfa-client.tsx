"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

export default function RootAdminMfaClient() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [setup, setSetup] = useState(false);
  const [factorId, setFactorId] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function safeNext() {
    const next = searchParams.get("next");
    return next && next.startsWith("/") && !next.startsWith("//") ? next : "/admin";
  }

  async function load() {
    setLoading(true);
    setError("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.replace(`/login?next=${encodeURIComponent("/admin")}`);
      return;
    }

    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin_identity");
    if (rootError || isRoot !== true) {
      router.replace("/security-hub");
      return;
    }

    const { data: aal, error: aalError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aalError) {
      setError("We could not determine your authentication level. Please sign in again.");
      setLoading(false);
      return;
    }

    if (aal.currentLevel === "aal2") {
      router.replace(safeNext());
      return;
    }

    const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();
    if (factorsError) {
      setError("We could not load your authenticator. Please try again.");
      setLoading(false);
      return;
    }

    const verified = factors.totp.find((factor) => {
      const status = factor.status as string;
      return status === "verified";
    });

    if (verified) {
      setFactorId(verified.id);
      setSetup(false);
    } else {
      const existingUnverified = factors.totp.find((factor) => {
        const status = factor.status as string;
        return status === "unverified";
      });

      if (existingUnverified) {
        setFactorId(existingUnverified.id);
        setSetup(true);
      } else {
        const { data: enrolled, error: enrollError } = await supabase.auth.mfa.enroll({
          factorType: "totp",
          friendlyName: "Verify Before You Trust Root Admin",
        });
        if (enrollError || !enrolled) {
          setError("We could not start authenticator setup. Please try again.");
          setLoading(false);
          return;
        }
        setFactorId(enrolled.id);
        setQrCode(enrolled.totp.qr_code);
        setSetup(true);
      }
    }
    setLoading(false);
  }

  useEffect(() => { void load(); }, [supabase]);

  async function verify() {
    if (!factorId || !/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit code from your authenticator app.");
      return;
    }
    setBusy(true);
    setError("");
    const { error: verifyError } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
    if (verifyError) {
      setError("That verification code is not valid. Check your authenticator and try again.");
      setBusy(false);
      return;
    }
    await supabase.auth.refreshSession();
    router.replace(safeNext());
  }

  if (loading) {
    return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Checking Root Admin security…</div></section></main>;
  }

  return (
    <main className="admin-statistics-page">
      <section className="admin-statistics-shell">
        <div className="admin-statistics-hero">
          <div className="admin-eyebrow">VERIFY BEFORE YOU TRUST</div>
          <h1>{setup ? "Secure your Root Admin account" : "Root Admin verification"}</h1>
          <p>{setup ? "A verified authenticator is required before the protected administration area can be opened." : "Enter the current code from your authenticator app to continue to the protected administration area."}</p>
        </div>

        <div className="admin-statistics-notice">
          <strong>MULTI-FACTOR AUTHENTICATION REQUIRED</strong>
          <span>Your password alone is not sufficient for Root Admin access.</span>
        </div>

        {setup && qrCode && (
          <div className="admin-overview-card" style={{ marginTop: "1.5rem", textAlign: "center" }}>
            <h2>1. Add your authenticator</h2>
            <p>Scan this QR code with your authenticator app, then enter the 6-digit code it generates.</p>
            <img src={qrCode} alt="Root Admin authenticator QR code" style={{ width: 220, height: 220, maxWidth: "100%", margin: "1rem auto", display: "block" }} />
          </div>
        )}

        <form className="form auth-form" onSubmit={(event) => { event.preventDefault(); void verify(); }} style={{ marginTop: "1.5rem" }}>
          <label>
            Authenticator code
            <input
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="000000"
              required
            />
          </label>
          {error && <div className="notice" role="alert"><strong>Verification failed</strong><p>{error}</p></div>}
          <button type="submit" className="button primary auth-submit" disabled={busy || code.length !== 6}>
            {busy ? "Verifying…" : setup ? "Verify & secure account" : "Verify & continue"}
          </button>
          <Link className="button primary" href="/security-hub">Return to Security Hub</Link>
        </form>
      </section>
    </main>
  );
}
