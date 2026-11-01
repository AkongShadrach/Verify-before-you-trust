"use client";

import Link from "next/link";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/browser-client";
import { getLearningModule } from "@/lib/learning-curriculum";
import {
  BadgeCheck,
  Brain,
  ChevronDown,
  CreditCard,
  FolderLock,
  GlobeLock,
  LockKeyhole,
  MessageCircle,
  Shield,
  Siren,
  Smartphone,
  Target,
  WalletCards,
} from "lucide-react";

type Area = { id: string; name: string; sort_order: number | null };
type AssessmentAnswer = { question_id: string; answer: string };
type AssessmentQuestion = { id: string; security_area_id: string | null };
type AreaScore = { area: Area; assessment: number | null; practical: number | null };
const MASTER_AREA_NAMES = [
  "Account Security",
  "Device & Mobile Security",
  "Scam, Phishing & Social Engineering",
  "Financial & Payment Security",
  "Privacy & Personal Data",
  "Network & Internet Security",
  "Crypto & Digital Asset Security",
  "Identity Protection",
  "Incident Response & Recovery",
  "Business & Organization Security",
];

const areaIcons: Record<string, typeof LockKeyhole> = {
  "Account Security": LockKeyhole,
  "Device & Mobile Security": Smartphone,
  "Scam, Phishing & Social Engineering": MessageCircle,
  "Financial & Payment Security": CreditCard,
  "Privacy & Personal Data": Shield,
  "Network & Internet Security": GlobeLock,
  "Crypto & Digital Asset Security": WalletCards,
  "Identity Protection": BadgeCheck,
  "Incident Response & Recovery": Siren,
  "Business & Organization Security": FolderLock,
};

function scoreAnswer(answer: string): number | null {
  const value = answer.trim().toLowerCase();
  if (["yes", "safe", "correct", "true"].includes(value)) return 100;
  if (["no", "unsafe", "incorrect", "false", "no / not sure", "not sure", "not_sure", "unsure", "maybe", "uncertain"].includes(value)) return 0;
  return null;
}

function scoreStatus(score: number | null) {
  if (score === null) return "Not assessed";
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 31) return "Needs attention";
  return "Priority area";
}

function scorePresentation(score: number | null) {
  if (score === null) return { color: "#66757d", background: "#f4f7f8", border: "#d9e2e7" };
  if (score >= 80) return { color: "#46eab6", background: "rgba(70,234,182,.10)", border: "rgba(70,234,182,.28)" };
  if (score >= 60) return { color: "#7dd3fc", background: "rgba(125,211,252,.10)", border: "rgba(125,211,252,.28)" };
  if (score >= 31) return { color: "#9a6700", background: "#fff7e6", border: "#ead39a" };
  return { color: "#b42318", background: "#fff0ef", border: "#efb4ae" };
}

function recommendedAction(assessment: number | null, practical: number | null) {
  const lowest = assessment !== null && practical !== null ? Math.min(assessment, practical) : assessment ?? practical;
  if (lowest === null) return "Complete an assessment or simulation to create a security baseline for this area.";
  if (lowest >= 80) return "Keep this area strong and review it periodically.";
  if (lowest >= 60) return "Review the guidance for this area and strengthen any weaker habits.";
  if (lowest >= 31) return "Work through the relevant Knowledge Center guidance and practice scenarios.";
  return "Prioritize this area now. Review the relevant guidance and practice before taking risky actions.";
}

const healthViews = [
  { icon: Brain, title: "Assessment Health", description: "View your Security Health Check score, category breakdown, improvement areas and assessment progress.", href: "/security-hub/assessment", label: "View Assessment Health" },
  { icon: Target, title: "Practical Security Health", description: "View how you responded to realistic security situations involving scams, payments, accounts, devices and more.", href: "/security-hub/practical", label: "View Practical Health" },
];



const exploreLinks = [
  { title: "Learning", href: "/learn" },
  { title: "Mission Center", href: "/missions" },
  { title: "Verify This", href: "/verify" },
  { title: "Scam Analyzer", href: "/analyzer" },
  { title: "Simulations", href: "/simulations" },
  { title: "Security Emergency", href: "/emergency" },
  { title: "Security Health", href: "/security-hub/assessment" },
  { title: "Practical Security Health", href: "/security-hub/practical" },
  { title: "Knowledge Center", href: "/knowledge" },
  { title: "Secure Your Accounts", href: "/secure-accounts" },
  { title: "Settings", href: "/security-hub/settings" },
  { title: "Tools", href: "/tools" },
  { title: "Get Help", href: "/consultancy" },
];

export default function SecurityHub() {
  const [signedIn, setSignedIn] = useState(false);
  const [healthLoading, setHealthLoading] = useState(true);
  const [areaScores, setAreaScores] = useState<AreaScore[]>([]);
  const [sourceModuleSlug, setSourceModuleSlug] = useState<string | null>(null);
  const [latestPracticalModuleSlug, setLatestPracticalModuleSlug] = useState<string | null>(null);
  const [badgeCount, setBadgeCount] = useState(0);

  // Always open the Security Hub at its true top. Manual restoration plus
  // two animation-frame resets prevents browser/Next scroll restoration
  // from reopening the page at the previous scroll position.
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const resetScroll = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    resetScroll();
    const firstFrame = window.requestAnimationFrame(() => {
      resetScroll();
      window.requestAnimationFrame(resetScroll);
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const from = params.get("from");
    setSourceModuleSlug(from && getLearningModule(from) ? from : null);
  }, []);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadHealth() {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error || !data.user) {
          if (mounted) { setSignedIn(false); setHealthLoading(false); }
          return;
        }
        if (!mounted) return;
        setSignedIn(true);

        const [{ data: areas, error: areasError }, { data: assessments, error: assessmentError }, { data: attempts, error: attemptsError }, { data: badges, error: badgesError }] = await Promise.all([
          supabase.from("security_areas").select("id, name, sort_order").eq("active", true).order("sort_order"),
          supabase
            .from("security_assessments")
            .select("id, score, created_at, assessment_scope, security_area_id")
            .eq("user_id", data.user.id)
            .order("created_at", { ascending: false })
            .limit(100),
          supabase
            .from("simulation_attempts")
            .select("id")
            .eq("user_id", data.user.id)
            .not("completed_at", "is", null)
            .order("completed_at", { ascending: false })
            .limit(1),
          supabase
            .from("challenge_user_badges")
            .select("badge_id")
            .eq("user_id", data.user.id),
        ]);
        if (areasError) throw areasError;
        if (assessmentError) throw assessmentError;
        if (attemptsError) throw attemptsError;
        if (badgesError) throw badgesError;
        setBadgeCount((badges ?? []).length);

        // Keep every active master security area visible in the Hub.
        // Results are filled independently below; a new focused assessment
        // must never reduce the area list to only the latest assessment.
        const orderedAreas = (areas ?? [])
          .filter((area) => MASTER_AREA_NAMES.includes(area.name))
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)) as Area[];
        const latestAttempt = attempts?.[0] as { id: string; learning_module_slug: string | null } | undefined;
        const latestAttemptId = latestAttempt?.id ?? null;
        if (latestAttempt?.learning_module_slug) setLatestPracticalModuleSlug(latestAttempt.learning_module_slug);

        /*
         * Build the current assessment picture from every saved assessment.
         * Each assessment contributes only to the security areas represented
         * by its own answers. We then keep the newest calculated result for
         * each area. This makes focused assessments additive rather than
         * replacing the rest of the user's security profile.
         */
        const assessmentScores = new Map<string, number>();
        const areaAssessmentDates = new Map<string, string>();

        const assessmentRows = (assessments ?? []) as Array<{
          id: string;
          score: number | null;
          created_at: string;
          assessment_scope: string | null;
          security_area_id: string | null;
        }>;

        const assessmentIds = assessmentRows.map((assessment) => assessment.id);

        if (assessmentIds.length) {
          const { data: answers, error: answerError } = await supabase
            .from("assessment_answers")
            .select("assessment_id, question_id, answer")
            .in("assessment_id", assessmentIds);
          if (answerError) throw answerError;

          const questionIds = ((answers ?? []) as Array<{
            question_id: string;
          }>)
            .map((row) => row.question_id)
            .filter(Boolean);

          if (questionIds.length) {
            const { data: questions, error: questionError } = await supabase
              .from("security_assessment_questions")
              .select("id, security_area_id")
              .in("id", questionIds);
            if (questionError) throw questionError;

            const questionMap = new Map(
              ((questions ?? []) as AssessmentQuestion[]).map((question) => [
                question.id,
                question.security_area_id,
              ]),
            );

            const answersByAssessment = new Map<
              string,
              Array<{ question_id: string; answer: string }>
            >();

            for (const row of (answers ?? []) as Array<{
              assessment_id: string;
              question_id: string;
              answer: string;
            }>) {
              const rows = answersByAssessment.get(row.assessment_id) ?? [];
              rows.push({
                question_id: row.question_id,
                answer: row.answer,
              });
              answersByAssessment.set(row.assessment_id, rows);
            }

            for (const assessment of assessmentRows) {
              const rows = answersByAssessment.get(assessment.id) ?? [];
              const scoresByArea = new Map<string, number[]>();

              for (const row of rows) {
                const areaId = questionMap.get(row.question_id);
                const score = scoreAnswer(String(row.answer ?? ""));
                if (!areaId || score === null) continue;

                const values = scoresByArea.get(areaId) ?? [];
                values.push(score);
                scoresByArea.set(areaId, values);
              }

              for (const [areaId, values] of scoresByArea) {
                if (!values.length) continue;

                const calculatedScore = Math.round(
                  values.reduce((sum, value) => sum + value, 0) / values.length,
                );

                const existingDate = areaAssessmentDates.get(areaId);
                if (!existingDate || assessment.created_at > existingDate) {
                  assessmentScores.set(areaId, calculatedScore);
                  areaAssessmentDates.set(areaId, assessment.created_at);
                }
              }
            }
          }
        }

        const practicalScores = new Map<string, number>();
        if (latestAttemptId) {
          const { data: practicalRows, error: practicalError } = await supabase.from("simulation_attempt_category_scores").select("security_area, score").eq("attempt_id", latestAttemptId);
          if (practicalError) throw practicalError;
          const areaIdByName = new Map(orderedAreas.map((area) => [area.name, area.id]));
          for (const row of practicalRows ?? []) {
            const areaId = areaIdByName.get(row.security_area);
            if (areaId && typeof row.score === "number") practicalScores.set(areaId, row.score);
          }
        }

        if (mounted) setAreaScores(orderedAreas.map((area) => ({ area, assessment: assessmentScores.get(area.id) ?? null, practical: practicalScores.get(area.id) ?? null })));
      } catch (error) {
        console.error("Security Hub health error:", error);
      } finally {
        if (mounted) setHealthLoading(false);
      }
    }

    void loadHealth();
    return () => { mounted = false; };
  }, []);

  const sourceModule = useMemo(() => (sourceModuleSlug ? getLearningModule(sourceModuleSlug) : undefined), [sourceModuleSlug]);

  const latestPracticalModule = useMemo(
    () => latestPracticalModuleSlug ? getLearningModule(latestPracticalModuleSlug) : undefined,
    [latestPracticalModuleSlug],
  );

  const learningContextModule = sourceModule ?? latestPracticalModule;

  const sourceAreaScore = useMemo(
    () => learningContextModule ? areaScores.find((item) => item.area.name === learningContextModule.assessmentArea) : undefined,
    [areaScores, learningContextModule],
  );

  const assessedCount = useMemo(() => areaScores.filter((item) => item.assessment !== null || item.practical !== null).length, [areaScores]);

  const assessmentAverage = useMemo(() => {
    const values = areaScores.map((item) => item.assessment).filter((value): value is number => value !== null);
    return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null;
  }, [areaScores]);

  const practicalAverage = useMemo(() => {
    const values = areaScores.map((item) => item.practical).filter((value): value is number => value !== null);
    return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : null;
  }, [areaScores]);

  const priorityAreas = useMemo(
    () =>
      areaScores
        .map((item) => ({
          ...item,
          priorityScore: item.assessment !== null && item.practical !== null
            ? Math.min(item.assessment, item.practical)
            : item.assessment ?? item.practical ?? 101,
        }))
        .filter((item) => item.priorityScore < 80)
        .sort((a, b) => a.priorityScore - b.priorityScore)
        .slice(0, 3),
    [areaScores],
  );

  return (
    <main id="security-hub-top" className="security-hub-page-shell">
      <SecurityCommandNav active="hub" />
      <div className="security-hub-experience">
      <section className="section security-explore-row" style={{ paddingTop: "0.5rem", paddingBottom: "0.25rem" }}>
        <details className="security-explore" style={{ width: "fit-content", maxWidth: "100%" }}>
          <summary style={{ width: "fit-content", maxWidth: "100%", minHeight: "2.75rem", padding: "0.65rem 0.9rem", borderRadius: "0.7rem" }}>
            <span>Explore</span>
            <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
          </summary>
          <div className="security-explore-menu">{exploreLinks.map((item) => <Link key={item.href} href={item.href} className="security-explore-link"><span>{item.title}</span><span aria-hidden="true">→</span></Link>)}</div>
        </details>
      </section>

      <section className="section hero security-hub-hero" style={{ paddingTop: "2.5rem", paddingBottom: "1.25rem" }}>
        <div className="eyebrow">SECURITY HUB</div>
        <h1>Your Security Hub.</h1>
        <p>Your personal security command centre. Access your security health, practical tools, guidance, simulations, emergency support and more.</p>
      </section>

      <section className="section security-hub-health-section" style={{ paddingTop: "0.5rem" }}>
        <div className="section-heading"><div><div className="eyebrow">SECURITY HEALTH</div><h2>Your security results</h2><p>The Security Hub keeps your latest result for each security area. A focused assessment updates only that area, while your other area results remain available until you reassess them. Dedicated result pages remain available for deeper detail.</p></div></div>
        {learningContextModule && (
          <div className="security-learning-context">
            <div>
              <div className="eyebrow">IMPROVE THIS LEARNING AREA</div>
              <h3>{learningContextModule.title}</h3>
              <p>{learningContextModule.improveFocus}</p>
              <small>
                {learningContextModule.assessmentArea}
                {sourceAreaScore?.assessment !== null && sourceAreaScore?.assessment !== undefined ? ` · Latest assessment ${sourceAreaScore.assessment}%` : " · No assessment result for this area yet"}
                {sourceAreaScore?.practical !== null && sourceAreaScore?.practical !== undefined ? ` · Practical ${sourceAreaScore.practical}%` : ""}
              </small>
            </div>
            <div className="security-learning-actions">
              <Link className="button primary" href={`/learn/${learningContextModule.slug}`}>Return to learning module →</Link>
              <Link className="button secondary" href={`/assessment?area=${encodeURIComponent(learningContextModule.assessmentArea ?? learningContextModule.area)}&returnTo=${encodeURIComponent(`/security-hub?from=${learningContextModule.slug}`)}`}>Reassess this area →</Link>
            </div>
          </div>
        )}

        {healthLoading ? <div className="card security-health-loading">Loading your latest security health...</div> : !signedIn ? <div className="card security-health-loading"><strong>Sign in to see your personal security picture.</strong><p>Your area results are private to your account.</p><Link className="button primary" href="/login">Sign in</Link></div> : <>
          <div className="security-health-summary">
            <strong>{assessedCount} of {areaScores.length || 10} security areas have results</strong>
            <span>Each area keeps its latest result independently. A focused assessment updates only that area.</span>
          </div>

          <div className="security-health-dashboard">
            <div className="security-health-metric"><span>Coverage</span><strong>{assessedCount}/{areaScores.length || 10}</strong><small>areas assessed</small></div>
            <div className="security-health-metric"><span>Assessment</span><strong>{assessmentAverage === null ? "Not available" : `${assessmentAverage}%`}</strong><small>{assessmentAverage === null ? "Not assessed" : scoreStatus(assessmentAverage)}</small></div>
            <div className="security-health-metric"><span>Practical</span><strong>{practicalAverage === null ? "Not available" : `${practicalAverage}%`}</strong><small>{practicalAverage === null ? "Not assessed" : scoreStatus(practicalAverage)}</small></div>
          </div>

          {priorityAreas.length > 0 && (
            <div className="security-priority-panel">
              <div className="eyebrow">AREAS TO STRENGTHEN</div>
              <h3>What needs your attention?</h3>
              <div className="security-priority-list">
                {priorityAreas.map((item) => (
                  <div key={item.area.id} className="security-priority-item">
                    <div><strong>{item.area.name}</strong><small>{item.priorityScore}% · {scoreStatus(item.priorityScore)}</small></div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="security-area-grid">
            {areaScores.map((item) => {
              const Icon = areaIcons[item.area.name] ?? Shield;
              const assessmentPresentation = scorePresentation(item.assessment);
              const practicalPresentation = scorePresentation(item.practical);
              return <div key={item.area.id} className="card security-health-area-card">
                <div className="security-area-heading"><span className="security-area-icon"><Icon size={21} strokeWidth={1.9} aria-hidden="true" /></span><div><strong>{item.area.name}</strong><small>{item.assessment !== null || item.practical !== null ? "Latest results" : "Not assessed yet"}</small></div></div>
                <div className="security-area-scores">
                  <div className="security-score-box" style={{ background: assessmentPresentation.background, borderColor: assessmentPresentation.border }}><span>Assessment</span><strong style={{ color: assessmentPresentation.color }}>{item.assessment === null ? "Not available" : `${item.assessment}%`}</strong><small style={{ color: assessmentPresentation.color }}>{scoreStatus(item.assessment)}</small></div>
                  <div className="security-score-box" style={{ background: practicalPresentation.background, borderColor: practicalPresentation.border }}><span>Practical</span><strong style={{ color: practicalPresentation.color }}>{item.practical === null ? "Not available" : `${item.practical}%`}</strong><small style={{ color: practicalPresentation.color }}>{scoreStatus(item.practical)}</small></div>
                </div>
                <p className="security-area-action"><strong>Recommended action:</strong> {recommendedAction(item.assessment, item.practical)}</p>
              </div>;
            })}
          </div>
          <div
            role="navigation"
            aria-label="Security Hub actions"
            style={{
              marginTop: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/assessment"
              className="button primary"
              style={{ minHeight: "2.75rem", borderRadius: "0.7rem", padding: "0.7rem 1rem", fontWeight: 800 }}
            >
              Take / retake assessment
            </Link>
            <Link
              href="/simulations"
              className="button primary"
              style={{ minHeight: "2.75rem", borderRadius: "0.7rem", padding: "0.7rem 1rem", fontWeight: 800 }}
            >
              Practice simulations
            </Link>
            <Link
              href="/security-hub/assessment"
              className="button primary"
              style={{ minHeight: "2.75rem", borderRadius: "0.7rem", padding: "0.7rem 1rem", fontWeight: 800 }}
            >
              Assessment details
            </Link>
            <Link
              href="/security-hub/practical"
              className="button primary"
              style={{ minHeight: "2.75rem", borderRadius: "0.7rem", padding: "0.7rem 1rem", fontWeight: 800 }}
            >
              Practical details
            </Link>
          </div>       </>}
      </section>

      <section className="section">
        <div className="card security-hub-rule-card">
          <div className="eyebrow">A SIMPLE RULE</div>
          <h2>Pause before you act.</h2>
          <p>When something feels urgent, unusual or confusing, stop and verify before sending money, sharing information, entering credentials or approving a request.</p>
          <strong>VERIFY BEFORE YOU TRUST.</strong>
        </div>
      </section>



      </div>
      <style>{`

        
        /* Keep Explore on the same horizontal row as the account avatar.
           The account control occupies the reserved area immediately below the grid. */
        .security-hub-page-shell .security-explore-row{
          margin-top:-9rem!important;
          min-height:7rem;
          display:flex;
          align-items:flex-start;
          justify-content:flex-start;
          position:relative;
          z-index:5;
          pointer-events:none;
        }
        .security-hub-page-shell .security-explore-row .security-explore{
          pointer-events:auto;
        }
        @media(max-width:760px){
          .security-hub-page-shell .security-explore-row{
            margin-top:-9rem!important;
            min-height:7rem;
          }
        }

        .security-hub-page-shell .security-hub-motto{color:#ffffff!important}
        .security-hub-page-shell{
          min-height:100vh;
          background:
            radial-gradient(circle at 88% 8%,rgba(224,170,0,.12),transparent 25rem),
            radial-gradient(circle at 5% 48%,rgba(34,139,150,.16),transparent 28rem),
            linear-gradient(145deg,#073f55 0%,#07566d 48%,#062f43 100%);
        }
        .security-hub-page-shell > .security-command-nav{
          margin-top:0;
        }
        .security-hub-experience {
          position:relative;
          overflow:hidden;
          background:
            radial-gradient(circle at 88% 8%, rgba(224,170,0,.12), transparent 25rem),
            radial-gradient(circle at 5% 48%, rgba(34,139,150,.16), transparent 28rem),
            linear-gradient(145deg,#073f55 0%,#07566d 48%,#062f43 100%);
          color:#f7fbfc;
          padding-bottom:3rem;
        }
        .security-hub-experience::before {
          content:"";
          position:absolute;
          inset:0;
          pointer-events:none;
          opacity:.32;
          background:
            radial-gradient(ellipse at 110% 18%, transparent 0 18rem, rgba(255,255,255,.08) 18.1rem 18.2rem, transparent 18.3rem),
            radial-gradient(ellipse at -10% 70%, transparent 0 20rem, rgba(255,255,255,.06) 20.1rem 20.2rem, transparent 20.3rem);
        }
        .security-hub-experience > * { position:relative; z-index:1; }
        .security-hub-experience .section { color:#f7fbfc; }
        .security-hub-experience .eyebrow { color:#f4c62f; letter-spacing:.14em; }
        .security-hub-hero { padding-top:3rem !important; padding-bottom:2.75rem !important; }
        .security-hub-hero h1 { color:#fff; max-width:12ch; }
        .security-hub-hero p { color:#c8dce4; max-width:42rem; font-size:1.15rem; }
        .security-hub-health-section {
          margin:0 1rem;
          padding:2rem !important;
          border:1px solid rgba(171,224,232,.22);
          border-radius:1.4rem;
          background:rgba(4,42,59,.58);
          box-shadow:0 20px 55px rgba(0,0,0,.18);
          backdrop-filter:blur(8px);
        }
        .security-hub-health-section h2,.security-hub-health-section h3 { color:#fff; }
        .security-hub-health-section p { color:#bcd1d9; }
        .security-health-summary,.security-health-metric,.security-priority-panel,.security-health-area-card {
          background:rgba(255,255,255,.075) !important;
          border-color:rgba(190,226,232,.2) !important;
          color:#f5fbfc;
        }
        .security-health-summary strong,.security-health-metric strong,.security-area-heading strong { color:#46eab6; }
        .security-health-summary span,.security-health-metric span,.security-health-metric small,.security-area-heading small,.security-area-action { color:#bcd1d9; }
        .security-area-action strong { color:#46eab6; }
        .security-priority-panel .eyebrow { color:#f4bd25; }
        .security-hub-health-section .security-learning-context h3 { color:#46eab6; }
        .security-hub-health-section .security-learning-context small { color:#bcd1d9; }
        .security-area-icon { background:rgba(45,174,185,.16); color:#d9f4f6; }
        .security-score-box { background:rgba(255,255,255,.08) !important; border-color:rgba(190,226,232,.2) !important; }
        .security-score-box span { color:#bcd1d9; }
        .security-priority-panel { background:rgba(255,193,7,.08) !important; border-color:rgba(244,198,47,.35) !important; }
        .security-priority-item { background:rgba(255,255,255,.07); border-color:rgba(244,198,47,.22); color:#fff; }
        .security-learning-context {
          background:rgba(255,255,255,.07);
          border-color:rgba(190,226,232,.2);
        }
        .security-learning-context h3 { color:#fff; }
        .security-learning-context p,.security-learning-context small { color:#bcd1d9; }
        .security-hub-rule-card {
          background:rgba(255,255,255,.075) !important;
          border:1px solid rgba(190,226,232,.2);
          color:#fff;
          box-shadow:0 18px 45px rgba(0,0,0,.15);
        }
        .security-hub-rule-card h2 { color:#fff; }
        .security-hub-rule-card p { color:#c8dce4; }
        .security-hub-experience .security-explore { margin-bottom:0; }
        .security-hub-experience .security-explore-menu { background:#073b50; border-color:rgba(190,226,232,.2); }
        .security-hub-experience .security-explore-link { background:rgba(255,255,255,.07); border-color:rgba(190,226,232,.2); color:#fff; }
        @media(max-width:700px){
          .security-hub-health-section { margin:0 .75rem; padding:1.25rem !important; border-radius:1.1rem; }
          .security-hub-hero { padding-top:2.5rem !important; padding-bottom:2rem !important; }
        }
        .security-health-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1rem; }
        .security-health-card { display:block; text-decoration:none; color:inherit; border-top:4px solid var(--gold); transition:transform 160ms ease,box-shadow 160ms ease; }
        .security-health-card:hover,.security-tool-card:hover { transform:translateY(-2px); box-shadow:var(--shadow-md); }
        .security-health-title { display:flex; align-items:center; gap:.7rem; color:var(--blue2); font-weight:850; }
        .security-health-card p { margin:.8rem 0 1rem; color:var(--muted); }
        .security-health-loading { border-top:4px solid var(--gold); }
        .security-learning-context { display:flex; align-items:flex-start; justify-content:space-between; gap:1rem; margin:1rem 0; padding:1rem; border:1px solid #c9dce8; border-left:4px solid var(--gold); border-radius:.75rem; background:linear-gradient(135deg,#f8fbfc,#fff); }
        .security-learning-context h3 { margin:.15rem 0 .35rem; color:var(--blue2); }
        .security-learning-context p { margin:.35rem 0; color:#52656f; max-width:62ch; }
        .security-learning-context small { display:block; color:#66757d; }
        .security-learning-actions { display:flex; gap:.6rem; flex-wrap:wrap; align-items:center; justify-content:flex-end; }
        .security-learning-actions .button { white-space:nowrap; }
        .security-health-summary { display:flex; justify-content:space-between; gap:1rem; flex-wrap:wrap; margin:1rem 0; padding:.8rem 1rem; border:1px solid #d9e2e7; border-radius:.65rem; background:#f8fbfc; color:#5f6f78; }
        .security-health-summary strong { color:var(--blue2); }
        .security-health-dashboard { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.75rem; margin:1rem 0; }
        .security-health-metric { padding:1rem; border:1px solid #d9e2e7; border-radius:.7rem; background:#fff; }
        .security-health-metric span,.security-health-metric small { display:block; color:#66757d; }
        .security-health-metric span { font-weight:750; font-size:.82rem; }
        .security-health-metric strong { display:block; margin:.2rem 0; font-size:1.7rem; color:var(--blue2); }
        .security-health-metric small { font-size:.78rem; }
        .security-priority-panel { margin:1rem 0; padding:1rem; border:1px solid #ead39a; border-radius:.75rem; background:#fffaf0; }
        .security-priority-panel h3 { margin:.2rem 0 0; }
        .security-priority-list { display:grid; gap:.5rem; margin-top:.8rem; }
        .security-priority-item { display:flex; align-items:center; justify-content:space-between; gap:1rem; padding:.75rem .8rem; border-radius:.6rem; background:#fff; border:1px solid #ead39a; }
        .security-priority-item strong,.security-priority-item small { display:block; }
        .security-priority-item small { margin-top:.15rem; color:#9a6700; }
        .security-priority-item > span { color:#9a6700; font-size:1.1rem; font-weight:800; }
        .security-area-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1rem; }
        .security-health-area-card { border-top:3px solid #d9e2e7; }
        .security-area-heading { display:flex; align-items:center; gap:.7rem; }
        .security-area-heading strong { display:block; color:#46eab6 !important; }
        .security-area-heading small { display:block; margin-top:.18rem; color:#66757d; }
        .security-area-icon { width:2.5rem; height:2.5rem; display:flex; align-items:center; justify-content:center; border-radius:.6rem; background:#eef7f8; color:#0b4f71; flex-shrink:0; }
        .security-area-scores { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.65rem; margin-top:1rem; }
        .security-score-box { border:1px solid; border-radius:.55rem; padding:.7rem; }
        .security-score-box span,.security-score-box small { display:block; font-weight:750; }
        .security-score-box span { color:#5f6f78; font-size:.78rem; }
        .security-score-box strong { display:block; font-size:1.45rem; line-height:1.1; margin:.3rem 0; }
        .security-score-box small { font-size:.78rem; }
        .security-area-action { margin:.85rem 0 0; color:#5f6f78; font-size:.9rem; }
        .security-health-link { display:inline-flex; align-items:center; gap:.4rem; font-weight:850; color:var(--blue2); }
        .security-explore { border-radius:.75rem; overflow:hidden; }
        .security-explore>summary { display:flex; align-items:center; justify-content:space-between; gap:1rem; cursor:pointer; list-style:none; padding:.9rem 1.1rem; background:#0b4f71; color:#fff; font-weight:800; border-radius:.75rem; }
        .security-explore>summary::-webkit-details-marker { display:none; }
        .security-explore>summary:hover { background:#083d58; }
        .security-explore-menu { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.6rem; padding:.8rem; background:#fff; border:1px solid #d9e2e7; border-top:0; border-radius:0 0 .75rem .75rem; }
        .security-explore-link { display:flex; align-items:center; justify-content:space-between; gap:.75rem; min-height:3rem; padding:.75rem .85rem; border:1px solid #d9e2e7; border-radius:.55rem; background:#f8fbfc; color:#123247; text-decoration:none; font-weight:700; }
        .security-explore-link:hover { border-color:#0b4f71; background:#eef7fb; }
        @media(max-width:700px){ .security-profile-stats{grid-template-columns:repeat(2,minmax(0,1fr));} .security-mission-dashboard{grid-template-columns:1fr;} .security-current-mission{align-items:flex-start;flex-direction:column;} .security-learning-context{flex-direction:column;} .security-learning-actions{justify-content:flex-start;} .security-health-grid,.security-area-grid,.security-explore-menu{grid-template-columns:1fr;} .security-area-scores{grid-template-columns:1fr;} .security-health-dashboard{grid-template-columns:1fr;} .security-health-metric{padding:.85rem;} }
      `}</style>
    </main>
  );
}
