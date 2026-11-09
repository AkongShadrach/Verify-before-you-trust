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
        if (data.profile && !data.profile.onboardingComplete) {
          router.replace("/pi/onboarding");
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
            <Link key={item.href} href={item.href} className={item.href === "/pi/dashboard" ? "active" : ""}>
              <span className="ct-nav-icon" aria-hidden="true"><item.Icon size={23} strokeWidth={1.9} /></span><span className="ct-nav-label">{item.label === "Learning academy" ? <>Learning<br />Academy</> : item.label === "Security centre" ? <>Security<br />Centre</> : item.label}</span>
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

        <div className="ct-dashboard-content ct-home-content">
          <section className="ct-home-hero">
            <div className="ct-home-hero-copy">
              <span className="ct-eyebrow">YOUR CYBERTRUST COMMAND CENTRE</span>
              <h1>Welcome back,<br /><span>{user.username}</span></h1>
              <p>Your security journey starts here. Learn to protect your Pi account, recognise crypto scams and make safer decisions online.</p>
              <div className="ct-home-hero-actions">
                <Link href="/pi/dashboard/academy" className="ct-home-primary-action"><GraduationCap size={18} /> Start learning <span>→</span></Link>
                <Link href="/pi/dashboard/profile" className="ct-home-secondary-action"><UserRound size={17} /> View profile</Link>
              </div>
            </div>
            <div className="ct-home-identity-card">
              <div className="ct-home-orbit"><ShieldCheck size={38} /></div>
              <span className="ct-account-copy-label">PI NETWORK IDENTITY</span>
              <strong>{user.username}</strong>
              <span className="ct-home-verified"><i /> Verified account</span>
              <span className="ct-home-network-tag">CONNECTED · TESTNET</span>
            </div>
          </section>

          <section className="ct-home-stats" aria-label="Your CyberTrust progress">
            <article className="ct-home-stat ct-stat-xp"><span className="ct-home-stat-icon"><Zap size={21}/></span><div><strong>XP tracking</strong><span>Begins with your first eligible activity</span></div><b>—</b></article>
            <article className="ct-home-stat ct-stat-learning"><span className="ct-home-stat-icon"><GraduationCap size={21}/></span><div><strong>Learning progress</strong><span>Your completed lessons will appear here</span></div><b>—</b></article>
            <article className="ct-home-stat ct-stat-challenges"><span className="ct-home-stat-icon"><ShieldCheck size={21}/></span><div><strong>Security practice</strong><span>Challenge results will be tracked here</span></div><b>—</b></article>
          </section>

          <section className="ct-home-section">
            <div className="ct-home-section-heading"><div><span className="ct-eyebrow">TAKE YOUR NEXT STEP</span><h2>Build your security skills</h2><p>Explore the core areas of your CyberTrust journey.</p></div></div>
            <div className="ct-home-action-grid">
              <Link href="/pi/dashboard/academy" className="ct-home-action-card ct-action-academy"><span className="ct-action-icon"><GraduationCap size={25}/></span><span className="ct-feature-kicker">LEARN</span><h3>Learning academy</h3><p>Build practical knowledge in Pi protection, wallet safety and cryptocurrency security.</p><span className="ct-card-link">Explore academy <b>→</b></span></Link>
              <Link href="/pi/dashboard/security" className="ct-home-action-card ct-action-security"><span className="ct-action-icon"><ShieldCheck size={25}/></span><span className="ct-feature-kicker">PROTECT</span><h3>Security centre</h3><p>Learn how to identify threats and protect your digital assets and accounts.</p><span className="ct-card-link">Explore protection <b>→</b></span></Link>
              <Link href="/pi/dashboard/challenges" className="ct-home-action-card ct-action-challenges"><span className="ct-action-icon"><Zap size={25}/></span><span className="ct-feature-kicker">PRACTISE</span><h3>Security challenges</h3><p>Practise spotting phishing, impersonation and suspicious crypto activity.</p><span className="ct-card-link">View challenges <b>→</b></span></Link>
            </div>
          </section>

          <section className="ct-home-feature-row">
            <div className="ct-home-threat-card">
              <span className="ct-eyebrow">CYBER AWARENESS SPOTLIGHT</span>
              <div className="ct-threat-icon"><ShieldCheck size={24}/></div>
              <h2>Protect your Pi wallet</h2>
              <p>Your wallet passphrase is the key to your funds. Never enter it into a website, form or message claiming to verify, unlock or migrate your Pi.</p>
              <span className="ct-threat-reminder">CyberTrust will never ask for your passphrase.</span>
            </div>
            <div className="ct-home-progress-card">
              <span className="ct-eyebrow">YOUR JOURNEY</span>
              <h2>Your progress will grow here</h2>
              <p>As you complete lessons and security challenges, CyberTrust will record your XP, learning progress, streaks and earned achievements.</p>
              <Link href="/pi/dashboard/profile">See your profile <span>→</span></Link>
            </div>
          </section>

          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
        </div>
      </section>
    </main>
  );
}
