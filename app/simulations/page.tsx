"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Check,
  Lightbulb,
  XCircle,
  ListChecks,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Hero, Explain } from "@/components/ui";
import { createClient } from "@/lib/browser-client";
import { getLearningModule } from "@/lib/learning-curriculum";
import "./simulation-results.module.css";

type Choice = { text: string };

type Scenario = {
  id: string; slug: string; title: string; category: string; practical_category: string; skills: string[];
  security_area_id: string | null; securityArea: string;
  region: string; difficulty: string; scenario_text: string; choices: Choice[]; best_choice_index: number;
  explanation: string; learning_objective: string; warning_signs: string[]; sort_order: number;
};

type ChallengeCatalogItem = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  challenge_type: string;
  difficulty: string;
  security_area_id: string | null;
  security_topic_id: string | null;
  mission_id: string | null;
  mission_order: number | null;
  securityArea: string;
  missionSlug: string | null;
  missionTitle: string | null;
};

type AnswerResult = { scenarioId: string; correct: boolean; securityArea: string; skills: string[] };

function difficultyLabel(value: string) {
  switch (value) { case "beginner": return "Beginner"; case "intermediate": return "Intermediate"; case "advanced": return "Advanced"; default: return value; }
}

function scoreMessage(score: number, total: number) {
  const percentage = total ? Math.round((score / total) * 100) : 0;
  if (percentage >= 90) return { title: "Excellent security instincts.", text: "You consistently recognized the safest response. Keep applying the same verification habits in real situations.", level: "Excellent" };
  if (percentage >= 75) return { title: "Strong performance.", text: "You showed good security awareness, with a few situations that are worth practicing again.", level: "Strong" };
  if (percentage >= 50) return { title: "Keep practicing.", text: "You have some good instincts, but several situations still deserve more attention.", level: "Developing" };
  return { title: "More practice is needed.", text: "The safest response was missed in several situations. Slow down, recognize the warning signs and verify before acting.", level: "Needs attention" };
}

function healthLabel(score: number) { if (score >= 80) return "Strong"; if (score >= 60) return "Good"; if (score >= 31) return "Needs attention"; return "Priority area"; }

export default function Simulations() {
  const supabase = useMemo(() => createClient(), []);
  const [requestedScenarioSlugs, setRequestedScenarioSlugs] = useState<string[]>([]);
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const [learningModuleSlug, setLearningModuleSlug] = useState<string | null>(null);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);\n  const [challengeLibrary, setChallengeLibrary] = useState<ChallengeCatalogItem[]>([]);
  const [areas, setAreas] = useState<{ id: string; name: string; sort_order: number }[]>([]);
  const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0); const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0); const [attemptId, setAttemptId] = useState<string | null>(null);
  const [answerResults, setAnswerResults] = useState<AnswerResult[]>([]); const [savingAnswer, setSavingAnswer] = useState(false);
  const [completed, setCompleted] = useState(false); const [userId, setUserId] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string>("All areas");
  const [moduleAreaNotice, setModuleAreaNotice] = useState(false);
  const questionRef = useRef<HTMLElement | null>(null);
  const resultScoreRef = useRef<HTMLDivElement | null>(null);
  const shouldScrollRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("scenarios")?.split(",").map((slug) => slug.trim()).filter(Boolean) ?? [];
    const legacyScenario = params.get("scenario");
    const requestedSlugs = requested.length ? requested : legacyScenario ? [legacyScenario] : [];
    setRequestedScenarioSlugs(requestedSlugs);
    setReturnTo(params.get("returnTo"));
    setLearningModuleSlug(params.get("learningModule"));
    async function loadScenarios() {
      setLoading(true); setError("");
      try {
        const { data: areasData, error: areasError } = await supabase
          .from("security_areas")
          .select("id, name")
          .eq("active", true)
          .order("sort_order", { ascending: true });
        if (areasError) console.warn("Security areas lookup:", areasError.message);
        setAreas((areasData ?? []) as { id: string; name: string; sort_order: number }[]);
        const names: Record<string, string> = {};
        (areasData ?? []).forEach((area) => { names[area.id] = area.name; });

        const { data: scenarioData, error: scenarioError } = await supabase.from("simulation_scenarios")
          .select("id, slug, title, category, practical_category, skills, security_area_id, region, difficulty, scenario_text, choices, best_choice_index, explanation, learning_objective, warning_signs, sort_order, active")
          .eq("active", true).order("sort_order", { ascending: true });
        if (scenarioError) { console.error("Simulation scenarios error:", scenarioError); setError(scenarioError.message || "We could not load the simulations right now. Please refresh and try again."); setLoading(false); return; }
        const normalizedScenarios: Scenario[] = (scenarioData ?? []).filter((row) => row.active === true).map((row) => {
          const rawChoices = Array.isArray(row.choices) ? row.choices : [];
          const choices: Choice[] = rawChoices.map((choice: unknown) => {
            if (typeof choice === "object" && choice !== null && "text" in choice && typeof (choice as { text?: unknown }).text === "string") return { text: (choice as { text: string }).text };
            if (typeof choice === "string") return { text: choice }; return null;
          }).filter((choice): choice is Choice => choice !== null);
          const warningSigns = Array.isArray(row.warning_signs) ? row.warning_signs.filter((warning): warning is string => typeof warning === "string") : [];
          const skills = Array.isArray(row.skills) ? row.skills.filter((skill): skill is string => typeof skill === "string") : [];
          const securityArea = typeof row.security_area_id === "string" ? (names[row.security_area_id] ?? "Uncategorized") : "Uncategorized";
          return { id: row.id, slug: row.slug, title: row.title, category: row.category, practical_category: typeof row.practical_category === "string" ? row.practical_category : row.category, skills, security_area_id: row.security_area_id, securityArea, region: row.region, difficulty: row.difficulty, scenario_text: row.scenario_text, choices, best_choice_index: row.best_choice_index, explanation: row.explanation, learning_objective: row.learning_objective, warning_signs: warningSigns, sort_order: row.sort_order };
        }).filter((scenario) => scenario.choices.length > 0 && scenario.best_choice_index >= 0 && scenario.best_choice_index < scenario.choices.length);
        setScenarios(normalizedScenarios);

        // Challenges use their own attempt/XP engine, so load them for browsing
        // without mixing them into the simulation answer flow.
        const [{ data: challengeData, error: challengeError }, { data: missionData, error: missionError }] = await Promise.all([
          supabase.from("challenge_definitions")
            .select("id, slug, title, description, challenge_type, difficulty, security_area_id, security_topic_id, mission_id, mission_order, active")
            .eq("active", true)
            .order("slug", { ascending: true }),
          supabase.from("challenge_missions")
            .select("id, slug, title"),
        ]);
        if (challengeError) {
          console.warn("Challenge library lookup:", challengeError.message);
        } else {
          if (missionError) console.warn("Challenge mission lookup:", missionError.message);
          const missionsById = new Map((missionData ?? []).map((mission) => [mission.id, mission]));
          setChallengeLibrary((challengeData ?? []).filter((row) => row.active === true).map((row) => {
            const mission = row.mission_id ? missionsById.get(row.mission_id) : undefined;
            return {
              id: row.id,
              slug: row.slug,
              title: row.title,
              description: typeof row.description === "string" ? row.description : null,
              challenge_type: typeof row.challenge_type === "string" ? row.challenge_type : "Challenge",
              difficulty: typeof row.difficulty === "string" ? row.difficulty : "beginner",
              security_area_id: typeof row.security_area_id === "string" ? row.security_area_id : null,
              security_topic_id: typeof row.security_topic_id === "string" ? row.security_topic_id : null,
              mission_id: typeof row.mission_id === "string" ? row.mission_id : null,
              mission_order: typeof row.mission_order === "number" ? row.mission_order : null,
              securityArea: typeof row.security_area_id === "string" ? (names[row.security_area_id] ?? "Uncategorized") : "Uncategorized",
              missionSlug: mission?.slug ?? null,
              missionTitle: mission?.title ?? null,
            };
          }));
        }
        if (requestedSlugs.length) {
          setSelectedArea("All areas");
          setCurrentIndex(0);
        }
        const { data: authData, error: authError } = await supabase.auth.getUser();
        if (authError) console.warn("Simulation authentication lookup:", authError.message);
        setUserId(authData.user?.id ?? null);
      } catch (err) { console.error("Simulation loading error:", err); setError(err instanceof Error ? err.message : "Something went wrong while loading the simulation center."); }
      finally { setLoading(false); }
    }
    void loadScenarios();
  }, [supabase]);

  const scopedScenarios = useMemo(
    () =>
      requestedScenarioSlugs.length
        ? scenarios.filter((scenario) => requestedScenarioSlugs.includes(scenario.slug))
        : scenarios,
    [scenarios, requestedScenarioSlugs],
  );
  const visibleScenarios = useMemo(
    () =>
      selectedArea === "All areas"
        ? scopedScenarios
        : scopedScenarios.filter((scenario) => scenario.securityArea === selectedArea),
    [scopedScenarios, selectedArea],
  );
  const visibleChallenges = useMemo(() => {
    if (selectedArea === "All areas") return challengeLibrary;
    const selectedAreaId = areas.find((area) => area.name === selectedArea)?.id;
    return challengeLibrary.filter((challenge) => challenge.security_area_id === selectedAreaId);
  }, [challengeLibrary, selectedArea, areas]);
  const currentScenario = visibleScenarios[currentIndex];
  const percentage = useMemo(() => visibleScenarios.length ? Math.round((score / visibleScenarios.length) * 100) : 0, [score, visibleScenarios.length]);
  const practicalCategories = useMemo(() => {
    const grouped = new Map<string, { answered: number; correct: number }>();
    answerResults.forEach((answer) => { const existing = grouped.get(answer.securityArea) ?? { answered: 0, correct: 0 }; existing.answered += 1; if (answer.correct) existing.correct += 1; grouped.set(answer.securityArea, existing); });
    return Array.from(grouped.entries()).map(([name, value]) => ({ name, answered: value.answered, correct: value.correct, score: value.answered ? Math.round((value.correct / value.answered) * 100) : 0 })).sort((a, b) => a.score - b.score);
  }, [answerResults]);
  const practicalSkills = useMemo(() => {
    const grouped = new Map<string, { answered: number; correct: number }>();
    answerResults.forEach((answer) => answer.skills.forEach((skill) => { const existing = grouped.get(skill) ?? { answered: 0, correct: 0 }; existing.answered += 1; if (answer.correct) existing.correct += 1; grouped.set(skill, existing); }));
    return Array.from(grouped.entries()).map(([skill, value]) => ({ skill, answered: value.answered, correct: value.correct, score: value.answered ? Math.round((value.correct / value.answered) * 100) : 0 })).sort((a, b) => a.score - b.score);
  }, [answerResults]);

  async function createAttemptIfNeeded() {
    if (!userId) return null; if (attemptId) return attemptId;
    const { data, error: attemptError } = await supabase.from("simulation_attempts").insert({ user_id: userId, score: 0, learning_module_slug: learningModuleSlug }).select("id").single();
    if (attemptError) { console.error("Could not create simulation attempt:", attemptError); return null; }
    setAttemptId(data.id); return data.id;
  }
  async function saveAnswer(activeAttemptId: string, scenarioId: string, choiceIndex: number, points: number) {
    const { error: answerError } = await supabase.from("simulation_answers").insert({ attempt_id: activeAttemptId, scenario_id: scenarioId, choice_index: choiceIndex, points });
    if (answerError) console.error("Could not save simulation answer:", answerError);
  }
  async function handleChoice(choiceIndex: number) {
    if (!currentScenario || selectedIndex !== null || savingAnswer) return;
    setSavingAnswer(true); setSelectedIndex(choiceIndex);
    const isCorrect = choiceIndex === currentScenario.best_choice_index; const newScore = isCorrect ? score + 1 : score;
    setAnswerResults((previous) => [...previous, { scenarioId: currentScenario.id, correct: isCorrect, securityArea: currentScenario.securityArea, skills: currentScenario.skills }]);
    if (isCorrect) setScore(newScore);
    if (userId) { const activeAttemptId = await createAttemptIfNeeded(); if (activeAttemptId) { await saveAnswer(activeAttemptId, currentScenario.id, choiceIndex, isCorrect ? 1 : 0); if (currentIndex === visibleScenarios.length - 1) await supabase.from("simulation_attempts").update({ score: newScore, completed_at: new Date().toISOString() }).eq("id", activeAttemptId); } }
    setSavingAnswer(false);
  }
  function nextScenario() {
    shouldScrollRef.current = true;
    if (currentIndex >= visibleScenarios.length - 1) { setCompleted(true); return; }
    setCurrentIndex((value) => value + 1);
    setSelectedIndex(null);
  }
  useEffect(() => {
    if (!shouldScrollRef.current) return;
    shouldScrollRef.current = false;
    requestAnimationFrame(() => {
      const target = completed ? resultScoreRef.current : questionRef.current;
      if (!target) return;
      const headerOffset = 96;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  }, [currentIndex, completed]);
  function previousScenario() { if (currentIndex === 0 || selectedIndex !== null) return; setCurrentIndex((value) => value - 1); setSelectedIndex(null); }
  function restartSimulation() { setCurrentIndex(0); setSelectedIndex(null); setScore(0); setAttemptId(null); setAnswerResults([]); setCompleted(false); }
  function selectArea(area: string) {
    if (learningModuleSlug && area !== "All areas") {
      setModuleAreaNotice(true);
      return;
    }
    setSelectedArea(area);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setAttemptId(null);
    setAnswerResults([]);
    setCompleted(false);
  }

  if (loading) return <main><Hero eyebrow="SIMULATION & LEARNING CENTER" title="Practice before the real threat arrives.">Learn to recognize suspicious situations before they become real-world problems.</Hero><section className="section narrow"><div className="sim"><p>Loading your security simulations...</p></div></section></main>;
  if (error) return <main><Hero eyebrow="SIMULATION & LEARNING CENTER" title="Practice before the real threat arrives.">Learn to recognize suspicious situations before they become real-world problems.</Hero><section className="section narrow"><div className="sim"><div className="feedback"><strong>Simulation center unavailable</strong><p>{error}</p></div><button className="button primary" onClick={() => window.location.reload()}>Try again</button></div></section></main>;
  if (!scenarios.length) return <main><Hero eyebrow="SIMULATION & LEARNING CENTER" title="Practice before the real threat arrives.">Learn to recognize suspicious situations before they become real-world problems.</Hero><section className="section narrow"><div className="sim"><h2>No simulations available</h2><p>There are currently no active simulation scenarios available.</p></div></section></main>;

  if (completed) {
    const result = scoreMessage(score, visibleScenarios.length);
    const resultModule = learningModuleSlug ? getLearningModule(learningModuleSlug) : null;
    const moduleReturnHref = returnTo || (resultModule ? `/learn/${resultModule.slug}` : null); const missed = visibleScenarios.length - score;
    const strongestCategories = [...practicalCategories].sort((a, b) => b.score - a.score).slice(0, 2);
    const practiceCategories = practicalCategories.slice(0, 3); const practiceSkills = practicalSkills.slice(0, 4);
    return <main>
      <Hero eyebrow="SIMULATION RESULTS" title="Your practical security health.">This result reflects how you responded to realistic security situations. It reflects more than what you know in theory.</Hero>
      <section className="section narrow"><div className="sim simulation-result">
        <div ref={resultScoreRef} className="simulation-result-score">
          <small><Target size={16} strokeWidth={2.3} aria-hidden="true" />PRACTICAL SECURITY HEALTH</small>
          <div className="simulation-result-percentage">{percentage}%</div>
          <p>{score}/{visibleScenarios.length} scenarios answered correctly <span aria-hidden="true">·</span> {result.level}</p>
          <div className="simulation-progress simulation-overall-progress" role="progressbar" aria-label="Overall practical security health" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${percentage}%` }} /></div>
        </div>
        <div className="feedback simulation-result-message"><strong>{result.title}</strong><h2>{healthLabel(percentage)} practical health</h2><p>{result.text}</p></div>
        <div className="simulation-stat-grid">
          <div className="simulation-stat"><small><CheckCircle2 size={16} aria-hidden="true" />Correct</small><strong>{score}</strong></div>
          <div className="simulation-stat"><small><Lightbulb size={16} aria-hidden="true" />Needs practice</small><strong>{missed}</strong></div>
          <div className="simulation-stat"><small><ListChecks size={16} aria-hidden="true" />Total</small><strong>{visibleScenarios.length}</strong></div>
        </div>
        {practicalCategories.length > 0 && <div className="simulation-section"><h3>Practical skill areas</h3><p>These scores show where your real-world decision-making was strongest and where more practice may help.</p><div className="simulation-category-list">{practicalCategories.map((item) => <div className="simulation-category" key={item.name}><div className="simulation-category-head"><strong>{item.name}</strong><strong>{item.score}%</strong></div><small>{item.correct}/{item.answered} scenario{item.answered === 1 ? "" : "s"} correct · {healthLabel(item.score)}</small><div className="simulation-progress" role="progressbar" aria-label={`${item.name} score`} aria-valuenow={item.score} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${item.score}%` }} /></div></div>)}</div></div>}
        <div className="simulation-dual-grid">
          <div className="simulation-card"><strong><Award size={18} strokeWidth={2.2} aria-hidden="true" />Strongest areas</strong>{strongestCategories.length ? <ul>{strongestCategories.map((item) => <li key={item.name}>{item.name} | Score: {item.score}%</li>)}</ul> : <p>Complete more scenarios to identify your strengths.</p>}</div>
          <div className="simulation-card"><strong><Target size={18} strokeWidth={2.2} aria-hidden="true" />Practice next</strong>{practiceCategories.length ? <ul>{practiceCategories.map((item) => <li key={item.name}>{item.name} | Score: {item.score}%</li>)}</ul> : <p>Complete more scenarios to build your practice plan.</p>}</div>
        </div>
        {practiceSkills.length > 0 && <div className="simulation-skills"><strong><Lightbulb size={18} strokeWidth={2.2} aria-hidden="true" />Specific skills to strengthen</strong><div>{practiceSkills.map((item) => <span className="tag" key={item.skill}>{item.skill.replaceAll("_", " ")} · {item.score}%</span>)}</div></div>}
        <div className="feedback simulation-principle"><strong><ShieldCheck size={18} strokeWidth={2.2} aria-hidden="true" />Security principle to remember</strong><p>When a situation involves urgency, money, credentials, verification codes or recovery information, pause and verify before you act.</p></div>
        {resultModule && (
          <div className="simulation-learning-context">
            <div>
              <div className="eyebrow">WHAT TO DO NEXT</div>
              <h2>Continue your learning journey.</h2>
              <p><strong>{resultModule.title}</strong></p>
              <p>{resultModule.improveFocus || "Use this result to strengthen the security habit covered by this module, then reassess the same area."}</p>
            </div>
            <div className="simulation-learning-actions">
              {moduleReturnHref ? <Link className="button primary" href={moduleReturnHref}>Return to learning module →</Link> : null}
              {resultModule.assessmentArea ? <Link className="button secondary" href={`/assessment?area=${encodeURIComponent(resultModule.assessmentArea)}&returnTo=${encodeURIComponent(`/learn/${resultModule.slug}`)}`}>Reassess this area →</Link> : null}
            </div>
          </div>
        )}
        <div className="simulation-next-step"><strong><ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />Recommended next step</strong><p>{percentage >= 75 ? "Keep practicing unfamiliar scenarios and continue applying verification habits in real situations." : "Practice again, focusing first on the lowest-scoring practical areas and the warning signs you missed."}</p></div>
        <p className="simulation-signature">VERIFY BEFORE YOU TRUST.</p>
        <div className="simulation-result-actions"><button className="button primary" onClick={restartSimulation}>Practice again</button>{returnTo && moduleReturnHref ? (
          <Link className="button primary" href={moduleReturnHref}>Return to learning module →</Link>
        ) : null}
        <Link className="button secondary" href="/security-hub">Return to Security Hub</Link></div>
      </div></section>
    </main>;
  }

  const isCorrect = selectedIndex !== null && selectedIndex === currentScenario.best_choice_index;
  return <main><Hero eyebrow="SIMULATION & LEARNING CENTER" title="Practice before the real threat arrives.">Test your instincts against realistic security situations before you face them in real life.</Hero><section className="section narrow"><div className="sim">
    <div style={{ marginBottom: "1.25rem" }}>
      <strong>Choose a security area</strong>
      <div className="assessment-area-filter" aria-label="Simulation security area filter">
        <button type="button" className={`button assessment-area-button ${selectedArea === "All areas" ? "primary" : "secondary"}`} onClick={() => selectArea("All areas")}>All areas</button>
        {areas.map((area) => (
          <button type="button" key={area.id} className={`button assessment-area-button ${selectedArea === area.name ? "primary" : "secondary"}`} onClick={() => selectArea(area.name)}>{area.name}</button>
        ))}
      </div>
    </div>

    {moduleAreaNotice && learningModuleSlug && (() => {
      const moduleContext = getLearningModule(learningModuleSlug);
      if (!moduleContext) return null;
      return (
        <div
          className="simulation-module-area-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="simulation-module-area-title"
        >
          <div className="simulation-module-area-dialog">
            <div className="simulation-module-area-icon" aria-hidden="true">
              <ShieldCheck size={28} strokeWidth={2.2} />
            </div>
            <div className="eyebrow">MODULE PRACTICE</div>
            <h2 id="simulation-module-area-title">
              You are practicing {moduleContext.title}.
            </h2>
            <p>
              This practice session is focused on the <strong>{visibleScenarios.length} scenario{visibleScenarios.length === 1 ? "" : "s"}</strong> assigned to this learning module.
              Choosing another Security Area would take you outside this module's focused practice set.
            </p>
            <p>
              Complete the scenarios for <strong>Module {moduleContext.number}: {moduleContext.title}</strong> here. You can explore all Security Area simulations separately after returning to the main Simulation Center.
            </p>
            <div className="simulation-module-area-actions">
              <button
                type="button"
                className="button primary"
                onClick={() => setModuleAreaNotice(false)}
              >
                Return to Module {moduleContext.number} Practice
              </button>
            </div>
          </div>
        </div>
      );
    })()}

    <div className="assessment-area-notice" role="status">
      <span className="assessment-area-notice-icon" aria-hidden="true">▮▮▮</span>
      <strong>{visibleScenarios.length} scenario{visibleScenarios.length === 1 ? "" : "s"} in {selectedArea}</strong>
    </div>

    <div className="simulation-section" style={{ marginBottom: "1.5rem" }}>
      <details>
        <summary style={{ cursor: "pointer", fontWeight: 700, padding: "0.9rem 0" }}>
          Challenge Library · {visibleChallenges.length} challenge{visibleChallenges.length === 1 ? "" : "s"} in {selectedArea}
        </summary>
        <p>These challenges use the separate mission and challenge engine. Open a challenge through its assigned mission so your answers, XP and progress are recorded correctly.</p>
        {visibleChallenges.length ? (
          <div style={{ display: "grid", gap: "0.75rem", marginTop: "1rem" }}>
            {visibleChallenges.map((challenge) => (
              <article key={challenge.id} className="simulation-card" style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                  <span className="tag">Challenge · {challenge.securityArea}</span>
                  <span className="tag">{difficultyLabel(challenge.difficulty)}</span>
                </div>
                <h3 style={{ margin: 0 }}>{challenge.title}</h3>
                {challenge.description && <p style={{ margin: 0 }}>{challenge.description}</p>}
                <small>{challenge.missionTitle ? `Mission: ${challenge.missionTitle}` : "Mission assignment unavailable"}</small>
                {challenge.missionSlug ? (
                  <div><Link className="button secondary" href={`/missions/${challenge.missionSlug}`}>Open mission <ArrowRight size={16} aria-hidden="true" /></Link></div>
                ) : (
                  <small>This challenge has no available mission route yet.</small>
                )}
              </article>
            ))}
          </div>
        ) : <p>No active challenges are assigned to this security area.</p>}
      </details>
    </div>

    <div className="assessment-scope-note">
      <strong>What this simulation covers:</strong>
      <span>
        These scenarios test practical decision-making in realistic situations. A strong result means you consistently selected the safest response in the scenarios included here; it does not mean every possible real-world threat has been eliminated.
      </span>
    </div>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" }}>
      <small>{currentScenario.region} · {currentScenario.securityArea} · Scenario {currentIndex + 1} of {visibleScenarios.length}</small>
      <small>Score: {score}/{visibleScenarios.length}</small>
    </div>

    <article ref={questionRef} className="question">
      <div>
        <small>{currentScenario.securityArea} · Scenario {currentIndex + 1}/{visibleScenarios.length}</small>
        <h3>{currentScenario.title}</h3>
        <p>{currentScenario.scenario_text}</p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.75rem" }}>
          <span className="tag">{currentScenario.category}</span>
          <span className="tag">{difficultyLabel(currentScenario.difficulty)}</span>
        </div>
      </div>

      <div className="assessment-answer-actions">
        {currentScenario.choices.map((choice, index) => {
          const selected = selectedIndex === index;
          const correct = index === currentScenario.best_choice_index;
          const answered = selectedIndex !== null;
          const wrongSelection = answered && selected && !correct;
          const revealedCorrect = answered && correct;

          return (
            <button
              key={index}
              type="button"
              className={`button assessment-answer-button ${selected ? "primary" : "secondary"} ${wrongSelection ? "simulation-answer-wrong" : ""} ${revealedCorrect ? "simulation-answer-correct" : ""}`}
              disabled={answered}
              onClick={() => handleChoice(index)}
              aria-pressed={selected}
              aria-label={
                answered && wrongSelection
                  ? `${choice.text}. Your selection was incorrect.`
                  : answered && revealedCorrect
                    ? `${choice.text}. This is the correct answer.`
                    : choice.text
              }
              style={{ opacity: answered && !selected && !revealedCorrect ? 0.65 : 1 }}
            >
              <span className="simulation-answer-text">{choice.text}</span>
              {wrongSelection && <XCircle className="simulation-answer-icon simulation-answer-icon-wrong" size={19} strokeWidth={2.5} aria-hidden="true" />}
              {revealedCorrect && (
                <Check className="simulation-answer-icon simulation-answer-icon-correct" size={19} strokeWidth={2.6} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </article>

    {selectedIndex !== null && (
      <div
        className={`simulation-answer-feedback ${isCorrect ? "simulation-answer-feedback-correct" : "simulation-answer-feedback-wrong"}`}
        role="status"
        aria-live="polite"
      >
        <div className="simulation-answer-feedback-title">
          {isCorrect ? (
            <CheckCircle2 size={20} strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <XCircle size={20} strokeWidth={2.5} aria-hidden="true" />
          )}
          <strong>{isCorrect ? "Correct. This is the safest response." : "Not the safest choice."}</strong>
        </div>
        <p>{currentScenario.explanation}</p>
      </div>
    )}

    <Explain term="Why this matters">
      <p>{currentScenario.learning_objective}</p>
    </Explain>

    {selectedIndex !== null && currentScenario.warning_signs?.length > 0 && (
      <div className="assessment-scope-note" style={{ marginTop: "1rem" }}>
        <strong><AlertTriangle size={16} aria-hidden="true" /> Warning signs to notice</strong>
        <ul style={{ marginTop: "0.75rem" }}>
          {currentScenario.warning_signs.map((warning, index) => <li key={index}>{warning}</li>)}
        </ul>
      </div>
    )}

    <div className="pager">
      <button
        type="button"
        className="button secondary"
        disabled={currentIndex === 0 || selectedIndex !== null}
        onClick={previousScenario}
      >
        ← Previous
      </button>
      <button
        type="button"
        className="button primary"
        disabled={selectedIndex === null || savingAnswer}
        onClick={nextScenario}
      >
        {currentIndex === visibleScenarios.length - 1 ? "View results →" : "Next →"}
      </button>
    </div>

    {savingAnswer && <p className="notice" style={{ marginTop: "0.75rem" }}>Saving your response...</p>}
  </div></section></main>;
}
