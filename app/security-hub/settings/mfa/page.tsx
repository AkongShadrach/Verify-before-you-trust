"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Smartphone } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import { recordSecurityActivity } from "@/lib/security-activity";

type Factor = {
  id: string;
  factor_type: "totp" | "phone";
  status: string;
  friendly_name?: string | null;
  phone?: string | null;
};

type Country = { code: string; name: string; dial: string; flag: string };

const countries: Country[] = [
  { code: "NG", name: "Nigeria", dial: "+234", flag: "🇳🇬" },
  { code: "GH", name: "Ghana", dial: "+233", flag: "🇬🇭" },
  { code: "KE", name: "Kenya", dial: "+254", flag: "🇰🇪" },
  { code: "ZA", name: "South Africa", dial: "+27", flag: "🇿🇦" },
  { code: "UG", name: "Uganda", dial: "+256", flag: "🇺🇬" },
  { code: "TZ", name: "Tanzania", dial: "+255", flag: "🇹🇿" },
  { code: "ZM", name: "Zambia", dial: "+260", flag: "🇿🇲" },
  { code: "ZW", name: "Zimbabwe", dial: "+263", flag: "🇿🇼" },
  { code: "ET", name: "Ethiopia", dial: "+251", flag: "🇪🇹" },
  { code: "RW", name: "Rwanda", dial: "+250", flag: "🇷🇼" },
  { code: "CM", name: "Cameroon", dial: "+237", flag: "🇨🇲" },
  { code: "CI", name: "Côte d’Ivoire", dial: "+225", flag: "🇨🇮" },
  { code: "SN", name: "Senegal", dial: "+221", flag: "🇸🇳" },
  { code: "EG", name: "Egypt", dial: "+20", flag: "🇪🇬" },
  { code: "MA", name: "Morocco", dial: "+212", flag: "🇲🇦" },
  { code: "GB", name: "United Kingdom", dial: "+44", flag: "🇬🇧" },
  { code: "US", name: "United States", dial: "+1", flag: "🇺🇸" },
  { code: "CA", name: "Canada", dial: "+1", flag: "🇨🇦" },
  { code: "AU", name: "Australia", dial: "+61", flag: "🇦🇺" },
  { code: "NZ", name: "New Zealand", dial: "+64", flag: "🇳🇿" },
  { code: "IE", name: "Ireland", dial: "+353", flag: "🇮🇪" },
  { code: "DE", name: "Germany", dial: "+49", flag: "🇩🇪" },
  { code: "FR", name: "France", dial: "+33", flag: "🇫🇷" },
  { code: "IT", name: "Italy", dial: "+39", flag: "🇮🇹" },
  { code: "ES", name: "Spain", dial: "+34", flag: "🇪🇸" },
  { code: "NL", name: "Netherlands", dial: "+31", flag: "🇳🇱" },
  { code: "BE", name: "Belgium", dial: "+32", flag: "🇧🇪" },
  { code: "CH", name: "Switzerland", dial: "+41", flag: "🇨🇭" },
  { code: "SE", name: "Sweden", dial: "+46", flag: "🇸🇪" },
  { code: "NO", name: "Norway", dial: "+47", flag: "🇳🇴" },
  { code: "DK", name: "Denmark", dial: "+45", flag: "🇩🇰" },
  { code: "IN", name: "India", dial: "+91", flag: "🇮🇳" },
  { code: "PK", name: "Pakistan", dial: "+92", flag: "🇵🇰" },
  { code: "BD", name: "Bangladesh", dial: "+880", flag: "🇧🇩" },
  { code: "AE", name: "United Arab Emirates", dial: "+971", flag: "🇦🇪" },
  { code: "SA", name: "Saudi Arabia", dial: "+966", flag: "🇸🇦" },
  { code: "IL", name: "Israel", dial: "+972", flag: "🇮🇱" },
  { code: "SG", name: "Singapore", dial: "+65", flag: "🇸🇬" },
  { code: "MY", name: "Malaysia", dial: "+60", flag: "🇲🇾" },
  { code: "JP", name: "Japan", dial: "+81", flag: "🇯🇵" },
  { code: "KR", name: "South Korea", dial: "+82", flag: "🇰🇷" },
  { code: "BR", name: "Brazil", dial: "+55", flag: "🇧🇷" },
  { code: "MX", name: "Mexico", dial: "+52", flag: "🇲🇽" },
];

export default function MfaSettingsPage() {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState("");
  const [factors, setFactors] = useState<Factor[]>([]);
  const [setupType, setSetupType] = useState<"totp" | "phone" | null>(null);
  const [factorId, setFactorId] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [secret, setSecret] = useState("");
  const [countryCode, setCountryCode] = useState("+234");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [loadingChallenge, setLoadingChallenge] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadFactors() {
    setLoading(true);
    setError("");
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setError("Please sign in to manage MFA.");
      setLoading(false);
      return;
    }
    setUserId(auth.user.id);
    const { data, error: factorError } = await supabase.auth.mfa.listFactors();
    if (factorError) {
      setError(factorError.message);
      setLoading(false);
      return;
    }
    setFactors([
      ...(data?.totp ?? []).map((factor) => ({ ...factor, factor_type: "totp" as const })),
      ...(data?.phone ?? []).map((factor) => ({ ...factor, factor_type: "phone" as const })),
    ]);
    setLoading(false);
  }

  useEffect(() => {
    void loadFactors();
  }, [supabase]);

  function resetSetup() {
    setSetupType(null);
    setFactorId("");
    setQrCode("");
    setSecret("");
    setPhone("");
    setCode("");
    setLoadingChallenge(false);
  }

  async function startTotpEnrollment() {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { data, error: enrollError } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        friendlyName: "Verify Before You Trust Authenticator",
      });
      if (enrollError) throw enrollError;
      setSetupType("totp");
      setFactorId(data.id);
      setQrCode(data.totp?.qr_code ?? "");
      setSecret(data.totp?.secret ?? "");
      setMessage("Scan the QR code with an authenticator app, then enter the 6-digit code it generates.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start authenticator setup.");
    } finally {
      setBusy(false);
    }
  }

  async function startPhoneEnrollment() {
    const raw = phone.trim();
    const digits = raw.replace(/\D/g, "");
    const dialDigits = countryCode.replace(/\D/g, "");
    const localDigits = digits.startsWith(dialDigits) ? digits.slice(dialDigits.length) : digits.replace(/^0+/, "");
    const normalized = `+${dialDigits}${localDigits}`;

    if (!/^\+[1-9]\d{7,14}$/.test(normalized) || localDigits.length < 6) {
      setError("Enter a valid phone number. Select your country code, then enter your phone number without the country code.");
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const { data, error: enrollError } = await supabase.auth.mfa.enroll({
        factorType: "phone",
        friendlyName: "Verify Before You Trust Phone",
        phone: normalized,
      });
      if (enrollError) throw enrollError;
      setSetupType("phone");
      setFactorId(data.id);
      const { error: challengeError } = await supabase.auth.mfa.challenge({ factorId: data.id });
      if (challengeError) throw challengeError;
      setMessage(`A verification code has been sent to ${normalized}. Enter the 6-digit code below.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not send the phone verification code.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyEnrollment(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (!/^\d{6}$/.test(code)) throw new Error("Enter the 6-digit verification code.");
      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId });
      if (challengeError) throw challengeError;
      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId,
        challengeId: challenge.id,
        code,
      });
      if (verifyError) throw verifyError;
      await recordSecurityActivity(
        supabase,
        userId,
        setupType === "phone" ? "mfa_phone_enabled" : "mfa_enabled",
        setupType === "phone" ? "Phone OTP multi-factor authentication enabled" : "Authenticator multi-factor authentication enabled",
      );
      const completedType = setupType;
      resetSetup();
      setMessage(completedType === "phone" ? "Phone OTP MFA is now enabled." : "Authenticator MFA is now enabled.");
      await loadFactors();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not verify the MFA code.");
    } finally {
      setBusy(false);
    }
  }

  async function disableFactor(id: string) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const factor = factors.find((item) => item.id === id);
      if (!factor) throw new Error("The selected MFA method could not be found.");
      const { error: unenrollError } = await supabase.auth.mfa.unenroll({ factorId: id });
      if (unenrollError) throw unenrollError;
      await supabase.auth.refreshSession();
      await recordSecurityActivity(
        supabase,
        userId,
        factor.factor_type === "phone" ? "mfa_phone_disabled" : "mfa_disabled",
        factor.factor_type === "phone" ? "Phone OTP multi-factor authentication disabled" : "Authenticator multi-factor authentication disabled",
      );
      setMessage(`${factor.factor_type === "phone" ? "Phone OTP" : "Authenticator app"} MFA has been disabled.`);
      await loadFactors();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not disable this MFA method.");
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <main><section className="section narrow"><div className="result">Loading MFA settings...</div></section></main>;

  const verifiedTotp = factors.filter((factor) => factor.factor_type === "totp" && factor.status === "verified");
  const verifiedPhone = factors.filter((factor) => factor.factor_type === "phone" && factor.status === "verified");
  const enabled = verifiedTotp.length > 0 || verifiedPhone.length > 0;

  return (
    <main>
      <section className="section narrow">
        <div className="result">
          <div className="eyebrow">SECURITY · MFA</div>
          <h1>Multi-factor authentication.</h1>
          <p>Choose how you want to protect your account. MFA is optional, and you can use an authenticator app, phone OTP, or both.</p>

          {(message || error) && <div className="notice" role="status"><strong>{error ? "MFA update failed" : "Security update"}</strong><p>{error || message}</p></div>}

          {enabled && (
            <div className="settings-mfa-status">
              <ShieldCheck size={26} />
              <div>
                <strong>MFA is enabled.</strong>
                <p>You can use any verified MFA method below when a protected session requires second-factor verification.</p>
              </div>
            </div>
          )}

          {!setupType && (
            <div style={{ display: "grid", gap: "1rem" }}>
              <div className="card">
                <h2>Authenticator app</h2>
                <p>Use Google Authenticator, Microsoft Authenticator, Authy, 1Password, or another TOTP-compatible app.</p>
                {verifiedTotp.length > 0 ? (
                  <div className="actions"><span className="button">✓ Authenticator enabled</span>{verifiedTotp.map((factor) => <button key={factor.id} className="button" onClick={() => void disableFactor(factor.id)} disabled={busy}>Disable authenticator</button>)}</div>
                ) : (
                  <button className="button primary" onClick={startTotpEnrollment} disabled={busy}>{busy ? "Preparing..." : "Set up authenticator app"}</button>
                )}
              </div>

              <div className="card">
                <h2><Smartphone size={22} style={{ verticalAlign: "middle", marginRight: ".4rem" }} />Phone OTP</h2>
                <p>Receive a one-time 6-digit verification code by SMS on your phone.</p>
                {verifiedPhone.length > 0 ? (
                  <div className="actions"><span className="button">✓ Phone OTP enabled{verifiedPhone[0].phone ? ` · ${verifiedPhone[0].phone}` : ""}</span>{verifiedPhone.map((factor) => <button key={factor.id} className="button" onClick={() => void disableFactor(factor.id)} disabled={busy}>Disable phone OTP</button>)}</div>
                ) : (
                  <div>
                    <label>Phone number</label>
                    <div style={{ display: "grid", gridTemplateColumns: "minmax(155px, 0.8fr) minmax(0, 1.5fr)", gap: ".6rem", marginBottom: ".75rem" }}>
                      <select aria-label="Country code" value={countryCode} onChange={(e) => setCountryCode(e.target.value)} style={{ width: "100%" }}>
                        {countries.map((country) => <option key={`${country.code}-${country.dial}`} value={country.dial}>{country.flag} {country.name} ({country.dial})</option>)}
                      </select>
                      <input type="tel" inputMode="tel" autoComplete="tel-national" placeholder="8012345678" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="Phone number without country code" />
                    </div>
                    <p style={{ fontSize: ".9rem", marginTop: 0 }}>Select your country first. The country code is added automatically.</p>
                    <button className="button primary" onClick={() => void startPhoneEnrollment()} disabled={busy || !phone.trim()}>{busy ? "Sending..." : "Send OTP to my phone"}</button>
                  </div>
                )}
                <p style={{ marginTop: ".75rem", fontSize: ".9rem" }}>Phone MFA requires the project's phone MFA/SMS service to be enabled. SMS delivery may incur provider charges.</p>
              </div>
            </div>
          )}

          {setupType && (
            <div className="card">
              <h2>{setupType === "phone" ? "Verify your phone" : "Connect your authenticator"}</h2>
              {setupType === "totp" && qrCode && <div style={{ background: "#fff", padding: "1rem", width: "fit-content", borderRadius: ".6rem", margin: "1rem 0" }}><img src={qrCode} alt="MFA setup QR code" style={{ width: "220px", height: "220px", display: "block" }} /></div>}
              {setupType === "totp" && secret && <p><strong>Manual setup key:</strong><br /><code style={{ wordBreak: "break-all" }}>{secret}</code></p>}
              <p>{message}</p>
              <form onSubmit={verifyEnrollment}>
                <label>6-digit verification code<input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} required /></label>
                <div className="actions"><button className="button primary" type="submit" disabled={busy}>{busy ? "Verifying..." : "Verify and enable"}</button><button className="button" type="button" onClick={resetSetup} disabled={busy}>Cancel</button></div>
              </form>
            </div>
          )}

          <div className="actions"><Link className="button" href="/security-hub/settings">← Back to settings</Link></div>
          <p style={{ fontWeight: 800, textAlign: "center" }}>VERIFY BEFORE YOU TRUST.</p>
        </div>
      </section>
    </main>
  );
}
