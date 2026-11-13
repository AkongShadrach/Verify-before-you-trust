"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Eye, RotateCcw, ShieldCheck } from "lucide-react";
import type { CyberTrustScenarioDraft } from "@/lib/cybertrust-simulations/scenario-draft";
import { toScenarioPreviewStages } from "@/lib/cybertrust-simulations/scenario-draft";

type Props = { draft: CyberTrustScenarioDraft };

export default function ScenarioDraftPreview({ draft }: Props) {
  const previewStages = useMemo(() => toScenarioPreviewStages(draft.stages), [draft.stages]);
  const entry = previewStages.find((stage) => draft.stages.find((source) => source.id === stage.id)?.isEntry);
  const [currentStageId, setCurrentStageId] = useState<string | null>(entry?.id ?? null);
  const [riskScore, setRiskScore] = useState(30);
  const riskMeterRef = useRef<HTMLDivElement | null>(null);
  const shouldScrollToRiskMeter = useRef(false);
  const [evidenceAnswers, setEvidenceAnswers] = useState<Record<string, string>>({});
  const [evidenceSteps, setEvidenceSteps] = useState<Record<string, boolean>>({});
  const current = previewStages.find((stage) => stage.id === currentStageId) ?? entry ?? null;
  const isTerminal = current?.type === "outcome";

  function choose(option: { nextStageId: string | null; riskDelta: number }) {
    if (option.nextStageId) {
      shouldScrollToRiskMeter.current = true;
      const nextStage = previewStages.find((stage) => stage.id === option.nextStageId);
      setRiskScore((score) => nextStage?.type === "outcome" && nextStage.riskOutcomeScore !== null
        ? nextStage.riskOutcomeScore
        : Math.max(0, Math.min(100, score + option.riskDelta)));
      setCurrentStageId(option.nextStageId);
    }
  }

  useEffect(() => {
    if (!shouldScrollToRiskMeter.current) return;
    shouldScrollToRiskMeter.current = false;
    requestAnimationFrame(() => {
      riskMeterRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [currentStageId, riskScore]);

  const riskLevel = riskScore < 35 ? "low" : riskScore < 70 ? "elevated" : "critical";
  const riskLabel = riskLevel === "low" ? "LOW RISK" : riskLevel === "elevated" ? "ELEVATED RISK" : "CRITICAL RISK";
  const riskMessage = riskLevel === "low"
    ? "Your choices are helping keep the situation under control."
    : riskLevel === "elevated"
      ? "Your choices have increased the danger. Take protective action now."
      : "The situation is now highly dangerous. Immediate protective action is needed.";

  return (
    <section className="ct-sim-preview" aria-label="Scenario learner preview">
      <div className="ct-sim-preview-header">
        <div>
          <span className="ct-sim-preview-eyebrow"><Eye size={14}/> LEARNER PREVIEW</span>
          <h2>{draft.title || "Untitled scenario"}</h2>
          <p>{draft.summary || "Add a short scenario summary to see it here."}</p>
        </div>
        <span className="ct-sim-preview-difficulty">{draft.difficulty}</span>
      </div>
      <div className="ct-sim-preview-notice">
        <ShieldCheck size={17}/>
        <span>Preview only. Choices do not save responses, award XP or publish this scenario.</span>
      </div>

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
                    <button
                      type="button"
                      className={"ct-sim-investigation-step" + (checked ? " completed" : "")}
                      key={key}
                      aria-pressed={checked}
                      onClick={() => setEvidenceSteps((previous) => ({ ...previous, [key]: !previous[key] }))}
                    >
                      <span className="ct-sim-investigation-check">{checked ? "✓" : ""}</span>
                      <span><strong>{step.title}</strong><small>{step.detail}</small></span>
                    </button>
                  );
                })}
                <p className="ct-sim-investigation-progress">
                  {[
                    "secure", "preserve", "record", "protect", "report"
                  ].filter((step) => evidenceSteps[prompt.id + ":" + step]).length} of 5 investigation steps completed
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
                        <button
                          key={option.id}
                          type="button"
                          className={selected === option.id ? "selected" : ""}
                          disabled={submitted}
                          onClick={() => setEvidenceAnswers((previous) => ({ ...previous, [question.id]: option.id }))}
                        >
                          <span>{String.fromCharCode(65 + index)}</span>{option.text}
                        </button>
                      ))}
                    </div>
                    {submitted && (
                      <div className={"ct-sim-evidence-feedback " + (correct ? "correct" : "incorrect")} role="status">
                        <strong>{correct ? "Correct identification" : "Not quite — review the evidence"}</strong>
                        <p>{question.explanation}</p>
                      </div>
                    )}
                    {submitted && (
                      <button type="button" className="ct-sim-evidence-retry" onClick={() => setEvidenceAnswers((previous) => {
                        const next = { ...previous };
                        delete next[question.id];
                        return next;
                      })}>Try this question again</button>
                    )}
                  </div>
                );
              })}
            </article>
          ))}
        </section>
      )}
      {current ? (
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
            <div className="ct-sim-preview-terminal">
              <strong>End of this preview path</strong>
              <p>Return to the beginning to explore another branch.</p>
            </div>
          ) : (
            <div className="ct-sim-preview-options">
              {current.options.map((option, index) => (
                <button key={option.id} type="button" onClick={() => choose(option)} disabled={!option.nextStageId}>
                  <span>{String.fromCharCode(65 + index)}</span>{option.text}
                </button>
              ))}
              {current.options.length === 0 && <p>This decision has no options yet.</p>}
            </div>
          )}
          <button className="ct-sim-preview-reset" type="button" onClick={() => { setCurrentStageId(entry?.id ?? null); setRiskScore(30); setEvidenceAnswers({}); setEvidenceSteps({}); }}>
            <RotateCcw size={15}/> Restart preview
          </button>
        </div>
      ) : (
        <div className="ct-sim-preview-empty">Add exactly one entry stage to begin the learner preview.</div>
      )}
    </section>
  );
}
