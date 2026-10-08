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
  UserRound,
  WalletCards,
} from "lucide-react";

type Area = { id: string; name: string; sort_order: number | null };
type AssessmentAnswer = { question_id: string; answer: string };
type AssessmentQuestion = { id: string; security_area_id: string | null };
type AreaScore = { area: Area; assessment: number | null; practical: number | null };
type MissionStats = {
  total_xp: number;
  total_attempts: number;
  correct_attempts: number;
  accuracy_percent: number;
  current_streak: number;
  best_streak: number;
  level: number;
};
type MissionProgress = {
  mission_id: string;
  status: string;
  completed_challenges: number;
  total_challenges: number;
  xp_earned: number;
  completed_at: string | null;
};
type MissionSummary = {
  id: string;
  mission_number: number;
  title: string;
  slug: string;
  challenge_count: number;
};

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
  if (score >= 80) return { color: "#177245", background: "#edf8f1", border: "#a9d9bc" };
  if (score >= 60) return { color: "#2563a6", background: "#eef5fb", border: "#b9d4ea" };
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
  const [missionStats, setMissionStats] = useState<MissionStats | null>(null);
  const [missionProgress, setMissionProgress] = useState<MissionProgress[]>([]);
  const [missionSummaries, setMissionSummaries] = useState<MissionSummary[]>([]);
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

        const [{ data: areas, error: areasError }, { data: assessments, error: assessmentError }, { data: attempts, error: attemptsError }, { data: statsRow, error: statsError }, { data: progressRows, error: progressError }, { data: missionRows, error: missionError }, { data: badges, error: badgesError }] = await Promise.all([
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
            .from("challenge_user_stats")
            .select("total_xp,total_attempts,correct_attempts,accuracy_percent,current_streak,best_streak,level")
            .eq("user_id", data.user.id)
            .maybeSingle(),
          supabase
            .from("challenge_mission_progress")
            .select("mission_id,status,completed_challenges,total_challenges,xp_earned,completed_at")
            .eq("user_id", data.user.id),
          supabase
            .from("challenge_missions")
            .select("id,mission_number,title,slug,challenge_count")
            .eq("active", true)
            .order("mission_number"),
          supabase
            .from("challenge_user_badges")
            .select("badge_id")
            .eq("user_id", data.user.id),
        ]);
        if (areasError) throw areasError;
        if (assessmentError) throw assessmentError;
        if (attemptsError) throw attemptsError;
        if (statsError) throw statsError;
        if (progressError) throw progressError;
        if (missionError) throw missionError;
        if (badgesError) throw badgesError;

        if (statsRow) setMissionStats(statsRow as MissionStats);
        setMissionProgress((progressRows ?? []) as MissionProgress[]);
        setMissionSummaries((missionRows ?? []) as MissionSummary[]);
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

  const missionCompletedCount = useMemo(
    () => missionProgress.filter((item) => item.status === "completed").length,
    [missionProgress],
  );

  const missionTotalCount = missionSummaries.length;

  const missionProgressPercent = useMemo(() => {
    if (!missionTotalCount) return 0;
    return Math.round((missionCompletedCount / missionTotalCount) * 100);
  }, [missionCompletedCount, missionTotalCount]);

  const currentMission = useMemo(() => {
    const completedIds = new Set(
      missionProgress.filter((item) => item.status === "completed").map((item) => item.mission_id),
    );
    return missionSummaries.find((mission) => !completedIds.has(mission.id)) ?? missionSummaries[missionSummaries.length - 1];
  }, [missionProgress, missionSummaries]);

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
    <main id="security-hub-top">
      <SecurityCommandNav active="hub" />
      <section className="section" style={{ paddingTop: "0.5rem", paddingBottom: "0.25rem" }}>
        <details className="security-explore" style={{ width: "fit-content", maxWidth: "100%" }}>
          <summary style={{ width: "fit-content", maxWidth: "100%", minHeight: "2.75rem", padding: "0.65rem 0.9rem", borderRadius: "0.7rem" }}>
            <span>Explore</span>
            <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
          </summary>
          <div className="security-explore-menu">{exploreLinks.map((item) => <Link key={item.href} href={item.href} className="security-explore-link"><span>{item.title}</span><span aria-hidden="true">→</span></Link>)}</div>
        </details>
      </section>

      <section className="section hero" style={{ paddingTop: "2.5rem", paddingBottom: "1.25rem" }}>
        <div className="eyebrow">SECURITY HUB</div>
        <h1>Your Security Hub.</h1>
        <p>Your personal security command centre. Access your security health, practical tools, guidance, simulations, emergency support and more.</p>
      </section>

      <section className="section" style={{ paddingTop: "0.5rem" }}>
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

      {signedIn && (
        <section className="section">
          <div className="security-profile-card">
            <div className="security-profile-identity">
              <span className="security-profile-avatar"><UserRound size={26}/></span>
              <div><div className="eyebrow">SECURITY PROFILE</div><h2>Your cybersecurity identity</h2><p>A personal record of what you have assessed, practiced and achieved.</p></div>
            </div>
            <div className="security-profile-stats">
              <div><strong>Level {missionStats?.level ?? 1}</strong><span>Mission level</span></div>
              <div><strong>{missionStats?.total_xp ?? 0}</strong><span>XP earned</span></div>
              <div><strong>{badgeCount}</strong><span>Badges earned</span></div>
              <div><strong>{assessedCount}/10</strong><span>Areas assessed</span></div>
            </div>
            <Link className="button primary" href="/security-hub/profile">View full Security Profile →</Link>
          </div>
        </section>
      )}

      {signedIn && (
        <section className="section">
          <div className="section-heading">
            <div>
              <div className="eyebrow">MISSION PROFILE</div>
              <h2>Your security mission progress</h2>
              <p>Mission performance is tracked separately from your assessment and practical health. Your Security Profile can use all three signals without mixing their scores.</p>
            </div>
            <Link className="button secondary" href="/missions">Open Mission Center →</Link>
          </div>

          <div className="security-mission-dashboard">
            <div className="security-mission-main">
              <div className="security-mission-level">
                <span className="security-mission-icon"><Target size={22} /></span>
                <div><span>Current level</span><strong>Level {missionStats?.level ?? 1}</strong></div>
              </div>
              <div className="security-mission-xp"><span>Total mission XP</span><strong>{missionStats?.total_xp ?? 0}</strong><small>XP earned through completed challenges and mission milestones</small></div>
              <div className="security-mission-progress"><div className="security-mission-progress-label"><span>Campaign progress</span><strong>{missionCompletedCount}/{missionTotalCount}</strong></div><div className="security-mission-bar"><span style={{ width: `${missionProgressPercent}%` }} /></div></div>
            </div>
            <div className="security-mission-stats">
              <div><span>Accuracy</span><strong>{missionStats ? `${missionStats.accuracy_percent}%` : "0%"}</strong></div>
              <div><span>Current streak</span><strong>{missionStats?.current_streak ?? 0}</strong></div>
              <div><span>Best streak</span><strong>{missionStats?.best_streak ?? 0}</strong></div>
              <div><span>Challenges</span><strong>{missionStats?.total_attempts ?? 0}</strong></div>
            </div>
          </div>

          {currentMission && (
            <Link href={`/missions/${currentMission.slug}`} className="security-current-mission">
              <div><div className="eyebrow">NEXT MISSION</div><h3>Mission {currentMission.mission_number}: {currentMission.title}</h3><p>Continue your mission path and strengthen your practical decision making.</p></div>
              <span>Continue →</span>
            </Link>
          )}
        </section>
      )}

      <section className="section">
        <div className="card">
          <div className="eyebrow">A SIMPLE RULE</div>
          <h2>Pause before you act.</h2>
          <p>When something feels urgent, unusual or confusing, stop and verify before sending money, sharing information, entering credentials or approving a request.</p>
          <strong>VERIFY BEFORE YOU TRUST.</strong>
        </div>
      </section>



      <style>{`
        .security-profile-card { padding:1.2rem; border:1px solid #c9dce8; border-radius:1rem; background:linear-gradient(135deg,#f8fbfc,#fff); box-shadow:var(--shadow-sm); }
        .security-profile-identity { display:flex; align-items:center; gap:.8rem; }
        .security-profile-avatar { width:3rem; height:3rem; display:flex; align-items:center; justify-content:center; border-radius:.8rem; background:#0b4f71; color:#fff; flex-shrink:0; }
        .security-profile-identity h2 { margin:.1rem 0 .25rem; color:var(--blue2); }
        .security-profile-identity p { margin:0; color:#66757d; }
        .security-profile-stats { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:.65rem; margin:1rem 0; }
        .security-profile-stats>div { padding:.8rem; border:1px solid #d9e2e7; border-radius:.65rem; background:#fff; }
        .security-profile-stats strong { display:block; color:var(--blue2); font-size:1.35rem; }
        .security-profile-stats span { color:#66757d; font-size:.76rem; }
        .security-mission-dashboard { display:grid; grid-template-columns:1.25fr .75fr; gap:1rem; margin:1rem 0; }
        .security-mission-main,.security-mission-stats { border:1px solid #d9e2e7; border-radius:.75rem; background:#fff; padding:1rem; }
        .security-mission-level { display:flex; align-items:center; gap:.7rem; }
        .security-mission-icon { width:2.65rem; height:2.65rem; display:flex; align-items:center; justify-content:center; border-radius:.65rem; background:#eef7fb; color:#0b4f71; }
        .security-mission-level span,.security-mission-xp span,.security-mission-xp small,.security-mission-progress-label span { display:block; color:#66757d; }
        .security-mission-level strong { display:block; color:var(--blue2); font-size:1.2rem; }
        .security-mission-xp { margin:1rem 0; padding:1rem; border-radius:.65rem; background:#f8fbfc; }
        .security-mission-xp strong { display:block; color:var(--blue2); font-size:2rem; line-height:1.1; margin:.2rem 0; }
        .security-mission-xp small { font-size:.76rem; }
        .security-mission-progress-label { display:flex; justify-content:space-between; gap:1rem; font-size:.82rem; }
        .security-mission-progress-label strong { color:var(--blue2); }
        .security-mission-bar { height:.55rem; margin-top:.45rem; overflow:hidden; border-radius:999px; background:#e7eef2; }
        .security-mission-bar span { display:block; height:100%; border-radius:inherit; background:#0b4f71; }
        .security-mission-stats { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:.65rem; }
        .security-mission-stats>div { padding:.8rem; border:1px solid #d9e2e7; border-radius:.6rem; background:#f8fbfc; }
        .security-mission-stats span { display:block; color:#66757d; font-size:.76rem; font-weight:750; }
        .security-mission-stats strong { display:block; margin-top:.2rem; color:var(--blue2); font-size:1.35rem; }
        .security-current-mission { display:flex; align-items:center; justify-content:space-between; gap:1rem; margin-top:1rem; padding:1rem; border:1px solid #c9dce8; border-left:4px solid var(--gold); border-radius:.75rem; background:linear-gradient(135deg,#f8fbfc,#fff); color:inherit; text-decoration:none; }
        .security-current-mission h3 { margin:.15rem 0 .35rem; color:var(--blue2); }
        .security-current-mission p { margin:0; color:#66757d; }
        .security-current-mission>span { color:var(--blue2); font-weight:850; white-space:nowrap; }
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
        .security-area-heading strong { display:block; color:var(--blue2); }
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
