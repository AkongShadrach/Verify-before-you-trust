"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Building2, CalendarDays, ChartNoAxesCombined, FlaskConical, Gamepad2, GraduationCap, RefreshCw, ShieldCheck, Target, UserRound, Zap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";

type DomainScore = { domainId: string; title: string; score: number | null; applicable?: number; questionCount?: number };
type AssessmentAttempt = {
  id: string; assessment_scope: "full" | "domain"; domain_id?: string | null;
  question_count: number; answered_count?: number; applicable_count: number;
  overall_score: number; domain_scores: DomainScore[]; completed_at: string;
  organisation_name?: string;
};
type LessonRow = { lesson_id: string; module_slug: string; status: string; completed_at?: string | null; knowledge_check_score?: number | null; knowledge_check_total?: number | null };
type SimulationAttempt = { id: string; scenario_id: string; scenario_title: string; scenario_category?: string | null; status: string; xp_awarded?: number | null; started_at: string; completed_at?: string | null; risk_score?: number | null };
type ActivityData = {
  personal: AssessmentAttempt[]; business: AssessmentAttempt[];
  lessons: LessonRow[]; lessonSummary: { lessonsStarted: number; lessonsCompleted: number; modulesCompleted: number; moduleXpAwarded: number };
  simulations: SimulationAttempt[]; adventure: { campaigns: number; episodes: number; completedEpisodes: number; totalXp: number };
  profile: { total_xp: number; current_level: number; current_streak?: number; longest_streak?: number };
  achievements: number;
};
const emptyData: ActivityData = {
  personal: [], business: [], lessons: [], lessonSummary: { lessonsStarted: 0, lessonsCompleted: 0, modulesCompleted: 0, moduleXpAwarded: 0 },
  simulations: [], adventure: { campaigns: 0, episodes: 0, completedEpisodes: 0, totalXp: 0 },
  profile: { total_xp: 0, current_level: 1 }, achievements: 0,
};
const scoreColor = (score: number | null) => score === null ? "#91a7b2" : score >= 80 ? "#66d6ae" : score >= 60 ? "#e9c477" : "#f18b8b";
const dateLabel = (value?: string | null) => {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric" }).format(date);
};
async function readJson(url: string) {
  const response = await fetch(url, { credentials: "same-origin", cache: "no-store" });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "A progress source could not be loaded.");
  return data;
}

export default function SecurityProgressPage() {
  const [data, setData] = useState<ActivityData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [personal, business, learning, simulations, adventure, auth] = await Promise.all([
        readJson("/api/pi/security/personal-assessment"),
        readJson("/api/pi/security/business-assessment"),
        readJson("/api/pi/learning/lesson-progress"),
        readJson("/api/pi/simulations/attempts?limit=100"),
        readJson("/api/pi/adventure/campaigns"),
        readJson("/api/pi/auth"),
      ]);
      if (!auth.authenticated || !auth.user) throw new Error("Your CyberTrust session has expired. Sign in with Pi again.");
      const lessonRows = Array.isArray(learning.lessons) ? learning.lessons as LessonRow[] : [];
      const simulationRows = Array.isArray(simulations.attempts) ? simulations.attempts as SimulationAttempt[] : [];
      const adventureTotals = adventure.totals ?? {};
      setData({
        personal: Array.isArray(personal.attempts) ? personal.attempts : [],
        business: Array.isArray(business.attempts) ? business.attempts : [],
        lessons: lessonRows,
        lessonSummary: learning.summary ?? { lessonsStarted: lessonRows.length, lessonsCompleted: lessonRows.filter((row) => row.status === "completed").length, modulesCompleted: 0, moduleXpAwarded: 0 },
        simulations: simulationRows,
        adventure: {
          campaigns: Number(adventureTotals.campaigns ?? 0), episodes: Number(adventureTotals.episodes ?? 0),
          completedEpisodes: Number(adventureTotals.completedEpisodes ?? 0), totalXp: Number(adventureTotals.totalXp ?? 0),
        },
        profile: auth.progress ?? emptyData.profile,
        achievements: Array.isArray(auth.achievements) ? auth.achievements.length : 0,
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your progress could not be loaded.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const personalLatest = data.personal[0] ?? null;
  const businessLatest = data.business[0] ?? null;
  const assessments = data.personal.length + data.business.length;
  const simulationLabAttempts = data.simulations.filter((item) => item.scenario_category !== "cybertrust_adventure");
  const completedSimulations = simulationLabAttempts.filter((item) => item.status === "completed");
  const uniqueCompletedScenarios = new Set(completedSimulations.map((item) => item.scenario_id)).size;
  const latestActivity = useMemo(() => [
    ...data.lessons.filter((item) => item.status === "completed").map((item) => ({ key: "lesson-" + item.lesson_id, title: item.lesson_id.replaceAll("-", " "), type: "Learning completed", date: item.completed_at ?? null, href: "/pi/dashboard/academy" })),
    ...completedSimulations.map((item) => ({ key: "simulation-" + item.id, title: item.scenario_title || item.scenario_id, type: "Simulation completed", date: item.completed_at ?? null, href: "/pi/dashboard/simulations" })),
    ...data.personal.map((item) => ({ key: "personal-" + item.id, title: "Personal security assessment", type: "Security Clinic", date: item.completed_at, href: "/pi/dashboard/security" })),
    ...data.business.map((item) => ({ key: "business-" + item.id, title: item.organisation_name || "Business security assessment", type: "Business Security Clinic", date: item.completed_at, href: "/pi/dashboard/security/business/assessment" })),
  ].sort((a, b) => new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime()).slice(0, 8), [data]);

  function AssessmentPanel({ title, subtitle, icon, attempt, href }: {
    title: string; subtitle: string; icon: "personal" | "business"; attempt: AssessmentAttempt | null; href: string;
  }) {
    const Icon = icon === "personal" ? UserRound : Building2;
    return <article className="ct-progress-panel">
      <div className="ct-progress-panel-head"><span className="ct-progress-icon"><Icon size={22}/></span><span className="ct-progress-kicker">{subtitle}</span></div>
      <h3>{title}</h3>
      {attempt ? <>
        <div className="ct-progress-score-row"><strong style={{ color: scoreColor(Number(attempt.overall_score)) }}>{Math.round(Number(attempt.overall_score))}<small>/100</small></strong><span>Latest score</span></div>
        <p className="ct-progress-meta"><CalendarDays size={14}/> {dateLabel(attempt.completed_at)} · {attempt.question_count} questions</p>
        <div className="ct-progress-track"><i style={{ width: Math.max(0, Math.min(100, Number(attempt.overall_score))) + "%", background: scoreColor(Number(attempt.overall_score)) }}/></div>
        <div className="ct-progress-domains">{attempt.domain_scores?.slice(0, 3).map((domain) => <div key={domain.domainId}><span>{domain.title}</span><b style={{ color: scoreColor(domain.score) }}>{domain.score === null ? "—" : domain.score + "%"}</b></div>)}</div>
      </> : <p className="ct-progress-empty">No completed assessment yet. Complete your first assessment to establish a baseline.</p>}
      <Link href={href} className="ct-progress-link">{attempt ? "Open assessment and history" : "Start assessment"} <ArrowRight size={16}/></Link>
    </article>;
  }

  return <main className="ct-dashboard-app ct-clinic-app">
    <CyberTrustNavigation/>
    <section className="ct-main-area">
      <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">CyberTrust</span><span className="ct-breadcrumb-divider">/</span><strong>Progress &amp; Assessment</strong></div><span className="ct-academy-top-label"><ChartNoAxesCombined size={16}/> YOUR JOURNEY</span></header>
      <div className="ct-dashboard-content ct-security-progress-content">
        <section className="ct-progress-hero">
          <span className="ct-eyebrow">CYBERTRUST · YOUR SECURITY JOURNEY</span>
          <h1>My CyberTrust Journey</h1>
          <p>Your learning, practical skills, security performance and achievements in one place. Track your progress and see what to work on next.</p>
          <div className="ct-progress-summary">
            <div><span>TOTAL EXPERIENCE</span><strong>{loading ? "—" : data.profile.total_xp.toLocaleString() + " XP"}</strong></div>
            <div><span>YOUR LEVEL</span><strong>{loading ? "—" : "Level " + data.profile.current_level}</strong></div>
            <div><span>ACHIEVEMENTS</span><strong>{loading ? "—" : data.achievements}</strong></div>
          </div>
        </section>

        {error && <div className="ct-progress-error" role="alert">{error}<button onClick={() => void load()}><RefreshCw size={14}/> Try again</button></div>}
        {loading ? <div className="ct-progress-loading">Loading your CyberTrust journey…</div> : <>
          <section className="ct-journey-grid" aria-label="Journey progress">
            <article className="ct-journey-card"><span className="ct-journey-icon"><GraduationCap/></span><span className="ct-progress-kicker">LEARNING ACADEMY</span><strong>{data.lessonSummary.lessonsCompleted}</strong><b>Lessons completed</b><small>{data.lessonSummary.lessonsStarted} started · {data.lessonSummary.modulesCompleted} modules completed</small><Link href="/pi/dashboard/academy">Continue learning <ArrowRight size={15}/></Link></article>
            <article className="ct-journey-card"><span className="ct-journey-icon"><FlaskConical/></span><span className="ct-progress-kicker">SIMULATION LAB</span><strong>{uniqueCompletedScenarios}</strong><b>Unique scenarios completed</b><small>{simulationLabAttempts.length} saved attempts · {completedSimulations.length} completed attempts</small><Link href="/pi/dashboard/simulations">Enter Simulation Lab <ArrowRight size={15}/></Link></article>
            <article className="ct-journey-card"><span className="ct-journey-icon"><Gamepad2/></span><span className="ct-progress-kicker">CYBER ADVENTURE</span><strong>{data.adventure.completedEpisodes}/{data.adventure.episodes}</strong><b>Episodes completed</b><small>{data.adventure.campaigns} active story campaigns</small><Link href="/pi/dashboard/adventure">Continue your adventure <ArrowRight size={15}/></Link></article>
            <article className="ct-journey-card"><span className="ct-journey-icon"><ShieldCheck/></span><span className="ct-progress-kicker">SECURITY CLINIC</span><strong>{assessments}</strong><b>Assessments completed</b><small>{data.personal.length} personal · {data.business.length} business</small><Link href="/pi/dashboard/security">Open Security Clinic <ArrowRight size={15}/></Link></article>
          </section>

          <section className="ct-progress-panels">
            <AssessmentPanel title="Personal Security" subtitle="INDIVIDUAL SECURITY" icon="personal" attempt={personalLatest} href="/pi/dashboard/security/personal"/>
            <AssessmentPanel title="Business Security" subtitle="ORGANISATIONAL SECURITY" icon="business" attempt={businessLatest} href="/pi/dashboard/security/business/assessment"/>
          </section>

          <section className="ct-progress-two-column">
            <article className="ct-progress-history">
              <div className="ct-progress-section-head"><div><span className="ct-eyebrow">RECENT ACTIVITY</span><h2>Your latest milestones</h2></div><span>{latestActivity.length} records</span></div>
              {latestActivity.length ? latestActivity.map((item) => <Link href={item.href} className="ct-activity-row" key={item.key}><span className="ct-activity-dot"/><span className="ct-activity-copy"><strong>{item.title}</strong><small>{item.type} · {dateLabel(item.date)}</small></span><ArrowRight size={15}/></Link>) : <p className="ct-progress-empty">Your completed learning, simulations and assessments will appear here.</p>}
            </article>
            <article className="ct-progress-history">
              <div className="ct-progress-section-head"><div><span className="ct-eyebrow">RECOGNITION</span><h2>Your achievements</h2></div><Award size={20}/></div>
              <div className="ct-recognition-stat"><Award size={27}/><strong>{data.achievements}</strong><span>earned achievements</span></div>
              <div className="ct-recognition-stat"><Zap size={25}/><strong>{data.profile.current_streak ?? 0}</strong><span>current learning streak</span></div>
              <div className="ct-recognition-stat"><Target size={25}/><strong>{data.profile.longest_streak ?? 0}</strong><span>longest learning streak</span></div>
              <Link href="/pi/dashboard/profile" className="ct-progress-link">View profile and badges <ArrowRight size={16}/></Link>
            </article>
          </section>

          <section className="ct-progress-history">
            <div className="ct-progress-section-head"><div><span className="ct-eyebrow">YOUR RECORD</span><h2>Assessment history</h2></div><span>{assessments} total</span></div>
            {assessments === 0 ? <p className="ct-progress-empty">Your completed assessments will appear here. Start with a personal or business baseline.</p> : <>
              {data.personal.length > 0 && <div className="ct-progress-history-group"><h3><UserRound size={17}/> Personal Security</h3>{data.personal.map((item) => <div className="ct-progress-history-row" key={"p-" + item.id}><div><strong>{item.assessment_scope === "full" ? "Full personal assessment" : "Domain assessment"}</strong><small>{dateLabel(item.completed_at)} · {item.question_count} questions</small></div><b style={{ color: scoreColor(Number(item.overall_score)) }}>{Math.round(Number(item.overall_score))}/100</b></div>)}</div>}
              {data.business.length > 0 && <div className="ct-progress-history-group"><h3><Building2 size={17}/> Business Security</h3>{data.business.map((item) => <div className="ct-progress-history-row" key={"b-" + item.id}><div><strong>{item.organisation_name || "Organisation"} · {item.assessment_scope === "full" ? "Full baseline" : "Domain assessment"}</strong><small>{dateLabel(item.completed_at)} · {item.question_count} questions</small></div><b style={{ color: scoreColor(Number(item.overall_score)) }}>{Math.round(Number(item.overall_score))}/100</b></div>)}</div>}
            </>}
          </section>
        </>}
        <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
      </div>
    </section>
    <style jsx>{`
      .ct-security-progress-content{max-width:1160px;margin:auto;padding-bottom:4rem}
      .ct-progress-hero{padding:clamp(24px,4vw,42px);border:1px solid rgba(83,198,189,.25);border-radius:20px;background:radial-gradient(circle at 85% 10%,rgba(83,198,189,.16),transparent 22rem),linear-gradient(145deg,#102f40,#0b2433);box-shadow:0 16px 36px rgba(0,0,0,.2)}
      .ct-progress-hero h1{margin:10px 0;color:#f2f7fa;font-size:clamp(27px,4.5vw,42px);font-weight:900;letter-spacing:-.035em;line-height:1.15}
      .ct-progress-hero>p{max-width:760px;margin:0;color:#bdd0d9;font-size:14px;line-height:1.8}
      .ct-progress-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:25px}
      .ct-progress-summary>div{padding:14px 16px;border:1px solid rgba(120,166,190,.2);border-radius:13px;background:rgba(5,25,36,.38)}
      .ct-progress-summary span{display:block;color:#83dcd4;font-size:9px;font-weight:900;letter-spacing:.1em}
      .ct-progress-summary strong{display:block;margin-top:7px;color:#f2f7fa;font-size:clamp(19px,3vw,25px);font-weight:900}
      .ct-journey-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin-top:20px}
      .ct-journey-card{min-width:0;padding:18px;border:1px solid rgba(120,166,190,.2);border-radius:16px;background:linear-gradient(145deg,#102f40,#0b2433);display:flex;flex-direction:column;align-items:flex-start;gap:7px}
      .ct-journey-icon{display:grid;place-items:center;width:40px;height:40px;border:1px solid rgba(83,198,189,.3);border-radius:11px;background:rgba(83,198,189,.12);color:#83dfd3}
      .ct-progress-kicker{color:#75d9d0;font-size:9px;font-weight:900;letter-spacing:.12em}
      .ct-journey-card>strong{margin-top:5px;color:#f2f7fa;font-size:29px;font-weight:950}
      .ct-journey-card>b{color:#dce9ef;font-size:12px}
      .ct-journey-card>small{min-height:32px;color:#a9c0cb;font-size:10px;line-height:1.6}
      .ct-journey-card>a{display:flex;align-items:center;gap:6px;margin-top:auto;padding-top:12px;color:#8fe4d9;text-decoration:none;font-size:11px;font-weight:900}
      .ct-progress-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:20px}
      .ct-progress-panel{min-width:0;padding:22px;border:1px solid rgba(120,166,190,.22);border-radius:17px;background:linear-gradient(145deg,#102f40,#0b2433);box-shadow:0 12px 28px rgba(0,0,0,.16)}
      .ct-progress-panel-head{display:flex;align-items:center;gap:12px}
      .ct-progress-icon{display:grid;width:44px;height:44px;place-items:center;border:1px solid rgba(83,198,189,.3);border-radius:12px;background:rgba(83,198,189,.12);color:#83dfd3}
      .ct-progress-panel h3{margin:17px 0 10px;color:#f2f7fa;font-size:20px;font-weight:900}
      .ct-progress-score-row{display:flex;align-items:baseline;gap:10px}.ct-progress-score-row strong{font-size:37px;font-weight:950;line-height:1}.ct-progress-score-row small{font-size:15px}.ct-progress-score-row span{color:#a9c0cb;font-size:12px}
      .ct-progress-meta{display:flex;align-items:center;gap:6px;margin:10px 0;color:#a9c0cb;font-size:11px}
      .ct-progress-track{height:8px;overflow:hidden;border-radius:99px;background:#294b58}.ct-progress-track i{display:block;height:100%;border-radius:99px}
      .ct-progress-domains{display:grid;gap:7px;margin-top:14px}.ct-progress-domains>div{display:flex;justify-content:space-between;gap:12px;color:#bfd0d8;font-size:11px}.ct-progress-domains b{white-space:nowrap}
      .ct-progress-link{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:18px;padding-top:14px;border-top:1px solid rgba(207,225,239,.12);color:#8fe4d9;text-decoration:none;font-size:12px;font-weight:900}
      .ct-progress-two-column{display:grid;grid-template-columns:1.35fr .85fr;gap:16px;margin-top:20px}
      .ct-progress-history{min-width:0;margin-top:20px;padding:22px;border:1px solid rgba(120,166,190,.2);border-radius:17px;background:linear-gradient(145deg,#102a3a,#0b202e)}
      .ct-progress-two-column .ct-progress-history{margin-top:0}
      .ct-progress-section-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px}
      .ct-progress-section-head h2{margin:6px 0 0;color:#f2f7fa;font-size:22px;font-weight:900}
      .ct-progress-section-head>span{color:#8fd7ce;font-size:12px;font-weight:800}
      .ct-activity-row{display:flex;align-items:center;gap:11px;padding:12px 0;border-top:1px solid rgba(207,225,239,.08);color:#dce9ef;text-decoration:none}
      .ct-activity-dot{width:8px;height:8px;flex:0 0 auto;border-radius:50%;background:#73d9ce;box-shadow:0 0 0 4px rgba(115,217,206,.1)}
      .ct-activity-copy{min-width:0;flex:1}.ct-activity-copy strong{display:block;overflow-wrap:anywhere;font-size:12px}.ct-activity-copy small{display:block;margin-top:4px;color:#a9c0cb;font-size:10px}
      .ct-recognition-stat{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid rgba(207,225,239,.08);color:#83dfd3}
      .ct-recognition-stat strong{color:#f2f7fa;font-size:22px;font-weight:950}.ct-recognition-stat span{color:#a9c0cb;font-size:11px}
      .ct-progress-history-group+.ct-progress-history-group{margin-top:22px;padding-top:18px;border-top:1px solid rgba(207,225,239,.12)}
      .ct-progress-history-group h3{display:flex;align-items:center;gap:8px;margin:0 0 10px;color:#8fe4d9;font-size:13px;font-weight:900}
      .ct-progress-history-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 0;border-top:1px solid rgba(207,225,239,.08)}
      .ct-progress-history-row>div{min-width:0}.ct-progress-history-row strong{display:block;overflow-wrap:anywhere;color:#f2f7fa;font-size:13px;font-weight:850}.ct-progress-history-row small{display:block;margin-top:4px;color:#a9c0cb;font-size:10px}.ct-progress-history-row>b{flex:0 0 auto;font-size:15px;font-weight:950}
      .ct-progress-empty,.ct-progress-loading{padding:16px;border:1px solid rgba(120,166,190,.15);border-radius:12px;background:rgba(5,25,36,.28);color:#b8cbd6;font-size:13px;line-height:1.7}
      .ct-progress-error{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;padding:13px;border:1px solid rgba(240,128,128,.3);border-radius:12px;background:rgba(240,128,128,.07);color:#ffc0c0;font-size:12px}
      .ct-progress-error button{display:flex;align-items:center;gap:6px;border:0;background:transparent;color:#91eee1;font-weight:800}
      @media(max-width:900px){.ct-journey-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ct-progress-two-column{grid-template-columns:1fr}}
      @media(max-width:680px){.ct-progress-summary{grid-template-columns:1fr 1fr}.ct-progress-summary>div:first-child{grid-column:span 2}.ct-progress-panels{grid-template-columns:1fr}.ct-progress-panel{padding:19px}.ct-progress-history{padding:17px}.ct-progress-hero{padding:23px 19px}}
    `}</style>
  </main>;
}
