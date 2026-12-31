"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import { useRouter } from "next/navigation";
import { Activity, Award, Flame, FlaskConical, Gamepad2, GraduationCap, ShieldCheck, Trophy, UserRound, LayoutDashboard, Settings, Zap, Sparkles } from "lucide-react";

type PiUser = { uid: string; username: string; displayName?: string };
type PiProgress = { total_xp: number; current_level: number; lessons_started: number; lessons_completed: number; challenges_attempted: number; challenges_completed: number; simulations_started: number; simulations_completed: number; adventure_episodes_completed: number; current_streak: number; longest_streak: number };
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
    const hostname = window.location.hostname.toLowerCase();
    const isPublicHost = hostname === "cybakong.verifybeforeyoutrust.com" ||
      hostname.endsWith(".vercel.app") ||
      hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const loadPublicWorkspace = async () => {
      const [sessionResponse, progressResponse] = await Promise.all([
        fetch("/api/cybakong/session", { method: "GET", cache: "no-store", credentials: "same-origin" }),
        fetch("/api/cybakong/progress", { method: "GET", cache: "no-store", credentials: "same-origin" }),
      ]);
      const [sessionData, progressData] = await Promise.all([
        sessionResponse.json().catch(() => ({})),
        progressResponse.json().catch(() => ({})),
      ]);
      if (!sessionResponse.ok || !sessionData.authenticated || !sessionData.user?.uid) {
        router.replace("/login?next=%2Fcybakong%2Fdashboard");
        return;
      }
      if (!progressResponse.ok || !progressData.progress) {
        if (active) setLoadError(progressData.error || "Your public CybaKong progress could not be loaded.");
        return;
      }
      if (active) {
        setUser(sessionData.user);
        setProgress(progressData.progress);
        setAchievements(Array.isArray(progressData.achievements) ? progressData.achievements : []);
      }
    };
    const loadPiWorkspace = async () => {
      await fetch("/api/pi/competition/statistics", { method: "GET", cache: "no-store", credentials: "same-origin" }).catch(() => null);
      const response = await fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (active) setLoadError(data.error || "A temporary connection problem prevented your dashboard from loading.");
        return;
      }
      if (!data.authenticated || !data.user?.username) { router.replace("/pi"); return; }
      if (!data.profile?.onboardingComplete) { router.replace("/pi/onboarding"); return; }
      if (active) {
        setUser(data.user);
        setProgress(data.progress ?? { total_xp: 0, current_level: 1, lessons_started: 0, lessons_completed: 0, challenges_attempted: 0, challenges_completed: 0, simulations_started: 0, simulations_completed: 0, adventure_episodes_completed: 0 });
        setAchievements(Array.isArray(data.achievements) ? data.achievements : []);
      }
    };
    (isPublicHost ? loadPublicWorkspace() : loadPiWorkspace())
      .catch(() => {
        if (active) setLoadError("We could not reach CybaKong. Your current page has been preserved; please try again.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [router, retryCount]);

  async function signOut() {
    setSigningOut(true);
    try {
      const isPublicHost = window.location.hostname === "cybakong.verifybeforeyoutrust.com" || window.location.hostname.endsWith(".vercel.app") ||
        window.location.hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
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
      router.replace("/pi");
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

  const isPublicHost = typeof window !== "undefined" && (
    window.location.hostname === "cybakong.verifybeforeyoutrust.com" ||
    window.location.hostname.endsWith(".vercel.app") ||
    window.location.hostname === process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase()
  );

  const completedAchievements = achievements.filter((item) => item.achievement).slice(0, 3);
  const metricCards = [
    { label: "Lessons completed", value: progress?.lessons_completed ?? 0, detail: (progress?.lessons_started ?? 0) + " started", icon: GraduationCap, tone: "teal", href: "/pi/dashboard/academy" },
    { label: "Simulations completed", value: progress?.simulations_completed ?? 0, detail: (progress?.simulations_started ?? 0) + " started", icon: FlaskConical, tone: "blue", href: "/pi/dashboard/simulations" },
    { label: "Adventure episodes", value: progress?.adventure_episodes_completed ?? 0, detail: "successfully completed", icon: Gamepad2, tone: "gold", href: "/pi/dashboard/adventure" },
    { label: "Current streak", value: progress?.current_streak ?? 0, detail: "Best: " + (progress?.longest_streak ?? 0) + " days", icon: Flame, tone: "gold", href: "/pi/dashboard/profile" },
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
          {isPublicHost && (
            <section className="ct-ai-launch-card" aria-labelledby="ct-ai-launch-title">
              <div className="ct-ai-launch-mark"><Sparkles size={25}/></div>
              <div className="ct-ai-launch-copy">
                <span>YOUR CYBERSECURITY COMPANION</span>
                <h2 id="ct-ai-launch-title">Meet your AI Coach</h2>
                <p>Ask questions, understand suspicious messages and get practical, safety-first cybersecurity guidance for everyday digital life.</p>
              </div>
              <Link href="/cybakong/ai-coach" className="ct-ai-launch-link">Open AI Coach <span aria-hidden="true">→</span></Link>
            </section>
          )}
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
        .ct-ai-launch-card{display:flex;align-items:center;gap:18px;margin:26px 0;padding:22px 24px;border:1px solid rgba(93,204,194,.36);border-radius:18px;background:linear-gradient(115deg,#102e3d,#123b43 70%,#183c46);box-shadow:0 14px 34px rgba(0,0,0,.16)}
        .ct-ai-launch-mark{width:52px;height:52px;flex:0 0 52px;display:grid;place-items:center;border-radius:15px;background:#1b5058;color:#86e4d9}
        .ct-ai-launch-copy{flex:1;min-width:0}.ct-ai-launch-copy>span{font-size:10px;letter-spacing:.13em;font-weight:800;color:#7cdbd1}
        .ct-ai-launch-copy h2{font-size:21px;color:#f1fbfb;margin:5px 0}.ct-ai-launch-copy p{font-size:13px;line-height:1.55;color:#b4cbd0;margin:0;max-width:650px}
        .ct-ai-launch-link{display:inline-flex;align-items:center;gap:10px;padding:11px 15px;border-radius:10px;background:#67d2c7;color:#082832;text-decoration:none;font-size:13px;font-weight:800;white-space:nowrap}
        @media(max-width:650px){.ct-ai-launch-card{align-items:flex-start;flex-wrap:wrap;padding:18px}.ct-ai-launch-copy{flex-basis:calc(100% - 72px)}.ct-ai-launch-link{margin-left:70px}}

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
