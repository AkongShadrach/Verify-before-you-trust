"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import { useRouter } from "next/navigation";
import { Activity, Award, FlaskConical, Gamepad2, GraduationCap, ShieldCheck, Trophy, UserRound, LayoutDashboard, Settings, Zap } from "lucide-react";

type PiUser = { uid: string; username: string; displayName?: string };
type PiProgress = { total_xp: number; current_level: number; lessons_started: number; lessons_completed: number; challenges_attempted: number; challenges_completed: number; simulations_started: number; simulations_completed: number; adventure_episodes_completed: number };
type Achievement = { earned_at: string; achievement: { id: string; title: string; description: string; category: string; rarity: "common" | "rare" | "epic" | "legendary"; icon: string; xp_reward: number } | null };

const navItems = [
  { label: "Overview", href: "/pi/dashboard", Icon: LayoutDashboard },
  { label: "My profile", href: "/pi/dashboard/profile", Icon: UserRound },
  { label: "Learning academy", href: "/pi/dashboard/academy", Icon: GraduationCap },
  { label: "Security centre", href: "/pi/dashboard/security", Icon: ShieldCheck },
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

    // Public CybaKong starts from its own email-authenticated session and
    // public progress API. It must not bootstrap through Pi auth/statistics.
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
      hostname === "verify-before-you-trust-pi.vercel.app" ||
      hostname === (process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase() || "");
    const isPublicHost = !isPiHost && (
      (hostname === "verifybeforeyoutrust.com" || hostname === "www.verifybeforeyoutrust.com" || hostname.endsWith(".vercel.app")) ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost)
    );
    if (isPublicHost) {
      Promise.all([
        fetch("/api/cybakong/session", { method: "GET", cache: "no-store", credentials: "same-origin" }),
        fetch("/api/cybakong/progress", { method: "GET", cache: "no-store", credentials: "same-origin" }),
      ]).then(async ([sessionResponse, progressResponse]) => {
        const [sessionData, progressData] = await Promise.all([
          sessionResponse.json().catch(() => ({})),
          progressResponse.json().catch(() => ({})),
        ]);
        if (!sessionResponse.ok || !sessionData.authenticated || !sessionData.user) {
          if (active) router.replace("/cybakong");
          return;
        }
        if (!progressResponse.ok || !progressData.progress) {
          if (active) setLoadError(progressData.error || "Your learning progress could not be loaded. Please try again.");
          return;
        }
        if (active) {
          setUser({
            uid: sessionData.user.uid,
            username: sessionData.user.username,
            displayName: sessionData.user.displayName || sessionData.profile?.displayName || sessionData.user.username,
          });
          setProgress({
            total_xp: progressData.progress.total_xp ?? 0,
            current_level: progressData.progress.current_level ?? 1,
            lessons_started: progressData.progress.lessons_started ?? 0,
            lessons_completed: progressData.progress.lessons_completed ?? 0,
            challenges_attempted: 0,
            challenges_completed: 0,
            simulations_started: progressData.progress.simulations_started ?? 0,
            simulations_completed: progressData.progress.simulations_completed ?? 0,
            adventure_episodes_completed: progressData.progress.adventure_episodes_completed ?? 0,
          });
          setAchievements((progressData.achievements ?? []).map((item: { earned_at: string; achievement: { achievement_key: string; title: string; description: string; category?: string | null; icon_key?: string | null; xp_reward?: number | null } | null }) => ({
            earned_at: item.earned_at,
            achievement: item.achievement ? {
              id: item.achievement.achievement_key,
              title: item.achievement.title,
              description: item.achievement.description,
              category: item.achievement.category || "learning",
              rarity: "common" as const,
              icon: item.achievement.icon_key || "award",
              xp_reward: item.achievement.xp_reward || 0,
            } : null,
          })));
        }
      }).catch(() => {
        if (active) setLoadError("We could not reach CybaKong. Please try again.");
      }).finally(() => {
        if (active) setLoading(false);
      });
      return () => { active = false; };
    }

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
        let learnerProgress = data.progress ?? { total_xp: 0, current_level: 1, lessons_started: 0, lessons_completed: 0, challenges_attempted: 0, challenges_completed: 0, simulations_started: 0, simulations_completed: 0, adventure_episodes_completed: 0 };

        // Public email accounts complete Academy lessons in the public learner
        // ledger, while their Simulation Lab history remains in the compatible
        // Pi-UID ledger. Use the unified public progress API for these accounts
        // so the Command Centre and My Profile show the same totals.
        const hostname = window.location.hostname.toLowerCase();
        const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
        const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
          hostname === "verify-before-you-trust-pi.vercel.app" ||
          hostname === (process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase() || "");
        const isPublicHost = !isPiHost && (
          (hostname === "verifybeforeyoutrust.com" || hostname === "www.verifybeforeyoutrust.com" || hostname.endsWith(".vercel.app")) ||
          Boolean(configuredPublicHost && hostname === configuredPublicHost)
        );
        let dashboardUser: PiUser = data.user;
        if (isPublicHost) {
          // The public account's canonical profile owns the editable display
          // name. The compatibility Pi session only carries the username,
          // which must not be shown as the member's greeting/identity label.
          const [progressResponse, profileResponse] = await Promise.all([
            fetch("/api/cybakong/progress", {
              method: "GET", cache: "no-store", credentials: "same-origin",
            }),
            fetch("/api/cybakong/session", {
              method: "GET", cache: "no-store", credentials: "same-origin",
            }),
          ]);
          const [unifiedData, profileData] = await Promise.all([
            progressResponse.json().catch(() => ({})),
            profileResponse.json().catch(() => ({})),
          ]);
          if (!progressResponse.ok || !unifiedData.progress) {
            if (active) setLoadError(unifiedData.error || "Your learning progress could not be loaded. Please try again.");
            return;
          }
          if (!profileResponse.ok || !profileData.authenticated || !profileData.user) {
            if (active) setLoadError(profileData.error || "Your account identity could not be loaded. Please try again.");
            return;
          }
          learnerProgress = { ...learnerProgress, ...unifiedData.progress };
          dashboardUser = {
            ...data.user,
            ...profileData.user,
            displayName: profileData.user.displayName || profileData.profile?.displayName || profileData.user.username,
          };
        }

        if (active) {
          setUser(dashboardUser);
          setProgress(learnerProgress);
          setAchievements(Array.isArray(data.achievements) ? data.achievements : []);
        }
      })
      .catch(() => {
        if (active) setLoadError("We could not reach CybaKong. Your current page has been preserved; please try again.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router, retryCount]);

  async function signOut() {
    setSigningOut(true);
    try {
      const currentHost = window.location.hostname.toLowerCase();
      const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
      const isPiHost = currentHost === "pi.verifybeforeyoutrust.com" ||
        currentHost === "verify-before-you-trust-pi.vercel.app" ||
        Boolean(configuredPiHost && currentHost === configuredPiHost);
      const isPublicHost = !isPiHost && ((currentHost === "verifybeforeyoutrust.com" || currentHost === "www.verifybeforeyoutrust.com" || currentHost.endsWith(".vercel.app")) ||
        currentHost === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase());
      if (isPublicHost) window.localStorage.setItem("cybakong_public_explicitly_signed_out", "1");
      else window.localStorage.setItem("cybertrust_pi_explicitly_signed_out", "1");
      const response = await fetch(isPublicHost ? "/api/cybakong/session" : "/api/pi/auth", {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!response.ok) throw new Error("CybaKong could not complete sign-out. Please try again.");
      try {
        window.sessionStorage.removeItem("cybertrust_pi_return_path");
      } catch {
        // The server-side signed-out marker remains authoritative.
      }
      document.cookie = "cybertrust_pi_return_path=; Path=/; Max-Age=0; SameSite=Lax";
      router.replace(isPublicHost ? "/cybakong" : "/pi");
    } catch (error) {
      window.localStorage.removeItem("cybertrust_pi_explicitly_signed_out");
      window.localStorage.removeItem("cybakong_public_explicitly_signed_out");
      setLoadError(error instanceof Error ? error.message : "Sign-out could not be completed. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }

  if (loading || !user) {
    return (
      <main className="ct-dashboard-loading" role="status" aria-live="polite">
        <div className="ct-loading-mark"><Image src="/cybertrust-shield-v2.webp" alt="CybaKong" width={88} height={88} priority /></div>
        <p>{loading ? "Checking your CybaKong session…" : loadError || "Returning to CybaKong…"}</p>
        {!loading && loadError && (
          <button type="button" className="pi-signin-button" onClick={() => setRetryCount((value) => value + 1)}>
            Try again
          </button>
        )}
      </main>
    );
  }

  const currentHost = typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";
  const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
  const isPiHost = currentHost === "pi.verifybeforeyoutrust.com" ||
    currentHost === "verify-before-you-trust-pi.vercel.app" ||
    Boolean(configuredPiHost && currentHost === configuredPiHost);
  const isPublicHost = Boolean(currentHost && !isPiHost && (
    (currentHost === "verifybeforeyoutrust.com" || currentHost === "www.verifybeforeyoutrust.com" || currentHost.endsWith(".vercel.app")) ||
    currentHost === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase()
  ));

  const completedAchievements = achievements.filter((item) => item.achievement).slice(0, 3);
  const metricCards = [
    { label: "Lessons completed", value: progress?.lessons_completed ?? 0, detail: (progress?.lessons_started ?? 0) + " started", icon: GraduationCap, tone: "teal", href: "/pi/dashboard/academy" },
    { label: "Simulations completed", value: progress?.simulations_completed ?? 0, detail: (progress?.simulations_started ?? 0) + " started", icon: FlaskConical, tone: "blue", href: "/pi/dashboard/simulations" },
    { label: "Adventure episodes", value: progress?.adventure_episodes_completed ?? 0, detail: "successfully completed", icon: Gamepad2, tone: "gold", href: "/pi/dashboard/adventure" },
  ];
  return (
    <main className="ct-dashboard-app ct-overview-v2">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div className="ct-overview-breadcrumb"><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Command Centre</strong></div>
        </header>
        <div className="ct-dashboard-content ct-overview-content">
          <div className="ct-overview-shell">
          <section className="ct-overview-hero">
            <div className="ct-overview-hero-grid">
              <div className="ct-overview-intro">
                <span className="ct-overview-eyebrow"><span /> CYBAKONG COMMAND CENTRE</span>
                <h1>Good to have you back,<br /><span>{user.displayName || user.username}</span></h1>
                <p>Your cybersecurity workspace. Monitor your development, strengthen your security posture and continue building practical skills for a safer digital life.</p>
                <div className="ct-overview-actions">
                  <Link href="/pi/dashboard/security/progress" className="ct-overview-primary"><Activity size={17} /> View performance report <span aria-hidden="true">→</span></Link>
                  <Link href="/pi/dashboard/academy" className="ct-overview-secondary">Continue learning</Link>
                </div>
              </div>
              <aside className="ct-overview-identity" aria-label={isPublicHost ? "Email account" : "Pi Network account"}>
                <div className="ct-overview-identity-head"><span className="ct-overview-identity-icon"><ShieldCheck size={25} /></span><span className="ct-overview-status"><i /> ACCOUNT VERIFIED</span></div>
                <span className="ct-overview-label">{isPublicHost ? "EMAIL ACCOUNT" : "PI NETWORK IDENTITY"}</span><strong>{user.displayName || user.username}</strong>
                <span className="ct-overview-identity-foot">Connected account</span>
                <Link href="/pi/dashboard/profile">View account profile <span aria-hidden="true">↗</span></Link>
              </aside>
            </div>
            <div className="ct-overview-hero-meta">
              <span><ShieldCheck size={14} /> Practical cybersecurity development</span><span><Activity size={14} /> Personal progress tracking</span><span><FlaskConical size={14} /> Applied security practice</span>
            </div>
          </section>
          <section className="ct-overview-performance" aria-labelledby="ct-overview-performance-title">
            <div className="ct-overview-section-head">
              <div><span className="ct-overview-eyebrow">YOUR DEVELOPMENT</span><h2 id="ct-overview-performance-title">Performance at a glance</h2><p>A summary of your recorded learning and practical activity.</p></div>
              <Link href="/pi/dashboard/security/progress" className="ct-overview-text-link">Full performance report <span aria-hidden="true">→</span></Link>
            </div>
            <div className="ct-overview-metrics">
              <article className="ct-overview-xp-card">
                <div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><Zap size={19} /></span><span className="ct-overview-metric-tag">EXPERIENCE</span></div>
                <span className="ct-overview-metric-label">Total experience points</span>
                <strong>{progress ? progress.total_xp.toLocaleString() : "—"} <small>XP</small></strong>
                <div className="ct-overview-level-line"><span>Current level</span><b>{progress?.current_level ?? "—"}</b></div>
              </article>
              {metricCards.map(({ label, value, detail, icon: Icon, tone, href }) => (
                <Link href={href} className={"ct-overview-metric-card tone-" + tone} key={label}>
                  <div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><Icon size={19} /></span><span className="ct-overview-metric-arrow" aria-hidden="true">↗</span></div>
                  <span className="ct-overview-metric-label">{label}</span><strong>{value.toLocaleString()}</strong><span className="ct-overview-metric-detail">{detail}</span>
                </Link>
              ))}
            </div>
          </section>
          <section className="ct-overview-workspace" aria-labelledby="ct-overview-workspace-title">
            <div className="ct-overview-section-head"><div><span className="ct-overview-eyebrow">PLATFORM WORKSPACE</span><h2 id="ct-overview-workspace-title">Your security capabilities</h2><p>Access the core environments that support your cybersecurity development.</p></div></div>
            <div className="ct-overview-modules">
              <Link href="/pi/dashboard/security" className="ct-overview-module module-clinic"><span className="ct-overview-module-index">01</span><span className="ct-overview-module-icon"><ShieldCheck size={23} /></span><span className="ct-overview-module-kicker">ASSESS & STRENGTHEN</span><strong>Security Clinic</strong><span className="ct-overview-module-description">Assess your personal security posture, identify weaknesses and work through practical improvement priorities.</span><span className="ct-overview-module-link">Open Security Clinic <b>→</b></span></Link>
              <Link href="/pi/dashboard/academy" className="ct-overview-module module-academy"><span className="ct-overview-module-index">02</span><span className="ct-overview-module-icon"><GraduationCap size={23} /></span><span className="ct-overview-module-kicker">LEARN & DEVELOP</span><strong>Learning Academy</strong><span className="ct-overview-module-description">Build structured knowledge across account protection, digital safety, fraud prevention and cryptocurrency security.</span><span className="ct-overview-module-link">Enter Learning Academy <b>→</b></span></Link>
              <Link href="/pi/dashboard/simulations" className="ct-overview-module module-simulation"><span className="ct-overview-module-index">03</span><span className="ct-overview-module-icon"><FlaskConical size={23} /></span><span className="ct-overview-module-kicker">INVESTIGATE & RESPOND</span><strong>Simulation Lab</strong><span className="ct-overview-module-description">Work through realistic threat scenarios, evaluate evidence and practise sound security decisions.</span><span className="ct-overview-module-link">Enter Simulation Lab <b>→</b></span></Link>
              <Link href="/pi/dashboard/adventure" className="ct-overview-module module-adventure"><span className="ct-overview-module-index">04</span><span className="ct-overview-module-icon"><Activity size={23} /></span><span className="ct-overview-module-kicker">APPLY & NAVIGATE</span><strong>Cyber Adventure</strong><span className="ct-overview-module-description">Apply your knowledge in guided missions involving real-world digital threats and incident decisions.</span><span className="ct-overview-module-link">Continue Adventure <b>→</b></span></Link>
              <Link href="/pi/dashboard/competition" className="ct-overview-module module-competition"><span className="ct-overview-module-index">05</span><span className="ct-overview-module-icon"><Trophy size={23} /></span><span className="ct-overview-module-kicker">COLLABORATE & COMPETE</span><strong>Competition Centre</strong><span className="ct-overview-module-description">Participate in individual and community competitions, track matches and develop through collaboration.</span><span className="ct-overview-module-link">Open Competition Centre <b>→</b></span></Link>
            </div>
          </section>
          <section className="ct-overview-lower-grid">
            <div className="ct-overview-panel ct-overview-achievements">
              <div className="ct-overview-panel-head"><div><span className="ct-overview-eyebrow">RECOGNITION</span><h2>Recent achievements</h2></div><Link href="/pi/dashboard/profile">View all <span aria-hidden="true">→</span></Link></div>
              {completedAchievements.length ? (
                <div className="ct-overview-achievement-list">
                  {completedAchievements.map((item) => {
                    const badge = item.achievement!;
                    const earnedDate = new Date(item.earned_at);
                    const validDate = !Number.isNaN(earnedDate.getTime());
                    return <article className="ct-overview-achievement" key={badge.id + "-" + item.earned_at}>
                      <span className="ct-overview-achievement-icon" aria-hidden="true">{badge.icon === "trophy" ? "🏆" : badge.icon === "award" ? "✧" : "◇"}</span>
                      <span className="ct-overview-achievement-copy"><strong>{badge.title}</strong><span>{badge.description}</span><small>{badge.category.replaceAll("_", " ")} · {validDate ? new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(earnedDate) : "Date unavailable"}</small></span>
                      <span className={"ct-overview-rarity rarity-" + badge.rarity}>{badge.rarity}</span>
                    </article>;
                  })}
                </div>
              ) : (
                <div className="ct-overview-empty"><span className="ct-overview-empty-icon"><Award size={22} /></span><strong>Your milestones will appear here</strong><p>As you complete lessons, assessments, simulations, missions and competitions, your earned achievements will be recorded here.</p></div>
              )}
            </div>
            <div className="ct-overview-panel ct-overview-security-note">
              <span className="ct-overview-eyebrow">SECURITY WARNING</span><span className="ct-overview-note-icon"><ShieldCheck size={24} /></span>
              <h2>Verify before you trust.</h2><p>Never share your OTPs, PINs, passwords, recovery phrases or private keys. Legitimate support teams will never ask for them. Verify links, requests and crypto transactions through trusted channels before taking action.</p>
            </div>
          </section>
          <div className="ct-overview-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
          </div>
        </div>
      </section>
      <style jsx>{`
        .ct-overview-shell{
          position:relative;isolation:isolate;max-width:1160px;margin:0 auto;
          padding:clamp(22px,4.5vw,52px);
          border:1px solid rgba(83,198,189,.27);border-radius:24px;
          background:radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%);
          box-shadow:0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055);
        }
        .ct-overview-footer-divider{
          width:100%;height:1px;margin:84px 0 0;
          background:rgba(207,225,239,.2);
          box-shadow:0 1px 0 rgba(255,255,255,.025);
        }
        .ct-overview-shell .cybakong-brand-footer-content{
          margin:14px 0 0;padding:0 0 2px;border:0;
        }
        @media(max-width:680px){
          .ct-overview-shell{padding:24px 18px!important;border-radius:20px!important}
          .ct-overview-footer-divider{margin-top:72px}
          .ct-overview-shell .cybakong-brand-footer-content{margin-top:14px;padding-top:0}
        }
      `}</style>
    </main>
  );
}
