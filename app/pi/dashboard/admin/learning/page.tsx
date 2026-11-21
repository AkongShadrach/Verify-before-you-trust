"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, RefreshCw, ShieldCheck, BookOpen, ClipboardCheck, Crosshair, CheckCircle2, Clock3, Database, Users } from "lucide-react";

type LearningData = {
  lessons: { learner_lesson_records: number; completed: number; started: number };
  assessments: { question_bank: number; published_questions: number; attempts: number; completed_attempts: number };
  simulations: { attempts: number; completed_attempts: number; in_progress_attempts: number };
  generated_at: string; scope: string;
};
const fmt = (n: number) => new Intl.NumberFormat("en-NG").format(n || 0);
const pct = (n: number, total: number) => total ? Math.round(n / total * 100) : 0;

export default function RootAdminLearningManagementPage() {
  const [data, setData] = useState<LearningData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/pi/admin/learning", { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Learning oversight data could not be loaded.");
      setData(result as LearningData);
    } catch (e) { setError(e instanceof Error ? e.message : "Learning oversight data could not be loaded."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  const metric = (label: string, value: number, icon: ReactNode, detail: string) => (
    <article className="ct-learning-metric"><span className="ct-learning-icon">{icon}</span><small>{label}</small><strong>{fmt(value)}</strong><p>{detail}</p></article>
  );

  return <div className="ct-learning-shell">
    <CyberTrustNavigation />
    <main className="ct-learning-main"><div className="ct-learning-wrap">
      <Link href="/pi/dashboard/admin" className="ct-learning-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
      <header className="ct-learning-hero">
        <span className="ct-learning-eyebrow"><ShieldCheck size={16}/> ROOT ADMIN · MODULE 05</span>
        <h1>Learning &amp; Simulation <b>Management</b></h1>
        <p>Monitor Academy lesson activity, assessment content and Simulation Lab progress across the Pi platform.</p>
        <div className="ct-learning-hero-bottom"><span><Database size={15}/> Learning content and learner activity oversight</span><button onClick={() => void load()} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Refresh</button></div>
      </header>

      {loading && <div className="ct-learning-state"><RefreshCw size={21} className="spin"/> Loading learning records…</div>}
      {!loading && error && <div className="ct-learning-state error"><strong>Learning data unavailable</strong><p>{error}</p><button onClick={() => void load()}>Try again</button></div>}
      {!loading && data && <>
        <section className="ct-learning-section">
          <div className="ct-learning-section-title"><BookOpen size={19}/><div><h2>Learning Academy</h2><p>Recorded learner lesson progress</p></div></div>
          <div className="ct-learning-grid">
            {metric("LESSON PROGRESS RECORDS",data.lessons.learner_lesson_records,<BookOpen size={18}/>,"Learner-to-lesson records, not unique catalogue lessons")}
            {metric("LESSONS COMPLETED",data.lessons.completed,<CheckCircle2 size={18}/>,"Recorded as completed")}
            {metric("LESSONS IN PROGRESS",data.lessons.started,<Clock3 size={18}/>,"Started but not yet completed")}
          </div>
          <div className="ct-learning-progress"><div><span>Completion within recorded lesson activity</span><strong>{pct(data.lessons.completed,data.lessons.learner_lesson_records)}%</strong></div><div className="ct-learning-track"><span style={{width:pct(data.lessons.completed,data.lessons.learner_lesson_records)+"%"}}/></div></div>
        </section>

        <section className="ct-learning-section">
          <div className="ct-learning-section-title"><ClipboardCheck size={19}/><div><h2>Assessment Centre</h2><p>Question bank publication and learner attempts</p></div></div>
          <div className="ct-learning-grid">
            {metric("QUESTION BANK",data.assessments.question_bank,<ClipboardCheck size={18}/>,"Questions in the assessment content bank")}
            {metric("PUBLISHED QUESTIONS",data.assessments.published_questions,<CheckCircle2 size={18}/>,"Active and published questions")}
            {metric("ASSESSMENT ATTEMPTS",data.assessments.attempts,<Users size={18}/>,"All recorded assessment attempts")}
            {metric("COMPLETED ASSESSMENTS",data.assessments.completed_attempts,<CheckCircle2 size={18}/>,"Attempts with completed status")}
          </div>
        </section>

        <section className="ct-learning-section">
          <div className="ct-learning-section-title"><Crosshair size={19}/><div><h2>Simulation Lab</h2><p>Simulation attempts and completion activity</p></div></div>
          <div className="ct-learning-grid">
            {metric("SIMULATION ATTEMPTS",data.simulations.attempts,<Crosshair size={18}/>,"All recorded simulation attempts")}
            {metric("COMPLETED SIMULATIONS",data.simulations.completed_attempts,<CheckCircle2 size={18}/>,"Attempts with completed status")}
            {metric("IN-PROGRESS SIMULATIONS",data.simulations.in_progress_attempts,<Clock3 size={18}/>,"Attempts learners can continue")}
          </div>
        </section>
        <p className="ct-learning-note">{data.scope} Counts reflect the current Pi database and are not unique content catalogue totals. Snapshot generated {new Date(data.generated_at).toLocaleString("en-NG",{dateStyle:"medium",timeStyle:"short"})}.</p>
      </>}
      <div className="ct-learning-boundary"><ShieldCheck size={17}/><span><strong>Administrative boundary:</strong> This module is currently read-only. Content editing, publishing, disabling questions or changing learner records will require dedicated approval workflows and audit logging.</span></div>
    </div></main>
    <style jsx>{`
      .ct-learning-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-learning-main{margin-left:260px;min-height:100vh;padding:38px 30px 70px}.ct-learning-wrap{max-width:1180px;margin:0 auto}.ct-learning-back{display:inline-flex;align-items:center;gap:8px;color:#85dcd2;text-decoration:none;font-size:12px;font-weight:800;margin:0 0 18px}
      .ct-learning-hero{padding:27px;border:1px solid #20505a;border-radius:20px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.17),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}.ct-learning-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:900;letter-spacing:.13em}.ct-learning-hero h1{color:#e8f5f5;font-size:clamp(30px,4vw,43px);letter-spacing:-.05em;margin:15px 0 7px}.ct-learning-hero h1 b{color:#69d6cb}.ct-learning-hero p{color:#a9c6cc;line-height:1.65;font-size:13px}.ct-learning-hero-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}.ct-learning-hero-bottom span{display:flex;align-items:center;gap:7px;color:#a5c5c9;font-size:11px}.ct-learning-hero-bottom button,.ct-learning-state button{display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #367b76;border-radius:9px;background:#12434a;color:#dffaf6;font-size:11px;font-weight:850}
      .ct-learning-section{margin-top:18px;padding:18px;border:1px solid #244b56;border-radius:15px;background:linear-gradient(145deg,#102f3c,#091f2b)}.ct-learning-section-title{display:flex;align-items:center;gap:11px;margin-bottom:15px;color:#72d9ce}.ct-learning-section-title h2{margin:0;color:#e3f4f1;font-size:18px}.ct-learning-section-title p{margin:4px 0 0;color:#91b0b8;font-size:10px}
      .ct-learning-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.ct-learning-metric{display:grid;gap:7px;min-width:0;padding:14px;border:1px solid #294e58;border-radius:12px;background:#0a2430}.ct-learning-icon{display:grid;place-items:center;width:34px;height:34px;border:1px solid #2e7774;border-radius:10px;background:#12434a;color:#7de0d4}.ct-learning-metric small{color:#91b0b8;font-size:9px;font-weight:900;letter-spacing:.07em}.ct-learning-metric strong{color:#83e2d8;font-size:25px}.ct-learning-metric p{margin:0;color:#89aab2;font-size:10px;line-height:1.45}
      .ct-learning-progress{margin-top:15px;padding:12px;border:1px solid #234b55;border-radius:10px;background:#081f2b}.ct-learning-progress>div:first-child{display:flex;justify-content:space-between;gap:10px;color:#a8c6cc;font-size:10px}.ct-learning-progress strong{color:#7de0d4}.ct-learning-track{height:7px;margin-top:10px;border-radius:20px;background:#1b3c47;overflow:hidden}.ct-learning-track span{display:block;height:100%;border-radius:20px;background:#4bc4b5}
      .ct-learning-note{margin-top:14px;color:#789ba4;font-size:9px;line-height:1.7}.ct-learning-boundary{display:flex;gap:10px;margin-top:15px;padding:13px;border:1px solid #294d58;border-radius:11px;background:#0b2632;color:#a9c7cd;font-size:11px;line-height:1.6}.ct-learning-boundary svg{flex:0 0 auto;color:#78d9ce}.ct-learning-boundary strong{color:#d8efeb}
      .ct-learning-state{display:flex;flex-direction:column;align-items:center;gap:10px;padding:30px;color:#a9c7cd;font-size:11px}.ct-learning-state.error{color:#ffc4cd}.ct-learning-state p{color:#b8a2a7}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}

      /* Readability and layout corrections: keep every metric field on its own row. */
      .ct-learning-section-title{align-items:flex-start;gap:12px}
      .ct-learning-section-title>svg{flex:0 0 auto;margin-top:2px}
      .ct-learning-section-title h2{display:block!important;color:#f0fbfa!important;font-size:19px!important;font-weight:850!important;line-height:1.3!important;opacity:1!important}
      .ct-learning-section-title p{display:block!important;color:#c1d8dd!important;font-size:12px!important;line-height:1.55!important;margin-top:5px!important;opacity:1!important}
      .ct-learning-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch;gap:13px}
      .ct-learning-metric{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-auto-flow:row!important;align-content:start!important;justify-items:stretch!important;gap:9px!important;min-width:0!important;padding:16px!important;overflow:hidden}
      .ct-learning-metric>*{display:block!important;grid-column:1!important;min-width:0!important;width:auto!important;max-width:100%!important;white-space:normal!important;float:none!important;position:static}
      .ct-learning-metric .ct-learning-icon{display:grid!important;place-items:center!important;width:38px!important;height:38px!important}
      .ct-learning-metric small{color:#d0e2e5!important;font-size:10px!important;font-weight:900!important;letter-spacing:.045em!important;line-height:1.5!important;overflow-wrap:anywhere!important;word-break:normal!important;opacity:1!important}
      .ct-learning-metric strong{color:#8ce9df!important;font-size:28px!important;font-weight:900!important;line-height:1.15!important;letter-spacing:0!important;overflow-wrap:anywhere!important;opacity:1!important}
      .ct-learning-metric p{color:#bdd3d8!important;font-size:11px!important;line-height:1.6!important;margin:0!important;overflow-wrap:anywhere!important;word-break:normal!important;opacity:1!important}
      .ct-learning-progress>div:first-child{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:12px!important;color:#d4e5e7!important;font-size:12px!important;line-height:1.55!important}
      .ct-learning-progress>div:first-child span{display:block!important;min-width:0!important;white-space:normal!important}
      .ct-learning-progress strong{flex:0 0 auto!important;color:#91eee3!important;font-size:13px!important;font-weight:900!important}
      .ct-learning-hero p{color:#c5dbe0!important;font-size:14px!important;line-height:1.7!important;opacity:1!important}
      .ct-learning-hero-bottom span{color:#c5dbe0!important;font-size:12px!important;line-height:1.55!important;opacity:1!important}
      .ct-learning-note{color:#bfd5da!important;font-size:11px!important;line-height:1.8!important;opacity:1!important}
      .ct-learning-boundary{color:#d0e1e4!important;font-size:12px!important;line-height:1.75!important;opacity:1!important}
      .ct-learning-boundary strong{color:#f2fbf9!important;font-weight:900!important}
      .ct-learning-state{color:#d2e5e7!important;font-size:12px!important;opacity:1!important}
      .ct-learning-state p{color:#e0cbd0!important}
      .ct-learning-back{font-size:13px!important}
      @media(max-width:1000px){.ct-learning-main{margin-left:0;padding:78px 16px 45px}}
      @media(max-width:650px){
        .ct-learning-hero{padding:21px}
        .ct-learning-section{padding:15px!important}
        .ct-learning-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
        .ct-learning-metric{padding:12px!important;gap:8px!important}
        .ct-learning-metric small{font-size:9px!important;line-height:1.45!important}
        .ct-learning-metric strong{font-size:24px!important}
        .ct-learning-metric p{font-size:10px!important;line-height:1.5!important}
        .ct-learning-section-title h2{font-size:18px!important}
        .ct-learning-section-title p{font-size:11px!important}
        .ct-learning-hero-bottom{align-items:flex-start;flex-direction:column}
        .ct-learning-progress{padding:12px!important}
      }
      @media(max-width:360px){.ct-learning-grid{grid-template-columns:minmax(0,1fr)!important}.ct-learning-metric{padding:14px!important}.ct-learning-metric small{font-size:10px!important}}
@media(max-width:650px){.ct-learning-hero{padding:21px}.ct-learning-section{padding:12px}.ct-learning-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.ct-learning-metric{padding:11px}.ct-learning-metric strong{font-size:21px}.ct-learning-metric small{font-size:8px}.ct-learning-hero-bottom{align-items:flex-start;flex-direction:column}}\n      /* Final mobile overrides: retain readable type after legacy responsive rules. */\n      @media(max-width:650px){.ct-learning-section{padding:15px!important}.ct-learning-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}.ct-learning-metric{padding:12px!important;gap:8px!important}.ct-learning-metric small{font-size:9px!important;line-height:1.45!important}.ct-learning-metric strong{font-size:24px!important}.ct-learning-metric p{font-size:10px!important;line-height:1.5!important}.ct-learning-section-title h2{font-size:18px!important}.ct-learning-section-title p{font-size:11px!important}}\n      @media(max-width:360px){.ct-learning-grid{grid-template-columns:minmax(0,1fr)!important}}
    `}</style>
  </div>;
}

