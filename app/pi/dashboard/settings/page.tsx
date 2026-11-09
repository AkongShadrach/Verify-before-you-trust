"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CYBERTRUST_COUNTRIES } from "@/lib/cybertrust/countries";
import {
  LayoutDashboard, UserRound, GraduationCap, ShieldCheck, Zap, Award, Activity, Settings,
  Bell, ShieldAlert, LockKeyhole, Wallet, ExternalLink, LifeBuoy, LogOut, ChevronRight,
  Info, ArrowLeft, CreditCard, Globe2, MapPin, Save,
} from "lucide-react";

type Preferences = { general: boolean; security: boolean };
type RegionalProfile = { countryName?: string | null; region?: string | null; preferredLanguage?: string | null } | null;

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
  const [signingOut, setSigningOut] = useState(false);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const [error, setError] = useState("");
  const [countryCode, setCountryCode] = useState("");
  const [countryName, setCountryName] = useState("");
  const [region, setRegion] = useState("");
  const [locationLoading, setLocationLoading] = useState(true);
  const [locationSaving, setLocationSaving] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");
  const [regionalProfile, setRegionalProfile] = useState<RegionalProfile>(null);
  const [profileLoading, setProfileLoading] = useState(true);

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
    fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (response.ok && result.authenticated) setRegionalProfile(result.profile ?? null);
      })
      .catch(() => setRegionalProfile(null))
      .finally(() => setProfileLoading(false));
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/pi/auth", { method: "GET", credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.authenticated) { router.replace("/"); return; }
        if (!active) return;
        setCountryCode(data.profile?.countryCode ?? "");
        setCountryName(data.profile?.countryName ?? "");
        setRegion(data.profile?.region ?? "");
      })
      .catch(() => setLocationMessage("We could not load your regional preferences."))
      .finally(() => { if (active) setLocationLoading(false); });
    return () => { active = false; };
  }, [router]);

  async function saveLocation(event: React.FormEvent<HTMLFormElement>) {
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
    try {
      const response = await fetch("/api/pi/auth", {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) throw new Error("CyberTrust could not end this session. Please try again.");
      // A full navigation ensures the public landing page rechecks the cleared
      // HTTP-only session cookie instead of reusing the authenticated app state.
      window.location.replace("/");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign-out failed. Please try again.");
      setSigningOut(false);
    }
  }

  return (
    <main className="ct-dashboard-app ct-settings-app">
      <aside className="ct-sidebar">
        <Link className="ct-logo" href="/pi/dashboard"><span className="ct-logo-mark">C</span><span>Cyber<span>Trust</span></span></Link>
        <div className="ct-workspace-label">WORKSPACE</div>
        <nav className="ct-side-nav" aria-label="Dashboard navigation">
          {nav.map(({ label, href, Icon }) => <Link key={href} href={href} className={href.endsWith("/settings") ? "active" : ""}><span className="ct-nav-icon"><Icon size={23} strokeWidth={1.9} /></span><span className="ct-nav-label">{label === "Learning academy" ? <>Learning<br />Academy</> : label === "Security centre" ? <>Security<br />Centre</> : label}</span></Link>)}
        </nav>
        <div className="ct-sidebar-bottom"><div className="ct-network-pill"><i /> PI NETWORK · TESTNET</div><p>Stop. Verify. Stay Safe.</p></div>
      </aside>

      <section className="ct-main-area">
        <header className="ct-dashboard-topbar ct-settings-topbar">
          <div><Link href="/pi/dashboard/profile" aria-label="Back to profile"><ArrowLeft size={20} /></Link><strong>Settings</strong></div>
        </header>

        <div className="ct-dashboard-content ct-settings-content">
          <div className="ct-settings-intro">
            <span className="ct-eyebrow">PREFERENCES & ACCOUNT</span>
            <h1>Settings</h1>
            <p>Manage your CyberTrust preferences, Pi account security and session.</p>
          </div>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">REGIONAL EXPERIENCE</span><p>These preferences help CyberTrust make selected examples and learning recommendations more relevant to your region.</p></div>
            <div className="ct-settings-group">
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-teal"><Globe2 size={22}/></span>
                <span className="ct-settings-row-copy"><strong>Country or territory</strong><small>{profileLoading ? "Loading your preference…" : regionalProfile?.countryName || "Not set"}</small></span>
              </div>
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-violet"><MapPin size={22}/></span>
                <span className="ct-settings-row-copy"><strong>State, province or region</strong><small>{profileLoading ? "Loading your preference…" : regionalProfile?.region || "Not provided"}</small></span>
              </div>
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-gold"><Languages size={22}/></span>
                <span className="ct-settings-row-copy"><strong>Preferred language</strong><small>{profileLoading ? "Loading your preference…" : (regionalProfile?.preferredLanguage || "en").toUpperCase()}</small></span>
              </div>
            </div>
            <p className="ct-settings-footnote"><Info size={14}/> Your country and region are self-selected preferences, not verified location data.</p>
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">REGIONAL EXPERIENCE</span><p>Choose where CyberTrust should centre regional examples, scam patterns and learning scenarios.</p></div>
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
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">NOTIFICATIONS</span><p>Choose the updates you would like CyberTrust to prepare for you.</p></div>
            <div className="ct-settings-group">
              <PreferenceToggle disabled={!loaded} label="General notifications" description="Product updates and important account information." icon={Bell} tone="gold" checked={preferences.general} onChange={(value) => updatePreference("general", value)} />
              <PreferenceToggle disabled={!loaded} label="Cybersecurity alerts" description="Important scam warnings, threat notices and security guidance." icon={ShieldAlert} tone="teal" checked={preferences.security} onChange={(value) => updatePreference("security", value)} />
            </div>
            <p className="ct-settings-footnote"><Info size={14}/> These are saved notification preferences. Push and email delivery will be connected when those services are implemented.</p>
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">PI ACCOUNT & SECURITY</span><p>Your CyberTrust identity is authenticated through Pi Network.</p></div>
            <div className="ct-settings-group">
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-teal"><Wallet size={22}/></span>
                <span className="ct-settings-row-copy"><strong>Pi Network sign-in</strong><small>Pi is your sign-in method. CyberTrust does not store a separate password.</small></span>
                <span className="ct-settings-status"><i/> Connected</span>
              </div>
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-violet"><LockKeyhole size={22}/></span>
                <span className="ct-settings-row-copy"><strong>Account protection</strong><small>Never share your Pi wallet passphrase, private keys or recovery phrase.</small></span>
                <ShieldCheck className="ct-settings-trailing-icon" size={21}/>
              </div>
            </div>
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">CYBERTRUST SERVICES</span><p>Additional account services will appear here as they become available.</p></div>
            <div className="ct-settings-group">
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-violet"><CreditCard size={22}/></span>
                <span className="ct-settings-row-copy"><strong>Pi premium services</strong><small>Pi-only premium features are planned for a future release.</small></span>
                <span className="ct-settings-coming">Coming later</span>
              </div>
              <div className="ct-settings-row">
                <span className="ct-settings-icon tone-gold"><Activity size={22}/></span>
                <span className="ct-settings-row-copy"><strong>Account activity</strong><small>Review your learning, challenges and security activity.</small></span>
                <Link href="/pi/dashboard/activity" className="ct-settings-row-link" aria-label="View account activity"><ChevronRight size={22}/></Link>
              </div>
            </div>
          </section>

          <section className="ct-settings-section">
            <div className="ct-settings-section-heading"><span className="ct-eyebrow">LEGAL & SUPPORT</span><p>Understand how CyberTrust handles your account and information.</p></div>
            <div className="ct-settings-group">
              <a className="ct-settings-row ct-settings-anchor" href="https://www.verifybeforeyoutrust.com/privacy" target="_blank" rel="noreferrer">
                <span className="ct-settings-icon tone-violet"><ShieldCheck size={22}/></span><span className="ct-settings-row-copy"><strong>Privacy policy</strong><small>How information is handled and protected.</small></span><ExternalLink size={19} className="ct-settings-trailing-icon"/>
              </a>
              <a className="ct-settings-row ct-settings-anchor" href="https://www.verifybeforeyoutrust.com/terms" target="_blank" rel="noreferrer">
                <span className="ct-settings-icon tone-teal"><Info size={22}/></span><span className="ct-settings-row-copy"><strong>Terms of service</strong><small>Terms governing use of CyberTrust.</small></span><ExternalLink size={19} className="ct-settings-trailing-icon"/>
              </a>
            </div>
          </section>

          <section className="ct-settings-signout-section">
            <div><span className="ct-eyebrow">YOUR SESSION</span><h2>Ready to leave CyberTrust?</h2><p>Signing out ends this CyberTrust session on this device. You can return and sign in again with Pi.</p></div>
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
          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
        </div>
      </section>
    </main>
  );
}
