"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Eye, FlaskConical, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import type { CyberTrustScenarioDraft } from "@/lib/cybertrust-simulations/scenario-draft";
import { toScenarioPreviewStages } from "@/lib/cybertrust-simulations/scenario-draft";
import { applySimulationRiskDelta, SIMULATION_STARTING_RISK } from "@/lib/cybertrust-simulations/risk-engine";
import PremiumCheckout from "@/components/pi/PremiumCheckout";

type Props = {
  draft: CyberTrustScenarioDraft;
  categoryLabel: string;
  nextScenarioTitle?: string | null;
  onNextScenario?: () => void;
  onReturnToLab?: () => void;
};
type Attempt = { id: string; status: "in_progress" | "completed" | "abandoned"; risk_score: number; current_stage_id: string | null; xp_awarded?: number | null };
type SavedEvent = { event_type: string; stage_id: string | null; option_id: string | null; risk_score: number | null; payload: Record<string, unknown> | null };

class ApiRequestError extends Error {
  code: string | null;
  status: number;

  constructor(message: string, status: number, code: string | null = null) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
  }
}

async function requestJson(url: string, init?: RequestInit) {
  const response = await fetch(url, { ...init, credentials: "same-origin", headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiRequestError(
      typeof body.error === "string" ? body.error : "Your simulation could not be saved. Please try again.",
      response.status,
      typeof body.code === "string" ? body.code : null,
    );
  }
  return body;
}

export default function ScenarioDraftPreview({ draft, categoryLabel, nextScenarioTitle, onNextScenario, onReturnToLab }: Props) {
  const previewStages = useMemo(() => toScenarioPreviewStages(draft.stages), [draft.stages]);
  const entry = previewStages.find((stage) => draft.stages.find((source) => source.id === stage.id)?.isEntry);
  const [currentStageId, setCurrentStageId] = useState<string | null>(entry?.id ?? null);
  const [riskScore, setRiskScore] = useState(SIMULATION_STARTING_RISK);
  const riskMeterRef = useRef<HTMLDivElement | null>(null);
  const completionRef = useRef<HTMLDivElement | null>(null);
  const shouldScrollToRiskMeter = useRef(false);
  const [evidenceAnswers, setEvidenceAnswers] = useState<Record<string, string>>({});
  const [evidenceSteps, setEvidenceSteps] = useState<Record<string, boolean>>({});
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const attemptIdRef = useRef<string | null>(null);
  const busyRef = useRef(false);
  const completionStartedRef = useRef(false);
  const initializationStartedRef = useRef(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);
  const [completionFailed, setCompletionFailed] = useState(false);
  const [premiumRequired, setPremiumRequired] = useState(false);
  const [premiumNotice, setPremiumNotice] = useState(false);
  const premiumDialogRef = useRef<HTMLDivElement | null>(null);
  const premiumPlansRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!premiumNotice) return;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const dialog = premiumDialogRef.current;
        const plans = premiumPlansRef.current;
        if (!dialog || !plans) return;
        // The scrollable element is the inner dialog card, not the fixed overlay.
        // Move that card all the way to its bottom so both plan buttons and the
        // return action are visible after Unlock Premium is tapped.
        dialog.scrollTo({
          top: dialog.scrollHeight,
          behavior: "smooth",
        });
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [premiumNotice]);
  const current = previewStages.find((stage) => stage.id === currentStageId) ?? entry ?? null;
  const isTerminal = current?.type === "outcome";

  const restore = useCallback(async (savedAttempt: Attempt, events: SavedEvent[]) => {
    let stageId = entry?.id ?? null;
    let score = SIMULATION_STARTING_RISK;
    const answers: Record<string, string> = {};
    const steps: Record<string, boolean> = {};
    for (const event of events) {
      if (event.event_type === "decision" && event.stage_id === stageId && event.option_id) {
        const stage = previewStages.find((item) => item.id === stageId);
        const option = stage?.options.find((item) => item.id === event.option_id);
        if (option?.nextStageId) {
          // Risk follows the selected decision; terminal-stage metadata
          // must not overwrite the score earned along the learner's path.
          score = applySimulationRiskDelta(score, option.riskDelta);
          stageId = option.nextStageId;
        }
      }
      if (event.event_type === "evidence_step") {
        const stepId = event.payload?.stepId;
        if (typeof stepId === "string") steps[stepId] = event.payload?.checked === true;
      }
      if (event.event_type === "evidence_answer") {
        const questionId = event.payload?.questionId;
        const selectedOptionId = event.payload?.selectedOptionId;
        if (typeof questionId === "string" && event.payload?.cleared === true) delete answers[questionId];
        else if (typeof questionId === "string" && typeof selectedOptionId === "string") answers[questionId] = selectedOptionId;
      }
      // Older decision events may contain the previous forced outcome score.
      // Recalculate decision risk from the scenario path instead of trusting it.
      if (event.event_type !== "decision" && typeof event.risk_score === "number") score = event.risk_score;
    }
    setCurrentStageId(savedAttempt.status === "completed" ? (savedAttempt.current_stage_id ?? stageId) : stageId);
    setRiskScore(score);
    setEvidenceAnswers(answers);
    setEvidenceSteps(steps);
    setAttempt(savedAttempt);
    attemptIdRef.current = savedAttempt.id;
    if (savedAttempt.status === "completed") setXpAwarded(typeof savedAttempt.xp_awarded === "number" ? savedAttempt.xp_awarded : null);
  }, [entry?.id, previewStages]);

  const startOrResume = useCallback(async () => {
    setLoading(true);
    setError(null);
    const createFreshAttempt = async () => {
      const started = await requestJson("/api/pi/simulations/attempts", {
        method: "POST",
        body: JSON.stringify({
          scenarioId: draft.id ?? draft.slug,
          scenarioSlug: draft.slug,
          scenarioTitle: draft.title,
          scenarioCategory: draft.categoryId,
        }),
      });
      const fresh = started.attempt as Attempt | undefined;
      if (!fresh || typeof fresh.id !== "string" || fresh.status !== "in_progress") {
        throw new Error("The simulation attempt could not be initialized. Please reopen this simulation.");
      }
      setAttempt(fresh);
      attemptIdRef.current = fresh.id;
      setCurrentStageId(entry?.id ?? null);
      setRiskScore(SIMULATION_STARTING_RISK);
      setEvidenceAnswers({});
      setEvidenceSteps({});
      setXpAwarded(null);
      completionStartedRef.current = false;
      setCompletionFailed(false);
    };
    try {
      // Load only this scenario's history. Resume the newest unfinished attempt,
      // or reopen the newest completed attempt after refresh. Never create a new
      // attempt merely because history/detail retrieval failed.
      let history: { attempts?: (Attempt & { scenario_id: string })[] } | null = null;
      try {
        history = await requestJson(
          "/api/pi/simulations/attempts?limit=100&scenarioId=" + encodeURIComponent(draft.id ?? draft.slug),
        );
      } catch {
        // The start RPC is now idempotent: if history lookup is unavailable,
        // it returns the existing unfinished attempt instead of duplicating it.
        await createFreshAttempt();
        return;
      }
      const matching = (history?.attempts ?? []).find((item) =>
        item.scenario_id === (draft.id ?? draft.slug) &&
        (item.status === "in_progress" || item.status === "completed"));
      if (matching) {
        try {
          const saved = await requestJson("/api/pi/simulations/attempts/" + matching.id);
          if (saved.attempt?.id && ["in_progress", "completed"].includes(saved.attempt.status)) {
            await restore(saved.attempt, saved.events ?? []);
            return;
          }
        } catch {
          // Fall back to the idempotent start endpoint, which resumes the same
          // unfinished attempt without creating a duplicate.
          if (matching.status === "completed") {
            throw new Error("Your completed simulation could not be restored. Your history is preserved; please retry.");
          }
        }
      }
      await createFreshAttempt();
    } catch (cause) {
      if (cause instanceof ApiRequestError && cause.status === 402 && cause.code === "PREMIUM_REQUIRED") {
        setPremiumRequired(true);
        setError(null);
      } else {
        setError(cause instanceof Error ? cause.message : "We could not start this simulation.");
      }
    } finally {
      setLoading(false);
    }
  }, [draft.id, draft.slug, draft.title, draft.categoryId, entry?.id, restore]);

  useEffect(() => {
    if (initializationStartedRef.current) return;
    initializationStartedRef.current = true;
    void startOrResume();
  }, [startOrResume]);

  const eventQueueRef = useRef<Promise<unknown>>(Promise.resolve());
  const saveEvent = useCallback((event: {
    eventType: string;
    stageId?: string | null;
    optionId?: string | null;
    riskScore?: number | null;
    payload?: Record<string, unknown>;
  }) => {
    const id = attemptIdRef.current;
    if (!id) return Promise.reject(new Error("Your simulation attempt is not ready yet."));
    // Keep event order deterministic without making the learner wait for the network
    // before the interface responds.
    const write = () => requestJson("/api/pi/simulations/events", {
      method: "POST",
      body: JSON.stringify({
        attemptId: id,
        eventKey: crypto.randomUUID(),
        eventType: event.eventType,
        stageId: event.stageId ?? null,
        optionId: event.optionId ?? null,
        riskScore: event.riskScore ?? null,
        payload: event.payload ?? {},
      }),
    });
    const pending = eventQueueRef.current.then(write, write);
    // Preserve the latest write failure so completion cannot race ahead and
    // claim success while the final decision is still unsaved. A later event
    // can still recover the queue through the rejection handler above.
    eventQueueRef.current = pending;
    return pending;
  }, []);

  const choose = useCallback(async (option: { id: string; nextStageId: string | null; riskDelta: number }) => {
    if (busyRef.current || !option.nextStageId || !current || !attemptIdRef.current || attempt?.status !== "in_progress") return;
    busyRef.current = true;
    const previousStageId = currentStageId;
    const previousRisk = riskScore;
    const nextRisk = applySimulationRiskDelta(riskScore, option.riskDelta);

    // Optimistic navigation: the next decision appears on the same tap.
    shouldScrollToRiskMeter.current = true;
    setRiskScore(nextRisk);
    setCurrentStageId(option.nextStageId);
    setError(null);
    setSaving(true);
    try {
      await saveEvent({ eventType: "decision", stageId: current.id, optionId: option.id, riskScore: nextRisk });
    } catch (cause) {
      setCurrentStageId((active) => active === option.nextStageId ? previousStageId : active);
      setRiskScore((active) => active === nextRisk ? previousRisk : active);
      setError(cause instanceof Error ? cause.message : "Your decision was not saved. Please retry.");
    } finally {
      busyRef.current = false;
      setSaving(false);
    }
  }, [attempt?.status, current, currentStageId, previewStages, riskScore, saveEvent]);

  const toggleEvidenceStep = useCallback(async (key: string, checked: boolean) => {
    if (attempt?.status !== "in_progress") return;
    const previous = Boolean(evidenceSteps[key]);
    setEvidenceSteps((state) => ({ ...state, [key]: checked }));
    setError(null);
    setSaving(true);
    try {
      await saveEvent({ eventType: "evidence_step", stageId: currentStageId, payload: { stepId: key, checked } });
    } catch (cause) {
      setEvidenceSteps((state) => ({ ...state, [key]: previous }));
      setError(cause instanceof Error ? cause.message : "Your evidence step was not saved.");
    } finally {
      setSaving(false);
    }
  }, [attempt?.status, currentStageId, evidenceSteps, saveEvent]);

  const answerEvidence = useCallback(async (questionId: string, selectedOptionId: string) => {
    if (attempt?.status !== "in_progress") return;
    const previous = evidenceAnswers[questionId];
    setEvidenceAnswers((state) => ({ ...state, [questionId]: selectedOptionId }));
    setError(null);
    setSaving(true);
    try {
      await saveEvent({ eventType: "evidence_answer", stageId: currentStageId, payload: { questionId, selectedOptionId } });
    } catch (cause) {
      setEvidenceAnswers((state) => {
        const next = { ...state };
        if (previous === undefined) delete next[questionId];
        else next[questionId] = previous;
        return next;
      });
      setError(cause instanceof Error ? cause.message : "Your evidence answer was not saved.");
    } finally {
      setSaving(false);
    }
  }, [attempt?.status, currentStageId, evidenceAnswers, saveEvent]);

  const complete = useCallback(async () => {
    const id = attemptIdRef.current;
    if (!id || completionStartedRef.current || attempt?.status !== "in_progress") return;
    completionStartedRef.current = true;
    setCompletionFailed(false);
    setSaving(true);
    setError(null);
    const completionStartedAt = Date.now();
    try {
      // Wait until every decision/evidence write already triggered by the
      // learner has settled before the server validates and completes the path.
      await eventQueueRef.current;
      const result = await requestJson("/api/pi/simulations/complete", { method: "POST", body: JSON.stringify({ attemptId: id }) });

      // Keep the result-processing animation visible for at least 3 seconds.
      // If the server takes longer, show the result as soon as it responds.
      const remainingDisplayTime = Math.max(0, 3000 - (Date.now() - completionStartedAt));
      if (remainingDisplayTime > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, remainingDisplayTime));
      }

      setAttempt((previous) => previous ? { ...previous, status: "completed", xp_awarded: typeof result.xpAwarded === "number" ? result.xpAwarded : previous.xp_awarded } : previous);
      setXpAwarded(typeof result.xpAwarded === "number" ? result.xpAwarded : null);
      setCompletionFailed(false);
    } catch (cause) {
      completionStartedRef.current = false;
      setCompletionFailed(true);
      setError(cause instanceof Error ? cause.message : "We could not complete this simulation yet.");
    } finally {
      setSaving(false);
    }
  }, [attempt?.status]);

  useEffect(() => {
    if (isTerminal && attempt?.status === "in_progress" && !loading) void complete();
  }, [isTerminal, attempt?.status, loading, complete]);

  // Scroll every relevant scroll container to the actual end of the scenario
  // after the final decision and again when the saved result replaces the loader.
  useEffect(() => {
    if (!isTerminal || loading) return;
    let frame = 0;
    let secondFrame = 0;
    const scrollToScenarioEnd = () => {
      const pageEnd = document.querySelector<HTMLElement>(".ct-sim-disclaimer");
      if (!pageEnd) return;
      pageEnd.scrollIntoView({ behavior: "smooth", block: "end" });
      // Some mobile dashboard shells scroll an inner main element rather than
      // the window. Explicitly move each scrollable ancestor to its bottom too.
      let parent = pageEnd.parentElement;
      while (parent) {
        const style = window.getComputedStyle(parent);
        const canScroll = /(auto|scroll|overlay)/.test(style.overflowY) &&
          parent.scrollHeight > parent.clientHeight + 2;
        if (canScroll) parent.scrollTo({ top: parent.scrollHeight, behavior: "smooth" });
        parent = parent.parentElement;
      }
      const root = document.scrollingElement;
      if (root) window.scrollTo({ top: root.scrollHeight, behavior: "smooth" });
    };
    frame = requestAnimationFrame(() => {
      scrollToScenarioEnd();
      secondFrame = requestAnimationFrame(scrollToScenarioEnd);
    });
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(secondFrame);
    };
  }, [isTerminal, attempt?.status, loading, saving, completionFailed]);

  async function restartAttempt() {
    if (saving || loading) return;
    setLoading(true);
    setError(null);
    attemptIdRef.current = null;
    setAttempt(null);
    completionStartedRef.current = false;
    setCompletionFailed(false);
    try {
      const started = await requestJson("/api/pi/simulations/attempts", {
        method: "POST",
        body: JSON.stringify({
          scenarioId: draft.id ?? draft.slug,
          scenarioSlug: draft.slug,
          scenarioTitle: draft.title,
          scenarioCategory: draft.categoryId,
          forceNew: true,
        }),
      });
      setAttempt(started.attempt);
      attemptIdRef.current = started.attempt.id;
      setCurrentStageId(entry?.id ?? null);
      setRiskScore(30);
      setEvidenceAnswers({});
      setEvidenceSteps({});
      setXpAwarded(null);
      // A restart begins a fresh investigation at the top of the page.
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not restart this simulation.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!shouldScrollToRiskMeter.current) return;
    shouldScrollToRiskMeter.current = false;
    requestAnimationFrame(() => riskMeterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, [currentStageId, riskScore]);

  const riskLevel = riskScore < 35 ? "low" : riskScore < 70 ? "elevated" : "critical";
  const riskLabel = riskLevel === "low" ? "LOW RISK" : riskLevel === "elevated" ? "ELEVATED RISK" : "CRITICAL RISK";
  const riskMessage = riskLevel === "low"
    ? "Your choices are helping keep the situation under control."
    : riskLevel === "elevated"
      ? "Your choices have increased the danger. Take protective action now."
      : "The situation is now highly dangerous. Immediate protective action is needed.";

  return (
    <section className="ct-sim-preview" aria-label="Scenario learner experience">
      {premiumRequired && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cybakong-premium-title"
          style={{
            position: "fixed", inset: 0, zIndex: 1000, display: "grid",
            placeItems: "center", padding: "max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom))",
            overflowY: "auto", overscrollBehavior: "contain", WebkitOverflowScrolling: "touch",
            background: "rgba(3, 13, 22, 0.82)", backdropFilter: "blur(8px)",
          }}
        >
          <div ref={premiumDialogRef} style={{
            width: "min(100%, 460px)", maxHeight: "calc(100dvh - 32px)", overflowY: "auto",
            overscrollBehavior: "contain", WebkitOverflowScrolling: "touch", margin: "auto 0",
            borderRadius: "24px", padding: "28px 24px",
            color: "#EAF4F7", background: "linear-gradient(160deg, #102B3B 0%, #091B29 100%)",
            border: "1px solid rgba(83, 207, 190, 0.38)",
            boxShadow: "0 28px 90px rgba(0,0,0,.48)",
          }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "7px 11px", borderRadius: "999px", marginBottom: "18px",
              color: "#F5D58B", background: "rgba(213,174,85,.13)",
              border: "1px solid rgba(213,174,85,.35)", fontSize: "11px",
              fontWeight: 800, letterSpacing: ".12em",
            }}>
              <ShieldCheck size={14}/> PREMIUM ACCESS
            </div>
            <div style={{ fontSize: "30px", lineHeight: 1.18, fontWeight: 850, letterSpacing: "-.035em" }} id="cybakong-premium-title">
              You've completed your free simulations.
            </div>
            <p style={{ color: "#B8CBD4", lineHeight: 1.7, margin: "14px 0 20px", fontSize: "14px" }}>
              You've used your two free Simulation Lab scenarios. Upgrade to Premium to unlock more scenarios and continue practising.
            </p>
            <div style={{
              borderRadius: "14px", padding: "15px 16px", marginBottom: "20px",
              background: "rgba(76, 128, 145, .15)", border: "1px solid rgba(112, 168, 181, .2)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "13px", marginBottom: "10px" }}>
                <span style={{ color: "#BDD0D8" }}>Free scenarios used</span>
                <strong style={{
                  color: "#F5D58B", fontSize: "14px", fontWeight: 850,
                  letterSpacing: ".02em", padding: "3px 9px",
                  borderRadius: "7px", background: "rgba(245, 213, 139, .14)",
                  border: "1px solid rgba(245, 213, 139, .32)",
                  textShadow: "0 1px 8px rgba(0,0,0,.25)",
                }}>2 of 2</strong>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                <span style={{ height: "7px", borderRadius: "99px", background: "#55D2BD" }}/>
                <span style={{ height: "7px", borderRadius: "99px", background: "#55D2BD" }}/>
              </div>
              <div style={{ color: "#83D9C9", fontSize: "12px", marginTop: "10px" }}>Your existing progress and rewards are safe.</div>
            </div>
            <button type="button" onClick={() => setPremiumNotice(true)} style={{
              width: "100%", minHeight: "52px", border: 0, borderRadius: "12px",
              background: "linear-gradient(100deg, #E7C36E, #F2D99B)", color: "#172631",
              fontSize: "15px", fontWeight: 800, cursor: "pointer",
            }}>
              Unlock Premium
            </button>
            {premiumNotice && (
              <div ref={premiumPlansRef}>
                <PremiumCheckout
                  onClose={() => setPremiumNotice(false)}
                  onSuccess={() => {
                    // The completion API has already verified Pi's transaction
                    // and persisted the subscription. Remove the paywall and
                    // resume this exact scenario without a browser refresh.
                    setPremiumNotice(false);
                    setPremiumRequired(false);
                    void startOrResume();
                  }}
                />
              </div>
            )}
            <button type="button" onClick={onReturnToLab} style={{
              width: "100%", minHeight: "48px", marginTop: "12px",
              border: "1px solid rgba(157,190,202,.35)", borderRadius: "12px",
              background: "transparent", color: "#D9E8ED", fontSize: "14px",
              fontWeight: 650, cursor: "pointer",
            }}>
              Return to Simulation Lab
            </button>
          </div>
        </div>
      )}
      <div className="ct-sim-preview-header">
        <div>
          <span className="ct-sim-preview-eyebrow"><Eye size={14}/><span className="ct-sim-preview-eyebrow-text">INTERACTIVE SIMULATION <span aria-hidden="true">·</span> {categoryLabel}</span></span>
          <h2>{draft.title || "Untitled scenario"}</h2>
          <p>{draft.summary || "Scenario practice"}</p>
        </div>
        <span className="ct-sim-preview-difficulty">{draft.difficulty}</span>
      </div>
      <div className="ct-sim-preview-notice">
        <ShieldCheck size={17}/>
        <span>{loading ? "Preparing your simulation…" : attempt?.status === "completed" ? "Simulation completed. Your attempt is saved in your history." : "Your decisions and evidence exercises are saved as you progress. You can safely leave and resume later."}</span>
      </div>
      {error && <div className="ct-sim-preview-error" role="alert">
        {error}
        {!attemptIdRef.current && !premiumRequired && <button type="button" onClick={() => void startOrResume()} disabled={loading}>Retry loading saved progress</button>}
      </div>}
      {saving && <p role="status" aria-live="polite">Saving your progress…</p>}

      {draft.evidencePrompts.length > 0 && (
        <section className="ct-sim-evidence" aria-label="Simulated evidence exercise">
          <div className="ct-sim-evidence-heading">
            <span>SAFE PRACTICE MATERIAL</span>
            <strong>Simulated evidence</strong>
            <p>These examples are fictional training material. They are not real messages, accounts, receipts or transaction records.</p>
          </div>
          {draft.evidencePrompts.map((prompt) => (
            <article className="ct-sim-evidence-card" key={prompt.id}>
              <h3>{prompt.promptTitle}</h3>
              <p>{prompt.instructions}</p>
              <div className="ct-sim-evidence-items">
                {prompt.simulatedEvidence.map((item, index) => (
                  <div className="ct-sim-evidence-item" key={prompt.id + "-" + index}>
                    <span>SIMULATED · {item.label}</span>
                    {item.filename && <small>{item.filename}</small>}
                    {item.content && <pre>{item.content.replace(/\\r\\n/g, "\n").replace(/\\n/g, "\n").replace(/\\t/g, "\t")}</pre>}
                  </div>
                ))}
              </div>
              <div className="ct-sim-investigation">
                <div className="ct-sim-investigation-heading">
                  <span>INVESTIGATION WORKFLOW</span>
                  <strong>Practise preserving and reporting evidence</strong>
                  <p>Work through these steps using only the fictional material above. In a real incident, follow your organisation's procedures and relevant official reporting guidance.</p>
                </div>
                {[
                  { id: "secure", title: "1. Stop further exposure", detail: "Do not click suspicious links, send money or share passwords, OTPs or recovery phrases." },
                  { id: "preserve", title: "2. Preserve the original", detail: "Keep the original message or record where possible. Avoid editing, deleting or forwarding it in a way that loses context." },
                  { id: "record", title: "3. Record key details", detail: "Note the date, time, platform, sender or account identifier and any transaction reference. Use placeholders in practice." },
                  { id: "protect", title: "4. Protect affected accounts", detail: "Use official services to secure accounts, contact your bank or provider when relevant, and review active sessions." },
                  { id: "report", title: "5. Report safely", detail: "Report through the platform and relevant official provider or authority. Share evidence privately through trusted channels, not public posts." },
                ].map((step) => {
                  const key = prompt.id + ":" + step.id;
                  const checked = Boolean(evidenceSteps[key]);
                  return (
                    <button type="button" className={"ct-sim-investigation-step" + (checked ? " completed" : "")} key={key} aria-pressed={checked}
                      disabled={loading || attempt?.status !== "in_progress"}
                      onClick={() => void toggleEvidenceStep(key, !checked)}>
                      <span className="ct-sim-investigation-check">{checked ? "✓" : ""}</span>
                      <span><strong>{step.title}</strong><small>{step.detail}</small></span>
                    </button>
                  );
                })}
                <p className="ct-sim-investigation-progress">
                  {["secure", "preserve", "record", "protect", "report"].filter((step) => evidenceSteps[prompt.id + ":" + step]).length} of 5 investigation steps completed
                </p>
              </div>
              {prompt.analysisQuestions?.map((question) => {
                const selected = evidenceAnswers[question.id];
                const submitted = Boolean(selected);
                const correct = selected === question.correctOptionId;
                return (
                  <div className="ct-sim-evidence-question" key={question.id}>
                    <h4>{question.question}</h4>
                    <div className="ct-sim-evidence-question-options">
                      {question.options.map((option, index) => (
                        <button key={option.id} type="button" className={selected === option.id ? "selected" : ""}
                          disabled={submitted || loading || attempt?.status !== "in_progress"}
                          onClick={() => void answerEvidence(question.id, option.id)}>
                          <span>{String.fromCharCode(65 + index)}</span>{option.text}
                        </button>
                      ))}
                    </div>
                    {submitted && <div className={"ct-sim-evidence-feedback " + (correct ? "correct" : "incorrect")} role="status">
                      <strong>{correct ? "Correct identification" : "Not quite. Review the evidence"}</strong>
                      <p>{question.explanation}</p>
                    </div>}
                    {submitted && attempt?.status === "in_progress" && (
                      <button type="button" className="ct-sim-evidence-retry" disabled={saving || loading} onClick={() => {
                        void (async () => {
                          busyRef.current = true;
                          setSaving(true);
                          setError(null);
                          try {
                            await saveEvent({ eventType: "evidence_answer", stageId: currentStageId, payload: { questionId: question.id, selectedOptionId: null, cleared: true } });
                            setEvidenceAnswers((previous) => {
                              const next = { ...previous }; delete next[question.id]; return next;
                            });
                          } catch (cause) {
                            setError(cause instanceof Error ? cause.message : "We could not reset this evidence answer.");
                          } finally {
                            busyRef.current = false;
                            setSaving(false);
                          }
                        })();
                      }}>Try this question again</button>
                    )}
                  </div>
                );
              })}
            </article>
          ))}
        </section>
      )}
      {loading ? (
        <div className="ct-sim-preview-empty">Loading your saved simulation…</div>
      ) : current ? (
        <div className="ct-sim-preview-stage">
          <div ref={riskMeterRef} className={"ct-sim-risk-meter " + riskLevel} role="status" aria-live="polite">
            <div className="ct-sim-risk-meter-top"><span>SIMULATED THREAT LEVEL</span><strong>{riskLabel}</strong></div>
            <div className="ct-sim-risk-track" aria-label={"Risk level " + riskScore + " percent"}><span style={{ width: riskScore + "%" }} /></div>
            <div className="ct-sim-risk-meter-bottom"><strong>{riskScore}%</strong><span>{riskMessage}</span></div>
          </div>
          <div className={"ct-sim-preview-stage-meta " + riskLevel}>
            <span>{isTerminal ? "SCENARIO OUTCOME" : "DECISION POINT"}</span>
            <span>{previewStages.findIndex((stage) => stage.id === current.id) + 1} / {previewStages.length}</span>
          </div>
          {current.title && <h3>{current.title}</h3>}
          <p className="ct-sim-preview-prompt">{current.prompt}</p>
          {isTerminal ? (
            <div ref={completionRef} className="ct-sim-preview-terminal" aria-live="polite" style={{ scrollMarginTop: "0px" }}>
              {attempt?.status === "completed" ? (
                <>
                  <strong>Mission accomplished</strong>
                  <p>Your completion has been recorded.</p>
                  {typeof xpAwarded === "number" && (
                    xpAwarded > 0
                      ? <p><strong>+{xpAwarded} XP</strong> awarded for your first successful completion of this simulation.</p>
                      : <p>You have already earned this simulation's XP reward. This replay is recorded without awarding duplicate XP.</p>
                  )}
                </>
              ) : completionFailed ? (
                <>
                  <strong>We couldn't finish recording your result</strong>
                  <p>Your decisions and evidence remain saved. Retry completion below; you do not need to repeat the simulation.</p>
                  <button type="button" className="ct-sim-completion-retry" onClick={() => void complete()} disabled={saving}>
                    Retry recording completion
                  </button>
                </>
              ) : (
                <>
                  <strong>Calculating your result…</strong>
                  <p>We're checking your decisions and securely recording your achievement. Please keep this page open for a moment.</p>
                  <div className="ct-sim-completion-progress" role="progressbar" aria-label="Recording simulation result" aria-valuetext="Calculating and saving your result">
                    <span />
                  </div>
                  <small className="ct-sim-completion-status">VERIFYING DECISIONS · SAVING YOUR REWARD</small>
                </>
              )}
            </div>
          ) : (
            <div className="ct-sim-preview-options">
              {current.options.map((option, index) => (
                <button key={option.id} type="button" onClick={() => void choose(option)} disabled={!option.nextStageId || loading || attempt?.status !== "in_progress"}>
                  <span>{String.fromCharCode(65 + index)}</span>{option.text}
                </button>
              ))}
              {current.options.length === 0 && <p>This decision has no options yet.</p>}
            </div>
          )}
          {attempt?.status === "completed" && (
            <div className="ct-sim-completion-navigation" aria-label="Continue your simulation journey">
              {onNextScenario ? (
                <button className="ct-sim-next-scenario" type="button" onClick={onNextScenario}>
                  <span><strong>Next Simulation</strong><small>{nextScenarioTitle}</small></span><ArrowRight size={19}/>
                </button>
              ) : (
                <div className="ct-sim-end-of-list" role="status"><span className="ct-sim-end-of-list-icon"><Sparkles size={19}/></span><span>You've reached the end of this simulation list.</span></div>
              )}
              <button className="ct-sim-return-to-lab" type="button" onClick={onReturnToLab}>
                <FlaskConical size={16}/> Return to Simulation Lab
              </button>
            </div>
          )}
          {attempt?.status === "completed" ? (
            <button className="ct-sim-preview-reset" type="button" onClick={() => void restartAttempt()} disabled={loading || saving}>
              <RotateCcw size={15}/> Try again · new attempt
            </button>
          ) : (
            <button className="ct-sim-preview-reset" type="button" onClick={() => void restartAttempt()} disabled={loading || saving}>
              <RotateCcw size={16}/> Save as new attempt and restart
            </button>
          )}
        </div>
      ) : (
        <div className="ct-sim-preview-empty">Add exactly one entry stage to begin the learner experience.</div>
      )}
    </section>
  );
}
