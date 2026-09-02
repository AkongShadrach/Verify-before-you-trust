"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Check,
  Download,
  KeyRound,
  LockKeyhole,
  LogOut,
  Mail,
  Moon,
  Palette,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  UserRound,
} from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Theme = "light" | "dark" | "system";
type Accent = "blue" | "gold" | "green" | "purple" | "red";
type Layout = "comfortable" | "compact";

type Profile = {
  username: string;
  display_name: string;
  avatar_url: string;
  deletion_requested_at: string | null;
};

type Preferences = {
  theme: Theme;
  accent_color: Accent;
  layout: Layout;
  card_visibility: Record<string, boolean>;
  notifications: {
    security_alerts: boolean;
    login_alerts: boolean;
    assessment_notifications: boolean;
    consultation_notifications: boolean;
  };
  privacy: {
    personalization: boolean;
    analytics: boolean;
  };
};

const defaultPreferences: Preferences = {
  theme: "system",
  accent_color: "blue",
  layout: "comfortable",
  card_visibility: {},
  notifications: {
    security_alerts: true,
    login_alerts: true,
    assessment_notifications: true,
    consultation_notifications: true,
  },
  privacy: { personalization: true, analytics: true },
};

const accentOptions: { id: Accent; label: string; value: string }[] = [
  { id: "blue", label: "Security Blue", value: "#0b4f71" },
  { id: "gold", label: "Trust Gold", value: "#b87900" },
  { id: "green", label: "Secure Green", value: "#177245" },
  { id: "purple", label: "Signal Purple", value: "#6b4aa1" },
  { id: "red", label: "Alert Red", value: "#a93535" },
];

function applyAppearance(preferences: Preferences) {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = preferences.theme === "dark" || (preferences.theme === "system" && systemDark);
  root.dataset.theme = dark ? "dark" : "light";
  root.style.setProperty("--user-accent", accentOptions.find((item) => item.id === preferences.accent_color)?.value ?? "#0b4f71");
  root.dataset.layout = preferences.layout;
  localStorage.setItem("vbt-appearance", JSON.stringify(preferences));
}

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export default function SecurityHubSettings() {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyAction, setBusyAction] = useState("");
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<Profile>({ username: "", display_name: "", avatar_url: "", deletion_requested_at: null });
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [mfaEnabled, setMfaEnabled] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const { data, error: authError } = await supabase.auth.getUser();
        if (authError || !data.user) {
          window.location.href = "/login?next=/security-hub/settings";
          return;
        }

        if (!mounted) return;
        setUserId(data.user.id);
        setEmail(data.user.email ?? "");
        setNewEmail(data.user.email ?? "");

        const [profileResult, preferenceResult, factorsResult] = await Promise.all([
          supabase.from("user_profiles").select("username, display_name, avatar_url, deletion_requested_at").eq("id", data.user.id).maybeSingle(),
          supabase.from("user_preferences").select("theme, accent_color, layout, card_visibility, notifications, privacy").eq("user_id", data.user.id).maybeSingle(),
          supabase.auth.mfa.listFactors(),
        ]);

        if (profileResult.error) throw profileResult.error;
        if (preferenceResult.error) throw preferenceResult.error;
        if (factorsResult.error) throw factorsResult.error;

        const loadedPreferences: Preferences = {
          ...defaultPreferences,
          ...(preferenceResult.data ?? {}),
          notifications: { ...defaultPreferences.notifications, ...(preferenceResult.data?.notifications ?? {}) },
          privacy: { ...defaultPreferences.privacy, ...(preferenceResult.data?.privacy ?? {}) },
          card_visibility: { ...(preferenceResult.data?.card_visibility ?? {}) },
        } as Preferences;

        if (!mounted) return;
        setProfile({
          username: profileResult.data?.username ?? "",
          display_name: profileResult.data?.display_name ?? "",
          avatar_url: profileResult.data?.avatar_url ?? "",
          deletion_requested_at: profileResult.data?.deletion_requested_at ?? null,
        });
        setPreferences(loadedPreferences);
        setMfaEnabled((factorsResult.data?.all ?? []).some((factor) => factor.status === "verified"));
        applyAppearance(loadedPreferences);
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : "We could not load your settings.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void load();
    return () => { mounted = false; };
  }, [supabase]);

  function updatePreferences(patch: Partial<Preferences>) {
    setPreferences((current) => {
      const next = { ...current, ...patch };
      applyAppearance(next);
      return next;
    });
  }

  async function saveProfile() {
    setSaving(true); setError(""); setMessage("");
    try {
      const username = profile.username.trim().toLowerCase();
      if (username && !/^[a-z0-9_]{3,30}$/.test(username)) throw new Error("Username must be 3–30 characters and use only letters, numbers or underscores.");
      const { error: saveError } = await supabase.from("user_profiles").upsert({
        id: userId,
        username: username || null,
        display_name: profile.display_name.trim() || null,
        avatar_url: profile.avatar_url.trim() || null,
      });
      if (saveError) throw saveError;
      setProfile((current) => ({ ...current, username }));
      setMessage("Profile saved.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save your profile."); }
    finally { setSaving(false); }
  }

  async function savePreferences() {
    setSaving(true); setError(""); setMessage("");
    try {
      const { error: saveError } = await supabase.from("user_preferences").upsert({
        user_id: userId,
        theme: preferences.theme,
        accent_color: preferences.accent_color,
        layout: preferences.layout,
        card_visibility: preferences.card_visibility,
        notifications: preferences.notifications,
        privacy: preferences.privacy,
      });
      if (saveError) throw saveError;
      applyAppearance(preferences);
      setMessage("Preferences saved.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not save your preferences."); }
    finally { setSaving(false); }
  }

  async function changePassword() {
    setBusyAction("password"); setError(""); setMessage("");
    try {
      if (newPassword.length < 8) throw new Error("Use at least 8 characters for your new password.");
      if (newPassword !== confirmPassword) throw new Error("The new passwords do not match.");
      const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });
      if (updateError) throw updateError;
      setNewPassword(""); setConfirmPassword(""); setMessage("Password changed successfully.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not change your password."); }
    finally { setBusyAction(""); }
  }

  async function changeEmail() {
    setBusyAction("email"); setError(""); setMessage("");
    try {
      const clean = newEmail.trim().toLowerCase();
      if (!clean || clean === email.toLowerCase()) throw new Error("Enter a different email address.");
      const { error: updateError } = await supabase.auth.updateUser({ email: clean });
      if (updateError) throw updateError;
      setMessage("A confirmation email has been sent if email confirmation is enabled for your account.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not change your email."); }
    finally { setBusyAction(""); }
  }

  async function signOutOthers() {
    setBusyAction("sessions"); setError(""); setMessage("");
    try {
      const { error: signOutError } = await supabase.auth.signOut({ scope: "others" });
      if (signOutError) throw signOutError;
      setMessage("Other active sessions have been signed out where supported by your authentication provider.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not sign out other sessions."); }
    finally { setBusyAction(""); }
  }

  async function requestDeletion() {
    if (!window.confirm("Request account deletion? This records your request for secure administrator processing. Your account is not deleted immediately.")) return;
    setBusyAction("delete"); setError(""); setMessage("");
    try {
      const { error: deleteError } = await supabase.from("user_profiles").update({ deletion_requested_at: new Date().toISOString() }).eq("id", userId);
      if (deleteError) throw deleteError;
      setProfile((current) => ({ ...current, deletion_requested_at: new Date().toISOString() }));
      setMessage("Account deletion has been requested. An administrator can complete the secure deletion process.");
    } catch (err) { setError(err instanceof Error ? err.message : "Could not record the deletion request."); }
    finally { setBusyAction(""); }
  }

  async function downloadData() {
    setBusyAction("download"); setError("");
    try {
      const { data: authData } = await supabase.auth.getUser();
      downloadJson("verify-before-you-trust-account-data.json", {
        exported_at: new Date().toISOString(),
        account: { id: authData.user?.id, email: authData.user?.email, created_at: authData.user?.created_at },
        profile,
        preferences,
      });
      setMessage("Your available profile and preference data has been downloaded.");
    } finally { setBusyAction(""); }
  }

  if (loading) return <main><section className="section narrow"><div className="result">Loading your Security Hub settings...</div></section></main>;

  return (
    <main>
      <section className="section hero" style={{ minHeight: "auto", paddingTop: "2.5rem", paddingBottom: "1.5rem", display: "block" }}>
        <div className="eyebrow">SECURITY HUB · SETTINGS</div>
        <h1>Settings.</h1>
        <p>Control your profile, appearance, account security, notifications and privacy from one place.</p>
        <div className="actions"><Link className="button" href="/security-hub">← Back to Security Hub</Link></div>
      </section>

      <section className="section narrow settings-stack">
        {(message || error) && <div className="settings-notice" role="status" style={{ borderColor: error ? "#efb4ae" : "#a9d9bc", background: error ? "#fff0ef" : "#edf8f1", color: error ? "#8f241c" : "#17623c" }}>{error || message}</div>}

        <section className="card settings-card" id="profile">
          <div className="settings-title"><UserRound size={21} /><div><div className="eyebrow">PROFILE</div><h2>Profile</h2></div></div>
          <p>Choose the name and public profile details associated with your Security Hub account.</p>
          <div className="settings-grid">
            <label>Username<input value={profile.username} onChange={(e) => setProfile({ ...profile, username: e.target.value })} placeholder="your_username" autoComplete="username" /></label>
            <label>Display name<input value={profile.display_name} onChange={(e) => setProfile({ ...profile, display_name: e.target.value })} placeholder="Your name" /></label>
            <label className="full">Profile picture URL<input value={profile.avatar_url} onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })} placeholder="https://..." inputMode="url" /><small>For now, use a trusted image URL. Direct secure image uploads can be added when the Storage bucket is enabled.</small></label>
            <label>Account email<input value={email} readOnly /></label>
          </div>
          <div className="actions"><button className="button primary" onClick={saveProfile} disabled={saving}>{saving ? "Saving..." : "Save profile"}</button></div>
        </section>

        <section className="card settings-card" id="appearance">
          <div className="settings-title"><Palette size={21} /><div><div className="eyebrow">APPEARANCE</div><h2>Appearance</h2></div></div>
          <p>Personalize how your Security Hub looks. Changes are applied immediately and saved to your account when you choose Save preferences.</p>
          <div className="settings-option-grid">
            <div><strong>Theme</strong><div className="segmented">{(["system", "light", "dark"] as Theme[]).map((theme) => <button key={theme} className={preferences.theme === theme ? "selected" : ""} onClick={() => updatePreferences({ theme })}>{theme === "system" ? "System" : theme === "light" ? <><Sun size={16}/> Light</> : <><Moon size={16}/> Dark</>}</button>)}</div></div>
            <div><strong>Accent color</strong><div className="accent-grid">{accentOptions.map((option) => <button key={option.id} className={preferences.accent_color === option.id ? "selected" : ""} onClick={() => updatePreferences({ accent_color: option.id })}><span style={{ background: option.value }} />{option.label}{preferences.accent_color === option.id && <Check size={15}/>}</button>)}</div></div>
            <div><strong>Layout</strong><div className="segmented"><button className={preferences.layout === "comfortable" ? "selected" : ""} onClick={() => updatePreferences({ layout: "comfortable" })}>Comfortable</button><button className={preferences.layout === "compact" ? "selected" : ""} onClick={() => updatePreferences({ layout: "compact" })}>Compact</button></div></div>
          </div>
          <div className="actions"><button className="button primary" onClick={savePreferences} disabled={saving}>{saving ? "Saving..." : "Save preferences"}</button><button className="button" onClick={() => updatePreferences(defaultPreferences)}>Reset appearance</button></div>
        </section>

        <section className="card settings-card" id="account">
          <div className="settings-title"><KeyRound size={21} /><div><div className="eyebrow">ACCOUNT & PASSWORD</div><h2>Account & Password</h2></div></div>
          <p>Authentication credentials are handled by Supabase Auth and are never stored in your profile table.</p>
          <div className="settings-grid">
            <label>New password<input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="At least 8 characters" autoComplete="new-password" /></label>
            <label>Confirm new password<input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repeat new password" autoComplete="new-password" /></label>
          </div>
          <div className="actions"><button className="button primary" onClick={changePassword} disabled={busyAction === "password"}>{busyAction === "password" ? "Changing..." : "Change password"}</button></div>
          <hr />
          <div className="settings-grid"><label>New email address<input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} autoComplete="email" /></label></div>
          <div className="actions"><button className="button" onClick={changeEmail} disabled={busyAction === "email"}>{busyAction === "email" ? "Updating..." : "Change email"}</button></div>
        </section>

        <section className="card settings-card" id="security">
          <div className="settings-title"><ShieldCheck size={21} /><div><div className="eyebrow">SECURITY</div><h2>Security</h2></div></div>
          <div className="settings-row"><div><strong>Multi-factor authentication</strong><p>{mfaEnabled ? "MFA is enabled for this account." : "MFA is not currently enabled. Add an authenticator app for stronger account protection."}</p></div><span className={mfaEnabled ? "status-good" : "status-warning"}>{mfaEnabled ? "Enabled" : "Not enabled"}</span></div>
          <div className="settings-row"><div><strong>Recovery methods</strong><p>Your account email is the current recovery channel. Never share recovery codes, passwords or OTPs with anyone.</p></div><Mail size={19} aria-hidden="true" /></div>
          <div className="settings-row"><div><strong>Active sessions / devices</strong><p>Use this control to invalidate other sessions. The current session remains active.</p></div><Smartphone size={19} aria-hidden="true" /></div>
          <div className="actions"><button className="button" onClick={signOutOthers} disabled={busyAction === "sessions"}>{busyAction === "sessions" ? "Signing out..." : "Sign out other sessions"}</button></div>
          <p className="settings-note"><LockKeyhole size={16}/> Security activity and a full MFA enrollment flow should be added next through a dedicated security endpoint so sensitive factor operations are handled explicitly.</p>
        </section>

        <section className="card settings-card" id="notifications">
          <div className="settings-title"><Bell size={21} /><div><div className="eyebrow">NOTIFICATIONS</div><h2>Notifications</h2></div></div>
          {([ ["security_alerts", "Security alerts", "Important warnings and security-related notifications."], ["login_alerts", "Login alerts", "Alerts about new sign-ins and authentication events."], ["assessment_notifications", "Assessment notifications", "Reminders and updates related to Security Health Checks."], ["consultation_notifications", "Consultation notifications", "Updates about consultation requests and responses."] ] as const).map(([key, title, description]) => <label className="settings-row toggle-row" key={key}><div><strong>{title}</strong><p>{description}</p></div><input type="checkbox" checked={preferences.notifications[key]} onChange={(e) => updatePreferences({ notifications: { ...preferences.notifications, [key]: e.target.checked } })} /></label>)}
          <div className="actions"><button className="button primary" onClick={savePreferences} disabled={saving}>{saving ? "Saving..." : "Save notification settings"}</button></div>
        </section>

        <section className="card settings-card" id="privacy">
          <div className="settings-title"><LockKeyhole size={21} /><div><div className="eyebrow">PRIVACY & DATA</div><h2>Privacy & Data</h2></div></div>
          <label className="settings-row toggle-row"><div><strong>Personalization</strong><p>Allow the Security Hub to use your saved preferences to personalize your experience.</p></div><input type="checkbox" checked={preferences.privacy.personalization} onChange={(e) => updatePreferences({ privacy: { ...preferences.privacy, personalization: e.target.checked } })} /></label>
          <label className="settings-row toggle-row"><div><strong>Analytics</strong><p>Control optional product analytics preferences stored in your account.</p></div><input type="checkbox" checked={preferences.privacy.analytics} onChange={(e) => updatePreferences({ privacy: { ...preferences.privacy, analytics: e.target.checked } })} /></label>
          <div className="actions"><button className="button primary" onClick={savePreferences} disabled={saving}>{saving ? "Saving..." : "Save privacy preferences"}</button><button className="button" onClick={downloadData} disabled={busyAction === "download"}>{busyAction === "download" ? "Preparing..." : <><Download size={17}/> Download my data</>}</button></div>
          <hr />
          <div className="danger-zone"><div><strong>Delete account</strong><p>Request secure account deletion. This records a deletion request; it does not immediately delete your authentication account from the browser.</p>{profile.deletion_requested_at && <small>Deletion requested on {new Date(profile.deletion_requested_at).toLocaleString("en-NG")}.</small>}</div><button className="button" onClick={requestDeletion} disabled={busyAction === "delete" || Boolean(profile.deletion_requested_at)}><Trash2 size={17}/>{profile.deletion_requested_at ? "Deletion requested" : "Request deletion"}</button></div>
        </section>

        <section className="settings-footer"><LogOut size={17}/><span>When you are finished, use the main account sign-out control to end this session.</span></section>
        <p style={{ textAlign: "center", fontWeight: 800, marginTop: "1rem" }}>VERIFY BEFORE YOU TRUST.</p>
      </section>

      <style>{`
        .settings-stack { display: grid; gap: 1rem; }
        .settings-card { scroll-margin-top: 90px; }
        .settings-title { display:flex; align-items:center; gap:.7rem; color:var(--blue2); }
        .settings-title h2 { margin:.1rem 0 0; }
        .settings-notice { padding:.85rem 1rem; border:1px solid; border-radius:.7rem; font-weight:700; }
        .settings-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1rem; margin-top:1rem; }
        .settings-grid label { display:grid; gap:.35rem; font-weight:750; }
        .settings-grid .full { grid-column:1/-1; }
        .settings-grid input { width:100%; border:1px solid #cbd7de; border-radius:.6rem; padding:.75rem .8rem; background:#fff; color:#17212b; }
        .settings-grid input:focus { outline:3px solid rgba(18,97,141,.12); border-color:#12618d; }
        .settings-grid small { color:var(--muted); font-weight:500; }
        .settings-option-grid { display:grid; gap:1.15rem; margin-top:1rem; }
        .segmented { display:flex; gap:.4rem; flex-wrap:wrap; margin-top:.55rem; }
        .segmented button,.accent-grid button { border:1px solid #d0dbe1; background:#fff; border-radius:.55rem; padding:.65rem .8rem; display:inline-flex; align-items:center; gap:.4rem; font-weight:750; color:#29414f; }
        .segmented button.selected,.accent-grid button.selected { border-color:var(--user-accent,#0b4f71); box-shadow:0 0 0 2px color-mix(in srgb,var(--user-accent,#0b4f71) 12%,transparent); color:var(--user-accent,#0b4f71); }
        .accent-grid { display:flex; gap:.5rem; flex-wrap:wrap; margin-top:.55rem; }
        .accent-grid span { width:1rem; height:1rem; border-radius:50%; display:inline-block; }
        .settings-row { display:flex; justify-content:space-between; align-items:center; gap:1rem; padding:1rem 0; border-bottom:1px solid #edf1f3; }
        .settings-row:last-of-type { border-bottom:0; }
        .settings-row p { margin:.25rem 0 0; color:var(--muted); }
        .toggle-row input { width:2.7rem; height:1.5rem; accent-color:var(--user-accent,#0b4f71); flex-shrink:0; }
        .status-good,.status-warning { padding:.35rem .6rem; border-radius:999px; font-size:.78rem; font-weight:800; white-space:nowrap; }
        .status-good { color:#17623c; background:#edf8f1; border:1px solid #a9d9bc; }
        .status-warning { color:#8a5b00; background:#fff7e6; border:1px solid #ead39a; }
        .settings-note { display:flex; gap:.5rem; align-items:flex-start; padding:.8rem; border-radius:.55rem; background:#f7fafb; color:var(--muted); }
        .danger-zone { display:flex; justify-content:space-between; gap:1rem; align-items:center; padding:1rem; border:1px solid #efb4ae; border-radius:.7rem; background:#fff7f6; }
        .danger-zone p { margin:.3rem 0; color:#6e3b36; }
        .danger-zone small { color:#8f241c; font-weight:700; }
        .settings-footer { display:flex; gap:.5rem; align-items:center; justify-content:center; color:var(--muted); font-size:.9rem; text-align:center; }
        hr { border:0; border-top:1px solid #e1e8ec; margin:1.25rem 0; }
        @media(max-width:700px){ .settings-grid{grid-template-columns:1fr}.settings-grid .full{grid-column:auto}.danger-zone{align-items:flex-start;flex-direction:column}.settings-row{align-items:flex-start} }
        [data-theme="dark"] body { background:#111a20; color:#edf2f4; }
        [data-theme="dark"] .card,[data-theme="dark"] .settings-grid input,[data-theme="dark"] .segmented button,[data-theme="dark"] .accent-grid button { background:#18242c; color:#edf2f4; border-color:#30424c; }
        [data-theme="dark"] .settings-row,[data-theme="dark"] hr { border-color:#2a3a43; }
        [data-theme="dark"] .settings-note { background:#1b2a32; }
        [data-theme="dark"] .danger-zone { background:#2a1c1b; }
        [data-theme="dark"] .settings-grid small,[data-theme="dark"] .settings-row p { color:#aebdc5; }
      `}</style>
    </main>
  );
}
