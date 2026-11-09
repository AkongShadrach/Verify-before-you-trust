"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type ProfileData = {
  user: { uid: string; username: string };
  profile: { createdAt: string; lastLoginAt: string; updatedAt: string } | null;
};

const nav = [
  ["Overview", "/pi/dashboard", "◫"],
  ["My profile", "/pi/dashboard/profile", "◎"],
  ["Learning academy", "/pi/dashboard/academy", "▤"],
  ["Security centre", "/pi/dashboard/security", "◇"],
  ["Challenges", "/pi/dashboard/challenges", "⌁"],
];

function formatDate(value?: string) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

export default function CyberTrustProfilePage() {
  const router = useRouter();
  const [data, setData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copyLabel, setCopyLabel] = useState("Copy Pi UID");

  const loadProfile = useCallback(async () => {
    try {
      const response = await fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.authenticated || !result.user?.uid) {
        router.replace("/");
        return;
      }
      setData({ user: result.user, profile: result.profile ?? null });
    } catch {
      router.replace("/");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { void loadProfile(); }, [loadProfile]);

  async function copyUid() {
    if (!data?.user.uid) return;
    try {
      await navigator.clipboard.writeText(data.user.uid);
      setCopyLabel("Copied");
      window.setTimeout(() => setCopyLabel("Copy Pi UID"), 1800);
    } catch {
      setCopyLabel("Copy unavailable");
    }
  }

  if (loading || !data) {
    return <main className="ct-dashboard-loading"><div className="ct-loading-mark">C</div><p>Loading your secure profile…</p></main>;
  }

  const initial = data.user.username.slice(0, 1).toUpperCase();
  const maskedUid = data.user.uid.length > 14
    ? data.user.uid.slice(0, 6) + "••••••" + data.user.uid.slice(-5)
    : data.user.uid;

  return (
    <main className="ct-dashboard-app">
      <aside className="ct-sidebar">
        <Link className="ct-logo" href="/"><span className="ct-logo-mark">C</span><span>Cyber<span>Trust</span></span></Link>
        <div className="ct-workspace-label">WORKSPACE</div>
        <nav className="ct-side-nav" aria-label="Dashboard navigation">
          {nav.map(([label, href, icon]) => <Link key={href} href={href} className={href.endsWith("/profile") ? "active" : ""}><span className="ct-nav-icon" aria-hidden="true">{icon}</span>{label}</Link>)}
          <Link href="/pi/dashboard/settings"><span className="ct-nav-icon">⚙</span>Settings</Link>
        </nav>
        <div className="ct-sidebar-bottom"><div className="ct-network-pill"><i /> PI NETWORK · TESTNET</div><p>Stop. Verify. Stay Safe.</p></div>
      </aside>

      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>My profile</strong></div>
          <div className="ct-topbar-user"><span className="ct-avatar">{initial}</span><span>{data.user.username}</span></div>
        </header>

        <div className="ct-dashboard-content ct-profile-content">
          <div className="ct-profile-heading">
            <div><span className="ct-eyebrow">ACCOUNT CENTRE</span><h1>My profile</h1><p>Manage and review the Pi Network identity connected to your CyberTrust account.</p></div>
            <Link className="ct-profile-back" href="/pi/dashboard">← Back to overview</Link>
          </div>

          <section className="ct-profile-identity">
            <div className="ct-profile-avatar">{initial}</div>
            <div className="ct-profile-identity-copy"><span>PI NETWORK IDENTITY</span><h2>{data.user.username}</h2><p><i /> Verified through Pi Network</p></div>
            <span className="ct-profile-verified">Verified account</span>
          </section>

          <section className="ct-profile-section">
            <div className="ct-profile-section-heading"><span className="ct-eyebrow">PERSONAL ACCOUNT</span><h2>Account information</h2><p>Your identity details are retrieved from your verified Pi sign-in and CyberTrust profile record.</p></div>
            <div className="ct-profile-details">
              <div className="ct-profile-detail"><span>Pi username</span><strong>{data.user.username}</strong></div>
              <div className="ct-profile-detail"><span>Pi Network UID</span><strong className="ct-uid-value" title={data.user.uid}>{maskedUid}</strong><button type="button" className="ct-copy-button" onClick={copyUid}>{copyLabel}</button></div>
              <div className="ct-profile-detail"><span>CyberTrust profile created</span><strong>{formatDate(data.profile?.createdAt)}</strong></div>
              <div className="ct-profile-detail"><span>Last successful sign-in</span><strong>{formatDate(data.profile?.lastLoginAt)}</strong></div>
              <div className="ct-profile-detail"><span>Account connection</span><strong className="ct-status-value"><i /> Pi Network connected</strong></div>
              <div className="ct-profile-detail"><span>Authentication method</span><strong>Pi Network sign-in</strong></div>
            </div>
          </section>

          <section className="ct-profile-security-note"><span className="ct-security-symbol">◇</span><div><strong>Keep your Pi account safe</strong><p>CyberTrust will never request your wallet passphrase, private keys or recovery phrase. Never share them with anyone.</p></div></section>
          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Account identity is verified by Pi Network.</span></footer>
        </div>
      </section>
    </main>
  );
}
