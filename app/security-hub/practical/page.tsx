"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SecurityHealthSwitcher from "@/components/SecurityHealthSwitcher";
import {
  Award,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  FolderLock,
  GlobeLock,
  LockKeyhole,
  MessageCircle,
  Shield,
  ShieldCheck,
  Siren,
  Smartphone,
  Target,
  TrendingDown,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import { createClient } from "@/lib/browser-client";
import { getLearningModule } from "@/lib/learning-curriculum";

type CategoryScore = {
  security_area: string;
  practical_category: string;
  scenarios_answered: number;
  correct_answers: number;
  score: number;
};

type SkillScore = {
  skill: string;
  scenarios_answered: number;
  correct_answers: number;
  score: number;
};

type Attempt = {
  id: string;
  score: number;
  completed_at: string;
  learning_module_slug: string | null;
};

type SimulationAnswer = {
  attempt_id: string;
  scenario_id: string;
  points: number | null;
};

type SimulationScenario = {
  id: string;
  security_area_id: string | null;
  practical_category: string | null;
  skills: unknown;
};

type AreaSnapshot = {
  security_area: string;
  practical_category: string;
  scenarios_answered: number;
  correct_answers: number;
  score: number;
  skills: SkillScore[];
  completed_at: string;
  attempt_id: string;
};

type ScorePresentation = {
  status: string;
  color: string;
  background: string;
  border: string;
};

function getScorePresentation(score: number): ScorePresentation {
  if (score >= 80) {
    return { status: "Strong", color: "#2eae63", background: "#eef9f2", border: "#b9e0c8" };
  }
  if (score >= 60) {
    return { status: "Good", color: "#2eae63", background: "#f2faf5", border: "#b9e0c8" };
  }
  if (score >= 31) {
    return { status: "Needs attention", color: "#9a6700", background: "#fff9e8", border: "#ead39a" };
  }
  return { status: "Priority area", color: "#b42318", background: "#fff1f0", border: "#efb0aa" };
}

function healthLabel(score: number) {
  return getScorePresentation(score).status;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function humanizeSkill(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const categoryIcons = {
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
} as const;

function getCategoryIcon(category: string) {
  return categoryIcons[category as keyof typeof categoryIcons] ?? ShieldCheck;
}

export default function PracticalSecurityHealth() {
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [history, setHistory] = useState<Attempt[]>([]);
  const [categories, setCategories] = useState<CategoryScore[]>([]);
  const [skills, setSkills] = useState<SkillScore[]>([]);
  const [error, setError] = useState("");
  const [latestLearningModuleSlug, setLatestLearningModuleSlug] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function load() {
      try {
        const { data, error: authError } = await supabase.auth.getUser();
        if (authError || !data.user) {
          if (mounted) {
            setSignedIn(false);
            setLoading(false);
          }
          return;
        }

        if (!mounted) return;
        setSignedIn(true);

        const { data: attempts, error: attemptsError } = await supabase
          .from("simulation_attempts")
          .select("id, score, completed_at, learning_module_slug")
          .eq("user_id", data.user.id)
          .not("completed_at", "is", null)
          .order("completed_at", { ascending: false })
          .limit(20);

        if (attemptsError) throw attemptsError;

        const completedAttempts = (attempts ?? []) as Attempt[];
        const latest = completedAttempts[0] ?? null;
        setHistory(completedAttempts);
        setLatestLearningModuleSlug(latest?.learning_module_slug ?? null);

        if (!latest) {
          setAttempt(null);
          setCategories([]);
          setSkills([]);
          setLoading(false);
          return;
        }

        // Build Practical Security Health cumulatively from the underlying answers.
        // The latest completed simulation containing answers for an area becomes that
        // area's current snapshot. A full simulation therefore establishes a baseline
        // across all areas, while a later focused simulation updates only the area(s)
        // it actually covered.
        const attemptIds = completedAttempts.map((item) => item.id);
        const { data: answerRows, error: answerError } = attemptIds.length
          ? await supabase
              .from("simulation_answers")
              .select("attempt_id, scenario_id, points")
              .in("attempt_id", attemptIds)
          : { data: [], error: null };

        if (answerError) throw answerError;

        const answers = (answerRows ?? []) as SimulationAnswer[];
        const scenarioIds = Array.from(new Set(answers.map((answer) => answer.scenario_id)));

        const [scenarioResult, areaResult] = await Promise.all([
          scenarioIds.length
            ? supabase
                .from("simulation_scenarios")
                .select("id, security_area_id, practical_category, skills")
                .in("id", scenarioIds)
            : { data: [], error: null },
          supabase
            .from("security_areas")
            .select("id, name")
            .eq("active", true),
        ]);

        if (scenarioResult.error) throw scenarioResult.error;
        if (areaResult.error) throw areaResult.error;

        const scenarioMap = new Map<string, SimulationScenario>(
          ((scenarioResult.data ?? []) as SimulationScenario[]).map((scenario) => [scenario.id, scenario]),
        );
        const areaNameMap = new Map<string, string>(
          ((areaResult.data ?? []) as { id: string; name: string }[]).map((area) => [area.id, area.name]),
        );
        const attemptDateMap = new Map(completedAttempts.map((item) => [item.id, item.completed_at]));

        const attemptTotals = new Map<string, { answered: number; correct: number }>();
        const attemptAreaTotals = new Map<string, Map<string, {
          securityArea: string;
          practicalCategory: string;
          answered: number;
          correct: number;
          skills: Map<string, { answered: number; correct: number }>;
        }>>();

        for (const answer of answers) {
          const scenario = scenarioMap.get(answer.scenario_id);
          const securityArea = scenario?.security_area_id
            ? areaNameMap.get(scenario.security_area_id)
            : undefined;
          if (!scenario || !securityArea) continue;

          const attemptTotal = attemptTotals.get(answer.attempt_id) ?? { answered: 0, correct: 0 };
          attemptTotal.answered += 1;
          if ((answer.points ?? 0) > 0) attemptTotal.correct += 1;
          attemptTotals.set(answer.attempt_id, attemptTotal);

          const areaMap = attemptAreaTotals.get(answer.attempt_id) ?? new Map();
          const areaKey = scenario.security_area_id ?? securityArea;
          const areaTotal = areaMap.get(areaKey) ?? {
            securityArea,
            practicalCategory: scenario.practical_category ?? securityArea,
            answered: 0,
            correct: 0,
            skills: new Map<string, { answered: number; correct: number }>(),
          };
          areaTotal.answered += 1;
          if ((answer.points ?? 0) > 0) areaTotal.correct += 1;

          const rawSkills = Array.isArray(scenario.skills) ? scenario.skills : [];
          for (const rawSkill of rawSkills) {
            if (typeof rawSkill !== "string" || !rawSkill.trim()) continue;
            const skill = rawSkill.trim();
            const skillTotal = areaTotal.skills.get(skill) ?? { answered: 0, correct: 0 };
            skillTotal.answered += 1;
            if ((answer.points ?? 0) > 0) skillTotal.correct += 1;
            areaTotal.skills.set(skill, skillTotal);
          }

          areaMap.set(areaKey, areaTotal);
          attemptAreaTotals.set(answer.attempt_id, areaMap);
        }

        // Use answer-derived percentages for history too. This prevents a focused
        // 10-scenario simulation from being displayed as "1%" just because its
        // stored score is the raw number of correct answers.
        const calculatedHistory: Attempt[] = completedAttempts.map((item) => {
          const totals = attemptTotals.get(item.id);
          const calculatedScore = totals?.answered
            ? Math.round((totals.correct / totals.answered) * 100)
            : item.score ?? 0;
          return { ...item, score: calculatedScore };
        });
        setHistory(calculatedHistory);

        // Latest snapshot per security area: this is the cumulative rule.
        const latestAreaSnapshots = new Map<string, AreaSnapshot>();
        const attemptsByNewestFirst = [...completedAttempts].sort(
          (a, b) => new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime(),
        );

        for (const item of attemptsByNewestFirst) {
          const areaMap = attemptAreaTotals.get(item.id);
          if (!areaMap) continue;

          for (const [areaKey, areaTotal] of areaMap.entries()) {
            if (latestAreaSnapshots.has(areaKey)) continue;

            const areaSkills: SkillScore[] = Array.from(areaTotal.skills.entries())
              .map(([skill, value]) => ({
                skill,
                scenarios_answered: value.answered,
                correct_answers: value.correct,
                score: value.answered ? Math.round((value.correct / value.answered) * 100) : 0,
              }))
              .sort((a, b) => a.score - b.score);

            latestAreaSnapshots.set(areaKey, {
              security_area: areaTotal.securityArea,
              practical_category: areaTotal.practicalCategory,
              scenarios_answered: areaTotal.answered,
              correct_answers: areaTotal.correct,
              score: areaTotal.answered ? Math.round((areaTotal.correct / areaTotal.answered) * 100) : 0,
              skills: areaSkills,
              completed_at: attemptDateMap.get(item.id) ?? item.completed_at,
              attempt_id: item.id,
            });
          }
        }

        const cumulativeCategories: CategoryScore[] = Array.from(latestAreaSnapshots.values())
          .map((snapshot) => ({
            security_area: snapshot.security_area,
            practical_category: snapshot.practical_category,
            scenarios_answered: snapshot.scenarios_answered,
            correct_answers: snapshot.correct_answers,
            score: snapshot.score,
          }))
          .sort((a, b) => a.score - b.score);

        const cumulativeSkillsMap = new Map<string, { answered: number; correct: number }>();
        for (const snapshot of latestAreaSnapshots.values()) {
          for (const skill of snapshot.skills) {
            const existing = cumulativeSkillsMap.get(skill.skill) ?? { answered: 0, correct: 0 };
            existing.answered += skill.scenarios_answered;
            existing.correct += skill.correct_answers;
            cumulativeSkillsMap.set(skill.skill, existing);
          }
        }

        const cumulativeSkills: SkillScore[] = Array.from(cumulativeSkillsMap.entries())
          .map(([skill, value]) => ({
            skill,
            scenarios_answered: value.answered,
            correct_answers: value.correct,
            score: value.answered ? Math.round((value.correct / value.answered) * 100) : 0,
          }))
          .sort((a, b) => a.score - b.score);

        // Overall practical health is the weighted result of the latest snapshot
        // available for every covered area, rather than simply the last simulation.
        const cumulativeTotals = Array.from(latestAreaSnapshots.values()).reduce(
          (totals, snapshot) => ({
            answered: totals.answered + snapshot.scenarios_answered,
            correct: totals.correct + snapshot.correct_answers,
          }),
          { answered: 0, correct: 0 },
        );
        const cumulativeScore = cumulativeTotals.answered
          ? Math.round((cumulativeTotals.correct / cumulativeTotals.answered) * 100)
          : latest?.score ?? 0;

        const cumulativeAttempt: Attempt | null = latest
          ? { ...latest, score: cumulativeScore }
          : null;

        if (!mounted) return;
        setAttempt(cumulativeAttempt);
        setCategories(cumulativeCategories);
        setSkills(cumulativeSkills);
      } catch (err) {
        console.error("Practical Security Health error:", err);
        if (mounted) {
          setError(err instanceof Error ? err.message : "We could not load your practical security health.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const weakestCategories = useMemo(() => [...categories].sort((a, b) => a.score - b.score).slice(0, 3), [categories]);
  const strongestCategories = useMemo(() => [...categories].sort((a, b) => b.score - a.score).slice(0, 3), [categories]);
  // "Skills to strengthen" is a meaningful intervention list, not simply the
  // five lowest-scoring skills. Only skills below the 50% practical threshold
  // belong here; once a skill reaches 50% it should no longer be presented as
  // a priority weakness.
  const practiceSkills = useMemo(
    () => [...skills]
      .filter((skill) => skill.score < 50)
      .sort((a, b) => a.score - b.score),
    [skills],
  );
  const sortedCategories = useMemo(() => [...categories].sort((a, b) => a.score - b.score), [categories]);

  const previousAttempt = history.length > 1 ? history[1] : null;
  const progressDelta = attempt && previousAttempt ? attempt.score - previousAttempt.score : null;
  const progressLabel = progressDelta === null
    ? "Complete another simulation to start tracking your improvement."
    : progressDelta > 0
      ? `You improved by ${progressDelta} percentage point${progressDelta === 1 ? "" : "s"} since your previous simulation.`
      : progressDelta < 0
        ? `Your score is ${Math.abs(progressDelta)} percentage point${Math.abs(progressDelta) === 1 ? "" : "s"} lower than your previous simulation. Review the areas below and practice again.`
        : "Your score is unchanged from your previous simulation. Keep practicing to build consistency.";

  if (loading) {
    return <main><section className="section narrow"><div className="result">Loading your practical security health...</div></section></main>;
  }

  if (!signedIn) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">PRACTICAL SECURITY HEALTH</div><h1>Sign in to view your practical health.</h1><p>Your practical result is personal to your account and comes from completed security simulations.</p><div className="actions"><Link className="button primary" href="/login">Sign in</Link><Link className="button" href="/security-hub">Back to Security Hub</Link></div></div></section></main>;
  }

  if (error) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">PRACTICAL SECURITY HEALTH</div><h1>We could not load your result.</h1><p>{error}</p><Link className="button" href="/security-hub">Back to Security Hub</Link></div></section></main>;
  }

  if (!attempt) {
    return <main><section className="section narrow"><div className="result"><div className="eyebrow">PRACTICAL SECURITY HEALTH</div><h1>See how you respond in real situations.</h1><p>You have not completed a security simulation yet. Complete the simulations to create your first practical security health result.</p><div className="actions"><Link className="button primary" href="/simulations">Start simulations</Link><Link className="button" href="/security-hub">Back to Security Hub</Link></div></div></section></main>;
  }

  const overallPresentation = getScorePresentation(attempt.score);
  const learningModule = latestLearningModuleSlug ? getLearningModule(latestLearningModuleSlug) : null;

  return (
    <main>
      <section className="section" style={{ paddingTop: "1.25rem", paddingBottom: 0 }}>
        <SecurityHealthSwitcher active="practical" />
      </section>
      <section className="section hero">
        <div className="eyebrow">PRACTICAL SECURITY HEALTH</div>
        <h1>What you actually do.</h1>
        <p>Your practical health reflects how you responded to realistic security situations.</p>
      </section>

      <section className="section narrow">
        {learningModule && (
          <div className="security-learning-context">
            <div>
              <div className="eyebrow">IMPROVE THIS LEARNING AREA</div>
              <h2>{learningModule.title}</h2>
              <p>{learningModule.improveFocus || "Use this practical result to strengthen the habit covered by this module, then reassess the same area."}</p>
              <small>{learningModule.assessmentArea}</small>
            </div>
            <div className="security-learning-actions">
              <Link className="button primary" href={`/learn/${learningModule.slug}`}>Return to learning module →</Link>
              {learningModule.assessmentArea ? <Link className="button secondary" href={`/assessment?area=${encodeURIComponent(learningModule.assessmentArea)}&returnTo=${encodeURIComponent(`/learn/${learningModule.slug}`)}`}>Reassess this area →</Link> : null}
            </div>
          </div>
        )}

        <div className="card" style={{ borderColor: overallPresentation.border, background: overallPresentation.background }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" }}>
            <div>
              <small style={{ fontWeight: 800 }}>PRACTICAL SCORE</small>
              <div style={{ fontSize: "clamp(3rem, 9vw, 5rem)", lineHeight: 1, fontWeight: 800, marginTop: "0.5rem", color: overallPresentation.color }}>{attempt.score}%</div>
            </div>
            <div style={{ fontWeight: 800, color: overallPresentation.color }}>{overallPresentation.status}</div>
          </div>
          <div style={{ marginTop: "1.25rem", height: "0.75rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}><div style={{ width: `${Math.max(0, Math.min(100, attempt.score))}%`, height: "100%", background: overallPresentation.color, borderRadius: "999px" }} /></div>
          <p style={{ marginTop: "0.8rem", color: "#5f6f78" }}>Latest completed simulation: {formatDate(attempt.completed_at)}</p>
        </div>

        {history.length > 0 && (
          <section style={{ marginTop: "1rem" }}>
            <div className="card" style={{ borderColor: "#ead39a" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                {progressDelta !== null && progressDelta > 0 ? <TrendingUp size={22} color="#2eae63" aria-hidden="true" /> : progressDelta !== null && progressDelta < 0 ? <TrendingDown size={22} color="#b42318" aria-hidden="true" /> : <Target size={22} color="var(--gold)" aria-hidden="true" />}
                <div>
                  <div className="eyebrow">SIMULATION PROGRESS</div>
                  <h2 style={{ margin: 0 }}>Your progress history</h2>
                </div>
              </div>
              <p style={{ marginTop: "0.7rem", color: "#5f6f78" }}>{progressLabel}</p>

              {history.length > 1 && (
                <div style={{ display: "grid", gap: "0.6rem", marginTop: "1rem" }}>
                  {history.map((item, index) => {
                    const presentation = getScorePresentation(item.score);
                    const prior = history[index + 1];
                    const delta = prior ? item.score - prior.score : null;
                    return (
                      <div key={item.id} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) auto auto", gap: "0.75rem", alignItems: "center", padding: "0.7rem 0", borderTop: index === 0 ? "1px solid var(--line)" : "1px solid var(--line)" }}>
                        <div style={{ minWidth: 0 }}>
                          <small style={{ color: "#5f6f78" }}>{formatDate(item.completed_at)}{index === 0 ? " · Latest" : ""}</small>
                          <strong style={{ display: "block", color: presentation.color }}>{presentation.status}</strong>
                        </div>
                        <strong style={{ color: presentation.color, fontSize: "1.1rem", whiteSpace: "nowrap" }}>{item.score}/100</strong>
                        {delta !== null ? <span style={{ color: delta > 0 ? "#2eae63" : delta < 0 ? "#b42318" : "#5f6f78", fontWeight: 800, whiteSpace: "nowrap" }}>{delta > 0 ? `+${delta}` : delta}</span> : <span style={{ color: "#5f6f78", fontSize: "0.85rem" }}>First</span>}
                      </div>
                    );
                  })}
                </div>
              )}
              {history.length === 1 && <p style={{ marginTop: "0.8rem", marginBottom: 0, fontSize: "0.92rem", color: "#5f6f78" }}>This is your first completed simulation. Your next result will appear here so you can see whether your score is improving.</p>}
            </div>
          </section>
        )}

        {sortedCategories.length > 0 && (
          <section style={{ marginTop: "1rem" }}>
            <div className="eyebrow">PRACTICAL SKILL AREAS</div>
            <h2>How you performed</h2>
            <div style={{ display: "grid", gap: "0.75rem", marginTop: "1rem" }}>
              {sortedCategories.map((item) => {
                const presentation = getScorePresentation(item.score);
                const Icon = getCategoryIcon(item.security_area);
                return <div key={item.practical_category} className="card" style={{ padding: "1rem", borderColor: presentation.border, background: presentation.background }}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}><div style={{ display: "flex", alignItems: "center", gap: "0.55rem", minWidth: 0 }}><Icon size={19} strokeWidth={2} color={presentation.color} aria-hidden="true" /><strong style={{ color: "var(--blue2)" }}>{item.security_area}</strong></div><strong style={{ color: presentation.color, flexShrink: 0 }}>{item.score}%</strong></div><small>{item.correct_answers}/{item.scenarios_answered} correct · {healthLabel(item.score)}</small><div style={{ marginTop: "0.6rem", height: "0.45rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}><div style={{ width: `${Math.max(0, Math.min(100, item.score))}%`, height: "100%", background: presentation.color, borderRadius: "999px" }} /></div></div>;
              })}
            </div>
          </section>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
          <div className="card"><strong style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--blue2)" }}><Award size={19} aria-hidden="true" /> Strongest areas</strong>{strongestCategories.length ? <ul style={{ marginTop: "0.65rem" }}>{strongestCategories.map((item) => <li key={item.security_area}>{item.security_area} — {item.score}%</li>)}</ul> : <p>Complete more scenarios to identify your strongest areas.</p>}</div>
          <div className="card"><strong style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--blue2)" }}><Target size={19} aria-hidden="true" /> Practice next</strong>{weakestCategories.length ? <ul style={{ marginTop: "0.65rem" }}>{weakestCategories.map((item) => <li key={item.practical_category}>{item.practical_category} — {item.score}%</li>)}</ul> : <p>Complete more scenarios to identify practice areas.</p>}</div>
        </div>

        {practiceSkills.length > 0 ? (
          <div className="card" style={{ marginTop: "1rem" }}>
            <strong style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--blue2)" }}>
              <ShieldCheck size={19} aria-hidden="true" /> Skills to strengthen
            </strong>
            <p style={{ marginTop: "0.45rem", color: "#5f6f78" }}>
              These are the practical skills currently below 50% and therefore need focused practice.
            </p>
            <div style={{ display: "grid", gap: "0.75rem", marginTop: "0.75rem" }}>
              {practiceSkills.map((item) => {
                const presentation = getScorePresentation(item.score);
                return (
                  <div key={item.skill} style={{ padding: "0.7rem 0", borderTop: "1px solid var(--line)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center" }}>
                      <span>{humanizeSkill(item.skill)}</span>
                      <strong style={{ color: presentation.color }}>{item.score}%</strong>
                    </div>
                    <div style={{ marginTop: "0.35rem", height: "0.35rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}>
                      <div style={{ width: `${Math.max(0, Math.min(100, item.score))}%`, height: "100%", background: presentation.color, borderRadius: "999px" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="card" style={{ marginTop: "1rem" }}>
            <strong style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#2eae63" }}>
              <ShieldCheck size={19} aria-hidden="true" /> Skills to strengthen
            </strong>
            <p style={{ marginTop: "0.45rem", marginBottom: 0, color: "#5f6f78" }}>
              No tracked skill is currently below 50%. Keep practicing to maintain your progress.
            </p>
          </div>
        )}

        <div className="actions" style={{ marginTop: "1.25rem" }}>
          <Link className="button primary" href="/simulations">Practice again</Link>
          {learningModule ? <Link className="button primary" href={`/learn/${learningModule.slug}`}>Return to learning module →</Link> : null}
          <Link className="button secondary" href="/security-hub">Back to Security Hub</Link>
        </div>
        <p style={{ textAlign: "center", fontWeight: 800, marginTop: "1.5rem" }}>VERIFY BEFORE YOU TRUST.</p>
      <style>{`
        .security-learning-context { display:flex; align-items:flex-start; justify-content:space-between; gap:1rem; margin:1rem 0; padding:1rem; border:1px solid #c9dce8; border-left:4px solid var(--gold); border-radius:.75rem; background:linear-gradient(135deg,#f8fbfc,#fff); }
        .security-learning-context h2 { margin:.2rem 0 .4rem; }
        .security-learning-context p { margin:.3rem 0; color:#52656f; max-width:62ch; }
        .security-learning-context small { color:#66757d; }
        .security-learning-actions { display:flex; gap:.6rem; flex-wrap:wrap; align-items:center; justify-content:flex-end; }
        .security-learning-actions .button { white-space:nowrap; }
        @media(max-width:700px){ .security-learning-context{flex-direction:column;} .security-learning-actions{justify-content:flex-start;} }
      `}</style>
    </section>
    </main>
  );
}
