"use client";

import { useState } from "react";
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
  return <section className="ct-lesson-practical" key={index}><span>PRACTICAL ACTION</span><h3>{block.title}</h3><ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul></section>;
}

export default function LessonContentRenderer({ content }: { content: AcademyLessonContent }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  return (
    <div className="ct-lesson-content">
      {content.blocks.map((block, index) => <ContentBlock block={block} index={index} key={index} />)}
      <section className="ct-lesson-knowledge-check">
        <span>CHECK YOUR UNDERSTANDING</span>
        <h2>Knowledge check</h2>
        <p>Choose an answer for each question. These practice questions provide feedback and do not award XP.</p>
        {content.knowledgeCheck.map((question, index) => {
          const selected = answers[question.id];
          const isSubmitted = Boolean(submitted[question.id]);
          const isCorrect = selected === question.correctOption;
          return <article className="ct-lesson-question" key={question.id}>
            <h3>{index + 1}. {question.prompt}</h3>
            <div className="ct-lesson-options">
              {question.options.map((option, optionIndex) => <button type="button" key={option} className={selected === optionIndex ? "is-selected" : ""} onClick={() => { setAnswers((current) => ({ ...current, [question.id]: optionIndex })); setSubmitted((current) => ({ ...current, [question.id]: false })); }}>
                <span>{String.fromCharCode(65 + optionIndex)}</span>{option}
              </button>)}
            </div>
            <button type="button" className="ct-lesson-check-answer" disabled={selected === undefined} onClick={() => setSubmitted((current) => ({ ...current, [question.id]: true }))}>Check answer</button>
            {isSubmitted ? <p className={isCorrect ? "ct-lesson-feedback is-correct" : "ct-lesson-feedback is-incorrect"} role="status">{isCorrect ? "Correct. " : "Not quite. "} {question.explanation}</p> : null}
          </article>;
        })}
      </section>
    </div>
  );
}
