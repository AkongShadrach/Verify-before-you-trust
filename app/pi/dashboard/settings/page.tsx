"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import CyberTrustLoading from "@/components/pi/CyberTrustLoading";
import { useRouter } from "next/navigation";
import { CYBERTRUST_COUNTRIES } from "@/lib/cybertrust/countries";
import { createClient } from "@/lib/browser-client";
import {
  LayoutDashboard, UserRound, GraduationCap, ShieldCheck, Zap, Award, Activity, Settings,
  Bell, ShieldAlert, LockKeyhole, Wallet, ExternalLink, LifeBuoy, LogOut, ChevronRight,
  Info, ArrowLeft, CreditCard, Globe2, MapPin, Save, Camera, User, Mail, KeyRound,
} from "lucide-react";

type Preferences = { general: boolean; security: boolean };

const nav = [
  { label: "Overview", href: "/pi/dashboard", Icon: LayoutDashboard },
  { label: "My profile", href: "/pi/dashboard/profile", Icon: UserRound },
  { label: "Learning academy", href: "/pi/dashboard/academy", Icon: GraduationCap },
  { label: "Security centre", href: "/pi/dashboard/security", Icon: ShieldCheck },
  { label: "Challenges", href: "/pi/dashboard/challenges", Icon: Zap },
  { label: "Achievements", href: "/pi/dashboard/achievements", Icon: Award },
  { label: "Pi activity", href: "/pi/dashboard/activity", Icon: Activity },
  { label: "Settings", href: "/pi/dashboard/settings", Icon: Settings },
];

function PreferenceToggle({ label, description, checked, onChange, icon: Icon, tone, disabled }: {
  label: string; description: string; checked: boolean; onChange: (value: boolean) => void;
  icon: typeof Bell; tone: "gold" | "teal"; disabled: boolean;
}) {
  return (
    <div className="ct-settings-row">
      <span className={`ct-settings-icon tone-${tone}`}><Icon size={22} /></span>
      <span className="ct-settings-row-copy"><strong>{label}</strong><small>{description}</small></span>
      <button type="button" role="switch" aria-checked={checked} aria-label={label}
        className={`ct-settings-switch ${checked ? "is-on" : ""}`}
        onClick={() => onChange(!checked)} disabled={disabled}>
        <span />
      </button>
    </div>
  );
}

export default function CyberTrustSettingsPage() {
  const router = useRouter();
  const [preferences, setPreferences] = useState<Preferences>({ general: true, security: true });
  const [loaded, setLoaded] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authAllowed, setAuthAllowed] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const [error, setError] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [countryName, setCountryName] = useState("");
  const [region, setRegion] = useState("");
  const [locationLoading, setLocationLoading] = useState(true);
  const [locationSaving, setLocationSaving] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");
  const [accountLoading, setAccountLoading] = useState(true);
  const [accountSaving, setAccountSaving] = useState(false);
  const [avatarSaving, setAvatarSaving] = useState(false);
  const [passwordSending, setPasswordSending] = useState(false);
  const [accountMessage, setAccountMessage] = useState("");
  const [accountError, setAccountError] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [accountUsername, setAccountUsername] = useState("");
  const [accountDisplayName, setAccountDisplayName] = useState("");
  const [accountAvatar, setAccountAvatar] = useState("");
  const [accountUid, setAccountUid] = useState("");
  const accountFeedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!accountError && !accountMessage) return;
    accountFeedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [accountError, accountMessage]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("cybertrust_notification_preferences");
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Preferences>;
        setPreferences({ general: parsed.general !== false, security: parsed.security !== false });
      }
    } catch {
      // Keep safe defaults if local preferences are unavailable.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    let active = true;
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const isPublicHost = hostname === "cybakong.verifybeforeyoutrust.com" ||
      hostname.endsWith(".vercel.app") ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost);
    const sessionUrl = isPublicHost ? "/api/cybakong/session" : "/api/pi/auth";

    fetch(sessionUrl, { method: "GET", credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          if (isPublicHost && response.status === 401) {
            const next = window.location.pathname + window.location.search;
            router.replace("/login?next=" + encodeURIComponent(next));
            return;
          }
          if (active) {
            setLocationMessage("A temporary connection problem prevented your preferences from loading. Your session has been preserved.");
            setAuthAllowed(true);
          }
          return;
        }
        if (!data.authenticated) {
          const next = window.location.pathname + window.location.search;
          router.replace(isPublicHost ? "/login?next=" + encodeURIComponent(next) : "/pi");
          return;
        }
        if (!active) return;
        setAuthAllowed(true);
        setCountryCode(data.profile?.countryCode ?? "");
        setCountryName(data.profile?.countryName ?? "");
        setRegion(data.profile?.region ?? "");
        if (isPublicHost) {
          setLocationMessage("Your public CybaKong account is connected. Regional preferences are not yet available on this account.");
        }
      })
      .catch(() => {
        if (active) {
          setLocationMessage("We could not load your regional preferences.");
          setAuthAllowed(true);
        }
      })
      .finally(() => {
        if (active) {
          setLocationLoading(false);
          setAuthLoading(false);
        }
      });
    return () => { active = false; };
  }, [router]);

  useEffect(() => {
    let active = true;
    fetch("/api/cybakong/session", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.authenticated || !data.user?.uid) throw new Error(data.error || "Your account information could not be loaded.");
        if (!active) return;
        setAccountUid(String(data.user.uid).replace(/^public:/, ""));
        setAccountEmail(data.user.email || "");
        setAccountUsername(data.profile?.username || data.user.username || "");
        setAccountDisplayName(data.profile?.displayName || data.user.displayName || "");
        setAccountAvatar(data.profile?.avatarUrl || data.user.avatarUrl || "");
      })
      .catch((e) => { if (active) setAccountError(e instanceof Error ? e.message : "Your account information could not be loaded."); })
      .finally(() => { if (active) setAccountLoading(false); });
    return () => { active = false; };
  }, []);

  async function saveAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setAccountSaving(true); setAccountError(""); setAccountMessage("");
    try {
      const response = await fetch("/api/cybakong/profile", { method: "PATCH", credentials: "same-origin", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: accountUsername, displayName: accountDisplayName }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your profile could not be updated.");
      setAccountUsername(result.profile.username || ""); setAccountDisplayName(result.profile.displayName || ""); setAccountMessage("Your profile details have been updated.");
    } catch (e) { setAccountError(e instanceof Error ? e.message : "Your profile could not be updated."); }
    finally { setAccountSaving(false); }
  }

  async function uploadAvatar(file?: File) {
    if (!file) return;
    setAccountError(""); setAccountMessage("");
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) { setAccountError("Choose a JPG, PNG, WebP or GIF image."); return; }
    if (file.size > 5 * 1024 * 1024) { setAccountError("Your profile picture must be 5 MB or smaller."); return; }
    setAvatarSaving(true);
    try {
      const supabase = createClient();
      const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
      const path = `${accountUid}/avatar-${Date.now()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from("avatars").upload(path, file, { cacheControl: "3600", upsert: true, contentType: file.type });
      if (uploadError) throw uploadError;
      const { data } = supabase.storage.from("avatars").getPublicUrl(path);
      const response = await fetch("/api/cybakong/profile", { method: "PATCH", credentials: "same-origin", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ avatarUrl: data.publicUrl }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your profile picture could not be saved.");
      setAccountAvatar(data.publicUrl); setAccountMessage("Your profile picture has been updated.");
    } catch (e) { setAccountError(e instanceof Error ? e.message : "Your profile picture could not be uploaded."); }
    finally { setAvatarSaving(false); }
  }

  async function removeAvatar() {
    setAvatarSaving(true); setAccountError(""); setAccountMessage("");
    try {
      const response = await fetch("/api/cybakong/profile", { method: "PATCH", credentials: "same-origin", cache: "no-store", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ avatarUrl: null }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your profile picture could not be removed.");
      setAccountAvatar(""); setAccountMessage("Your profile picture has been removed.");
    } catch (e) { setAccountError(e instanceof Error ? e.message : "Your profile picture could not be removed."); }
    finally { setAvatarSaving(false); }
  }

  async function sendPasswordReset() {
    if (!accountEmail) return;
    setPasswordSending(true); setAccountError(""); setAccountMessage("");
    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(accountEmail, { redirectTo: `${window.location.origin}/reset-password` });
      if (resetError) throw resetError;
      setAccountMessage("A secure password-reset link has been sent if this email is registered. Check your inbox.");
    } catch (e) { setAccountError(e instanceof Error ? e.message : "We could not send the password-reset email."); }
    finally { setPasswordSending(false); }
  }

  async function saveLocation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selected = CYBERTRUST_COUNTRIES.find(([code]) => code === countryCode);
    if (!selected) { setLocationMessage("Please select a country."); return; }
    setLocationSaving(true);
    setLocationMessage("");
    try {
      const response = await fetch("/api/pi/onboarding", {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ countryCode: selected[0], countryName: selected[1], region, preferredLanguage: "en" }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not save your regional preferences.");
      setCountryName(result.preferences?.countryName ?? selected[1]);
      setLocationMessage("Your regional preferences have been saved.");
    } catch (cause) {
      setLocationMessage(cause instanceof Error ? cause.message : "Could not save your preferences.");
    } finally { setLocationSaving(false); }
  }

  function updatePreference(key: keyof Preferences, value: boolean) {
    const next = { ...preferences, [key]: value };
    setPreferences(next);
    try {
      window.localStorage.setItem("cybertrust_notification_preferences", JSON.stringify(next));
    } catch {
      setError("Your browser could not save this preference on this device.");
    }
  }

  async function signOut() {
    setSigningOut(true);
    setError("");
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const isPublicHost = hostname === "cybakong.verifybeforeyoutrust.com" ||
      hostname.endsWith(".vercel.app") ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost);
    try {
      window.localStorage.setItem(
        isPublicHost ? "cybakong_public_explicitly_signed_out" : "cybertrust_pi_explicitly_signed_out",
        "1",
      );
      const response = await fetch(isPublicHost ? "/api/cybakong/session" : "/api/pi/auth", {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) throw new Error("CybaKong could not end this session. Please try again.");
      try {
        window.sessionStorage.removeItem("cybertrust_pi_return_path");
      } catch {
        // The server-side signed-out marker remains authoritative.
      }
      window.location.replace(isPublicHost ? "/" : "/pi");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign-out failed. Please try again.");
      setSigningOut(false);
    }
  }

  if (authLoading || !authAllowed) return <CyberTrustLoading message="Loading your CybaKong settings…" />;

  return (
    <main className="ct-dashboard-app ct-settings-app">
      <CyberTrustNavigation />

      <section className="ct-main-area">
        <header className="ct-dashboard-topbar ct-settings-topbar">
          <div><Link href="/pi/dashboard/profile" aria-label="Back to profile"><ArrowLeft size={20} /></Link><strong>Settings</strong></div>
        </header>

        <div className="ct-dashboard-content">
        <div className="ct-settings-content" style={{ position: "relative", isolation: "isolate", width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "clamp(22px,4.5vw,52px)", border: "1px solid rgba(83,198,189,.27)", borderRadius: "24px", background: "radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%)", boxShadow: "0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055)" }}>
          <div className="ct-settings-intro">
            <span className="ct-eyebrow">PREFERENCES & ACCOUNT</span>
            <h1>Settings</h1>
            <p>Manage your CybaKong preferences, account and session.</p>
          </div>

          <section className="ct-settings-section ct-account-management">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">ACCOUNT MANAGEMENT</span><p>Update the identity details connected to your shared Verify Before You Trust account.</p></div>
            <div className="ct-settings-group">
              <div className="ct-account-avatar-row">
                <div className="ct-account-avatar-preview">{accountAvatar ? <img src={accountAvatar} alt="Your profile" /> : <User size={34} />}</div>
                <div className="ct-account-avatar-copy"><strong>Profile picture</strong><small>JPG, PNG, WebP or GIF, up to 5 MB.</small><div className="ct-account-avatar-actions"><label className="ct-account-upload-button"><Camera size={16}/>{avatarSaving ? "Uploading…" : "Upload photo"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={accountLoading || avatarSaving} onChange={(event) => { void uploadAvatar(event.target.files?.[0]); event.currentTarget.value = ""; }}/></label>{accountAvatar && <button type="button" className="ct-account-text-button" onClick={removeAvatar} disabled={avatarSaving}>Remove photo</button>}</div></div>
              </div>
              <form className="ct-account-form" onSubmit={saveAccount}>
                <label><span><User size={16}/> Username</span><input value={accountUsername} onChange={(event) => setAccountUsername(event.target.value)} minLength={3} maxLength={24} pattern="[A-Za-z0-9_]+" placeholder="Choose a username" required disabled={accountLoading || accountSaving}/><small>3–24 characters. Letters, numbers and underscores only.</small></label>
                <label><span><User size={16}/> Display name</span><input value={accountDisplayName} onChange={(event) => setAccountDisplayName(event.target.value)} maxLength={80} placeholder="Your name" disabled={accountLoading || accountSaving}/></label>
                <label><span><Mail size={16}/> Registered email</span><input type="email" value={accountEmail} readOnly disabled/><small>Your email is managed by your secure account provider.</small></label>
                <button type="submit" className="ct-account-save" disabled={accountLoading || accountSaving || !accountUsername.trim()}><Save size={16}/>{accountSaving ? "Saving profile…" : "Save profile details"}</button>
              </form>
              <div className="ct-account-password-row"><span className="ct-settings-icon tone-violet"><KeyRound size={22}/></span><span className="ct-settings-row-copy"><strong>Password</strong><small>Receive a secure link to reset your account password.</small></span><button type="button" className="ct-account-reset-button" onClick={sendPasswordReset} disabled={accountLoading || passwordSending || !accountEmail}>{passwordSending ? "Sending…" : "Reset password"}</button></div>
            </div>
            {accountLoading && <p className="ct-settings-footnote">Loading your account details…</p>}
            {(accountError || accountMessage) && <div ref={accountFeedbackRef} className="ct-account-feedback" aria-live="polite">{accountError ? <p className="ct-settings-error" role="alert">{accountError}</p> : <p className="ct-settings-footnote" role="status">{accountMessage}</p>}</div>}
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">REGIONAL EXPERIENCE</span><p>Choose where CybaKong should centre regional examples, scam patterns and learning scenarios.</p></div>
            <form className="ct-settings-group ct-region-settings-form" onSubmit={saveLocation}>
              <label className="ct-region-settings-field">
                <span><Globe2 size={17}/> Country or territory</span>
                <select value={countryCode} onChange={(event) => setCountryCode(event.target.value)} disabled={locationLoading || locationSaving} required>
                  <option value="">Choose your country</option>
                  {CYBERTRUST_COUNTRIES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
                </select>
              </label>
              <label className="ct-region-settings-field">
                <span><MapPin size={17}/> State, province or region <small>Optional</small></span>
                <input value={region} onChange={(event) => setRegion(event.target.value)} maxLength={100} placeholder="e.g. Rivers State, Ontario, Jakarta" disabled={locationLoading || locationSaving}/>
              </label>
              <div className="ct-region-settings-foot"><span>{locationLoading ? "Loading preferences…" : countryName ? `Current focus: ${countryName}${region ? `, ${region}` : ""}` : "No regional preference saved yet."}</span><button type="submit" disabled={locationLoading || locationSaving || !countryCode}><Save size={16}/>{locationSaving ? "Saving…" : "Save preferences"}</button></div>
              {locationMessage && <p className="ct-settings-footnote" role="status">{locationMessage}</p>}
            </form>
            <p className="ct-settings-footnote"><Info size={14}/> Your selection personalises learning content. It does not verify your physical location or restrict access to global cybersecurity materials.</p>
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">NOTIFICATIONS</span><p>Choose the updates you would like CybaKong to prepare for you.</p></div>
            <div className="ct-settings-group">
              <PreferenceToggle disabled={!loaded} label="General notifications" description="Product updates and important account information." icon={Bell} tone="gold" checked={preferences.general} onChange={(value) => updatePreference("general", value)} />
              <PreferenceToggle disabled={!loaded} label="Cybersecurity alerts" description="Important scam warnings, threat notices and security guidance." icon={ShieldAlert} tone="teal" checked={preferences.security} onChange={(value) => updatePreference("security", value)} />
            </div>
            <p className="ct-settings-footnote"><Info size={14}/> These are saved notification preferences. Push and email delivery will be connected when those services are implemented.</p>
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">MEMBERSHIP & SERVICES</span><p>Manage your existing CybaKong Premium membership and review your account activity.</p></div>
            <div className="ct-settings-group">
              <Link href="/pi/dashboard/premium" className="ct-settings-row ct-settings-anchor">
                <span className="ct-settings-icon tone-violet"><CreditCard size={22}/></span>
                <span className="ct-settings-row-copy"><strong>CybaKong Premium</strong><small>View your subscription status, payment history, Premium benefits and renewal options.</small></span>
                <ChevronRight size={22} className="ct-settings-trailing-icon"/>
              </Link>
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-gold"><Activity size={22}/></span>
                <span className="ct-settings-row-copy"><strong>Account activity</strong><small>Review your learning, challenges and security activity.</small></span>
                <Link href="/pi/dashboard/activity" className="ct-settings-row-link" aria-label="View account activity"><ChevronRight size={22}/></Link>
              </div>
            </div>
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">LEGAL & SUPPORT</span><p>Understand how CybaKong handles your account and information.</p></div>
            <div className="ct-settings-group">
              <a className="ct-settings-row ct-settings-anchor" href="/privacy" target="_blank" rel="noreferrer">
                <span className="ct-settings-icon tone-violet"><ShieldCheck size={22}/></span><span className="ct-settings-row-copy"><strong>Privacy policy</strong><small>How information is handled and protected.</small></span><ExternalLink size={19} className="ct-settings-trailing-icon"/>
              </a>
              <a className="ct-settings-row ct-settings-anchor" href="/terms" target="_blank" rel="noreferrer">
                <span className="ct-settings-icon tone-teal"><Info size={22}/></span><span className="ct-settings-row-copy"><strong>Terms of service</strong><small>Terms governing use of CybaKong.</small></span><ExternalLink size={19} className="ct-settings-trailing-icon"/>
              </a>
            </div>
          </section>

          <section className="ct-settings-signout-section">
            <div><span className="ct-eyebrow">YOUR SESSION</span><h2>Ready to leave CybaKong?</h2><p>Signing out ends your CybaKong session on this device. You can still explore the public site and sign in again whenever you need your account.</p></div>
            {!confirmSignOut ? (
              <button type="button" className="ct-settings-signout" onClick={() => setConfirmSignOut(true)}><LogOut size={18}/> Sign out</button>
            ) : (
              <div className="ct-settings-confirm">
                <strong>Are you sure you want to sign out?</strong>
                <div><button type="button" onClick={() => setConfirmSignOut(false)} disabled={signingOut}>Cancel</button><button type="button" onClick={signOut} disabled={signingOut}>{signingOut ? "Signing out…" : "Yes, sign out"}</button></div>
              </div>
            )}
          </section>
          {error && <p className="ct-settings-error" role="alert">{error}</p>}
          <div className="ct-settings-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
          <style jsx global>{`
            .ct-settings-footer-divider{width:100%;height:1px;margin:72px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}
            .ct-settings-content .cybakong-brand-footer-content{margin:14px 0 0}
            @media(max-width:680px){.ct-settings-footer-divider{margin-top:64px}}
          `}</style>
        </div>
        </div>
      </section>
    </main>
  );
}
