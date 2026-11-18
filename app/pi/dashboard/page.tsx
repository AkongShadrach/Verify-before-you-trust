"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { useRouter } from "next/navigation";
import { LayoutDashboard, UserRound, GraduationCap, ShieldCheck, Zap, Activity, Settings, FlaskConical } from "lucide-react";

type PiUser = { uid: string; username: string };
type PiProgress = { total_xp: number; current_level: number; lessons_started: number; lessons_completed: number; challenges_attempted: number; challenges_completed: number; simulations_started: number; simulations_completed: number };
type Achievement = { earned_at: string; achievement: { id: string; title: string; description: string; category: string; rarity: "common" | "rare" | "epic" | "legendary"; icon: string; xp_reward: number } | null };

const navItems = [
  { label: "Overview", href: "/pi/dashboard", Icon: LayoutDashboard },
  { label: "My profile", href: "/pi/dashboard/profile", Icon: UserRound },
  { label: "Learning academy", href: "/pi/dashboard/academy", Icon: GraduationCap },
  { label: "Security centre", href: "/pi/dashboard/security", Icon: ShieldCheck },
  { label: "Challenges", href: "/pi/dashboard/challenges", Icon: Zap },
  { label: "Pi activity", href: "/pi/dashboard/activity", Icon: Activity },
  { label: "Settings", href: "/pi/dashboard/settings", Icon: Settings },
];

export default function CyberTrustDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<PiUser | null>(null);
  const [progress, setProgress] = useState<PiProgress | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(null);
    fetch("/api/pi/competition/statistics", { method: "GET", cache: "no-store", credentials: "same-origin" })
      .catch(() => null)
      .then(() => fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" }))
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          if (active) setLoadError(data.error || "A temporary connection problem prevented your dashboard from loading. Your session is still being protected.");
          return;
        }
        if (!data.authenticated || !data.user?.username) {
          router.replace("/pi");
          return;
        }
        if (!data.profile?.onboardingComplete) {
          router.replace("/pi/onboarding");
          return;
        }
        if (active) {
          setUser(data.user);
          setProgress(data.progress ?? { total_xp: 0, current_level: 1, lessons_started: 0, lessons_completed: 0, challenges_attempted: 0, challenges_completed: 0, simulations_started: 0, simulations_completed: 0 });
          setAchievements(Array.isArray(data.achievements) ? data.achievements : []);
        }
      })
      .catch(() => {
        if (active) setLoadError("We could not reach CyberTrust. Your current page has been preserved; please try again.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router, retryCount]);

  async function signOut() {
    setSigningOut(true);
    try {
      window.localStorage.setItem("cybertrust_pi_explicitly_signed_out", "1");
      const response = await fetch("/api/pi/auth", {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) throw new Error("CyberTrust could not complete sign-out. Please try again.");
      try {
        window.sessionStorage.removeItem("cybertrust_pi_return_path");
      } catch {
        // The server-side signed-out marker remains authoritative.
      }
      document.cookie = "cybertrust_pi_return_path=; Path=/; Max-Age=0; SameSite=Lax";
      router.replace("/pi");
    } catch (error) {
      window.localStorage.removeItem("cybertrust_pi_explicitly_signed_out");
      setLoadError(error instanceof Error ? error.message : "Sign-out could not be completed. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }

  if (loading || !user) {
    return (
      <main className="ct-dashboard-loading" role="status" aria-live="polite">
        <div className="ct-loading-mark"><Image src="/cybertrust-shield-v2.webp" alt="CyberTrust" width={88} height={88} priority /></div>
        <p>{loading ? "Checking your CyberTrust session…" : loadError || "Returning to CyberTrust…"}</p>
        {!loading && loadError && (
          <button type="button" className="pi-signin-button" onClick={() => setRetryCount((value) => value + 1)}>
            Try again
          </button>
        )}
      </main>
    );
  }

  const initial = user.username.slice(0, 1).toUpperCase();

  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation />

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
            <article className="ct-home-stat ct-stat-xp"><span className="ct-home-stat-icon"><Zap size={21}/></span><div><strong>Total experience</strong><span>Level {progress?.current_level ?? "—"}</span></div><b>{progress ? `${progress.total_xp.toLocaleString()} XP` : "—"}</b></article>
            <article className="ct-home-stat ct-stat-learning"><span className="ct-home-stat-icon"><GraduationCap size={21}/></span><div><strong>Lessons completed</strong><span>{progress?.lessons_started ?? "—"} lessons started</span></div><b>{progress?.lessons_completed ?? "—"}</b></article>
            <article className="ct-home-stat ct-stat-challenges"><span className="ct-home-stat-icon"><FlaskConical size={21}/></span><div><strong>Simulations completed</strong><span>{progress?.simulations_started ?? "—"} unique scenarios started</span></div><b>{progress?.simulations_completed ?? "—"}</b></article>
          </section>

          <section className="ct-home-section ct-home-achievements">
            <div className="ct-home-section-heading">
              <div><span className="ct-eyebrow">MILESTONES & RECOGNITION</span><h2>Competitive achievements</h2><p>Your earned competition badges, alongside the rest of your CyberTrust milestones.</p></div>
              <Link href="/pi/dashboard/competition/history" className="ct-card-link">Competition record →</Link>
            </div>
            {achievements.filter((item) => item.achievement?.category === "competition").length ? (
              <div className="ct-home-action-grid">
                {achievements.filter((item) => item.achievement?.category === "competition").slice(0, 3).map((item) => {
                  const badge = item.achievement!;
                  return <article className={"ct-home-action-card ct-competition-badge rarity-" + badge.rarity} key={badge.id}>
                    <span className="ct-action-icon"><span aria-hidden="true">{badge.icon === "trophy" ? "🏆" : badge.icon === "award" ? "✧" : "◇"}</span></span>
                    <span className="ct-feature-kicker">{badge.rarity.toUpperCase()} ACHIEVEMENT</span>
                    <h3>{badge.title}</h3>
                    <p>{badge.description}</p>
                    <span className="ct-card-link">Earned {new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(item.earned_at))}</span>
                  </article>;
                })}
              </div>
            ) : (
              <div className="ct-home-progress-card">
                <h2>Your competitive journey starts here</h2>
                <p>Complete head-to-head matches to unlock your first competition achievement. Your earned badges will appear here automatically.</p>
                <Link href="/pi/dashboard/competition">Explore Competition Centre <span>→</span></Link>
              </div>
            )}
          </section>

          <section className="ct-home-section">
            <div className="ct-home-section-heading"><div><span className="ct-eyebrow">TAKE YOUR NEXT STEP</span><h2>Build your security skills</h2><p>Explore the core areas of your CyberTrust journey.</p></div></div>
            <div className="ct-home-action-grid">
              <Link href="/pi/dashboard/academy" className="ct-home-action-card ct-action-academy"><span className="ct-action-icon"><GraduationCap size={25}/></span><span className="ct-feature-kicker">LEARN</span><h3>Learning academy</h3><p>Build practical knowledge in Pi protection, wallet safety and cryptocurrency security.</p><span className="ct-card-link">Explore academy <b>→</b></span></Link>
              <Link href="/pi/dashboard/security" className="ct-home-action-card ct-action-security"><span className="ct-action-icon"><ShieldCheck size={25}/></span><span className="ct-feature-kicker">PROTECT</span><h3>Security centre</h3><p>Learn how to identify threats and protect your digital assets and accounts.</p><span className="ct-card-link">Explore protection <b>→</b></span></Link>
              <Link href="/pi/dashboard/challenges" className="ct-home-action-card ct-action-challenges"><span className="ct-action-icon"><Zap size={25}/></span><span className="ct-feature-kicker">PRACTISE</span><h3>Security challenges</h3><p>Practise spotting phishing, impersonation and suspicious crypto activity.</p><span className="ct-card-link">View challenges <b>→</b></span></Link>
              <Link href="/pi/dashboard/simulations" className="ct-home-action-card ct-action-simulations"><span className="ct-action-icon"><FlaskConical size={25}/></span><span className="ct-feature-kicker">INVESTIGATE</span><h3>Simulation Lab</h3><p>Enter realistic cybersecurity scenarios, investigate threats, make decisions and practise effective incident responses.</p><span className="ct-card-link">Enter Simulation Lab <b>→</b></span></Link>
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
              <h2>Your journey is underway</h2>
              <p>You have completed {progress?.lessons_completed ?? 0} lessons and started {progress?.simulations_started ?? 0} unique simulations. Keep learning and practising to build your CyberTrust record.</p>
              <Link href="/pi/dashboard/profile">See your profile <span>→</span></Link>
            </div>
          </section>

          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
        </div>
      </section>
    </main>
  );
}
