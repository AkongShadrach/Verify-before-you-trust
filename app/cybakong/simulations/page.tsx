"use client";

import Link from "next/link";
import PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";

type Scenario = {
  id: string; slug: string; title: string; category: string; securityArea: string;
  region: string; difficulty: string; scenarioText: string; choices: string[];
  explanation: string; learningObjective: string; warningSigns: string[]; skills: string[];
};
type Attempt = { id: string; scenario_id: string; status: string; score: number | null; xp_awarded: number; started_at: string; completed_at: string | null };
type Feedback = { correct: boolean; explanation: string; learningObjective: string; warningSigns: string[] };

export default function PublicSimulationsPage() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<Scenario | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [saving, setSaving] = useState(false);
  const [completed, setCompleted] = useState<{ score: number; xpAwarded: number } | null>(null);
  const [premiumRequired, setPremiumRequired] = useState(false);
  const [premiumGateOpen, setPremiumGateOpen] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/cybakong/simulations", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) { window.location.href = "/login?next=%2Fcybakong%2Fsimulations"; return; }
      if (!response.ok) throw new Error(data.error || "We could not load the Simulation Lab.");
      setScenarios(Array.isArray(data.scenarios) ? data.scenarios : []);
      setAttempts(Array.isArray(data.attempts) ? data.attempts : []);
      setIsPremium(Boolean(data.entitlement?.isPremium));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not load simulations.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const categories = useMemo(() => ["All", ...Array.from(new Set(scenarios.map((item) => item.category))).sort()], [scenarios]);
  const visible = useMemo(() => scenarios.filter((item) => category === "All" || item.category === category), [scenarios, category]);
  const completedIds = useMemo(() => new Set(attempts.filter((item) => item.status === "completed").map((item) => item.scenario_id)), [attempts]);
  const usedCount = new Set(attempts.map((item) => item.scenario_id)).size;

  async function startScenario(scenario: Scenario) {
    setSaving(true); setError(""); setPremiumRequired(false);
    try {
      const response = await fetch("/api/cybakong/simulations", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start", scenarioId: scenario.id }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 402) { setPremiumRequired(true); setPremiumGateOpen(true); setError(""); return; }
      if (!response.ok) throw new Error(data.error || "Could not start this scenario.");
      setActive(scenario); setAttemptId(data.attemptId); setSelected(null); setFeedback(null); setCompleted(null);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not start this scenario."); }
    finally { setSaving(false); }
  }

  async function submitAnswer() {
    if (!active || !attemptId || selected === null || saving) return;
    setSaving(true); setError("");
    try {
      const response = await fetch("/api/cybakong/simulations", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "answer", attemptId, choiceIndex: selected }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not record your answer.");
      if (Number.isInteger(data.selectedChoiceIndex)) setSelected(data.selectedChoiceIndex);
      setFeedback(data);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not record your answer."); }
    finally { setSaving(false); }
  }

  async function finishScenario() {
    if (!attemptId || saving) return;
    setSaving(true); setError("");
    try {
      const response = await fetch("/api/cybakong/simulations", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "complete", attemptId }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not complete this scenario.");
      setCompleted({ score: data.score ?? 0, xpAwarded: data.xpAwarded ?? 0 });
      await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not complete this scenario."); }
    finally { setSaving(false); }
  }

  function closeScenario() {
    setActive(null); setAttemptId(null); setSelected(null); setFeedback(null); setCompleted(null); setError("");
  }

  if (loading) return <main className="cybakong-academy-page ct-public-workspace ct-public-simulation"><p>Loading your Simulation Lab…</p></main>;

  return (
    <main className="cybakong-academy-page">
      <PublicPremiumGate open={premiumGateOpen} onClose={() => setPremiumGateOpen(false)} returnTo="/cybakong/simulations" message="Your two free unique scenarios have been used. Choose a plan to continue practising in the Simulation Lab."/>
      <Link href="/cybakong/dashboard" className="cybakong-academy-back"><ArrowLeft size={16}/> Back to dashboard</Link>
      <header className="cybakong-academy-heading">
        <div className="eyebrow"><ShieldCheck size={15} style={{display:"inline",verticalAlign:"middle"}}/> CYBAKONG SIMULATION LAB</div>
        <h1>CybaKong <span>Simulation Lab</span></h1>
        <p>Work through realistic security situations, choose your response and learn from the outcome. Your results are saved to your public CybaKong account.</p>
      </header>

      <section className="cybakong-academy-progress">
        <span><strong>{completedIds.size}</strong> scenarios completed</span>
        <span><strong>{attempts.length}</strong> attempts recorded</span>
        <span><strong>{isPremium ? "Unlimited" : Math.min(usedCount,2) + " / 2"}</strong> {isPremium ? "Premium scenarios" : "free scenarios used"}</span>
        <span><strong>50 XP</strong> first completion reward</span>
      </section>

      {error && <p role="alert" className="cybakong-academy-premium">{error}</p>}

      {active ? <section className="cybakong-academy-path">
        <button type="button" className="cybakong-academy-back" onClick={closeScenario}><ArrowLeft size={15}/> Back to scenario library</button>
        <div className="cybakong-academy-heading">
          <div className="eyebrow">{active.securityArea} · {active.difficulty}</div>
          <h2>{active.title}</h2>
          <p>{active.scenarioText}</p>
        </div>
        {!completed ? <>
          <h3>What would you do?</h3>
          <div className="cybakong-academy-lesson-list">
            {active.choices.map((choice, index) => <button key={index} type="button" disabled={Boolean(feedback) || saving} onClick={() => setSelected(index)}
              className="cybakong-academy-lesson" style={{textAlign:"left",cursor:feedback?"default":"pointer",borderColor:selected===index?"#12618d":undefined,background:selected===index?"rgba(83,198,189,.16)":"#102a3a"}}>
              <strong>{String.fromCharCode(65+index)}. {choice}</strong>
              {selected===index && <span className="status">Selected</span>}
            </button>)}
          </div>
          {!feedback ? <button type="button" disabled={selected===null || saving} className="ct-lesson-complete-button" onClick={submitAnswer}>{saving?"Checking…":"Submit answer"}</button> :
            <section className="cybakong-academy-premium" style={{background:feedback.correct?"rgba(83,198,189,.12)":"rgba(232,184,91,.10)",borderColor:feedback.correct?"rgba(83,198,189,.4)":"rgba(232,184,91,.35)",color:"#eaf2f8"}}>
              <strong>{feedback.correct?"Correct decision":"That wasn't the safest response"}</strong>
              <p>{feedback.explanation}</p>
              <p><strong>Learning point:</strong> {feedback.learningObjective}</p>
              {feedback.warningSigns.length>0 && <><strong>Warning signs</strong><ul>{feedback.warningSigns.map((item)=><li key={item}>{item}</li>)}</ul></>}
              <button type="button" className="ct-lesson-complete-button" disabled={saving} onClick={finishScenario}>{saving?"Saving result…":"Complete scenario"}</button>
            </section>}
        </> : <section className="cybakong-academy-premium">
          <strong><CheckCircle2 size={18} style={{display:"inline",verticalAlign:"middle"}}/> Scenario completed</strong>
          <p>Your verified score: {completed.score}%</p>
          <p>{completed.xpAwarded>0?"You earned " + completed.xpAwarded + " XP.":"This scenario was already completed before; no duplicate XP was awarded."}</p>
          <button type="button" className="ct-lesson-complete-button" onClick={closeScenario}>Return to Simulation Lab</button>
        </section>}
      </section> : <>
        <div className="ct-public-sim-categories">
          {categories.map((item)=><button key={item} type="button" onClick={()=>setCategory(item)} className="ct-lesson-check-answer" aria-pressed={category===item} style={{background:category===item?"#0b3d5c":"#edf3f6",color:category===item?"white":"#24465a"}}>{item}</button>)}
        </div>
        {premiumRequired && <aside className="cybakong-academy-premium"><strong><LockKeyhole size={16} style={{display:"inline",verticalAlign:"middle"}}/> Free scenario allowance used</strong><p>Your first two unique scenarios are free. The Premium checkout is ready when you are.</p><button type="button" className="cybakong-academy-back" onClick={() => setPremiumGateOpen(true)}>View Premium plans →</button></aside>}
        <div className="cybakong-academy-modules">
          {visible.map((scenario)=><article className="cybakong-academy-module" key={scenario.id}>
            <small>{scenario.securityArea} · {scenario.difficulty}</small>
            <h3>{scenario.title}</h3>
            <p>{scenario.scenarioText}</p>
            <div className="cybakong-academy-module-foot"><span>{completedIds.has(scenario.id)? "Previously completed":"Practice scenario"}</span><span>{scenario.choices.length} choices</span></div>
            <button type="button" className="ct-lesson-complete-button" disabled={saving} onClick={()=>void startScenario(scenario)}>{saving?"Opening…":completedIds.has(scenario.id)?"Practice again":"Start scenario"} <ArrowRight size={15} style={{display:"inline",verticalAlign:"middle"}}/></button>
          </article>)}
        </div>
      </>}
    </main>
  );
}
