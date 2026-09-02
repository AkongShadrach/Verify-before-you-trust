"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";

function MfaChallengeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [factorId, setFactorId] = useState("");
  const [error, setError] = useState("");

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
      const { data: factors, error: factorError } = await supabase.auth.mfa.listFactors();
      if (factorError) { if (mounted) { setError(factorError.message); setLoading(false); } return; }
      const verified = (factors?.totp ?? []).find((factor) => factor.status === "verified");
      if (!verified) { router.replace(safeNext()); return; }
      if (mounted) { setFactorId(verified.id); setLoading(false); }
    }
    void load();
    return () => { mounted = false; };
  }, [router, searchParams]);

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const supabase = createClient();
      if (!/^\d{6}$/.test(code.trim())) throw new Error("Enter the 6-digit code from your authenticator app.");
      const { data, error: verifyError } = await supabase.auth.mfa.challengeAndVerify({ factorId, code: code.trim() });
      if (verifyError) throw verifyError;
      if (!data) throw new Error("We could not verify the MFA code.");
      router.replace(safeNext());
      router.refresh();
    } catch (err) { setError(err instanceof Error ? err.message : "The MFA code could not be verified."); }
    finally { setBusy(false); }
  }

  if (loading) return <main><section className="section narrow"><div className="result">Preparing your security verification...</div></section></main>;

  return <main><section className="section narrow"><div className="form auth-form"><div className="eyebrow">SECURITY VERIFICATION</div><h1>Confirm it’s you.</h1><p>Your account has multi-factor authentication enabled. Enter the current 6-digit code from your authenticator app to continue.</p><form onSubmit={verify}><label>Authenticator code<input inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g, "").slice(0,6))} autoFocus required/></label>{error&&<div className="notice" role="alert"><strong>Verification failed.</strong><p>{error}</p></div>}<div className="actions"><button className="button primary" type="submit" disabled={busy}>{busy?"Verifying…":"Verify and continue"}</button><button className="button" type="button" onClick={()=>router.replace("/security-hub")}>Cancel</button></div></form></div></section></main>;
}

export default function MfaChallengePage() {
  return (
    <Suspense fallback={<main><section className="section narrow"><div className="result">Preparing your security verification...</div></section></main>}>
      <MfaChallengeContent />
    </Suspense>
  );
}
