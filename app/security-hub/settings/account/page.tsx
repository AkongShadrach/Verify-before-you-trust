"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bell, Check, Download, KeyRound, LockKeyhole, LogOut, Mail, Moon, Palette, ShieldCheck, Smartphone, Sun, Trash2, UserRound } from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Theme = "light" | "dark" | "system";
type Accent = "blue" | "gold" | "green" | "purple" | "red";
type Layout = "comfortable" | "compact";

type Preferences = {
  theme: Theme;
  accent_color: Accent;
  layout: Layout;
  card_visibility: Record<string, boolean>;
  notifications: Record<string, boolean>;
  privacy: Record<string, boolean>;
};

const defaults: Preferences = {
  theme: "system",
  accent_color: "blue",
  layout: "comfortable",
  card_visibility: {},
  notifications: { security_alerts: true, login_alerts: true, assessment_notifications: true, consultation_notifications: true },
  privacy: { personalization: true, analytics: true },
};

const accents: Record<Accent, string> = { blue: "#0b4f71", gold: "#b87900", green: "#177245", purple: "#6b4aa1", red: "#a93535" };

function applyAppearance(p: Preferences) {
  const root = document.documentElement;
  const dark = p.theme === "dark" || (p.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = dark ? "dark" : "light";
  root.dataset.layout = p.layout;
  root.style.setProperty("--user-accent", accents[p.accent_color] ?? accents.blue);
  root.style.setProperty("--blue2", accents[p.accent_color] ?? accents.blue);
  localStorage.setItem("vbt-appearance", JSON.stringify(p));
}

function downloadData(data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "verify-before-you-trust-account-data.json"; a.click(); URL.revokeObjectURL(url);
}

export default function SecurityHubSettingsAccount() {
  const supabase = useMemo(() => createClient(), []);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [deletionRequested, setDeletionRequested] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<Preferences>(defaults);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const { data: auth, error: authError } = await supabase.auth.getUser();
        if (authError || !auth.user) { window.location.href = "/login?next=/security-hub/settings"; return; }
        const [profileResult, factorResult] = await Promise.all([
          supabase.from("profiles").select("display_name, username, avatar_url, deletion_requested_at, preferences").eq("id", auth.user.id).maybeSingle(),
          supabase.auth.mfa.listFactors(),
        ]);
        if (profileResult.error) throw profileResult.error;
        if (factorResult.error) throw factorResult.error;
        const stored = (profileResult.data?.preferences ?? {}) as Partial<Preferences>;
        const loaded: Preferences = {
          ...defaults, ...stored,
          notifications: { ...defaults.notifications, ...(stored.notifications ?? {}) },
          privacy: { ...defaults.privacy, ...(stored.privacy ?? {}) },
          card_visibility: { ...(stored.card_visibility ?? {}) },
        };
        if (!mounted) return;
        setUserId(auth.user.id); setEmail(auth.user.email ?? ""); setNewEmail(auth.user.email ?? "");
        setDisplayName(profileResult.data?.display_name ?? ""); setUsername(profileResult.data?.username ?? ""); setAvatarUrl(profileResult.data?.avatar_url ?? ""); setDeletionRequested(profileResult.data?.deletion_requested_at ?? null);
        setPreferences(loaded); setMfaEnabled((factorResult.data?.all ?? []).some((factor) => factor.status === "verified")); applyAppearance(loaded);
      } catch (e) { if (mounted) setError(e instanceof Error ? e.message : "Could not load settings."); }
      finally { if (mounted) setLoading(false); }
    }
    void load(); return () => { mounted = false; };
  }, [supabase]);

  function patchPreferences(patch: Partial<Preferences>) { const next = { ...preferences, ...patch }; setPreferences(next); applyAppearance(next); }

  async function saveProfile() {
    setBusy("profile"); setError(""); setMessage("");
    try {
      const clean = username.trim().toLowerCase();
      if (clean && !/^[a-z0-9_]{3,30}$/.test(clean)) throw new Error("Username must be 3–30 characters using letters, numbers or underscores.");
      const { error: e } = await supabase.from("profiles").update({ display_name: displayName.trim() || null, username: clean || null, avatar_url: avatarUrl.trim() || null }).eq("id", userId);
      if (e) throw e; setUsername(clean); setMessage("Profile saved.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save profile."); } finally { setBusy(""); }
  }

  async function savePreferences() {
    setBusy("preferences"); setError(""); setMessage("");
    try {
      const { error: e } = await supabase.from("profiles").update({ preferences }).eq("id", userId);
      if (e) throw e; applyAppearance(preferences); setMessage("Preferences saved.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save preferences."); } finally { setBusy(""); }
  }

  async function changePassword() {
    setBusy("password"); setError(""); setMessage("");
    try { if (newPassword.length < 8) throw new Error("Use at least 8 characters."); if (newPassword !== confirmPassword) throw new Error("The new passwords do not match."); const { error: e } = await supabase.auth.updateUser({ password: newPassword }); if (e) throw e; setNewPassword(""); setConfirmPassword(""); setMessage("Password changed successfully."); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not change password."); } finally { setBusy(""); }
  }

  async function changeEmail() {
    setBusy("email"); setError(""); setMessage("");
    try { const clean = newEmail.trim().toLowerCase(); if (!clean || clean === email.toLowerCase()) throw new Error("Enter a different email address."); const { error: e } = await supabase.auth.updateUser({ email: clean }); if (e) throw e; setMessage("Email change requested. Follow the confirmation instructions sent by your authentication provider."); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not change email."); } finally { setBusy(""); }
  }

  async function signOutOthers() {
    setBusy("sessions"); setError(""); setMessage("");
    try { const { error: e } = await supabase.auth.signOut({ scope: "others" }); if (e) throw e; setMessage("Other sessions have been signed out where supported."); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not sign out other sessions."); } finally { setBusy(""); }
  }

  async function requestDeletion() {
    if (!window.confirm("Request account deletion? This records the request for secure processing; it does not immediately delete the Auth account.")) return;
    setBusy("delete"); setError(""); setMessage("");
    try { const stamp = new Date().toISOString(); const { error: e } = await supabase.from("profiles").update({ deletion_requested_at: stamp }).eq("id", userId); if (e) throw e; setDeletionRequested(stamp); setMessage("Account deletion request recorded for secure processing."); }
    catch (e) { setError(e instanceof Error ? e.message : "Could not record deletion request."); } finally { setBusy(""); }
  }

  async function exportData() {
    setBusy("download"); setError(""); setMessage("");
    try { const { data: auth } = await supabase.auth.getUser(); downloadData({ exported_at: new Date().toISOString(), account: { id: auth.user?.id, email: auth.user?.email, created_at: auth.user?.created_at }, profile: { display_name: displayName, username, avatar_url: avatarUrl, deletion_requested_at: deletionRequested }, preferences }); setMessage("Your available account data has been downloaded."); }
    finally { setBusy(""); }
  }

  if (loading) return <main><section className="section narrow"><div className="result">Loading your Security Hub settings...</div></section></main>;

  const notificationItems = [["security_alerts","Security alerts","Important security warnings and notifications."],["login_alerts","Login alerts","New sign-in and authentication event alerts."],["assessment_notifications","Assessment notifications","Security Health Check reminders and updates."],["consultation_notifications","Consultation notifications","Updates about consultation requests and responses."]] as const;

  return <main>
    <section className="section hero" style={{ minHeight:"auto", paddingTop:"2.5rem", paddingBottom:"1.25rem", display:"block" }}><div className="eyebrow">SECURITY HUB · SETTINGS</div><h1>Settings.</h1><p>Manage your profile, appearance, account, security, notifications and privacy from one place.</p><div className="actions"><Link className="button" href="/security-hub">← Back to Security Hub</Link></div></section>
    <section className="section narrow settings-stack">
      {(message || error) && <div className="settings-notice" style={{ borderColor:error?"#efb4ae":"#a9d9bc", background:error?"#fff0ef":"#edf8f1", color:error?"#8f241c":"#17623c" }}>{error || message}</div>}

      <section className="card settings-card" id="profile"><div className="settings-title"><UserRound size={21}/><div><div className="eyebrow">PROFILE</div><h2>Profile</h2></div></div><p>Choose the profile details associated with your Security Hub account.</p><div className="settings-grid"><label>Username<input value={username} onChange={e=>setUsername(e.target.value)} placeholder="your_username"/></label><label>Display name<input value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="Your name"/></label><label className="full">Profile picture URL<input value={avatarUrl} onChange={e=>setAvatarUrl(e.target.value)} placeholder="https://..."/><small>Direct secure image uploads can be added when a Storage bucket is enabled.</small></label><label>Account email<input value={email} readOnly/></label></div><div className="actions"><button className="button primary" onClick={saveProfile} disabled={busy==="profile"}>{busy==="profile"?"Saving...":"Save profile"}</button></div></section>

      <section className="card settings-card" id="appearance"><div className="settings-title"><Palette size={21}/><div><div className="eyebrow">APPEARANCE</div><h2>Appearance</h2></div></div><p>Changes apply immediately and are stored in your account when saved.</p><strong>Theme</strong><div className="segmented">{(["system","light","dark"] as Theme[]).map(t=><button key={t} className={preferences.theme===t?"selected":""} onClick={()=>patchPreferences({theme:t})}>{t==="system"?"System":t==="light"?<><Sun size={16}/> Light</>:<><Moon size={16}/> Dark</>}</button>)}</div><strong style={{display:"block",marginTop:"1rem"}}>Accent color</strong><div className="accent-grid">{(Object.keys(accents) as Accent[]).map(a=><button key={a} className={preferences.accent_color===a?"selected":""} onClick={()=>patchPreferences({accent_color:a})}><span style={{background:accents[a]}}/>{a[0].toUpperCase()+a.slice(1)}{preferences.accent_color===a&&<Check size={15}/>}</button>)}</div><strong style={{display:"block",marginTop:"1rem"}}>Layout</strong><div className="segmented"><button className={preferences.layout==="comfortable"?"selected":""} onClick={()=>patchPreferences({layout:"comfortable"})}>Comfortable</button><button className={preferences.layout==="compact"?"selected":""} onClick={()=>patchPreferences({layout:"compact"})}>Compact</button></div><div className="actions"><button className="button primary" onClick={savePreferences} disabled={busy==="preferences"}>{busy==="preferences"?"Saving...":"Save preferences"}</button><button className="button" onClick={()=>patchPreferences(defaults)}>Reset appearance</button></div></section>

      <section className="card settings-card" id="account"><div className="settings-title"><KeyRound size={21}/><div><div className="eyebrow">ACCOUNT & PASSWORD</div><h2>Account & Password</h2></div></div><p>Password and email credentials are handled by Supabase Auth, not your profile data.</p><div className="settings-grid"><label>New password<input type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} placeholder="At least 8 characters" autoComplete="new-password"/></label><label>Confirm new password<input type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} placeholder="Repeat new password" autoComplete="new-password"/></label></div><div className="actions"><button className="button primary" onClick={changePassword} disabled={busy==="password"}>{busy==="password"?"Changing...":"Change password"}</button></div><hr/><label className="single-label">New email address<input type="email" value={newEmail} onChange={e=>setNewEmail(e.target.value)} autoComplete="email"/></label><div className="actions"><button className="button" onClick={changeEmail} disabled={busy==="email"}>{busy==="email"?"Updating...":"Change email"}</button></div></section>

      <section className="card settings-card" id="security"><div className="settings-title"><ShieldCheck size={21}/><div><div className="eyebrow">SECURITY</div><h2>Security</h2></div></div><div className="settings-row"><div><strong>Multi-factor authentication</strong><p>{mfaEnabled?"MFA is enabled for this account.":"MFA is not enabled. An authenticator-app enrollment flow will be added as the next security step."}</p></div><span className={mfaEnabled?"status-good":"status-warning"}>{mfaEnabled?"Enabled":"Not enabled"}</span></div><div className="settings-row"><div><strong>Recovery methods</strong><p>Your account email is the current recovery channel. Never share OTPs, passwords or recovery codes.</p></div><Mail size={19}/></div><div className="settings-row"><div><strong>Active sessions / devices</strong><p>Invalidate other sessions while keeping this session active.</p></div><Smartphone size={19}/></div><div className="actions"><button className="button" onClick={signOutOthers} disabled={busy==="sessions"}>{busy==="sessions"?"Signing out...":"Sign out other sessions"}</button></div><p className="settings-note"><LockKeyhole size={16}/> Full security activity and MFA enrollment should be implemented through explicit server-side security operations rather than exposing sensitive factor management in a general profile update.</p></section>

      <section className="card settings-card" id="notifications"><div className="settings-title"><Bell size={21}/><div><div className="eyebrow">NOTIFICATIONS</div><h2>Notifications</h2></div></div>{notificationItems.map(([key,title,description])=><label className="settings-row toggle-row" key={key}><div><strong>{title}</strong><p>{description}</p></div><input type="checkbox" checked={Boolean(preferences.notifications[key])} onChange={e=>patchPreferences({notifications:{...preferences.notifications,[key]:e.target.checked}})}/></label>)}<div className="actions"><button className="button primary" onClick={savePreferences} disabled={busy==="preferences"}>{busy==="preferences"?"Saving...":"Save notification settings"}</button></div></section>

      <section className="card settings-card" id="privacy"><div className="settings-title"><LockKeyhole size={21}/><div><div className="eyebrow">PRIVACY & DATA</div><h2>Privacy & Data</h2></div></div><label className="settings-row toggle-row"><div><strong>Personalization</strong><p>Use your saved preferences to personalize the Security Hub.</p></div><input type="checkbox" checked={Boolean(preferences.privacy.personalization)} onChange={e=>patchPreferences({privacy:{...preferences.privacy,personalization:e.target.checked}})}/></label><label className="settings-row toggle-row"><div><strong>Analytics</strong><p>Control your optional account analytics preference.</p></div><input type="checkbox" checked={Boolean(preferences.privacy.analytics)} onChange={e=>patchPreferences({privacy:{...preferences.privacy,analytics:e.target.checked}})}/></label><div className="actions"><button className="button primary" onClick={savePreferences} disabled={busy==="preferences"}>{busy==="preferences"?"Saving...":"Save privacy preferences"}</button><button className="button" onClick={exportData} disabled={busy==="download"}>{busy==="download"?"Preparing...":<><Download size={17}/> Download my data</>}</button></div><hr/><div className="danger-zone"><div><strong>Delete account</strong><p>Request secure account deletion. This records a request for administrator processing; it does not immediately remove the Auth account.</p>{deletionRequested&&<small>Deletion requested on {new Date(deletionRequested).toLocaleString("en-NG")}.</small>}</div><button className="button" onClick={requestDeletion} disabled={busy==="delete"||Boolean(deletionRequested)}><Trash2 size={17}/>{deletionRequested?"Deletion requested":"Request deletion"}</button></div></section>

      <div className="settings-footer"><LogOut size={17}/><span>Use the account sign-out control when you are finished.</span></div><p style={{textAlign:"center",fontWeight:800}}>VERIFY BEFORE YOU TRUST.</p>
    </section>
    <style>{`.settings-stack{display:grid;gap:1rem}.settings-card{scroll-margin-top:90px}.settings-title{display:flex;align-items:center;gap:.7rem;color:var(--blue2)}.settings-title h2{margin:.1rem 0 0}.settings-notice{padding:.85rem 1rem;border:1px solid;border-radius:.7rem;font-weight:700}.settings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:1rem}.settings-grid label,.single-label{display:grid;gap:.35rem;font-weight:750}.settings-grid .full{grid-column:1/-1}.settings-grid input,.single-label input{width:100%;border:1px solid #cbd7de;border-radius:.6rem;padding:.75rem .8rem;background:#fff;color:#17212b}.settings-grid small{color:var(--muted);font-weight:500}.segmented,.accent-grid{display:flex;gap:.45rem;flex-wrap:wrap;margin-top:.55rem}.segmented button,.accent-grid button{border:1px solid #d0dbe1;background:#fff;border-radius:.55rem;padding:.65rem .8rem;display:inline-flex;align-items:center;gap:.4rem;font-weight:750;color:#29414f}.segmented button.selected,.accent-grid button.selected{border-color:var(--user-accent,#0b4f71);color:var(--user-accent,#0b4f71);box-shadow:0 0 0 2px color-mix(in srgb,var(--user-accent,#0b4f71) 12%,transparent)}.accent-grid span{width:1rem;height:1rem;border-radius:50%;display:inline-block}.settings-row{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1rem 0;border-bottom:1px solid #edf1f3}.settings-row p{margin:.25rem 0 0;color:var(--muted)}.toggle-row input{width:2.7rem;height:1.5rem;accent-color:var(--user-accent,#0b4f71);flex-shrink:0}.status-good,.status-warning{padding:.35rem .6rem;border-radius:999px;font-size:.78rem;font-weight:800;white-space:nowrap}.status-good{color:#17623c;background:#edf8f1;border:1px solid #a9d9bc}.status-warning{color:#8a5b00;background:#fff7e6;border:1px solid #ead39a}.settings-note{display:flex;gap:.5rem;align-items:flex-start;padding:.8rem;border-radius:.55rem;background:#f7fafb;color:var(--muted)}.danger-zone{display:flex;justify-content:space-between;gap:1rem;align-items:center;padding:1rem;border:1px solid #efb4ae;border-radius:.7rem;background:#fff7f6}.danger-zone p{margin:.3rem 0;color:#6e3b36}.danger-zone small{color:#8f241c;font-weight:700}.settings-footer{display:flex;gap:.5rem;align-items:center;justify-content:center;color:var(--muted);font-size:.9rem;text-align:center}hr{border:0;border-top:1px solid #e1e8ec;margin:1.25rem 0}@media(max-width:700px){.settings-grid{grid-template-columns:1fr}.settings-grid .full{grid-column:auto}.danger-zone{align-items:flex-start;flex-direction:column}.settings-row{align-items:flex-start}}[data-theme="dark"] body{background:#111a20;color:#edf2f4}[data-theme="dark"] .card,[data-theme="dark"] .settings-grid input,[data-theme="dark"] .single-label input,[data-theme="dark"] .segmented button,[data-theme="dark"] .accent-grid button{background:#18242c;color:#edf2f4;border-color:#30424c}[data-theme="dark"] .settings-row,[data-theme="dark"] hr{border-color:#2a3a43}[data-theme="dark"] .settings-note{background:#1b2a32}[data-theme="dark"] .danger-zone{background:#2a1c1b}[data-theme="dark"] .settings-grid small,[data-theme="dark"] .settings-row p{color:#aebdc5}`}</style>
  </main>;
}
