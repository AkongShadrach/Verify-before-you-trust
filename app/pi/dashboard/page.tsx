"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, UserRound, GraduationCap, ShieldCheck, Zap, Award, Activity, Settings } from "lucide-react";

type PiUser = { uid: string; username: string };

const navItems = [
  { label: "Overview", href: "/pi/dashboard", Icon: LayoutDashboard },
  { label: "My profile", href: "/pi/dashboard/profile", Icon: UserRound },
  { label: "Learning academy", href: "/pi/dashboard/academy", Icon: GraduationCap },
  { label: "Security centre", href: "/pi/dashboard/security", Icon: ShieldCheck },
  { label: "Challenges", href: "/pi/dashboard/challenges", Icon: Zap },
  { label: "Achievements", href: "/pi/dashboard/achievements", Icon: Award },
  { label: "Pi activity", href: "/pi/dashboard/activity", Icon: Activity },
  { label: "Settings", href: "/pi/dashboard/settings", Icon: Settings },
];

export default function CyberTrustDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<PiUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.authenticated || !data.user?.username) {
          router.replace("/");
          return;
        }
        if (active) setUser(data.user);
      })
      .catch(() => router.replace("/"))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router]);

  async function signOut() {
    setSigningOut(true);
    try {
      await fetch("/api/pi/auth", { method: "DELETE", credentials: "same-origin" });
      router.replace("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  if (loading || !user) {
    return <main className="ct-dashboard-loading"><div className="ct-loading-mark">C</div><p>{loading ? "Securing your CyberTrust session…" : "Returning to CyberTrust…"}</p></main>;
  }

  const initial = user.username.slice(0, 1).toUpperCase();

  return (
    <main className="ct-dashboard-app">
      <aside className="ct-sidebar">
        <Link className="ct-logo" href="/" aria-label="CyberTrust home">
          <span className="ct-logo-mark">C</span><span>Cyber<span>Trust</span></span>
        </Link>
        <div className="ct-workspace-label">WORKSPACE</div>
        <nav className="ct-side-nav" aria-label="Dashboard navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={item.active ? "active" : ""}>
              <span className="ct-nav-icon" aria-hidden="true"><item.Icon size={23} strokeWidth={1.9} /></span>{item.label}
            </Link>
          ))}
        </nav>
        <div className="ct-sidebar-bottom">
          <div className="ct-network-pill"><i /> PI NETWORK · TESTNET</div>
          <p>Stop. Verify. Stay Safe.</p>
        </div>
      </aside>

      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Overview</strong></div>
          <div className="ct-topbar-user"><span className="ct-avatar">{initial}</span><span>{user.username}</span></div>
        </header>

        <div className="ct-dashboard-content">
          <section className="ct-welcome-row">
            <div>
              <div className="ct-eyebrow">CYBERTRUST WORKSPACE</div>
              <h1>Welcome back, {user.username}</h1>
              <p>Your personal space to learn, practise and strengthen your digital security.</p>
            </div>
            <Link className="ct-profile-button" href="/pi/dashboard/profile">View my profile <span>↗</span></Link>
          </section>

          <section className="ct-account-strip">
            <div className="ct-account-avatar">{initial}</div>
            <div className="ct-account-copy"><span>CONNECTED PI ACCOUNT</span><strong>{user.username}</strong><small><i /> Identity verified</small></div>
            <div className="ct-account-id"><span>ACCOUNT STATUS</span><strong>Active session</strong></div>
            <button type="button" className="ct-signout" onClick={signOut} disabled={signingOut}>{signingOut ? "Signing out…" : "Sign out"}</button>
          </section>

          <section className="ct-section-block">
            <div className="ct-section-heading"><div><span className="ct-eyebrow">YOUR SECURITY JOURNEY</span><h2>Explore CyberTrust</h2><p>Choose where you want to build your security knowledge.</p></div></div>
            <div className="ct-feature-grid">
              <Link href="/pi/dashboard/academy" className="ct-feature-card"><span className="ct-feature-icon">▤</span><span className="ct-feature-kicker">LEARN</span><h3>Learning academy</h3><p>Build practical knowledge in Pi protection, wallet safety and cryptocurrency security.</p><span className="ct-card-link">Explore learning <b>→</b></span></Link>
              <Link href="/pi/dashboard/security" className="ct-feature-card"><span className="ct-feature-icon">◇</span><span className="ct-feature-kicker">PROTECT</span><h3>Security centre</h3><p>Understand common threats and learn how to respond to suspicious activity.</p><span className="ct-card-link">Visit security centre <b>→</b></span></Link>
              <Link href="/pi/dashboard/challenges" className="ct-feature-card"><span className="ct-feature-icon">⌁</span><span className="ct-feature-kicker">PRACTISE</span><h3>Security challenges</h3><p>Test your ability to identify phishing, impersonation and crypto fraud.</p><span className="ct-card-link">View challenges <b>→</b></span></Link>
            </div>
          </section>

          <section className="ct-section-block ct-progress-preview">
            <div><span className="ct-eyebrow">YOUR ACTIVITY</span><h2>Your progress starts here</h2><p>Completed lessons, challenge results, XP and achievements will appear here as you use CyberTrust.</p></div>
            <Link href="/pi/dashboard/profile">Open profile <span>→</span></Link>
          </section>
          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Never share your wallet passphrase or private keys.</span></footer>
        </div>
      </section>
    </main>
  );
}
