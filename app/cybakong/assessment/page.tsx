"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Award, CheckCircle2, ChevronRight, ClipboardCheck, Loader2, ShieldCheck } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";
import "../../pi/pi.css";
import "../../pi/dashboard/academy/academy-v2.css";

type Mode = "full" | "module" | "domain";
type Option = string | { id?: string; label?: string; text?: string };
type Question = {
  questionId: string;
  order: number;
  prompt: string;
  options: Option[];
  moduleNumber?: number;
  domain?: string;
  selectedOptionId?: string | null;
  correctOptionId?: string;
  isCorrect?: boolean | null;
  explanation?: string;
};
type Attempt = {
  id: string;
  assessment_mode: Mode;
  module_number: number | null;
  primary_domain: string | null;
  question_count: number;
  answered_count?: number;
  correct_count?: number | null;
  score_percent?: number | null;
  status?: string;
};
type Availability = {
  available: boolean;
  publishedQuestionCount: number;
  modules: { moduleNumber: number; count: number }[];
  domains: { domain: string; count: number }[];
};

function optionId(option: Option, index: number) {
  return typeof option === "string" ? String.fromCharCode(65 + index) : option.id ?? String.fromCharCode(65 + index);
}

function optionText(option: Option) {
  if (typeof option === "string") return option;
  return option.label ?? option.text ?? "Option";
}

export default function CyberTrustAssessmentPage() {
  const [availability, setAvailability] = useState<Availability | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>("full");
  const [moduleNumber, setModuleNumber] = useState("1");
  const [domain, setDomain] = useState("");
  const [questionCount, setQuestionCount] = useState("10");
  const [isPremium, setIsPremium] = useState(false);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [premiumRequired, setPremiumRequired] = useState(false);
  const resultCardRef = useRef<HTMLDivElement>(null);
  const premiumCardRef = useRef<HTMLDivElement>(null);

  const loadAvailability = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/cybakong/assessment", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Assessment information could not be loaded.");
      setAvailability(data as Availability);
      setIsPremium(data.entitlement?.isPremium === true);
      if (data.domains?.length && !domain) setDomain(data.domains[0].domain);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Assessment information could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, [domain]);

  useEffect(() => { void loadAvailability(); }, [loadAvailability]);

  const eligibleCount = useMemo(() => {
    if (!availability) return 0;
    if (mode === "module") return availability.modules.find((item) => item.moduleNumber === Number(moduleNumber))?.count ?? 0;
    if (mode === "domain") return availability.domains.find((item) => item.domain === domain)?.count ?? 0;
    return availability.publishedQuestionCount;
  }, [availability, mode, moduleNumber, domain]);

  useEffect(() => {
    if (eligibleCount > 0 && Number(questionCount) > eligibleCount) {
      setQuestionCount(String(eligibleCount));
    }
  }, [eligibleCount, questionCount]);

  async function startAssessment() {
    setBusy(true);
    setError("");
    setAnswers({});
    setReview(false);
    try {
      const response = await fetch("/api/cybakong/assessment", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          questionCount: Number(questionCount),
          ...(mode === "module" ? { moduleNumber: Number(moduleNumber) } : {}),
          ...(mode === "domain" ? { primaryDomain: domain } : {}),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 402 && data.code === "PREMIUM_REQUIRED") {
          setPremiumRequired(true);
          return;
        }
        throw new Error(data.error || "The assessment could not be started.");
      }
      setPremiumRequired(false);
      setAttempt(data.attempt);
      setQuestions(data.questions ?? []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The assessment could not be started.");
    } finally {
      setBusy(false);
    }
  }

  async function submitAssessment() {
    if (!attempt || Object.keys(answers).length !== questions.length) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/cybakong/assessment/${attempt.id}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 402 && data.code === "PREMIUM_REQUIRED") {
          setPremiumRequired(true);
          setAttempt(null);
          setQuestions([]);
          return;
        }
        throw new Error(data.error || "Your answers could not be submitted.");
      }
      setAttempt(data.attempt);
      setQuestions(data.questions ?? []);
      setReview(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your answers could not be submitted.");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!review) return;
    const frame = window.requestAnimationFrame(() => {
      resultCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [review]);

  useEffect(() => {
    if (!premiumRequired) return;
    const frame = window.requestAnimationFrame(() => {
      premiumCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [premiumRequired]);

  const answeredCount = Object.keys(answers).length;
  const questionCountOptions = [...new Set([10, 20, 24, 30, 40, 50, 60, 80, 100].filter((count) => count <= eligibleCount).concat(eligibleCount >= 10 ? [eligibleCount] : []))].sort((a, b) => a - b);
  function selectQuestionCount(count: number) {
    if (!isPremium && count > 10) {
      setPremiumRequired(true);
      return;
    }
    setQuestionCount(String(count));
  }
  const score = attempt?.score_percent ?? null;

  function reset() {
    setAttempt(null);
    setQuestions([]);
    setAnswers({});
    setReview(false);
    setError("");
    void loadAvailability();
  }

  return (
    <main className="ct-dashboard-app ct-assessment-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Assessment Centre</strong></div>
          <span className="ct-academy-top-label"><ClipboardCheck size={17}/> KNOWLEDGE & JUDGEMENT</span>
        </header>
        <div className="ct-dashboard-content">
          <div className="ct-assessment-heading">
            <Link href="/cybakong/academy" className="ct-assessment-back"><ArrowLeft size={16}/> Back to Academy</Link>
            <span className="ct-eyebrow">CYBAKONG ASSESSMENT CENTRE</span>
            <h1>Test what you <span>know.</span></h1>
            <p>Measure your cybersecurity knowledge and decision-making across the Academy curriculum.</p>
          </div>

          {error && <div className="ct-assessment-alert" role="alert"><AlertCircle size={18}/>{error}</div>}

          {loading ? (
            <div className="ct-assessment-empty"><Loader2 className="ct-spin" size={24}/> Checking published assessment questions…</div>
          ) : !attempt ? (
            <section className="ct-assessment-setup">
              <div className="ct-assessment-setup-title"><div className="ct-assessment-icon"><ShieldCheck size={22}/></div><div><h2>Choose your assessment</h2><p>{availability?.publishedQuestionCount ?? 0} published questions currently available</p></div></div>
              {!availability?.available ? (
                <div className="ct-assessment-review-note">
                  <div className="ct-assessment-review-icon"><ClipboardCheck size={25}/></div>
                  <h3>No published assessment questions are available</h3>
                  <p>Academy lesson knowledge checks can be reused after their source and structure are validated. This source-acceptance process is separate from formal editorial review, so a question can be published for assessment use while editorial review remains pending. Your Academy lessons remain available.</p>
                  <Link href="/cybakong/academy">Continue learning <ChevronRight size={16}/></Link>
                </div>
              ) : (
                <>
                  <div className="ct-assessment-mode-grid">
                    {([
                      ["full", "Full assessment", "Questions drawn across the published curriculum."],
                      ["module", "Module assessment", "Focus on one Academy module."],
                      ["domain", "Domain assessment", "Focus on one cybersecurity domain."],
                    ] as [Mode, string, string][]).map(([value, title, description]) => (
                      <button type="button" key={value} className={mode === value ? "ct-assessment-mode is-selected" : "ct-assessment-mode"} onClick={() => setMode(value)}>
                        <span className="ct-assessment-radio">{mode === value ? "✓" : ""}</span><strong>{title}</strong><small>{description}</small>
                      </button>
                    ))}
                  </div>
                  {mode === "module" && <label className="ct-assessment-field">Academy module<select value={moduleNumber} onChange={(event) => setModuleNumber(event.target.value)}>{availability.modules.map((item) => <option key={item.moduleNumber} value={item.moduleNumber}>Module {item.moduleNumber} · {item.count} questions</option>)}</select></label>}
                  {mode === "domain" && <label className="ct-assessment-field">Security domain<select value={domain} onChange={(event) => setDomain(event.target.value)}>{availability.domains.map((item) => <option key={item.domain} value={item.domain}>{item.domain} · {item.count} questions</option>)}</select></label>}
                  <label className="ct-assessment-field">Number of questions<select value={questionCount} onChange={(event) => selectQuestionCount(Number(event.target.value))}>{questionCountOptions.map((count) => <option key={count} value={count} style={!isPremium && count > 10 ? { color: "#9ca3af" } : undefined}>{count} questions{!isPremium && count > 10 ? " · Premium 🔒" : ""}</option>)}</select>
                    {!isPremium && <small className="ct-assessment-field-hint">Free access includes one 10-question assessment. Longer assessments require Premium.</small>}</label>
                  <div className="ct-assessment-start-row"><span>{eligibleCount} published questions match your selection</span><button type="button" onClick={startAssessment} disabled={busy || eligibleCount < 10 || Number(questionCount) < 10 || Number(questionCount) > eligibleCount}>{busy ? <Loader2 className="ct-spin" size={17}/> : "Start assessment"} <ChevronRight size={17}/></button></div>
                </>
              )}
            </section>
          ) : (
            <section className="ct-assessment-session">
              {review ? (
                <>
                  <div className="ct-assessment-result" ref={resultCardRef}>
                    <div className="ct-assessment-result-icon"><Award size={30}/></div>
                    <span className="ct-eyebrow">ASSESSMENT COMPLETE</span>
                    <h2>{score}%</h2>
                    <p>You answered {attempt.correct_count ?? 0} of {attempt.question_count} questions correctly.</p>
                    <div className="ct-assessment-result-stats"><span>{attempt.question_count} questions</span><span>{attempt.answered_count} answered</span></div>
                    <p className="ct-assessment-review-prompt">Review your answers below.</p>
                  </div>
                  <h2 className="ct-assessment-review-title">Answer review</h2>
                  {questions.map((question) => (
                    <article className={question.isCorrect ? "ct-assessment-question is-correct" : "ct-assessment-question is-incorrect"} key={question.questionId}>
                      <div className="ct-assessment-question-meta"><span>Question {question.order}</span><span>{question.isCorrect ? "Correct" : "Review this answer"}</span></div>
                      <h3>{question.prompt}</h3>
                      <div className="ct-assessment-options">{question.options.map((option, index) => <div key={index} className={optionId(option, index) === question.correctOptionId ? "ct-assessment-option is-answer" : optionId(option, index) === question.selectedOptionId ? "ct-assessment-option is-wrong" : "ct-assessment-option"}>{optionText(option)}{optionId(option, index) === question.correctOptionId ? <CheckCircle2 size={16}/> : null}</div>)}</div>
                      {question.explanation && <div className="ct-assessment-explanation"><span>EXPLANATION</span><p>{question.explanation}</p></div>}
                    </article>
                  ))}
                  <button type="button" className="ct-assessment-primary-button" onClick={reset}>Return to assessment centre</button>
                </>
              ) : (
                <>
                  <div className="ct-assessment-session-top"><div><span className="ct-eyebrow">ASSESSMENT IN PROGRESS</span><h2>Question set</h2></div><span>{answeredCount} / {questions.length} answered</span></div>
                  <div className="ct-assessment-progress-track"><i style={{ width: `${questions.length ? answeredCount / questions.length * 100 : 0}%` }}/></div>
                  {questions.map((question) => (
                    <article className="ct-assessment-question" key={question.questionId}>
                      <div className="ct-assessment-question-meta"><span>Question {question.order} of {questions.length}</span><span>Module {question.moduleNumber} · {question.domain}</span></div>
                      <h3>{question.prompt}</h3>
                      <div className="ct-assessment-options">{question.options.map((option, index) => <button type="button" key={index} className={answers[question.questionId] === optionId(option, index) ? "ct-assessment-option is-selected" : "ct-assessment-option"} onClick={() => setAnswers((current) => ({ ...current, [question.questionId]: optionId(option, index) }))}><span className="ct-assessment-option-letter">{String.fromCharCode(65 + index)}</span>{optionText(option)}</button>)}</div>
                    </article>
                  ))}
                  <div className="ct-assessment-submit-row"><span>{questions.length - answeredCount} questions remaining</span><button type="button" onClick={submitAssessment} disabled={busy || answeredCount !== questions.length}>{busy ? <Loader2 className="ct-spin" size={17}/> : "Submit answers"} <ChevronRight size={17}/></button></div>
                </>
              )}
            </section>
          )}
        </div>
      </section>
      <PublicPremiumGate
        open={premiumRequired}
        returnTo="/cybakong/assessment"
        message="CybaKong Free includes one 10-question assessment. Upgrade to Premium to unlock longer assessments and further full, module and domain attempts."
        onClose={() => setPremiumRequired(false)}
      />
    </main>
  );
}
