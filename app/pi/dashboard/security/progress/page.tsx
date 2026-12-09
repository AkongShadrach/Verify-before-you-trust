"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, Award, Building2, ChartNoAxesCombined, FlaskConical,
  Gamepad2, GraduationCap, RefreshCw, UserRound,
} from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";

type DomainScore = {
  domainId: string;
  title: string;
  score: number | null;
  applicable?: number;
  questionCount?: number;
};
type AssessmentAttempt = {
  id: string;
  assessment_scope: "full" | "domain";
  domain_id?: string | null;
  question_count: number;
  overall_score: number;
  domain_scores: DomainScore[];
  completed_at: string;
  organisation_name?: string;
};
type PublicClinicAttempt = {
  id: string;
  assessment_type: "personal" | "business";
  domain_id: string;
  organisation_name?: string | null;
  question_count: number;
  overall_score: number;
  domain_scores: DomainScore[];
  completed_at: string;
};
type LessonRow = {
  lesson_id: string;
  module_slug: string;
  status: string;
  completed_at?: string | null;
  knowledge_check_score?: number | null;
  knowledge_check_total?: number | null;
};
type SimulationAttempt = {
  id: string;
  scenario_id: string;
  scenario_title: string;
  scenario_category?: string | null;
  status: string;
  started_at: string;
  completed_at?: string | null;
};
type ActivityData = {
  personal: AssessmentAttempt[];
  business: AssessmentAttempt[];
  lessons: LessonRow[];
  simulations: SimulationAttempt[];
  adventure: {
    campaigns: number;
    episodes: number;
    completedEpisodes: number;
  };
  profile: { total_xp: number; current_level: number };
  achievements: number;
  modulesCompleted: number;
  totalLessons: number;
  totalModules: number;
};
type PerformanceDomain = { id: string; title: string; score: number; date: string };

const emptyData: ActivityData = {
  personal: [], business: [], lessons: [], simulations: [],
  adventure: { campaigns: 0, episodes: 0, completedEpisodes: 0 },
  profile: { total_xp: 0, current_level: 1 }, achievements: 0, modulesCompleted: 0,
  totalLessons: 0, totalModules: 0,
};
const scoreColor = (score: number | null) =>
  score === null ? "#91a7b2" : score >= 80 ? "#66d6ae" : score >= 60 ? "#e9c477" : "#f18b8b";
const scoreLabel = (score: number | null) =>
  score === null ? "No data" : score >= 80 ? "Strong" : score >= 60 ? "Developing" : "Critical priority";
const dateValue = (value?: string | null) => value ? new Date(value).getTime() || 0 : 0;
const dateLabel = (value?: string | null) => {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" :
    new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric" }).format(date);
};
async function readJson(url: string) {
  const response = await fetch(url, { credentials: "same-origin", cache: "no-store" });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "A progress source could not be loaded.");
  return data;
}
function latestDomainScores(attempts: AssessmentAttempt[]): PerformanceDomain[] {
  const latest = new Map<string, PerformanceDomain>();
  [...attempts].sort((a, b) => dateValue(a.completed_at) - dateValue(b.completed_at)).forEach((attempt) => {
    (Array.isArray(attempt.domain_scores) ? attempt.domain_scores : []).forEach((domain) => {
      if (domain.score === null || !Number.isFinite(Number(domain.score))) return;
      latest.set(domain.domainId, {
        id: domain.domainId, title: domain.title,
        score: Math.max(0, Math.min(100, Number(domain.score))), date: attempt.completed_at,
      });
    });
  });
  return [...latest.values()].sort((a, b) => a.score - b.score);
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="ct-progress-section-heading">
    <span className="ct-eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    <p>{description}</p>
  </div>;
}

function DomainPerformance({ domains, emptyText }: { domains: PerformanceDomain[]; emptyText: string }) {
  if (!domains.length) return <p className="ct-empty">{emptyText}</p>;
  const weak = domains.filter((item) => item.score < 60).slice(0, 3);
  const strong = [...domains].filter((item) => item.score >= 80).sort((a, b) => b.score - a.score).slice(0, 3);
  return <>
    <div className="ct-domain-list">
      {domains.map((item) => <div className="ct-domain-row" key={item.id}>
        <div className="ct-domain-top"><div><strong>{item.title}</strong><small>{scoreLabel(item.score)} · assessed {dateLabel(item.date)}</small></div>
          <b style={{ color: scoreColor(item.score) }}>{item.score}%</b></div>
        <div className="ct-track" role="progressbar" aria-label={item.title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={item.score}>
          <i style={{ width: item.score + "%", background: scoreColor(item.score) }} />
        </div>
      </div>)}
    </div>
    <div className="ct-insight-grid">
      <div className="ct-insight-box"><span className="ct-insight-label">PRIORITY AREAS</span>
        {weak.length ? weak.map((item) => <p key={item.id}><strong>{item.title}</strong><span style={{ color: scoreColor(item.score) }}>{item.score}%</span></p>) : <p>No critical domain score recorded.</p>}
      </div>
      <div className="ct-insight-box"><span className="ct-insight-label">STRONGEST AREAS</span>
        {strong.length ? strong.map((item) => <p key={item.id}><strong>{item.title}</strong><span style={{ color: scoreColor(item.score) }}>{item.score}%</span></p>) : <p>More assessment data is needed to identify strong areas.</p>}
      </div>
    </div>
  </>;
}

function AssessmentSection({ title, subtitle, icon, attempts, href, emptyText }: {
  title: string; subtitle: string; icon: "personal" | "business";
  attempts: AssessmentAttempt[]; href: string; emptyText: string;
}) {
  const Icon = icon === "personal" ? UserRound : Building2;
  const latest = attempts[0];
  const domains = useMemo(() => latestDomainScores(attempts), [attempts]);
  const average = attempts.length
    ? Math.round(attempts.reduce((sum, item) => sum + Number(item.overall_score || 0), 0) / attempts.length)
    : null;
  return <section className="ct-performance-card">
    <div className="ct-card-heading"><span className="ct-card-icon"><Icon size={21}/></span>
      <div><span className="ct-kicker">{subtitle}</span><h3>{title}</h3></div>
      <span className="ct-record-count">{attempts.length} assessment{attempts.length === 1 ? "" : "s"}</span>
    </div>
    {latest ? <>
      <div className="ct-overall-row"><div><span>Latest overall result</span><strong style={{ color: scoreColor(Number(latest.overall_score)) }}>{Math.round(Number(latest.overall_score))}<small>/100</small></strong></div>
        <div className="ct-average"><span>Recorded average</span><b>{average}%</b></div></div>
      <div className="ct-track ct-overall-track"><i style={{ width: Math.max(0, Math.min(100, Number(latest.overall_score))) + "%", background: scoreColor(Number(latest.overall_score)) }}/></div>
      <p className="ct-record-date">Latest assessment · {dateLabel(latest.completed_at)} · {latest.question_count} questions</p>
      <h4 className="ct-subheading">Security area performance</h4>
      <DomainPerformance domains={domains} emptyText="Domain-level results are not available for these records."/>
    </> : <p className="ct-empty">{emptyText}</p>}
    <Link href={href} className="ct-section-link">View {title.toLowerCase()} assessments <ArrowRight size={15}/></Link>
  </section>;
}

export default function SecurityProgressPage() {
  const [data, setData] = useState<ActivityData>(emptyData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isPublicHost, setIsPublicHost] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const hostname = window.location.hostname.toLowerCase();
      const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
      const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
      const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
        hostname === "verify-before-you-trust-pi.vercel.app" ||
        Boolean(configuredPiHost && hostname === configuredPiHost);
      const publicHost = !isPiHost && (
        hostname.endsWith(".vercel.app") ||
        Boolean(configuredPublicHost && hostname === configuredPublicHost)
      );
      setIsPublicHost(publicHost);

      const [personal, business, piLearning, publicLearning, simulations, adventure, auth, publicProgress, publicClinic] = await Promise.all([
        publicHost ? Promise.resolve(null) : readJson("/api/pi/security/personal-assessment"),
        publicHost ? Promise.resolve(null) : readJson("/api/pi/security/business-assessment"),
        publicHost ? Promise.resolve(null) : readJson("/api/pi/learning/lesson-progress").catch(() => null),
        readJson("/api/cybakong/academy/lesson-progress").catch(() => null),
        readJson(publicHost ? "/api/cybakong/simulations/attempts?limit=500" : "/api/pi/simulations/attempts?limit=500"),
        readJson("/api/pi/adventure/campaigns"),
        readJson(publicHost ? "/api/cybakong/session" : "/api/pi/auth"),
        readJson("/api/cybakong/progress"),
        publicHost ? readJson("/api/cybakong/security-clinic") : Promise.resolve(null),
      ]);
      if (!auth.authenticated || !auth.user) {
        throw new Error(publicHost ? "Your CybaKong session has expired. Sign in again." : "Your Pi session has expired. Sign in again.");
      }
      const learning = publicHost ? publicLearning : (piLearning ?? publicLearning);
      const lessonRows = Array.isArray(learning?.lessons) ? learning.lessons as LessonRow[] : [];
      const simulationRows = Array.isArray(simulations.attempts) ? simulations.attempts as SimulationAttempt[] : [];
      const totals = adventure.totals ?? {};
      const clinicHistory = Array.isArray(publicClinic?.history) ? publicClinic.history as PublicClinicAttempt[] : [];
      const mapClinicAttempt = (item: PublicClinicAttempt): AssessmentAttempt => ({
        id: item.id,
        assessment_scope: "domain",
        domain_id: item.domain_id,
        question_count: Number(item.question_count ?? 0),
        overall_score: Number(item.overall_score ?? 0),
        domain_scores: Array.isArray(item.domain_scores) ? item.domain_scores : [],
        completed_at: item.completed_at,
        organisation_name: item.organisation_name ?? undefined,
      });
      const personalAttempts = publicHost
        ? clinicHistory.filter((item) => item.assessment_type === "personal").map(mapClinicAttempt)
        : (Array.isArray(personal?.attempts) ? personal.attempts : []);
      const businessAttempts = publicHost
        ? clinicHistory.filter((item) => item.assessment_type === "business").map(mapClinicAttempt)
        : (Array.isArray(business?.attempts) ? business.attempts : []);

      setData({
        personal: personalAttempts,
        business: businessAttempts,
        lessons: lessonRows,
        simulations: simulationRows,
        adventure: {
          campaigns: Number(totals.campaigns ?? 0), episodes: Number(totals.episodes ?? 0),
          completedEpisodes: Number(totals.completedEpisodes ?? 0),
        },
        profile: publicProgress.progress ?? auth.progress ?? emptyData.profile,
        achievements: publicHost
          ? (Array.isArray(publicProgress.achievements) ? publicProgress.achievements.length : 0)
          : (Array.isArray(auth.achievements) ? auth.achievements.length : 0),
        modulesCompleted: Number(learning?.summary?.modulesCompleted ?? learning?.moduleProgress?.length ?? 0),
        totalLessons: Number(learning?.summary?.totalLessons ?? 0),
        totalModules: Number(learning?.summary?.totalModules ?? 0),
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your progress could not be loaded.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const academyChecks = data.lessons.filter((item) =>
    item.status === "completed" && item.knowledge_check_score !== null && item.knowledge_check_score !== undefined &&
    item.knowledge_check_total !== null && item.knowledge_check_total !== undefined &&
    Number.isFinite(Number(item.knowledge_check_score)) && Number.isFinite(Number(item.knowledge_check_total)) && Number(item.knowledge_check_total) > 0
  );
  const academyTotal = academyChecks.reduce((sum, item) => sum + Number(item.knowledge_check_total), 0);
  const academyEarned = academyChecks.reduce((sum, item) => sum + Number(item.knowledge_check_score), 0);
  const academyScore = academyTotal ? Math.round((academyEarned / academyTotal) * 100) : null;
  const academyLessonsCompleted = data.lessons.filter((item) => item.status === "completed").length;
  const academyLessonRate = data.totalLessons ? Math.round((academyLessonsCompleted / data.totalLessons) * 100) : null;
  const academyModuleRate = data.totalModules ? Math.round((data.modulesCompleted / data.totalModules) * 100) : null;
  const simulationLab = data.simulations.filter((item) => item.scenario_category !== "cybertrust_adventure");
  const completedSimulationAttempts = simulationLab.filter((item) => item.status === "completed");
  const uniqueScenarios = new Set(completedSimulationAttempts.map((item) => item.scenario_id)).size;
  const simulationRate = simulationLab.length
    ? Math.round((completedSimulationAttempts.length / simulationLab.length) * 100) : null;
  const simulationCategories = useMemo(() => {
    const groups = new Map<string, { total: number; completed: number }>();
    simulationLab.forEach((item) => {
      const key = item.scenario_category || "Uncategorised";
      const current = groups.get(key) ?? { total: 0, completed: 0 };
      current.total += 1;
      if (item.status === "completed") current.completed += 1;
      groups.set(key, current);
    });
    return [...groups.entries()].map(([name, value]) => ({
      name, total: value.total, completed: value.completed,
      rate: value.total ? Math.round((value.completed / value.total) * 100) : 0,
    })).sort((a, b) => a.rate - b.rate);
  }, [simulationLab]);
  const adventureRate = data.adventure.episodes
    ? Math.round((data.adventure.completedEpisodes / data.adventure.episodes) * 100) : null;

  return <main className="ct-dashboard-app ct-clinic-app ct-progress-page">
    <CyberTrustNavigation/>
    <section className="ct-main-area">
      <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">CybaKong</span><span className="ct-breadcrumb-divider">/</span><strong>Progress &amp; Summary</strong></div>
        <span className="ct-academy-top-label"><ChartNoAxesCombined size={16}/> PERFORMANCE INTELLIGENCE</span></header>
      <div className="ct-dashboard-content ct-security-progress-content">
        <section className="ct-progress-hero">
          <span className="ct-eyebrow">CYBAKONG · YOUR SECURITY JOURNEY</span>
          <h1>My CybaKong Journey</h1>
          <p>A detailed view of your security knowledge, practical performance, strengths and areas that need attention.</p>
          <div className="ct-progress-summary">
            <div><span>TOTAL EXPERIENCE</span><strong>{loading ? "—" : data.profile.total_xp.toLocaleString() + " XP"}</strong></div>
            <div><span>YOUR LEVEL</span><strong>{loading ? "—" : "Level " + data.profile.current_level}</strong></div>
            <div><span>ACHIEVEMENTS</span><strong>{loading ? "—" : data.achievements}</strong></div>
          </div>
        </section>

        {error && <div className="ct-progress-error" role="alert">{error}<button onClick={() => void load()}><RefreshCw size={14}/> Try again</button></div>}
        {loading ? <div className="ct-progress-loading">Analysing your CybaKong performance…</div> : <>
          <div className="ct-legend"><span><i className="good"/>Strong · 80–100%</span><span><i className="watch"/>Developing · 60–79%</span><span><i className="risk"/>Critical · 0–59%</span><span><i className="none"/>No recorded data</span></div>

          <div className="ct-performance-stack">
            <SectionHeading eyebrow="01 · PERSONAL SECURITY CLINIC" title="Personal security performance"
              description="Your latest recorded personal security controls, domain strengths and areas that need improvement."/>
            <AssessmentSection title="Personal Security Clinic" subtitle="INDIVIDUAL SECURITY HEALTH" icon="personal"
              attempts={data.personal} href={isPublicHost ? "/cybakong/security-clinic" : "/pi/dashboard/security/personal"}
              emptyText="No completed personal security assessment is recorded yet. Complete an assessment to establish your baseline."/>

            <SectionHeading eyebrow="02 · BUSINESS SECURITY CLINIC" title="Business security performance"
              description="Assess organisational security maturity and identify the controls that require attention."/>
            <AssessmentSection title="Business Security Clinic" subtitle="ORGANISATIONAL SECURITY HEALTH" icon="business"
              attempts={data.business} href={isPublicHost ? "/cybakong/security-clinic" : "/pi/dashboard/security/business/assessment"}
              emptyText="No completed business security assessment is recorded yet."/>

            <SectionHeading eyebrow="03 · LEARNING ACADEMY" title="Knowledge and learning performance"
              description="Your knowledge-check accuracy is calculated from completed lessons with recorded scores. Lessons without a saved score are not included."/>
            <section className="ct-performance-card">
              <div className="ct-card-heading"><span className="ct-card-icon"><GraduationCap size={21}/></span>
                <div><span className="ct-kicker">KNOWLEDGE CHECKS</span><h3>Academy assessment</h3></div>
                <span className="ct-record-count">{academyChecks.length} scored lessons</span></div>
              {academyScore === null ? <p className="ct-empty">No saved lesson knowledge-check scores are available yet. Learning completion is shown separately below.</p> : <>
                <div className="ct-overall-row"><div><span>Knowledge-check accuracy</span><strong style={{ color: scoreColor(academyScore) }}>{academyScore}<small>%</small></strong></div>
                  <div className="ct-average"><span>Correct answers</span><b>{academyEarned}/{academyTotal}</b></div></div>
                <div className="ct-track ct-overall-track" role="progressbar" aria-label="Knowledge-check accuracy" aria-valuemin={0} aria-valuemax={100} aria-valuenow={academyScore}><i style={{ width: academyScore + "%", background: scoreColor(academyScore) }}/></div>
                <div className="ct-insight-grid">
                  <div className="ct-insight-box"><span className="ct-insight-label">LESSONS TO REVIEW</span>
                    {academyChecks.filter((item) => Number(item.knowledge_check_score) / Number(item.knowledge_check_total) < .6).slice(0, 5).map((item) =>
                      <p key={item.lesson_id}><strong>{item.lesson_id.replaceAll("-", " ")}</strong><span>{Math.round(Number(item.knowledge_check_score) / Number(item.knowledge_check_total) * 100)}%</span></p>)}
                    {!academyChecks.some((item) => Number(item.knowledge_check_score) / Number(item.knowledge_check_total) < .6) && <p>No low-scoring completed knowledge checks.</p>}
                  </div>
                  <div className="ct-insight-box"><span className="ct-insight-label">LEARNING COVERAGE</span>
                    <p><strong>Modules completed</strong><span>{data.modulesCompleted}</span></p>
                    <p><strong>Lessons completed</strong><span>{data.lessons.filter((item) => item.status === "completed").length}</span></p>
                    <p><strong>Lessons started</strong><span>{data.lessons.length}</span></p>
                    <p><strong>Completed, not scored</strong><span>{data.lessons.filter((item) => item.status === "completed" && item.knowledge_check_score == null).length}</span></p>
                  </div>
                </div>
              </>}
              <div className="ct-domain-list">
                <div className="ct-domain-row">
                  <div className="ct-domain-top"><div><strong>Module completion</strong><small>{data.modulesCompleted} of {data.totalModules} modules completed</small></div><b style={{ color: academyModuleRate === null ? "#91a7b2" : scoreColor(academyModuleRate) }}>{academyModuleRate === null ? "—" : academyModuleRate + "%"}</b></div>
                  <div className="ct-track" role="progressbar" aria-label="Module completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={academyModuleRate ?? 0}><i style={{ width: (academyModuleRate ?? 0) + "%", background: scoreColor(academyModuleRate) }}/></div>
                </div>
                <div className="ct-domain-row">
                  <div className="ct-domain-top"><div><strong>Lesson completion</strong><small>{academyLessonsCompleted} of {data.totalLessons} lessons completed</small></div><b style={{ color: academyLessonRate === null ? "#91a7b2" : scoreColor(academyLessonRate) }}>{academyLessonRate === null ? "—" : academyLessonRate + "%"}</b></div>
                  <div className="ct-track" role="progressbar" aria-label="Lesson completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={academyLessonRate ?? 0}><i style={{ width: (academyLessonRate ?? 0) + "%", background: scoreColor(academyLessonRate) }}/></div>
                </div>
                <div className="ct-insight-grid">
                  <div className="ct-insight-box"><span className="ct-insight-label">LEARNING ACTIVITY</span>
                    <p><strong>Lessons started</strong><span>{data.lessons.length}</span></p>
                    <p><strong>Scored lessons</strong><span>{academyChecks.length}</span></p>
                    <p><strong>Completed, not scored</strong><span>{data.lessons.filter((item) => item.status === "completed" && item.knowledge_check_score == null).length}</span></p>
                  </div>
                  <div className="ct-insight-box"><span className="ct-insight-label">KNOWLEDGE CHECKS</span>
                    <p><strong>Correct answers</strong><span>{academyEarned}/{academyTotal}</span></p>
                    <p><strong>Knowledge-check accuracy</strong><span>{academyScore === null ? "No score yet" : academyScore + "%"}</span></p>
                  </div>
                </div>
              </div>
              <Link href={isPublicHost ? "/cybakong/academy" : "/pi/dashboard/academy"} className="ct-section-link">Continue in Learning Academy <ArrowRight size={15}/></Link>
            </section>

            <SectionHeading eyebrow="04 · SIMULATION LAB" title="Practical simulation performance"
              description="Completion patterns across your saved attempts. Completion rate describes activity outcomes; it is not presented as a measure of security mastery."/>
            <section className="ct-performance-card">
              <div className="ct-card-heading"><span className="ct-card-icon"><FlaskConical size={21}/></span>
                <div><span className="ct-kicker">SCENARIO PRACTICE</span><h3>Simulation Lab</h3></div>
                <span className="ct-record-count">{simulationLab.length} attempts</span></div>
              {simulationRate === null ? <p className="ct-empty">No Simulation Lab attempts are recorded yet.</p> : <>
                <div className="ct-overall-row"><div><span>Attempt completion rate</span><strong style={{ color: scoreColor(simulationRate) }}>{simulationRate}<small>%</small></strong></div>
                  <div className="ct-average"><span>Unique scenarios completed</span><b>{uniqueScenarios}</b></div></div>
                <div className="ct-track ct-overall-track"><i style={{ width: simulationRate + "%", background: scoreColor(simulationRate) }}/></div>
                <h4 className="ct-subheading">Completion by security category</h4>
                <div className="ct-domain-list">{simulationCategories.map((item) => <div className="ct-domain-row" key={item.name}>
                  <div className="ct-domain-top"><div><strong>{item.name.replaceAll("_", " ")}</strong><small>{item.completed} completed of {item.total} attempts</small></div><b style={{ color: scoreColor(item.rate) }}>{item.rate}%</b></div>
                  <div className="ct-track"><i style={{ width: item.rate + "%", background: scoreColor(item.rate) }}/></div>
                </div>)}</div>
              </>}
              <Link href="/pi/dashboard/simulations" className="ct-section-link">Open Simulation Lab <ArrowRight size={15}/></Link>
            </section>

            <SectionHeading eyebrow="05 · CYBER ADVENTURE" title="Mission and decision progress"
              description="Track mission coverage and completion across the CybaKong Adventure campaigns."/>
            <section className="ct-performance-card">
              <div className="ct-card-heading"><span className="ct-card-icon"><Gamepad2 size={21}/></span>
                <div><span className="ct-kicker">APPLIED SECURITY MISSIONS</span><h3>CybaKong Adventure</h3></div>
                <span className="ct-record-count">{data.adventure.campaigns} campaigns</span></div>
              {adventureRate === null ? <p className="ct-empty">Adventure mission data is not available yet.</p> : <>
                <div className="ct-overall-row"><div><span>Episode completion</span><strong style={{ color: scoreColor(adventureRate) }}>{adventureRate}<small>%</small></strong></div>
                  <div className="ct-average"><span>Episodes completed</span><b>{data.adventure.completedEpisodes}/{data.adventure.episodes}</b></div></div>
                <div className="ct-track ct-overall-track"><i style={{ width: adventureRate + "%", background: scoreColor(adventureRate) }}/></div>
                <p className="ct-context-note">This reflects mission completion only. Decision quality and evidence-handling scores are not inferred where the mission records do not provide them.</p>
              </>}
              <Link href="/pi/dashboard/adventure" className="ct-section-link">Continue CybaKong Adventure <ArrowRight size={15}/></Link>
            </section>

            <SectionHeading eyebrow="06 · COMPETITION" title="Competitive participation"
              description="Competition standing belongs in its own performance view and should not be mixed with cybersecurity proficiency."/>
            <section className="ct-performance-card">
              <div className="ct-card-heading"><span className="ct-card-icon"><Award size={21}/></span>
                <div><span className="ct-kicker">COMMUNITY AND MATCH PERFORMANCE</span><h3>Competition record</h3></div></div>
              <p className="ct-empty">Competition standings, match results and community rankings are not yet connected to this dashboard's data sources. They will appear here once the verified competition records are integrated.</p>
            </section>

            <SectionHeading eyebrow="07 · YOUR DEVELOPMENT PRIORITIES" title="What to work on next"
              description="A consolidated view of the lowest-scoring security domains recorded by your Personal and Business Security Clinics."/>
            <section className="ct-performance-card">
              {(() => {
                const priorities = [
                  ...latestDomainScores(data.personal).map((item) => ({ ...item, source: "Personal security" })),
                  ...latestDomainScores(data.business).map((item) => ({ ...item, source: "Business security" })),
                ].filter((item) => item.score < 70).sort((a, b) => a.score - b.score).slice(0, 6);
                return priorities.length ? <div className="ct-priority-list">{priorities.map((item) => <div key={item.source + item.id}>
                  <span className="ct-priority-marker" style={{ background: scoreColor(item.score) }}/><div><strong>{item.title}</strong><small>{item.source} · {item.score}% · {scoreLabel(item.score)}</small></div>
                  <b style={{ color: scoreColor(item.score) }}>{item.score}%</b></div>)}</div> :
                  <p className="ct-empty">No critical or developing clinic domains are currently recorded. Complete assessments to build your improvement plan.</p>;
              })()}
            </section>
          </div>
        </>}
        <CybaKongFooterContent />
      </div>
    </section>
    <style jsx global>{`
      .ct-progress-page .ct-security-progress-content{box-sizing:border-box;width:100%;max-width:1160px;min-width:0;margin:0 auto;padding-bottom:4rem;overflow-x:clip}
      .ct-progress-page .ct-progress-hero{padding:clamp(24px,4vw,42px);border:1px solid rgba(83,198,189,.25);border-radius:20px;background:radial-gradient(circle at 85% 10%,rgba(83,198,189,.16),transparent 22rem),linear-gradient(145deg,#102f40,#0b2433);box-shadow:0 16px 36px rgba(0,0,0,.2)}
      .ct-progress-page .ct-progress-hero h1{margin:10px 0;color:#f2f7fa;font-size:clamp(27px,4.5vw,42px);font-weight:900;letter-spacing:-.035em;line-height:1.15}
      .ct-progress-page .ct-progress-hero>p{max-width:760px;margin:0;color:#bdd0d9;font-size:14px;line-height:1.8}
      .ct-progress-page .ct-progress-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:25px}
      .ct-progress-page .ct-progress-summary>div{padding:14px 16px;border:1px solid rgba(120,166,190,.2);border-radius:13px;background:rgba(5,25,36,.38)}
      .ct-progress-page .ct-progress-summary span{display:block;color:#83dcd4;font-size:9px;font-weight:900;letter-spacing:.1em}
      .ct-progress-page .ct-progress-summary strong{display:block;margin-top:7px;color:#f2f7fa;font-size:clamp(19px,3vw,25px);font-weight:900}
      .ct-progress-page .ct-eyebrow{color:#75d9d0;font-size:9px;font-weight:900;letter-spacing:.13em}
      .ct-progress-page .ct-progress-section-heading{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;width:100%;min-width:0;margin:28px 0 13px}.ct-progress-page .ct-progress-section-heading .ct-eyebrow{display:block;min-width:0;line-height:1.55}.ct-progress-page .ct-progress-section-heading h2{min-width:0;margin:0;color:#f2f7fa!important;font-size:clamp(20px,3vw,25px);font-weight:900;line-height:1.2;overflow-wrap:anywhere}.ct-progress-page .ct-progress-section-heading p{width:100%;max-width:800px;min-width:0;margin:0;color:#a9c0cb!important;font-size:12px;line-height:1.7;overflow-wrap:anywhere}
      .ct-progress-page .ct-performance-stack{display:grid;grid-template-columns:minmax(0,1fr);gap:0;width:100%;min-width:0}.ct-progress-page .ct-performance-card{box-sizing:border-box;width:100%;max-width:100%;min-width:0;padding:clamp(17px,3vw,25px);border:1px solid rgba(120,166,190,.2);border-radius:17px;background:linear-gradient(145deg,#102a3a,#0b202e);box-shadow:0 12px 28px rgba(0,0,0,.14)}
      .ct-progress-page .ct-card-heading{display:flex;align-items:center;gap:12px;min-width:0}.ct-progress-page .ct-card-icon{display:grid;place-items:center;flex:0 0 43px;width:43px;height:43px;border:1px solid rgba(83,198,189,.3);border-radius:12px;background:rgba(83,198,189,.12);color:#83dfd3}
      .ct-progress-page .ct-card-heading>div{min-width:0;flex:1}.ct-progress-page .ct-kicker{color:#75d9d0;font-size:9px;font-weight:900;letter-spacing:.11em}.ct-progress-page .ct-card-heading h3{margin:4px 0 0;color:#f2f7fa;font-size:18px;font-weight:900}.ct-progress-page .ct-record-count{margin-left:auto;color:#9db8c5;font-size:10px;text-align:right;white-space:nowrap}
      .ct-progress-page .ct-overall-row{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-top:22px}.ct-progress-page .ct-overall-row>div:first-child>span,.ct-progress-page .ct-average>span{display:block;color:#a9c0cb;font-size:11px}.ct-progress-page .ct-overall-row strong{display:block;margin-top:5px;font-size:38px;font-weight:950;line-height:1}.ct-progress-page .ct-overall-row strong small{font-size:16px}.ct-progress-page .ct-average{text-align:right}.ct-progress-page .ct-average b{display:block;margin-top:5px;color:#e6f0f4;font-size:20px}
      .ct-progress-page .ct-track{height:8px;overflow:hidden;border-radius:99px;background:#294b58}.ct-progress-page .ct-track i{display:block;height:100%;border-radius:99px;transition:width .25s ease}.ct-progress-page .ct-overall-track{margin-top:13px}.ct-progress-page .ct-record-date,.ct-progress-page .ct-context-note{margin:10px 0 0;color:#9fb6c1;font-size:10px;line-height:1.6}.ct-progress-page .ct-subheading{margin:22px 0 12px;color:#e3edf1;font-size:13px;font-weight:850}
      .ct-progress-page .ct-domain-list{display:grid;gap:14px;margin-top:12px}.ct-progress-page .ct-domain-row{min-width:0}.ct-progress-page .ct-domain-top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:7px}.ct-progress-page .ct-domain-top>div{min-width:0}.ct-progress-page .ct-domain-top strong{display:block;color:#dce9ef;font-size:12px;text-transform:capitalize}.ct-progress-page .ct-domain-top small{display:block;margin-top:3px;color:#8faab6;font-size:9px}.ct-progress-page .ct-domain-top>b{font-size:12px;white-space:nowrap}
      .ct-progress-page .ct-insight-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:20px}.ct-progress-page .ct-insight-box{padding:13px;border:1px solid rgba(120,166,190,.15);border-radius:12px;background:rgba(4,20,30,.24)}.ct-progress-page .ct-insight-label{display:block;margin-bottom:9px;color:#83dcd4;font-size:9px;font-weight:900;letter-spacing:.1em}.ct-progress-page .ct-insight-box p{display:flex;justify-content:space-between;gap:10px;margin:7px 0;color:#c9d9df;font-size:10px;text-transform:capitalize}.ct-progress-page .ct-insight-box p span{font-weight:850;white-space:nowrap}.ct-progress-page .ct-insight-box p strong{color:#c9d9df!important;font-weight:600!important}
      .ct-progress-page .ct-section-link{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:19px;padding-top:14px;border-top:1px solid rgba(207,225,239,.12);color:#8fe4d9;text-decoration:none;font-size:11px;font-weight:900}
      .ct-progress-page .ct-legend{display:flex;flex-wrap:wrap;gap:12px 18px;margin:20px 2px 0;color:#9fb6c1;font-size:10px}.ct-progress-page .ct-legend span{display:flex;align-items:center;gap:6px}.ct-progress-page .ct-legend i{width:8px;height:8px;border-radius:50%}.ct-progress-page .ct-legend i{box-sizing:border-box!important;display:block!important;flex:0 0 8px!important;width:8px!important;min-width:8px!important;max-width:8px!important;height:8px!important;min-height:8px!important;max-height:8px!important;aspect-ratio:1/1!important;padding:0!important;border-radius:50%!important;transform:none!important}.ct-progress-page .ct-legend .good{background:#66d6ae}.ct-progress-page .ct-legend .watch{background:#e9c477}.ct-progress-page .ct-legend .risk{background:#f18b8b}.ct-progress-page .ct-legend .none{background:#91a7b2}
      .ct-progress-page .ct-empty{margin:18px 0 4px;color:#a9c0cb;font-size:12px;line-height:1.8}.ct-progress-page .ct-priority-list{display:grid;gap:0}.ct-progress-page .ct-priority-list>div{display:flex;align-items:center;gap:11px;padding:13px 0;border-bottom:1px solid rgba(207,225,239,.08)}.ct-progress-page .ct-priority-list>div:last-child{border-bottom:0}.ct-progress-page .ct-priority-marker{width:9px;height:9px;flex:0 0 auto;border-radius:50%}.ct-progress-page .ct-priority-list>div>div{flex:1;min-width:0}.ct-progress-page .ct-priority-list strong{display:block;color:#e5eef2;font-size:12px}.ct-progress-page .ct-priority-list small{display:block;margin-top:3px;color:#91aab5;font-size:10px}.ct-progress-page .ct-priority-list>b{font-size:12px}
      .ct-progress-page .ct-progress-error{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px;padding:13px;border:1px solid rgba(241,139,139,.35);border-radius:12px;background:rgba(241,139,139,.08);color:#f5c5c5;font-size:12px}.ct-progress-page .ct-progress-error button{display:flex;align-items:center;gap:6px;border:0;background:transparent;color:#8fe4d9;font-weight:800}.ct-progress-page .ct-progress-loading{padding:38px 12px;text-align:center;color:#a9c0cb;font-size:13px}
      @media(max-width:760px){.ct-progress-page .ct-dashboard-content.ct-security-progress-content{width:100%;max-width:100%;padding:0 14px 3rem!important;margin:0 auto;overflow-x:clip}.ct-progress-page .ct-progress-hero{width:100%;padding:23px 18px;border-radius:17px}.ct-progress-page .ct-progress-section-heading{display:flex;flex-direction:column;align-items:stretch;gap:6px;margin:25px 0 12px}.ct-progress-page .ct-progress-section-heading .ct-eyebrow{font-size:9px;line-height:1.6;overflow-wrap:anywhere}.ct-progress-page .ct-progress-section-heading h2{width:100%;font-size:22px;line-height:1.22;letter-spacing:-.025em;overflow-wrap:break-word}.ct-progress-page .ct-progress-section-heading p{width:100%;max-width:none;font-size:12px;line-height:1.65;overflow-wrap:break-word}.ct-progress-page .ct-performance-stack,.ct-progress-page .ct-performance-card{width:100%;max-width:100%;min-width:0}.ct-progress-page .ct-card-heading h3{color:#f2f7fa!important}.ct-progress-page .ct-empty,.ct-progress-page .ct-record-date,.ct-progress-page .ct-context-note{color:#a9c0cb!important}.ct-progress-page .ct-insight-grid{grid-template-columns:1fr}.ct-progress-page .ct-progress-summary{grid-template-columns:1fr 1fr}.ct-progress-page .ct-progress-summary>div:last-child{grid-column:1/-1}.ct-progress-page .ct-domain-top>div{min-width:0;overflow-wrap:anywhere}.ct-progress-page .ct-domain-top strong{overflow-wrap:anywhere}.ct-progress-page .ct-section-link{min-width:0;overflow-wrap:anywhere}}
      @media(max-width:420px){.ct-progress-page .ct-dashboard-content.ct-security-progress-content{padding-right:12px!important;padding-left:12px!important}.ct-progress-page .ct-progress-section-heading h2{font-size:20px}.ct-progress-page .ct-card-heading{gap:9px}.ct-progress-page .ct-card-heading h3{font-size:15px}.ct-progress-page .ct-record-count{font-size:9px}.ct-progress-page .ct-overall-row strong{font-size:33px}.ct-progress-page .ct-legend{gap:9px 12px}}
    `}</style>
  </main>;
}
