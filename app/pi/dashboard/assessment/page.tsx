"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Award, CheckCircle2, ChevronRight, ClipboardCheck, Loader2, ShieldCheck } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";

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
  const [questionCount, setQuestionCount] = useState("20");
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [review, setReview] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadAvailability = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/pi/assessment", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Assessment information could not be loaded.");
      setAvailability(data as Availability);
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
      const response = await fetch("/api/pi/assessment", {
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
      if (!response.ok) throw new Error(data.error || "The assessment could not be started.");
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
      const response = await fetch(`/api/pi/assessment/${attempt.id}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Your answers could not be submitted.");
      setAttempt(data.attempt);
      setQuestions(data.questions ?? []);
      setReview(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your answers could not be submitted.");
    } finally {
      setBusy(false);
    }
  }

  const answeredCount = Object.keys(answers).length;
  const questionCountOptions = [...new Set([10, 20, 24, 30, 40, 50, 60, 80, 100].filter((count) => count <= eligibleCount).concat(eligibleCount > 0 ? [eligibleCount] : []))].sort((a, b) => a - b);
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
            <Link href="/pi/dashboard/academy" className="ct-assessment-back"><ArrowLeft size={16}/> Back to Academy</Link>
            <span className="ct-eyebrow">CYBERTRUST ASSESSMENT CENTRE</span>
            <h1>Test what you <span>know.</span></h1>
            <p>Measure your cybersecurity knowledge and decision-making across the Academy curriculum. Your answers are scored securely on the server.</p>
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
                  <Link href="/pi/dashboard/academy">Continue learning <ChevronRight size={16}/></Link>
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
                  <label className="ct-assessment-field">Number of questions<select value={questionCount} onChange={(event) => setQuestionCount(event.target.value)}>{questionCountOptions.map((count) => <option key={count} value={count}>{count} questions</option>)}</select></label>
                  <div className="ct-assessment-start-row"><span>{eligibleCount} published questions match your selection</span><button type="button" onClick={startAssessment} disabled={busy || eligibleCount < 1 || Number(questionCount) > eligibleCount}>{busy ? <Loader2 className="ct-spin" size={17}/> : "Start assessment"} <ChevronRight size={17}/></button></div>
                </>
              )}
            </section>
          ) : (
            <section className="ct-assessment-session">
              {review ? (
                <>
                  <div className="ct-assessment-result">
                    <div className="ct-assessment-result-icon"><Award size={30}/></div>
                    <span className="ct-eyebrow">ASSESSMENT COMPLETE</span>
                    <h2>{score}%</h2>
                    <p>You answered {attempt.correct_count ?? 0} of {attempt.question_count} questions correctly.</p>
                    <div className="ct-assessment-result-stats"><span>{attempt.question_count} questions</span><span>{attempt.answered_count} answered</span></div>
                  </div>
                  <h2 className="ct-assessment-review-title">Answer review</h2>
                  {questions.map((question) => (
                    <article className={question.isCorrect ? "ct-assessment-question is-correct" : "ct-assessment-question is-incorrect"} key={question.questionId}>
                      <div className="ct-assessment-question-meta"><span>Question {question.order}</span><span>{question.isCorrect ? "Correct" : "Review this answer"}</span></div>
                      <h3>{question.prompt}</h3>
                      <div className="ct-assessment-options">{question.options.map((option, index) => <div key={index} className={optionId(option, index) === question.correctOptionId ? "ct-assessment-option is-answer" : optionId(option, index) === question.selectedOptionId ? "ct-assessment-option is-wrong" : "ct-assessment-option"}>{optionText(option)}{optionId(option, index) === question.correctOptionId ? <CheckCircle2 size={16}/> : null}</div>)}</div>
                      {question.explanation && <p className="ct-assessment-explanation">{question.explanation}</p>}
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
      <style jsx>{`
        .ct-assessment-heading{max-width:760px;margin:10px 0 28px}.ct-assessment-back{display:flex;width:fit-content;align-items:center;gap:8px;color:#83e2d8;text-decoration:none;font-size:14px;font-weight:650;margin:0 0 22px;padding:0}.ct-assessment-back:hover{color:#b1fff5}.ct-assessment-heading>.ct-eyebrow{display:block;margin:0 0 10px;color:#83e2d8;letter-spacing:2px}.ct-assessment-heading h1{font-size:clamp(32px,5vw,48px);letter-spacing:-1.7px;margin:9px 0;color:#f0f7fb}.ct-assessment-heading h1 span{color:#0c9b91}.ct-assessment-heading p{color:#68788b;line-height:1.7;max-width:650px}.ct-assessment-setup,.ct-assessment-session{background:#fff;border:1px solid #e4eaf0;border-radius:18px;padding:clamp(18px,3vw,30px);max-width:900px;box-shadow:0 10px 35px #142c4210}.ct-assessment-setup-title{display:flex;gap:14px;align-items:center;margin-bottom:24px}.ct-assessment-icon,.ct-assessment-result-icon{width:48px;height:48px;border-radius:14px;background:#e8f8f6;color:#078c82;display:grid;place-items:center}.ct-assessment-setup-title h2{font-size:19px;margin:0 0 5px;color:#152a40}.ct-assessment-setup-title p{margin:0;color:#738194;font-size:13px}.ct-assessment-mode-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:22px}.ct-assessment-mode{position:relative;text-align:left;border:1px solid #dfe7ee;background:#fff;border-radius:13px;padding:17px;display:flex;flex-direction:column;gap:8px;cursor:pointer;color:#23364b}.ct-assessment-mode.is-selected{border-color:#07998e;background:#f0fbf9;box-shadow:0 0 0 1px #07998e}.ct-assessment-mode strong{font-size:14px}.ct-assessment-mode small{font-size:12px;color:#708095;line-height:1.5}.ct-assessment-radio{width:20px;height:20px;border:1px solid #aab7c4;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:12px}.is-selected .ct-assessment-radio{background:#078f86;border-color:#078f86}.ct-assessment-field{display:flex;flex-direction:column;gap:8px;font-size:13px;font-weight:650;color:#33475d;margin:15px 0;max-width:420px}.ct-assessment-field select{height:45px;border:1px solid #dce5ed;border-radius:9px;background:#fff;padding:0 12px;color:#263b50}.ct-assessment-start-row,.ct-assessment-submit-row{display:flex;align-items:center;justify-content:space-between;gap:14px;border-top:1px solid #edf0f3;padding-top:20px;margin-top:22px;color:#728094;font-size:13px}.ct-assessment-start-row button,.ct-assessment-submit-row button,.ct-assessment-primary-button{border:0;border-radius:10px;background:#087f78;color:#fff;padding:12px 17px;font-weight:700;display:inline-flex;align-items:center;gap:9px;cursor:pointer}.ct-assessment-start-row button:disabled,.ct-assessment-submit-row button:disabled{opacity:.45;cursor:not-allowed}.ct-assessment-review-note{text-align:center;background:#f7fafc;border:1px dashed #cbd8e2;border-radius:14px;padding:35px 24px}.ct-assessment-review-icon{color:#0a9188}.ct-assessment-review-note h3{color:#20374d;margin:13px 0 7px}.ct-assessment-review-note p{max-width:580px;margin:0 auto 17px;color:#6d7d8f;line-height:1.7;font-size:13px}.ct-assessment-review-note a{color:#078a81;text-decoration:none;font-weight:700;font-size:13px;display:inline-flex;align-items:center}.ct-assessment-session-top{display:flex;justify-content:space-between;align-items:center;gap:15px}.ct-assessment-session-top h2{margin:6px 0 15px;color:#1c3349}.ct-assessment-session-top>span{font-size:13px;color:#6c7c8f}.ct-assessment-progress-track{height:7px;background:#e9eff3;border-radius:99px;overflow:hidden;margin-bottom:25px}.ct-assessment-progress-track i{display:block;height:100%;background:#07998e;border-radius:99px}.ct-assessment-question{border:1px solid #e5ebf0;border-radius:13px;padding:19px;margin:15px 0}.ct-assessment-question h3{font-size:16px;line-height:1.6;color:#20364c;margin:13px 0 16px}.ct-assessment-question-meta{display:flex;justify-content:space-between;gap:10px;color:#718094;font-size:11px}.ct-assessment-options{display:grid;gap:9px}.ct-assessment-option{display:flex;align-items:center;gap:11px;text-align:left;width:100%;padding:12px;border:1px solid #e0e7ed;border-radius:9px;background:#fff;color:#30465b;font-size:13px;line-height:1.5}.ct-assessment-options button{cursor:pointer}.ct-assessment-option.is-selected{border-color:#078f86;background:#effaf8}.ct-assessment-option-letter{width:25px;height:25px;flex:0 0 25px;border-radius:7px;background:#f0f4f7;display:grid;place-items:center;font-size:11px;font-weight:700}.ct-assessment-result{text-align:center;padding:20px 10px 28px;border-bottom:1px solid #edf1f4}.ct-assessment-result-icon{margin:0 auto 13px}.ct-assessment-result h2{font-size:52px;color:#087f78;margin:7px 0}.ct-assessment-result p{color:#63758a}.ct-assessment-result-stats{display:flex;justify-content:center;gap:22px;color:#7a8999;font-size:12px}.ct-assessment-review-title{font-size:20px;color:#1e344a;margin:26px 0 14px}.ct-assessment-question.is-correct{border-left:3px solid #159b70}.ct-assessment-question.is-incorrect{border-left:3px solid #d97757}.ct-assessment-question.is-correct .ct-assessment-question-meta span:last-child{color:#12815e}.ct-assessment-question.is-incorrect .ct-assessment-question-meta span:last-child{color:#b65336}.ct-assessment-option.is-answer{background:#eefaf4;border-color:#9bd6b7;color:#176747;justify-content:space-between}.ct-assessment-option.is-wrong{background:#fff4f1;border-color:#e9b7a9}.ct-assessment-explanation{font-size:13px;line-height:1.7;color:#52677c;background:#f7fafc;padding:13px;border-radius:9px;margin:13px 0 0}.ct-assessment-alert{display:flex;gap:10px;align-items:center;background:#fff5f1;border:1px solid #f0c7b9;color:#9a422e;border-radius:10px;padding:12px 14px;margin:0 0 18px;font-size:13px;max-width:900px}.ct-assessment-empty{display:flex;align-items:center;gap:12px;color:#6c7c8f;padding:30px}.ct-spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}@media(max-width:700px){.ct-assessment-mode-grid{grid-template-columns:1fr}.ct-assessment-start-row,.ct-assessment-submit-row{align-items:stretch;flex-direction:column}.ct-assessment-start-row button,.ct-assessment-submit-row button{justify-content:center}.ct-assessment-question-meta{flex-direction:column}.ct-assessment-result-stats{flex-wrap:wrap}}
      `}</style>
    </main>
  );
}
