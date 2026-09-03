"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";

type Factor = {
  id: string;
  factor_type: "totp" | "phone";
  status: string;
  phone?: string | null;
};

function MfaChallengeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [factors, setFactors] = useState<Factor[]>([]);
  const [selectedFactorId, setSelectedFactorId] = useState("");
  const [challengeStarted, setChallengeStarted] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function safeNext() {
    const next = searchParams.get("next");
    return next && next.startsWith("/") && !next.startsWith("//") ? next : "/security-hub";
  }

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;
    async function load() {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) { router.replace(`/login?next=${encodeURIComponent(safeNext())}`); return; }
      const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (assurance?.currentLevel === "aal2") { router.replace(safeNext()); return; }
      const { data: factorData, error: factorError } = await supabase.auth.mfa.listFactors();
      if (factorError) { if (mounted) { setError(factorError.message); setLoading(false); } return; }
      const verified: Factor[] = [
        ...(factorData?.totp ?? []).filter((factor) => factor.status === "verified").map((factor) => ({ ...factor, factor_type: "totp" as const })),
        ...(factorData?.phone ?? []).filter((factor) => factor.status === "verified").map((factor) => ({ ...factor, factor_type: "phone" as const })),
      ];
      if (!verified.length) { router.replace(safeNext()); return; }
      if (mounted) {
        setFactors(verified);
        if (verified.length === 1) setSelectedFactorId(verified[0].id);
        setLoading(false);
      }
    }
    void load();
    return () => { mounted = false; };
  }, [router, searchParams]);

  async function startChallenge() {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (!selectedFactorId) throw new Error("Choose an MFA method to continue.");
      const factor = factors.find((item) => item.id === selectedFactorId);
      if (!factor) throw new Error("The selected MFA method is unavailable.");
      const supabase = createClient();
      const { error: challengeError } = await supabase.auth.mfa.challenge({ factorId: selectedFactorId });
      if (challengeError) throw challengeError;
      setChallengeStarted(true);
      setMessage(factor.factor_type === "phone" ? `A 6-digit code was sent to ${factor.phone || "your phone"}.` : "Open your authenticator app and enter its current 6-digit code.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start MFA verification.");
    } finally { setBusy(false); }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const factor = factors.find((item) => item.id === selectedFactorId);
      if (!factor) throw new Error("Choose an MFA method to continue.");
      if (!/^\d{6}$/.test(code.trim())) throw new Error("Enter the 6-digit verification code.");
      const supabase = createClient();
      const { data, error: verifyError } = await supabase.auth.mfa.challengeAndVerify({ factorId: selectedFactorId, code: code.trim() });
      if (verifyError) throw verifyError;
      if (!data) throw new Error("We could not verify the MFA code.");
      router.replace(safeNext());
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "The MFA code could not be verified."); }
    finally { setBusy(false); }
  }

  if (loading) return <main><section className="section narrow"><div className="result">Preparing your security verification...</div></section></main>;

  return <main><section className="section narrow"><div className="form auth-form"><div className="eyebrow">SECURITY VERIFICATION</div><h1>Confirm it’s you.</h1><p>Your account has multi-factor authentication enabled. Choose either an authenticator app or phone OTP to continue.</p>
    {error && <div className="notice" role="alert"><strong>Verification failed.</strong><p>{error}</p></div>}
    {message && <div className="notice" role="status"><strong>Security verification</strong><p>{message}</p></div>}
    {!challengeStarted && factors.length > 1 && <div style={{ display: "grid", gap: ".75rem", marginBottom: "1rem" }}>
      {factors.map((factor) => <label key={factor.id} style={{ display: "flex", gap: ".7rem", alignItems: "center", padding: ".9rem", border: "1px solid currentColor", borderRadius: ".6rem", cursor: "pointer" }}><input type="radio" name="mfa-method" checked={selectedFactorId === factor.id} onChange={() => setSelectedFactorId(factor.id)} /><span><strong>{factor.factor_type === "phone" ? "Phone OTP" : "Authenticator app"}</strong>{factor.factor_type === "phone" && factor.phone ? <small style={{ display: "block" }}>{factor.phone}</small> : <small style={{ display: "block" }}>Use your authenticator app</small>}</span></label>)}
    </div>}
    {!challengeStarted ? <div className="actions"><button className="button primary" type="button" onClick={() => void startChallenge()} disabled={busy || !selectedFactorId}>{busy ? "Sending..." : factors.find((factor) => factor.id === selectedFactorId)?.factor_type === "phone" ? "Send phone OTP" : "Use authenticator app"}</button><button className="button" type="button" onClick={() => router.replace("/security-hub")}>Cancel</button></div> : <form onSubmit={verify}><label>{factors.find((factor) => factor.id === selectedFactorId)?.factor_type === "phone" ? "Phone OTP code" : "Authenticator code"}<input inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g, "").slice(0,6))} autoFocus required/></label><div className="actions"><button className="button primary" type="submit" disabled={busy}>{busy?"Verifying…":"Verify and continue"}</button><button className="button" type="button" onClick={()=>{setChallengeStarted(false);setCode("");setMessage("");}} disabled={busy}>Choose another method</button></div></form>}
    <p style={{ marginTop: "1rem", fontSize: ".9rem" }}>If you no longer have access to either enrolled method, use your account recovery process rather than repeatedly guessing codes.</p>
  </div></section></main>;
}

export default function MfaChallengePage() {
  return <Suspense fallback={<main><section className="section narrow"><div className="result">Preparing your security verification...</div></section></main>}><MfaChallengeContent /></Suspense>;
}
