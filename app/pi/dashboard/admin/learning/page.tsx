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
    <article className="ct-learning-metric" style={{display:"flex",flexDirection:"column",alignItems:"stretch",justifyContent:"flex-start",gap:9,minWidth:0,padding:16,border:"1px solid #315965",borderRadius:12,background:"#0b2632",overflow:"hidden",boxSizing:"border-box"}}>
      <span className="ct-learning-icon" style={{display:"grid",placeItems:"center",width:38,height:38,flex:"0 0 38px",border:"1px solid #347d78",borderRadius:10,background:"#12434a",color:"#8ce9df"}}>{icon}</span>
      <small style={{display:"block",width:"100%",color:"#d5e6e8",fontSize:11,fontWeight:900,letterSpacing:"0.035em",lineHeight:1.5,whiteSpace:"normal",overflowWrap:"break-word",opacity:1}}>{label}</small>
      <strong style={{display:"block",width:"100%",color:"#8ce9df",fontSize:28,fontWeight:900,lineHeight:1.2,letterSpacing:0,whiteSpace:"normal",overflowWrap:"anywhere",opacity:1}}>{fmt(value)}</strong>
      <p style={{display:"block",width:"100%",margin:0,color:"#c5d9dd",fontSize:12,lineHeight:1.6,whiteSpace:"normal",overflowWrap:"break-word",opacity:1}}>{detail}</p>
    </article>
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
          <div className="ct-learning-section-title" style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:16,color:"#8ce9df"}}><BookOpen size={21}/><div style={{minWidth:0}}><h2 style={{display:"block",margin:0,color:"#f0fbfa",fontSize:20,fontWeight:850,lineHeight:1.3,opacity:1}}>Learning Academy</h2><p style={{display:"block",margin:"5px 0 0",color:"#c5dbe0",fontSize:13,lineHeight:1.55,opacity:1}}>Recorded learner lesson progress</p></div></div>
          <div className="ct-learning-grid">
            {metric("LESSON PROGRESS RECORDS",data.lessons.learner_lesson_records,<BookOpen size={18}/>,"Learner-to-lesson records, not unique catalogue lessons")}
            {metric("LESSONS COMPLETED",data.lessons.completed,<CheckCircle2 size={18}/>,"Recorded as completed")}
            {metric("LESSONS IN PROGRESS",data.lessons.started,<Clock3 size={18}/>,"Started but not yet completed")}
          </div>
          <div className="ct-learning-progress"><div><span>Completion within recorded lesson activity</span><strong>{pct(data.lessons.completed,data.lessons.learner_lesson_records)}%</strong></div><div className="ct-learning-track"><span style={{width:pct(data.lessons.completed,data.lessons.learner_lesson_records)+"%"}}/></div></div>
        </section>

        <section className="ct-learning-section">
          <div className="ct-learning-section-title" style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:16,color:"#8ce9df"}}><ClipboardCheck size={21}/><div style={{minWidth:0}}><h2 style={{display:"block",margin:0,color:"#f0fbfa",fontSize:20,fontWeight:850,lineHeight:1.3,opacity:1}}>Assessment Centre</h2><p style={{display:"block",margin:"5px 0 0",color:"#c5dbe0",fontSize:13,lineHeight:1.55,opacity:1}}>Question bank publication and learner attempts</p></div></div>
          <div className="ct-learning-grid">
            {metric("QUESTION BANK",data.assessments.question_bank,<ClipboardCheck size={18}/>,"Questions in the assessment content bank")}
            {metric("PUBLISHED QUESTIONS",data.assessments.published_questions,<CheckCircle2 size={18}/>,"Active and published questions")}
            {metric("ASSESSMENT ATTEMPTS",data.assessments.attempts,<Users size={18}/>,"All recorded assessment attempts")}
            {metric("COMPLETED ASSESSMENTS",data.assessments.completed_attempts,<CheckCircle2 size={18}/>,"Attempts with completed status")}
          </div>
        </section>

        <section className="ct-learning-section">
          <div className="ct-learning-section-title" style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:16,color:"#8ce9df"}}><Crosshair size={21}/><div style={{minWidth:0}}><h2 style={{display:"block",margin:0,color:"#f0fbfa",fontSize:20,fontWeight:850,lineHeight:1.3,opacity:1}}>Simulation Lab</h2><p style={{display:"block",margin:"5px 0 0",color:"#c5dbe0",fontSize:13,lineHeight:1.55,opacity:1}}>Simulation attempts and completion activity</p></div></div>
          <div className="ct-learning-grid">
            {metric("SIMULATION ATTEMPTS",data.simulations.attempts,<Crosshair size={18}/>,"All recorded simulation attempts")}
            {metric("COMPLETED SIMULATIONS",data.simulations.completed_attempts,<CheckCircle2 size={18}/>,"Attempts with completed status")}
            {metric("IN-PROGRESS SIMULATIONS",data.simulations.in_progress_attempts,<Clock3 size={18}/>,"Attempts learners can continue")}
          </div>
        </section>
        <p className="ct-learning-note" style={{color:"#c5dbe0",fontSize:12,lineHeight:1.75,opacity:1}}>{data.scope} Counts reflect the current Pi database and are not unique content catalogue totals. Snapshot generated {new Date(data.generated_at).toLocaleString("en-NG",{dateStyle:"medium",timeStyle:"short"})}.</p>
      </>}
      <div className="ct-learning-boundary" style={{display:"flex",alignItems:"flex-start",gap:10,marginTop:15,padding:14,border:"1px solid #315965",borderRadius:11,background:"#0b2632",color:"#d5e6e8",fontSize:13,lineHeight:1.7,opacity:1}}><ShieldCheck size={18} style={{flex:"0 0 auto",color:"#8ce9df"}}/><span style={{display:"block",color:"#d5e6e8",opacity:1}}><strong style={{color:"#f2fbf9",fontWeight:900}}>Administrative boundary:</strong> This module is currently read-only. Content editing, publishing, disabling questions or changing learner records will require dedicated approval workflows and audit logging.</span></div>
    </div></main>
    <style jsx>{`
      .ct-learning-shell{width:100%;max-width:100%;min-height:100vh;background:#061722;color:#e8f5f5;overflow-x:clip;box-sizing:border-box}
      .ct-learning-shell *,.ct-learning-shell *::before,.ct-learning-shell *::after{box-sizing:border-box}
      .ct-learning-main{display:block;width:auto;max-width:100%;min-width:0;margin-left:260px;min-height:100vh;padding:38px 30px 70px;overflow-x:clip}
      .ct-learning-wrap{width:100%;max-width:1180px;min-width:0;margin:0 auto}.ct-learning-back{display:inline-flex;align-items:center;gap:8px;color:#85dcd2;text-decoration:none;font-size:12px;font-weight:800;margin:0 0 18px}
      .ct-learning-hero{padding:27px;border:1px solid #20505a;border-radius:20px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.17),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}.ct-learning-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:900;letter-spacing:.13em}.ct-learning-hero h1{color:#e8f5f5;font-size:clamp(30px,4vw,43px);letter-spacing:-.05em;margin:15px 0 7px}.ct-learning-hero h1 b{color:#69d6cb}.ct-learning-hero p{color:#a9c6cc;line-height:1.65;font-size:13px}.ct-learning-hero-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}.ct-learning-hero-bottom span{display:flex;align-items:center;gap:7px;color:#a5c5c9;font-size:11px}.ct-learning-hero-bottom button,.ct-learning-state button{display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #367b76;border-radius:9px;background:#12434a;color:#dffaf6;font-size:11px;font-weight:850}
      .ct-learning-section{margin-top:18px;padding:18px;border:1px solid #244b56;border-radius:15px;background:linear-gradient(145deg,#102f3c,#091f2b)}.ct-learning-section-title{display:flex;align-items:center;gap:11px;margin-bottom:15px;color:#72d9ce}.ct-learning-section-title h2{margin:0;color:#e3f4f1;font-size:18px}.ct-learning-section-title p{margin:4px 0 0;color:#91b0b8;font-size:10px}
      .ct-learning-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.ct-learning-metric{display:grid;gap:7px;min-width:0;padding:14px;border:1px solid #294e58;border-radius:12px;background:#0a2430}.ct-learning-icon{display:grid;place-items:center;width:34px;height:34px;border:1px solid #2e7774;border-radius:10px;background:#12434a;color:#7de0d4}.ct-learning-metric small{color:#91b0b8;font-size:9px;font-weight:900;letter-spacing:.07em}.ct-learning-metric strong{color:#83e2d8;font-size:25px}.ct-learning-metric p{margin:0;color:#89aab2;font-size:10px;line-height:1.45}
      .ct-learning-progress{margin-top:15px;padding:12px;border:1px solid #234b55;border-radius:10px;background:#081f2b}.ct-learning-progress>div:first-child{display:flex;justify-content:space-between;gap:10px;color:#a8c6cc;font-size:10px}.ct-learning-progress strong{color:#7de0d4}.ct-learning-track{height:7px;margin-top:10px;border-radius:20px;background:#1b3c47;overflow:hidden}.ct-learning-track span{display:block;height:100%;border-radius:20px;background:#4bc4b5}
      .ct-learning-note{margin-top:14px;color:#789ba4;font-size:9px;line-height:1.7}.ct-learning-boundary{display:flex;gap:10px;margin-top:15px;padding:13px;border:1px solid #294d58;border-radius:11px;background:#0b2632;color:#a9c7cd;font-size:11px;line-height:1.6}.ct-learning-boundary svg{flex:0 0 auto;color:#78d9ce}.ct-learning-boundary strong{color:#d8efeb}
      .ct-learning-state{display:flex;flex-direction:column;align-items:center;gap:10px;padding:30px;color:#a9c7cd;font-size:11px}.ct-learning-state.error{color:#ffc4cd}.ct-learning-state p{color:#b8a2a7}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}


      /* Keep admin metrics readable against the dark dashboard surfaces. */
      .ct-learning-metric small{color:#c0d7dc!important;font-size:10px;font-weight:900;letter-spacing:.055em;line-height:1.5;opacity:1!important}
      .ct-learning-metric strong{color:#8ce9df!important;font-size:27px;font-weight:850;line-height:1.2;opacity:1!important}
      .ct-learning-metric p{color:#b2cbd1!important;font-size:11px;line-height:1.55;opacity:1!important}
      .ct-learning-progress>div:first-child{color:#d0e2e5!important;font-size:11px;line-height:1.5;opacity:1!important}
      .ct-learning-progress strong{color:#8ce9df!important;font-weight:900}
      .ct-learning-note{color:#a9c4cb!important;font-size:10px;line-height:1.75;opacity:1!important}
      .ct-learning-boundary{color:#c0d6da!important;font-size:12px;line-height:1.65;opacity:1!important}
      .ct-learning-boundary strong{color:#effaf8!important;font-weight:900}
      .ct-learning-section-title p{color:#b2cbd1!important;opacity:1!important}
      .ct-learning-state{color:#d1e4e6!important;opacity:1!important}
      .ct-learning-state p{color:#c0d6da!important}
      .ct-learning-hero p{color:#c0d6da!important}
      .ct-learning-hero-bottom span{color:#c0d6da!important}
      /* The shared sidebar is off-canvas on mobile; remove desktop content offset. */
      @media(max-width:900px){
        .ct-learning-main{width:100%;max-width:100%;min-width:0;margin-left:0!important;padding:78px 16px 44px!important;overflow-x:clip}
        .ct-learning-wrap{width:100%;max-width:100%;min-width:0}
        .ct-learning-hero,.ct-learning-section,.ct-learning-boundary{width:100%;max-width:100%;min-width:0}
      }
      @media(max-width:650px){
        .ct-learning-main{padding:78px 14px 38px!important}
        .ct-learning-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;width:100%;min-width:0}
        .ct-learning-metric{width:100%;min-width:0;max-width:100%}
        .ct-learning-hero h1{font-size:clamp(27px,7vw,36px);line-height:1.15;overflow-wrap:normal;word-break:normal}
        .ct-learning-hero p,.ct-learning-section-title p,.ct-learning-note,.ct-learning-boundary span{overflow-wrap:break-word;word-break:normal}
      }
      @media(max-width:360px){
        .ct-learning-main{padding-right:12px!important;padding-left:12px!important}
        .ct-learning-grid{grid-template-columns:minmax(0,1fr)!important}
      }
    `}</style>
  </div>;
}

