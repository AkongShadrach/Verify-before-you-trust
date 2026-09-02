"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/browser-client";

export default function MfaSettingsPage() {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [enabled, setEnabled] = useState(false);
  const [factorId, setFactorId] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [secret, setSecret] = useState("");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    async function load() {
      const { data, error: factorError } = await supabase.auth.mfa.listFactors();
      if (factorError) { setError(factorError.message); setLoading(false); return; }
      setEnabled((data?.totp ?? []).some((factor) => factor.status === "verified"));
      setLoading(false);
    }
    void load();
  }, [supabase]);

  async function startEnrollment() {
    setBusy(true); setError(""); setMessage("");
    try {
      const { data, error: enrollError } = await supabase.auth.mfa.enroll({ factorType: "totp", friendlyName: "Verify Before You Trust Authenticator" });
      if (enrollError) throw enrollError;
      setFactorId(data.id);
      setQrCode(data.totp?.qr_code ?? "");
      setSecret(data.totp?.secret ?? "");
      setMessage("Scan the QR code with an authenticator app, then enter the 6-digit code it generates.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not start MFA enrollment."); }
    finally { setBusy(false); }
  }

  async function verifyEnrollment(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      if (!/^\d{6}$/.test(code)) throw new Error("Enter the 6-digit authenticator code.");
      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId });
      if (challengeError) throw challengeError;
      const { error: verifyError } = await supabase.auth.mfa.verify({ factorId, challengeId: challenge.id, code });
      if (verifyError) throw verifyError;
      setEnabled(true); setQrCode(""); setSecret(""); setFactorId(""); setCode(""); setMessage("MFA is now enabled. Other active sessions may need to sign in again.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not verify the MFA code."); }
    finally { setBusy(false); }
  }

  async function disable() {
    setBusy(true); setError(""); setMessage("");
    try {
      const { data, error: factorError } = await supabase.auth.mfa.listFactors();
      if (factorError) throw factorError;
      const factor = (data?.totp ?? []).find((item) => item.status === "verified");
      if (!factor) throw new Error("No verified authenticator factor was found.");
      const { error: unenrollError } = await supabase.auth.mfa.unenroll({ factorId: factor.id });
      if (unenrollError) throw unenrollError;
      await supabase.auth.refreshSession();
      setEnabled(false); setMessage("MFA has been disabled for this account.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not disable MFA."); }
    finally { setBusy(false); }
  }

  if (loading) return <main><section className="section narrow"><div className="result">Loading MFA settings...</div></section></main>;

  return <main><section className="section narrow"><div className="result"><div className="eyebrow">SECURITY · MFA</div><h1>Multi-factor authentication.</h1><p>Use an authenticator app to add a second layer of protection to your account.</p>{(message||error)&&<div className="notice" role="status"><strong>{error?"MFA update failed":"Security update"}</strong><p>{error||message}</p></div>}{enabled&&!factorId?<><div className="settings-mfa-status"><ShieldCheck size={26}/><div><strong>MFA is enabled.</strong><p>Your account now requires an authenticator code when a new protected session needs second-factor verification.</p></div></div><div className="actions"><button className="button" onClick={disable} disabled={busy}>{busy?"Updating...":"Disable MFA"}</button><Link className="button" href="/security-hub/settings">Back to settings</Link></div></>:!factorId?<div className="card"><h2>Set up an authenticator</h2><p>Use a trusted authenticator app such as Google Authenticator, Authy, 1Password or another TOTP-compatible app.</p><button className="button primary" onClick={startEnrollment} disabled={busy}>{busy?"Preparing...":"Start MFA setup"}</button></div>:<div className="card"><h2>Connect your authenticator</h2>{qrCode&&<div style={{background:"#fff",padding:"1rem",width:"fit-content",borderRadius:".6rem",margin:"1rem 0"}}><img src={qrCode} alt="MFA setup QR code" style={{width:"220px",height:"220px",display:"block"}}/></div>}{secret&&<p><strong>Manual setup key:</strong><br/><code style={{wordBreak:"break-all"}}>{secret}</code></p>}<form onSubmit={verifyEnrollment}><label>6-digit authenticator code<input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} required/></label><div className="actions"><button className="button primary" type="submit" disabled={busy}>{busy?"Verifying...":"Verify and enable MFA"}</button></div></form></div>}<div className="actions"><Link className="button" href="/security-hub/settings">← Back to settings</Link></div><p style={{fontWeight:800,textAlign:"center"}}>VERIFY BEFORE YOU TRUST.</p></div></section></main>;
}
