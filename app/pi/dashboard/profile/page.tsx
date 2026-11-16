"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import CyberTrustLoading from "@/components/pi/CyberTrustLoading";
import { useRouter } from "next/navigation";
import { LayoutDashboard, UserRound, GraduationCap, ShieldCheck, Zap, Activity, Settings, FlaskConical } from "lucide-react";

type Achievement = {
  earned_at: string;
  achievement: {
    id: string; title: string; description: string; category: string;
    rarity: "common" | "rare" | "epic" | "legendary"; icon: string; xp_reward: number;
  } | null;
};
type Activity = { id: string; activity_type: string; title: string; description: string | null; xp_earned: number; created_at: string };
type Progress = {
  total_xp: number; current_level: number; lessons_started: number; lessons_completed: number;
  challenges_attempted: number; challenges_completed: number; correct_challenges: number;
  simulations_completed: number; simulations_total: number; simulations_started: number;
  flags_found: number; current_streak: number; longest_streak: number; last_activity_at: string | null;
  modules_completed: number;
};
type ProfileData = {
  user: { uid: string; username: string };
  profile: { createdAt: string; lastLoginAt: string; updatedAt: string; countryCode?: string | null; countryName?: string | null; region?: string | null; preferredLanguage?: string | null } | null;
  progress: Progress;
  achievements: Achievement[];
  activity: Activity[];
};

const LEVEL_XP_THRESHOLDS = [0, 500, 1200, 2000, 3000, 4500, 6500, 10000, 14000, 19000, 25000, 32000, 40000, 50000, 62000, 76000, 92000, 110000, 132000, 160000];

const nav = [
  { label: "Overview", href: "/pi/dashboard", Icon: LayoutDashboard },
  { label: "My profile", href: "/pi/dashboard/profile", Icon: UserRound },
  { label: "Learning academy", href: "/pi/dashboard/academy", Icon: GraduationCap },
  { label: "Security centre", href: "/pi/dashboard/security", Icon: ShieldCheck },
  { label: "Challenges", href: "/pi/dashboard/challenges", Icon: Zap },
  { label: "Pi activity", href: "/pi/dashboard/activity", Icon: Activity },
  { label: "Settings", href: "/pi/dashboard/settings", Icon: Settings },
];

function formatDate(value?: string | null) {
  if (!value) return "Not yet recorded";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Not available" :
    new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(date);
}
function formatRelative(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recent activity";
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }).format(date);
}
function badgeIcon(icon: string) {
  const icons: Record<string, string> = { "book-open": "▤", "scan-eye": "◎", "shield-check": "⬡", flame: "♨", award: "✧" };
  return icons[icon] ?? "✧";
}

export default function CyberTrustProfilePage() {
  const router = useRouter();
  const [data, setData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copyLabel, setCopyLabel] = useState("Copy UID");
  const [showFullUid, setShowFullUid] = useState(false);

  const loadProfile = useCallback(async () => {
    try {
      // Refresh competition achievement eligibility first. The statistics API
      // awards qualifying badges idempotently into the shared Pi achievement
      // tables, which the profile response below already reads.
      await fetch("/api/pi/competition/statistics", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      }).catch(() => null);

      const response = await fetch("/api/pi/auth", { method: "GET", cache: "no-store", credentials: "same-origin" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.authenticated || !result.user?.uid) {
        router.replace("/");
        return;
      }
      setData({
        user: result.user,
        profile: result.profile ?? null,
        progress: result.progress ?? {
          total_xp: 0, current_level: 1, lessons_started: 0, lessons_completed: 0,
          challenges_attempted: 0, challenges_completed: 0, correct_challenges: 0,
          simulations_completed: 0, simulations_total: 0, simulations_started: 0, flags_found: 0, current_streak: 0, longest_streak: 0, last_activity_at: null, modules_completed: 0,
        },
        achievements: result.achievements ?? [],
        activity: result.activity ?? [],
      });
    } catch {
      router.replace("/");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { void loadProfile(); }, [loadProfile]);

  const stats = useMemo(() => {
    if (!data) return null;
    const p = data.progress;
    const challengeRate = p.challenges_attempted > 0
      ? Math.round((p.correct_challenges / p.challenges_attempted) * 100) : 0;
    const lessonRate = p.lessons_started > 0
      ? Math.min(100, Math.round((p.lessons_completed / p.lessons_started) * 100)) : 0;
    const levelIndex = Math.max(0, Math.min(LEVEL_XP_THRESHOLDS.length - 1, p.current_level - 1));
    const currentThreshold = LEVEL_XP_THRESHOLDS[levelIndex];
    const nextThreshold = LEVEL_XP_THRESHOLDS[levelIndex + 1];
    const maxLevelReached = nextThreshold === undefined;
    const xpPerLevel = maxLevelReached ? 1 : nextThreshold - currentThreshold;
    const xpInLevel = maxLevelReached ? 1 : Math.max(0, Math.min(xpPerLevel, p.total_xp - currentThreshold));
    return { challengeRate, lessonRate, xpPerLevel, xpInLevel, xpRemaining: maxLevelReached ? 0 : xpPerLevel - xpInLevel, maxLevelReached };
  }, [data]);

  async function copyUid() {
    if (!data?.user.uid) return;
    try {
      await navigator.clipboard.writeText(data.user.uid);
      setCopyLabel("Copied!");
      window.setTimeout(() => setCopyLabel("Copy UID"), 1800);
    } catch { setCopyLabel("Copy unavailable"); }
  }

  if (loading || !data || !stats) {
    return <CyberTrustLoading message="Loading your CyberTrust profile…" />;
  }

  const { user, profile, progress, achievements, activity } = data;
  const initial = user.username.slice(0, 1).toUpperCase();
  const maskedUid = user.uid.length > 14 ? user.uid.slice(0, 6) + "••••••" + user.uid.slice(-5) : user.uid;
  const earnedCount = achievements.filter((item) => item.achievement).length;

  return (
    <main className="ct-dashboard-app ct-profile-v2">
      <CyberTrustNavigation />

      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>My profile</strong></div>
          <div className="ct-topbar-user"><span className="ct-avatar">{initial}</span><span>{user.username}</span></div>
        </header>

        <div className="ct-dashboard-content ct-profile-content ct-profile-v2-content">
          <section className="ct-profile-hero">
            <div className="ct-profile-orbit"><div className="ct-profile-avatar-xl">{initial}</div><span className="ct-level-chip">LVL {progress.current_level}</span></div>
            <div className="ct-profile-hero-copy">
              <span className="ct-eyebrow">YOUR CYBERTRUST IDENTITY</span>
              <h1>{user.username}</h1>
              <div className="ct-profile-rank"><span>◎</span> CYBERSECURITY LEARNER</div>
              <div className="ct-profile-hero-actions">
                <Link href="/pi/dashboard/activity" className="ct-profile-action ct-profile-action-primary">◷ <span>Activity history</span></Link>
                <Link href="/pi/dashboard/settings" className="ct-profile-action">⚙ <span>Settings</span></Link>
              </div>
              <div className="ct-profile-meta"><span>◷ Joined {formatDate(profile?.createdAt)}</span><span>◉ Pi Network verified</span></div>
              <div className="ct-profile-meta ct-profile-region-meta">
                <span>◎ {profile?.countryName || "Country not set"}{profile?.region ? ` · ${profile.region}` : ""}</span>
                <span>Language: {(profile?.preferredLanguage || "en").toUpperCase()}</span>
              </div>
            </div>
          </section>

          <section className="ct-xp-feature">
            <div className="ct-xp-symbol">ϟ</div>
            <div className="ct-xp-copy"><span>TOTAL EXPERIENCE POINTS</span><strong>{progress.total_xp.toLocaleString()}</strong><small>XP earned through CyberTrust activity</small></div>
            <div className="ct-xp-level">LEVEL <b>{progress.current_level}</b></div>
          </section>

          <section className="ct-profile-stat-grid" aria-label="CyberTrust performance statistics">
            <article className="ct-profile-stat-card stat-teal"><span className="ct-stat-icon">◎</span><strong>{progress.lessons_completed}</strong><span>LESSONS COMPLETED</span><small>{progress.lessons_started} started</small></article>
            <article className="ct-profile-stat-card stat-violet"><span className="ct-stat-icon"><FlaskConical size={26} strokeWidth={2} aria-hidden="true" /></span><strong>{progress.simulations_completed}</strong><span>SIMULATIONS COMPLETED</span><small>{progress.simulations_started.toLocaleString()} started</small></article>
            <article className="ct-profile-stat-card stat-gold"><span className="ct-stat-icon">♨</span><strong>{progress.current_streak}</strong><span>DAY STREAK</span><small>Best: {progress.longest_streak} days</small></article>
            <article className="ct-profile-stat-card stat-blue"><span className="ct-stat-icon">⚑</span><strong>{progress.flags_found}</strong><span>FLAGS FOUND</span><small>Security exercises</small></article>
          </section>

          <section className="ct-profile-progress-card">
            <div className="ct-profile-section-title"><div><span className="ct-eyebrow">KEEP MOVING FORWARD</span><h2>{stats.maxLevelReached ? "Maximum level reached" : `Progress to level ${progress.current_level + 1}`}</h2></div><strong>{Math.round((stats.xpInLevel / stats.xpPerLevel) * 100)}%</strong></div>
            <div className="ct-profile-progress-track"><span style={{ width: (stats.xpInLevel / stats.xpPerLevel * 100) + "%" }} /></div>
            <div className="ct-profile-progress-foot"><span>{stats.maxLevelReached ? "Level 20 completed" : `${stats.xpInLevel.toLocaleString()} / ${stats.xpPerLevel.toLocaleString()} XP in this level`}</span><span>{stats.maxLevelReached ? "Maximum level" : `${stats.xpRemaining.toLocaleString()} XP to go`}</span></div>
          </section>

          <section className="ct-profile-section-v2">
            <div className="ct-profile-section-title"><div><span className="ct-eyebrow">YOUR LEARNING JOURNEY</span><h2>Learning progress</h2></div><Link href="/pi/dashboard/academy">Open academy →</Link></div>
            <div className="ct-learning-progress-row"><div><span>Lessons completed</span><strong>{progress.lessons_completed} / {progress.lessons_started || 0}</strong></div><div className="ct-learning-track"><span style={{ width: stats.lessonRate + "%" }} /></div><small>{stats.lessonRate}%</small></div>
            <div className="ct-learning-progress-row"><div><span>Modules completed</span><strong>{progress.modules_completed}</strong></div><div className="ct-learning-track"><span style={{ width: Math.min(100, (progress.modules_completed / 40) * 100) + "%" }} /></div><small>{Math.round((progress.modules_completed / 40) * 100)}%</small></div>
            <div className="ct-learning-progress-row"><div><span>Challenge accuracy</span><strong>{progress.correct_challenges} / {progress.challenges_attempted} correct</strong></div><div className="ct-learning-track violet"><span style={{ width: stats.challengeRate + "%" }} /></div><small>{stats.challengeRate}%</small></div>
            <div className="ct-learning-progress-row"><div><span>Simulations completed</span><strong>{progress.simulations_completed.toLocaleString()} / {progress.simulations_started.toLocaleString()}</strong></div><div className="ct-learning-track"><span style={{ width: (progress.simulations_started > 0 ? Math.min(100, (progress.simulations_completed / progress.simulations_started) * 100) : 0) + "%" }} /></div><small>{progress.simulations_started > 0 ? Math.round((progress.simulations_completed / progress.simulations_started) * 100) : 0}%</small></div>
            <p className="ct-profile-data-note">Your progress updates as completed lessons, challenge results and simulation completions are recorded.</p>
          </section>

          <section className="ct-profile-section-v2">
            <div className="ct-profile-section-title"><div><span className="ct-eyebrow">COLLECT AND UNLOCK</span><h2>Achievement locker</h2><p>Milestones earned on your CyberTrust journey.</p></div><span className="ct-achievement-count">{earnedCount} EARNED</span></div>
            {earnedCount ? <div className="ct-achievement-grid">{achievements.filter((item) => item.achievement).map((item) => {
              const badge = item.achievement!;
              return <article className={"ct-achievement-card rarity-" + badge.rarity} key={badge.id}><div className="ct-achievement-icon">{badgeIcon(badge.icon)}</div><strong>{badge.title}</strong><span>{badge.rarity.toUpperCase()}</span><small>Earned {formatDate(item.earned_at)}</small></article>;
            })}</div> : <div className="ct-empty-achievements"><span>✧</span><div><strong>Your achievement locker is ready</strong><p>Complete lessons, security challenges and head-to-head competitions to earn your first badge. Your achievements will appear here automatically.</p></div></div>}
          </section>

          <section className="ct-profile-section-v2">
            <div className="ct-profile-section-title"><div><span className="ct-eyebrow">RECENT ACTIVITY</span><h2>Your activity timeline</h2></div><Link href="/pi/dashboard/activity">View all →</Link></div>
            {activity.length ? <div className="ct-activity-list">{activity.map((item) => <article className="ct-activity-item" key={item.id}><span className="ct-activity-dot">•</span><div><strong>{item.title}</strong><p>{item.description || item.activity_type}</p><small>{formatRelative(item.created_at)}</small></div>{item.xp_earned > 0 && <b>+{item.xp_earned} XP</b>}</article>)}</div> : <div className="ct-empty-activity"><span>◷</span><div><strong>Your journey starts here</strong><p>When you complete a lesson, challenge or security exercise, your activity will be recorded here.</p></div></div>}
          </section>

          <section className="ct-profile-section-v2">
            <div className="ct-profile-section-title"><div><span className="ct-eyebrow">YOUR REGIONAL EXPERIENCE</span><h2>Learning region</h2></div><Link href="/pi/dashboard/settings">Edit preferences →</Link></div>
            <div className="ct-profile-data-note">{profile?.countryName ? `${profile.countryName}${profile.region ? `, ${profile.region}` : ""}` : "No regional preference selected yet."} · Used to personalise relevant examples and learning content. Your selection is not a verified location.</div>
          </section>

          <section className="ct-profile-section-v2 ct-profile-account-section">
            <div className="ct-profile-section-title"><div><span className="ct-eyebrow">ACCOUNT CENTRE</span><h2>Pi Network account</h2></div><span className="ct-profile-verified">● Connected</span></div>
            <div className="ct-account-detail-grid">
              <div><span>Pi username</span><strong>{user.username}</strong></div>
              <div><span>Pi Network UID</span><strong className="ct-uid-value">{showFullUid ? user.uid : maskedUid}</strong><button type="button" className="ct-copy-button" onClick={() => setShowFullUid((value) => !value)}>{showFullUid ? "Hide UID" : "Show UID"}</button><button type="button" className="ct-copy-button" onClick={copyUid}>{copyLabel}</button></div>
              <div><span>Profile created</span><strong>{formatDate(profile?.createdAt)}</strong></div>
              <div><span>Last successful sign-in</span><strong>{formatDate(profile?.lastLoginAt)}</strong></div>
            </div>
          </section>

          <section className="ct-profile-security-note"><span className="ct-security-symbol">◇</span><div><strong>Protect your Pi identity</strong><p>CyberTrust will never request your wallet passphrase, private keys or recovery phrase. Keep those credentials private.</p></div></section>
          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Account identity verified by Pi Network.</span></footer>
        </div>
      </section>
    </main>
  );
}
