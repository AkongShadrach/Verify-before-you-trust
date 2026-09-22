"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bell, Check, Download, KeyRound, LockKeyhole, Mail, Moon, Palette, ShieldCheck, Smartphone, Sun, Trash2, UserRound } from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Theme =
  | "light"
  | "dark"
  | "system"
  | "midnight"
  | "slate"
  | "warm"
  | "highContrast";

type Accent =
  | "blue"
  | "gold"
  | "green"
  | "purple"
  | "red"
  | "teal"
  | "orange"
  | "indigo"
  | "cyan"
  | "rose";

type Layout = "comfortable" | "compact";
type Preferences = { theme: Theme; accent_color: Accent; layout: Layout; card_visibility: Record<string, boolean>; notifications: Record<string, boolean>; privacy: Record<string, boolean> };

const defaults: Preferences = { theme: "system", accent_color: "blue", layout: "comfortable", card_visibility: {}, notifications: { security_alerts: true, login_alerts: true, assessment_notifications: true, consultation_notifications: true }, privacy: { personalization: true, analytics: true } };
const accents: Record<Accent, string> = {
  blue: "#0b4f71",
  gold: "#b87900",
  green: "#177245",
  purple: "#6b4aa1",
  red: "#a93535",
  teal: "#087f8c",
  orange: "#c65d00",
  indigo: "#4f46a5",
  cyan: "#087ea4",
  rose: "#b43b68",
};

function applyAppearance(p: Preferences) {
  const root = document.documentElement;

  let selectedTheme = p.theme;

  if (selectedTheme === "system") {
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    selectedTheme = systemDark ? "dark" : "light";
  }

  const themeStyles: Record<
    string,
    {
      background: string;
      surface: string;
      surfaceAlt: string;
      text: string;
      muted: string;
      border: string;
      input: string;
      hover: string;
      shadow: string;
    }
  > = {
    light: {
      background: "#f5f7fa",
      surface: "#ffffff",
      surfaceAlt: "#f8fafc",
      text: "#17212b",
      muted: "#64727d",
      border: "#d9e2e8",
      input: "#ffffff",
      hover: "#f1f6f9",
      shadow: "0 12px 30px rgba(11, 61, 92, 0.07)",
    },

    dark: {
      background: "#111a20",
      surface: "#18242c",
      surfaceAlt: "#1d2b34",
      text: "#edf2f4",
      muted: "#aebdc5",
      border: "#344650",
      input: "#18242c",
      hover: "#22343e",
      shadow: "0 12px 30px rgba(0, 0, 0, 0.28)",
    },

    midnight: {
      background: "#070d16",
      surface: "#0d1622",
      surfaceAlt: "#121e2d",
      text: "#eef5ff",
      muted: "#9eafc2",
      border: "#26384b",
      input: "#0d1622",
      hover: "#172638",
      shadow: "0 16px 40px rgba(0, 0, 0, 0.42)",
    },

    slate: {
      background: "#1b2229",
      surface: "#252e37",
      surfaceAlt: "#303b45",
      text: "#eef2f5",
      muted: "#b2bcc4",
      border: "#46535e",
      input: "#252e37",
      hover: "#35424d",
      shadow: "0 14px 35px rgba(0, 0, 0, 0.30)",
    },

    warm: {
      background: "#f5f0e7",
      surface: "#fffaf1",
      surfaceAlt: "#f8f1e4",
      text: "#302a23",
      muted: "#756b60",
      border: "#ddd1bf",
      input: "#fffdf8",
      hover: "#f1e7d7",
      shadow: "0 12px 30px rgba(86, 66, 38, 0.08)",
    },

    highContrast: {
      background: "#000000",
      surface: "#ffffff",
      surfaceAlt: "#eeeeee",
      text: "#000000",
      muted: "#222222",
      border: "#000000",
      input: "#ffffff",
      hover: "#e5e5e5",
      shadow: "0 0 0 2px #000000",
    },
  };

  const selectedStyles =
    themeStyles[selectedTheme] ?? themeStyles.light;

  /*
   * Tell CSS which theme is active.
   */
  root.dataset.theme = selectedTheme;
  root.dataset.resolvedTheme = selectedTheme;

  /*
   * Tell CSS whether the active theme is light or dark.
   */
  const darkThemes = [
    "dark",
    "midnight",
    "slate",
    "highContrast",
  ];

  root.dataset.themeMode = darkThemes.includes(selectedTheme)
    ? "dark"
    : "light";

  /*
   * Apply the actual theme colours.
   */
  root.style.setProperty(
    "--theme-background",
    selectedStyles.background
  );

  root.style.setProperty(
    "--theme-surface",
    selectedStyles.surface
  );

  root.style.setProperty(
    "--theme-surface-alt",
    selectedStyles.surfaceAlt
  );

  root.style.setProperty(
    "--theme-text",
    selectedStyles.text
  );

  root.style.setProperty(
    "--theme-muted",
    selectedStyles.muted
  );

  root.style.setProperty(
    "--theme-border",
    selectedStyles.border
  );

  root.style.setProperty(
    "--theme-input",
    selectedStyles.input
  );

  root.style.setProperty(
    "--theme-hover",
    selectedStyles.hover
  );

  root.style.setProperty(
    "--theme-shadow",
    selectedStyles.shadow
  );

  /*
   * Apply accent colour.
   */
  const accent =
    accents[p.accent_color] ?? accents.blue;

  root.style.setProperty("--user-accent", accent);
  root.style.setProperty("--blue2", accent);
  root.style.setProperty("--accent", accent);

  /*
   * Apply layout.
   */
  root.dataset.layout = p.layout || "comfortable";

  /*
   * Save locally.
   */
  localStorage.setItem(
    "vbt-appearance",
    JSON.stringify(p)
  );
}
function downloadData(data: unknown) { const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "verify-before-you-trust-account-data.json"; a.click(); URL.revokeObjectURL(url); }

export default function SecurityHubSettingsAccount() {
  const supabase = useMemo(() => createClient(), []); const fileRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(true), [userId, setUserId] = useState(""), [email, setEmail] = useState(""), [displayName, setDisplayName] = useState(""), [username, setUsername] = useState(""), [avatarUrl, setAvatarUrl] = useState(""), [deletionRequested, setDeletionRequested] = useState<string | null>(null);
  const [preferences, setPreferences] = useState<Preferences>(defaults), [currentPassword, setCurrentPassword] = useState(""), [newPassword, setNewPassword] = useState(""), [confirmPassword, setConfirmPassword] = useState(""), [newEmail, setNewEmail] = useState(""), [mfaEnabled, setMfaEnabled] = useState(false), [message, setMessage] = useState(""), [error, setError] = useState(""), [noticeSection, setNoticeSection] = useState(""), [mfaCode, setMfaCode] = useState(""), [mfaChallengeId, setMfaChallengeId] = useState(""), [mfaFactorId, setMfaFactorId] = useState(""), [mfaPendingAction, setMfaPendingAction] = useState<"password" | "email" | null>(null), [busy, setBusy] = useState("");
  useEffect(() => { let mounted = true; async function load() { try { const { data: auth, error: authError } = await supabase.auth.getUser(); if (authError || !auth.user) { window.location.href = "/login?next=/security-hub/settings"; return; } const { data: profile, error: profileError } = await supabase.from("profiles").select("display_name, username, avatar_url, deletion_requested_at, preferences").eq("id", auth.user.id).maybeSingle(); if (profileError) throw profileError; let factors: Awaited<ReturnType<typeof supabase.auth.mfa.listFactors>>["data"] = null; try { factors = (await supabase.auth.mfa.listFactors()).data; } catch { /* MFA status must not block settings. */ } const stored = (profile?.preferences ?? {}) as Partial<Preferences>; const loaded: Preferences = { ...defaults, ...stored, notifications: { ...defaults.notifications, ...(stored.notifications ?? {}) }, privacy: { ...defaults.privacy, ...(stored.privacy ?? {}) }, card_visibility: { ...(stored.card_visibility ?? {}) } }; if (!mounted) return; setUserId(auth.user.id); setEmail(auth.user.email ?? ""); setNewEmail(auth.user.email ?? ""); setDisplayName(profile?.display_name ?? ""); setUsername(profile?.username ?? ""); setAvatarUrl(profile?.avatar_url ?? ""); setDeletionRequested(profile?.deletion_requested_at ?? null); setPreferences(loaded); setMfaEnabled((factors?.all ?? []).some((factor) => factor.status === "verified")); applyAppearance(loaded); } catch (e) { if (mounted) setError(e instanceof Error ? e.message : "Could not load settings."); } finally { if (mounted) setLoading(false); } } void load(); return () => { mounted = false; }; }, [supabase]);
  function patchPreferences(patch: Partial<Preferences>) { const next = { ...preferences, ...patch }; setPreferences(next); applyAppearance(next); }
  function clearFeedback() { setError(""); setMessage(""); }
  function startFeedback(section: string) { setNoticeSection(section); clearFeedback(); }
  function renderNotice(section: string) {
    if (noticeSection !== section || (!message && !error)) return null;
    return <div className="settings-notice" role="status" style={{ borderColor:error?"#efb4ae":"#a9d9bc", background:error?"#fff0ef":"#edf8f1", color:error?"#8f241c":"#17623c", marginTop:"1rem" }}>{error || message}</div>;
  }
  async function beginAal2StepUp(action: "password" | "email") {
    // Sensitive account changes must always trigger a fresh MFA challenge
    // when a verified MFA factor exists. Do not treat an existing AAL2
    // session as sufficient because the user is explicitly authorizing a
    // password/email change right now.
    const { data: factors, error: factorError } = await supabase.auth.mfa.listFactors();
    if (factorError) throw factorError;
    const factor = [...(factors?.totp ?? []), ...(factors?.phone ?? [])].find((item) => item.status === "verified");
    if (!factor) throw new Error("MFA is enabled, but no verified MFA method is available for this account.");
    const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: factor.id });
    if (challengeError) throw challengeError;
    setMfaFactorId(factor.id);
    setMfaChallengeId(challenge.id);
    setMfaCode("");
    setMfaPendingAction(action);
    setError("");
    setMessage("");
    return false;
  }
  async function verifyAal2AndContinue() {
    if (!mfaPendingAction || !mfaFactorId || !mfaChallengeId) return;
    setBusy("mfa-step-up");
    setError("");
    setMessage("");
    try {
      if (!/^\d{6}$/.test(mfaCode)) throw new Error("Enter the 6-digit MFA verification code.");
      const { error: verifyError } = await supabase.auth.mfa.verify({ factorId: mfaFactorId, challengeId: mfaChallengeId, code: mfaCode });
      if (verifyError) throw verifyError;
      const action = mfaPendingAction;
      setMfaPendingAction(null);
      setMfaCode("");
      setMfaChallengeId("");
      setMfaFactorId("");
      if (action === "password") await changePassword(true);
      else await changeEmail(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "MFA verification failed.");
    } finally {
      setBusy("");
    }
  }
  async function saveProfile() { setBusy("profile"); startFeedback("profile"); try { const clean = username.trim().toLowerCase(); if (clean && !/^[a-z0-9_]{3,30}$/.test(clean)) throw new Error("Username must be 3–30 characters using letters, numbers or underscores."); const { error: e } = await supabase.from("profiles").update({ display_name: displayName.trim() || null, username: clean || null, avatar_url: avatarUrl.trim() || null }).eq("id", userId); if (e) throw e; setUsername(clean); setMessage("Profile saved."); window.dispatchEvent(new Event("vbt-profile-changed")); } catch (e) { setError(e instanceof Error ? e.message : "Could not save profile."); } finally { setBusy(""); } }
  async function uploadAvatar(file: File) { setBusy("avatar"); startFeedback("profile"); try { if (!["image/png","image/jpeg","image/webp"].includes(file.type)) throw new Error("Choose a PNG, JPG or WebP image."); if (file.size > 2 * 1024 * 1024) throw new Error("Profile pictures must be 2 MB or smaller."); const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg"; const path = `${userId}/avatar-${crypto.randomUUID()}.${ext}`; const { error: uploadError } = await supabase.storage.from("avatars").upload(path, file, { upsert: false, cacheControl: "3600", contentType: file.type }); if (uploadError) throw uploadError; const { data } = supabase.storage.from("avatars").getPublicUrl(path); const { error: profileError } = await supabase.from("profiles").update({ avatar_url: data.publicUrl }).eq("id", userId); if (profileError) throw profileError; setAvatarUrl(data.publicUrl); setMessage("Profile picture uploaded successfully."); window.dispatchEvent(new Event("vbt-profile-changed")); } catch (e) { setError(e instanceof Error ? e.message : "Could not upload profile picture."); } finally { setBusy(""); } }
  async function savePreferences(section: "appearance" | "notifications" = "appearance") { setBusy("preferences"); startFeedback(section); try { const { error: e } = await supabase.from("profiles").update({ preferences }).eq("id", userId); if (e) throw e; setMessage("Preferences saved."); } catch (e) { setError(e instanceof Error ? e.message : "Could not save preferences."); } finally { setBusy(""); } }
  async function changePassword(skipAal2 = false) {
  setBusy("password");
  startFeedback("password");

  try {
    if (!currentPassword) {
      throw new Error("Enter your current password.");
    }

    if (newPassword.length < 8) {
      throw new Error("Use at least 8 characters.");
    }

    if (newPassword !== confirmPassword) {
      throw new Error("The new passwords do not match.");
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user?.email) {
      throw new Error(
        "Your session could not be verified. Please sign in again."
      );
    }

    if (!skipAal2) {
      const { data: factors, error: factorError } = await supabase.auth.mfa.listFactors();
      if (factorError) throw factorError;
      const hasVerifiedMfa = (factors?.all ?? []).some((factor) => factor.status === "verified");
      if (hasVerifiedMfa) {
        await beginAal2StepUp("password");
        return;
      }
    }

    const { error: updateError } =
  await supabase.auth.updateUser({
    password: newPassword,
    current_password: currentPassword,
  });

    if (updateError) {
      throw updateError;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setMessage("Password changed successfully.");
  } catch (e) {
    setError(
      e instanceof Error
        ? e.message
        : "Could not change password."
    );
  } finally {
    setBusy("");
  }
}
  async function changeEmail(skipAal2 = false) { setBusy("email"); startFeedback("email"); try { const clean = newEmail.trim().toLowerCase(); if (!clean || clean === email.toLowerCase()) throw new Error("Enter a different email address."); if (!skipAal2) { const { data: factors, error: factorError } = await supabase.auth.mfa.listFactors(); if (factorError) throw factorError; const hasVerifiedMfa = (factors?.all ?? []).some((factor) => factor.status === "verified"); if (hasVerifiedMfa) { await beginAal2StepUp("email"); return; } } const { error: e } = await supabase.auth.updateUser({ email: clean }); if (e) throw e; setMessage("Email change requested. Follow the confirmation instructions."); } catch (e) { setError(e instanceof Error ? e.message : "Could not change email."); } finally { setBusy(""); } }
  async function signOutOthers() { setBusy("sessions"); startFeedback("security"); try { const { error: e } = await supabase.auth.signOut({ scope: "others" }); if (e) throw e; setMessage("Other sessions have been signed out where supported."); } catch (e) { setError(e instanceof Error ? e.message : "Could not sign out other sessions."); } finally { setBusy(""); } }
  async function requestDeletion() { startFeedback("privacy"); if (!window.confirm("Request account deletion? This records the request for secure processing; it does not immediately delete the Auth account.")) return; setBusy("delete"); setError(""); setMessage(""); try { const stamp = new Date().toISOString(); const { error: e } = await supabase.from("profiles").update({ deletion_requested_at: stamp }).eq("id", userId); if (e) throw e; setDeletionRequested(stamp); setMessage("Account deletion request recorded for secure processing."); } catch (e) { setError(e instanceof Error ? e.message : "Could not record deletion request."); } finally { setBusy(""); } }
  async function exportData() { setBusy("download"); startFeedback("privacy"); try { const { data: auth } = await supabase.auth.getUser(); downloadData({ exported_at: new Date().toISOString(), account: { id: auth.user?.id, email: auth.user?.email, created_at: auth.user?.created_at }, profile: { display_name: displayName, username, avatar_url: avatarUrl, deletion_requested_at: deletionRequested }, preferences }); setMessage("Your available account data has been downloaded."); } finally { setBusy(""); } }
  if (loading) return <main><section className="section narrow"><div className="result">Loading your Security Hub settings...</div></section></main>;
  const notificationItems = [["security_alerts","Security alerts","Important security warnings and notifications."],["login_alerts","Login alerts","New sign-in and authentication event alerts."],["assessment_notifications","Assessment notifications","Security Health Check reminders and updates."],["consultation_notifications","Consultation notifications","Updates about consultation requests and responses."]] as const;
  return <main><section className="section hero" style={{ minHeight:"auto", paddingTop:"2.5rem", paddingBottom:"1.25rem", display:"block" }}><div className="eyebrow">SECURITY HUB · SETTINGS</div><h1>Settings.</h1><p>Manage your profile, appearance, account, security, notifications and privacy from one place.</p><div className="actions"><Link className="button" href="/security-hub">← Back to Security Hub</Link></div></section><section className="section narrow settings-stack">
    <section className="card settings-card" id="profile"><div className="settings-title"><UserRound size={21}/><div><div className="eyebrow">PROFILE</div><h2>Profile</h2></div></div><p>Choose the profile details associated with your Security Hub account.</p><div className="settings-grid"><label>Username<input value={username} onChange={e=>setUsername(e.target.value)} placeholder="your_username"/></label><label>Display name<input value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="Your name"/></label><div className="full"><strong>Profile picture</strong><div style={{display:"flex",gap:"1rem",alignItems:"center",marginTop:".6rem",flexWrap:"wrap"}}>{avatarUrl ? <img src={avatarUrl} alt="Profile" style={{width:76,height:76,borderRadius:"50%",objectFit:"cover",border:"2px solid var(--user-accent,#0b4f71)"}}/> : <div className="result" style={{width:76,height:76,borderRadius:"50%",display:"grid",placeItems:"center"}}><UserRound/></div>}<div><input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const file=e.target.files?.[0]; if(file) void uploadAvatar(file); e.currentTarget.value=""}}/><small>PNG, JPG or WebP · maximum 2 MB</small></div></div></div><label>Account email<input value={email} readOnly/></label></div>{renderNotice("profile")}<div className="actions"><button className="button primary" onClick={saveProfile} disabled={busy==="profile"}>{busy==="profile"?"Saving...":"Save profile"}</button></div></section>
    <section className="card settings-card" id="appearance">
  <div className="settings-title">
    <Palette size={21} />
    <div>
      <div className="eyebrow">APPEARANCE</div>
      <h2>Appearance</h2>
    </div>
  </div>

  <p>
    Customize how VERIFY BEFORE YOU TRUST looks and feels.
    Changes apply immediately and are stored in your account when saved.
  </p>

  <strong>Theme</strong>

  <div
    className="segmented"
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
      gap: ".5rem",
    }}
  >
    <button
      className={preferences.theme === "system" ? "selected" : ""}
      onClick={() => patchPreferences({ theme: "system" })}
      type="button"
    >
      System
    </button>

    <button
      className={preferences.theme === "light" ? "selected" : ""}
      onClick={() => patchPreferences({ theme: "light" })}
      type="button"
    >
      <Sun size={16} /> Light
    </button>

    <button
      className={preferences.theme === "dark" ? "selected" : ""}
      onClick={() => patchPreferences({ theme: "dark" })}
      type="button"
    >
      <Moon size={16} /> Dark
    </button>

    <button
      className={preferences.theme === "midnight" ? "selected" : ""}
      onClick={() => patchPreferences({ theme: "midnight" })}
      type="button"
    >
      Midnight
    </button>

    <button
      className={preferences.theme === "slate" ? "selected" : ""}
      onClick={() => patchPreferences({ theme: "slate" })}
      type="button"
    >
      Slate
    </button>

    <button
      className={preferences.theme === "warm" ? "selected" : ""}
      onClick={() => patchPreferences({ theme: "warm" })}
      type="button"
    >
      Warm
    </button>

    <button
      className={preferences.theme === "highContrast" ? "selected" : ""}
      onClick={() => patchPreferences({ theme: "highContrast" })}
      type="button"
    >
      High Contrast
    </button>
  </div>

  <strong
    style={{
      display: "block",
      marginTop: "1.25rem",
    }}
  >
    Accent color
  </strong>

  <div className="accent-grid">
    {(Object.keys(accents) as Accent[]).map((a) => (
      <button
        key={a}
        className={
          preferences.accent_color === a ? "selected" : ""
        }
        onClick={() =>
          patchPreferences({
            accent_color: a,
          })
        }
        type="button"
      >
        <span
          style={{
            background: accents[a],
          }}
        />

        {a === "blue"
          ? "Blue"
          : a === "gold"
          ? "Gold"
          : a === "green"
          ? "Green"
          : a === "purple"
          ? "Purple"
          : a === "red"
          ? "Red"
          : a === "teal"
          ? "Teal"
          : a === "orange"
          ? "Orange"
          : a === "indigo"
          ? "Indigo"
          : a === "cyan"
          ? "Cyan"
          : "Rose"}

        {preferences.accent_color === a && (
          <Check size={15} />
        )}
      </button>
    ))}
  </div>

  <strong
    style={{
      display: "block",
      marginTop: "1.25rem",
    }}
  >
    Layout
  </strong>

  <div className="segmented">
    <button
      className={
        preferences.layout === "comfortable"
          ? "selected"
          : ""
      }
      onClick={() =>
        patchPreferences({
          layout: "comfortable",
        })
      }
      type="button"
    >
      Comfortable
    </button>

    <button
      className={
        preferences.layout === "compact"
          ? "selected"
          : ""
      }
      onClick={() =>
        patchPreferences({
          layout: "compact",
        })
      }
      type="button"
    >
      Compact
    </button>
  </div>

  {renderNotice("appearance")}<div className="actions">
    <button
      className="button primary"
      onClick={() => savePreferences("appearance")}
      disabled={busy === "preferences"}
      type="button"
    >
      {busy === "preferences"
        ? "Saving..."
        : "Save preferences"}
    </button>

    <button
      className="button"
      onClick={() =>
        patchPreferences({
          ...defaults,
        })
      }
      type="button"
    >
      Reset appearance
    </button>
  </div>
</section>
    <section className="card settings-card" id="account"><div className="settings-title"><KeyRound size={21}/><div><div className="eyebrow">ACCOUNT & PASSWORD</div><h2>Account & Password</h2></div></div><p>Password and email credentials are handled by Supabase Auth, not your profile data.</p><div className="settings-grid">
  <label>
    Current password
    <input
      type="password"
      value={currentPassword}
      onChange={e => setCurrentPassword(e.target.value)}
      placeholder="Enter your current password"
      autoComplete="current-password"
    />
  </label>

  <label>
    New password
    <input
      type="password"
      value={newPassword}
      onChange={e => setNewPassword(e.target.value)}
      placeholder="At least 8 characters"
      autoComplete="new-password"
    />
  </label>

  <label>
    Confirm new password
    <input
      type="password"
      value={confirmPassword}
      onChange={e => setConfirmPassword(e.target.value)}
      placeholder="Repeat new password"
      autoComplete="new-password"
    />
  </label>
</div>
    {mfaPendingAction === "password" && (
      <div className="settings-notice" role="status" style={{ borderColor:"#e8c86a", background:"#fff9e8", color:"#6f5200", marginTop:"1rem" }}>
        <strong>MFA verification required</strong>
        <p style={{margin:".45rem 0 .8rem"}}>Your account has MFA enabled. Enter the 6-digit code from your verified MFA method to continue changing your password.</p>
        <div style={{display:"flex",gap:".6rem",alignItems:"center",flexWrap:"wrap"}}>
          <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={mfaCode} onChange={e=>setMfaCode(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="6-digit code" style={{maxWidth:"180px",marginTop:0}} />
          <button className="button primary" type="button" onClick={verifyAal2AndContinue} disabled={busy==="mfa-step-up"}>{busy==="mfa-step-up"?"Verifying...":"Verify & continue"}</button>
        </div>
      </div>
    )}
    {renderNotice("password")}
    <div className="actions"><button className="button primary" onClick={() => changePassword()} disabled={busy==="password" || busy==="mfa-step-up"}>{busy==="password"?"Changing...":"Change password"}</button></div><hr/><label className="single-label">New email address<input type="email" value={newEmail} onChange={e=>setNewEmail(e.target.value)} autoComplete="email"/></label>{mfaPendingAction === "email" && (
      <div className="settings-notice" role="status" style={{ borderColor:"#e8c86a", background:"#fff9e8", color:"#6f5200", marginTop:"1rem" }}>
        <strong>MFA verification required</strong>
        <p style={{margin:".45rem 0 .8rem"}}>Your account has MFA enabled. Enter the 6-digit code from your verified MFA method to continue changing your email.</p>
        <div style={{display:"flex",gap:".6rem",alignItems:"center",flexWrap:"wrap"}}>
          <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={mfaCode} onChange={e=>setMfaCode(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="6-digit code" style={{maxWidth:"180px",marginTop:0}} />
          <button className="button primary" type="button" onClick={verifyAal2AndContinue} disabled={busy==="mfa-step-up"}>{busy==="mfa-step-up"?"Verifying...":"Verify & continue"}</button>
        </div>
      </div>
    )}
    {renderNotice("email")}
    <div className="actions"><button className="button" onClick={() => changeEmail()} disabled={busy==="email" || busy==="mfa-step-up"}>{busy==="email"?"Updating...":"Change email"}</button></div></section>
    <section className="card settings-card" id="security"><div className="settings-title"><ShieldCheck size={21}/><div><div className="eyebrow">SECURITY</div><h2>Security</h2></div></div><div className="settings-row"><div><strong>Multi-factor authentication</strong><p>{mfaEnabled?"MFA is enabled for this account.":"MFA is not enabled. Use the dedicated MFA settings page to enroll an authenticator app."}</p></div><span className={mfaEnabled?"status-good":"status-warning"}>{mfaEnabled?"Enabled":"Not enabled"}</span></div><div className="actions"><Link className="button" href="/security-hub/settings/mfa">Manage MFA</Link></div><div className="settings-row"><div><strong>Recovery methods</strong><p>Your account email is the current recovery channel. Never share OTPs, passwords or recovery codes.</p></div><Mail size={19}/></div><div className="settings-row"><div><strong>Active sessions / devices</strong><p>Invalidate other sessions while keeping this session active.</p></div><Smartphone size={19}/></div><div className="actions"><button className="button" onClick={signOutOthers} disabled={busy==="sessions"}>{busy==="sessions"?"Signing out...":"Sign out other sessions"}</button></div>{renderNotice("security")}<p className="settings-note"><LockKeyhole size={16}/> Security activity is shown below. Sensitive MFA operations remain isolated in the dedicated security flow.</p></section>
    <section className="card settings-card" id="notifications"><div className="settings-title"><Bell size={21}/><div><div className="eyebrow">NOTIFICATIONS</div><h2>Notifications</h2></div></div>{notificationItems.map(([key,title,description])=><label className="settings-row toggle-row" key={key}><div><strong>{title}</strong><p>{description}</p></div><input type="checkbox" checked={Boolean(preferences.notifications[key])} onChange={e=>patchPreferences({notifications:{...preferences.notifications,[key]:e.target.checked}})}/></label>)}{renderNotice("notifications")}<div className="actions"><button className="button primary" onClick={()=>savePreferences("notifications")}>Save notifications</button></div></section>
    <section className="card settings-card" id="privacy"><div className="settings-title"><LockKeyhole size={21}/><div><div className="eyebrow">PRIVACY & DATA</div><h2>Privacy & Data</h2></div></div><label className="settings-row toggle-row"><div><strong>Personalization</strong><p>Use your saved preferences to personalize the Security Hub.</p></div><input type="checkbox" checked={Boolean(preferences.privacy.personalization)} onChange={e=>patchPreferences({privacy:{...preferences.privacy,personalization:e.target.checked}})}/></label><label className="settings-row toggle-row"><div><strong>Analytics</strong><p>Allow product analytics preferences to be stored for your account.</p></div><input type="checkbox" checked={Boolean(preferences.privacy.analytics)} onChange={e=>setPreferences({...preferences,privacy:{...preferences.privacy,analytics:e.target.checked}})}/></label>{renderNotice("privacy")}<div className="actions"><button className="button" onClick={exportData} disabled={busy==="download"}><Download size={16}/> {busy==="download"?"Preparing...":"Download my data"}</button><button className="button danger" onClick={requestDeletion} disabled={busy==="delete"}><Trash2 size={16}/> {deletionRequested?"Deletion requested":"Request account deletion"}</button></div>{deletionRequested&&<small>Deletion request recorded on {new Date(deletionRequested).toLocaleDateString("en-NG")}.</small>}</section>
  </section></main>
}
