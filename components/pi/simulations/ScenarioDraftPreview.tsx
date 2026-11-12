"use client";

import { useMemo, useState } from "react";
import { Eye, RotateCcw, ShieldCheck } from "lucide-react";
import type { CyberTrustScenarioDraft } from "@/lib/cybertrust-simulations/scenario-draft";
import { toScenarioPreviewStages } from "@/lib/cybertrust-simulations/scenario-draft";

type Props = { draft: CyberTrustScenarioDraft };

export default function ScenarioDraftPreview({ draft }: Props) {
  const previewStages = useMemo(() => toScenarioPreviewStages(draft.stages), [draft.stages]);
  const entry = previewStages.find((stage) => draft.stages.find((source) => source.id === stage.id)?.isEntry);
  const [currentStageId, setCurrentStageId] = useState<string | null>(entry?.id ?? null);
  const current = previewStages.find((stage) => stage.id === currentStageId) ?? entry ?? null;
  const isTerminal = current?.type === "outcome";

  function choose(nextStageId: string | null) {
    if (nextStageId) setCurrentStageId(nextStageId);
  }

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
                    {item.content && <pre>{item.content}</pre>}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
      )}
      {current ? (
        <div className="ct-sim-preview-stage">
          <div className="ct-sim-preview-stage-meta">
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
                <button key={option.id} type="button" onClick={() => choose(option.nextStageId)} disabled={!option.nextStageId}>
                  <span>{String.fromCharCode(65 + index)}</span>{option.text}
                </button>
              ))}
              {current.options.length === 0 && <p>This decision has no options yet.</p>}
            </div>
          )}
          <button className="ct-sim-preview-reset" type="button" onClick={() => setCurrentStageId(entry?.id ?? null)}>
            <RotateCcw size={15}/> Restart preview
          </button>
        </div>
      ) : (
        <div className="ct-sim-preview-empty">Add exactly one entry stage to begin the learner preview.</div>
      )}
    </section>
  );
}
