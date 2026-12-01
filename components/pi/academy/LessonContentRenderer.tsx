"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { AcademyLessonContent, LessonContentBlock } from "@/lib/academy/lesson-content";

function ContentBlock({ block, index }: { block: LessonContentBlock; index: number }) {
  if (block.type === "lead") return <p className="ct-lesson-lead" key={index}>{block.text}</p>;
  if (block.type === "paragraph") return <p className="ct-lesson-paragraph" key={index}>{block.text}</p>;
  if (block.type === "heading") return <h2 className="ct-lesson-heading" key={index}>{block.text}</h2>;
  if (block.type === "bullet-list") return <section className="ct-lesson-block" key={index}>{block.title ? <h3>{block.title}</h3> : null}<ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul></section>;
  if (block.type === "callout") return <aside className={`ct-lesson-callout ct-lesson-callout-${block.tone}`} key={index}><span>{block.tone === "warning" ? "SECURITY WARNING" : block.tone === "principle" ? "SECURITY PRINCIPLE" : "KEY TAKEAWAY"}</span><strong>{block.title}</strong><p>{block.body}</p></aside>;
  if (block.type === "scenario") return <section className="ct-lesson-scenario" key={index}><span>REALISTIC SCENARIO</span><h3>{block.title}</h3><p><strong>Setting:</strong> {block.setting}</p><p><strong>Situation:</strong> {block.situation}</p><div><strong>Evidence to examine</strong><ul>{block.evidence.map((item) => <li key={item}>{item}</li>)}</ul></div><p><strong>Decision point:</strong> {block.decision}</p><p><strong>Possible consequence:</strong> {block.consequence}</p><p><strong>Safer response:</strong> {block.response}</p></section>;
  if (block.type === "steps") return <section className="ct-lesson-block" key={index}><h3>{block.title}</h3><ol>{block.items.map((item) => <li key={item}>{item}</li>)}</ol></section>;
  if (block.type === "professional-insight") return <aside className="ct-lesson-insight" key={index}><span>PROFESSIONAL INSIGHT</span><h3>{block.title}</h3><p>{block.body}</p></aside>;
  if (block.type === "practical-action") return <section className="ct-lesson-practical" key={index}><span>PRACTICAL ACTION</span><h3>{block.title}</h3><ul>{block.items.map((item: string) => <li key={item}>{item}</li>)}</ul></section>;
  return null;
}

export default function LessonContentRenderer({
  content,
  lessonId,
  completed = false,
  onCompleted,
  nextLessonHref,
  nextLessonLabel = "Next lesson",
  apiEndpoint = "/api/pi/learning/lesson-progress",
}: {
  content: AcademyLessonContent;
  lessonId: string;
  completed?: boolean;
  onCompleted?: () => void;
  nextLessonHref?: string;
  nextLessonLabel?: string;
  apiEndpoint?: string;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);
  const [progressMessage, setProgressMessage] = useState("");
  const allAnswered = useMemo(() => content.knowledgeCheck.length > 0 && content.knowledgeCheck.every((question) => answers[question.id] !== undefined && submitted[question.id]), [answers, submitted, content.knowledgeCheck]);

  async function completeLesson() {
    if (!allAnswered || completed || saving) return;
    setSaving(true);
    setProgressMessage("");
    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId, action: "complete", answers }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Lesson progress could not be saved.");
      setProgressMessage(data.newlyCompleted
        ? `Lesson completed. Knowledge check: ${data.score}/${data.total}. No module XP is awarded at lesson level.`
        : "This lesson was already completed. Your progress remains saved.");
      onCompleted?.();
    } catch (error) {
      setProgressMessage(error instanceof Error ? error.message : "Lesson progress could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="ct-lesson-content">
      {content.blocks.map((block, index) => <ContentBlock block={block} index={index} key={index} />)}
      <section className="ct-lesson-knowledge-check">
        <span>CHECK YOUR UNDERSTANDING</span>
        <h2>Knowledge check</h2>
        <p>Answer every question and check your responses to record this lesson as completed. These practice questions do not award XP.</p>
        {content.knowledgeCheck.map((question, index) => {
          const selected = answers[question.id];
          const isSubmitted = Boolean(submitted[question.id]);
          const isCorrect = selected === question.correctOption;
          return <article className="ct-lesson-question" key={question.id}>
            <h3>{index + 1}. {question.prompt}</h3>
            <div className="ct-lesson-options">
              {question.options.map((option, optionIndex) => <button type="button" key={option} className={selected === optionIndex ? "is-selected" : ""} aria-pressed={selected === optionIndex} onClick={() => { setAnswers((current) => ({ ...current, [question.id]: optionIndex })); setSubmitted((current) => ({ ...current, [question.id]: false })); }}>
                <span>{String.fromCharCode(65 + optionIndex)}</span>{option}
              </button>)}
            </div>
            <button type="button" className="ct-lesson-check-answer" disabled={selected === undefined} onClick={() => setSubmitted((current) => ({ ...current, [question.id]: true }))}>Check answer</button>
            {isSubmitted ? <p className={isCorrect ? "ct-lesson-feedback is-correct" : "ct-lesson-feedback is-incorrect"} role="status">{isCorrect ? "Correct. " : "Not quite. "} {question.explanation}</p> : null}
          </article>;
        })}
        <div className="ct-lesson-completion">
          <div className="ct-lesson-completion-actions">
            <button type="button" className="ct-lesson-complete-button" disabled={!allAnswered || completed || saving} onClick={completeLesson}>
              {saving ? "Saving lesson progress…" : completed ? "✓ Lesson completed" : "Complete lesson"}
            </button>
            {nextLessonHref ? (
              <Link
                className={`ct-lesson-next-button${completed ? "" : " is-locked"}`}
                href={nextLessonHref}
                aria-disabled={!completed}
                tabIndex={completed ? 0 : -1}
                onClick={(event) => { if (!completed) event.preventDefault(); }}
              >
                {nextLessonLabel} <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
          {!allAnswered && !completed ? <small>Answer and check every question to complete this lesson.</small> : null}
          {progressMessage ? <p role="status">{progressMessage}</p> : null}
        </div>
      </section>
    </div>
  );
}
