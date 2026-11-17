"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, CalendarDays, ChartNoAxesCombined, RefreshCw, ShieldCheck, UserRound } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";

type DomainScore = { domainId: string; title: string; score: number | null; applicable?: number; questionCount?: number };
type Attempt = {
  id: string;
  assessment_scope: "full" | "domain";
  domain_id?: string | null;
  question_count: number;
  answered_count?: number;
  applicable_count: number;
  overall_score: number;
  domain_scores: DomainScore[];
  completed_at: string;
  organisation_name?: string;
};
type Data = { personal: Attempt[]; business: Attempt[] };

const scoreColor = (score: number | null) => score === null ? "#91a7b2" : score >= 80 ? "#66d6ae" : score >= 60 ? "#e9c477" : "#f18b8b";
const dateLabel = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric" }).format(date);
};

export default function SecurityProgressPage() {
  const [data, setData] = useState<Data>({ personal: [], business: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [personalResponse, businessResponse] = await Promise.all([
        fetch("/api/pi/security/personal-assessment", { credentials: "same-origin", cache: "no-store" }),
        fetch("/api/pi/security/business-assessment", { credentials: "same-origin", cache: "no-store" }),
      ]);
      const [personal, business] = await Promise.all([
        personalResponse.json().catch(() => ({})),
        businessResponse.json().catch(() => ({})),
      ]);
      if (!personalResponse.ok) throw new Error(personal.error || "Personal assessment history could not be loaded.");
      if (!businessResponse.ok) throw new Error(business.error || "Business assessment history could not be loaded.");
      setData({
        personal: Array.isArray(personal.attempts) ? personal.attempts : [],
        business: Array.isArray(business.attempts) ? business.attempts : [],
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Assessment progress could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const personalLatest = data.personal[0] ?? null;
  const businessLatest = data.business[0] ?? null;
  const total = data.personal.length + data.business.length;

  function ScorePanel({ title, subtitle, icon, attempt, href }: {
    title: string; subtitle: string; icon: "personal" | "business"; attempt: Attempt | null; href: string;
  }) {
    const Icon = icon === "personal" ? UserRound : Building2;
    return (
      <article className="ct-progress-panel">
        <div className="ct-progress-panel-head">
          <span className="ct-progress-icon"><Icon size={22}/></span>
          <span className="ct-progress-kicker">{subtitle}</span>
        </div>
        <h3>{title}</h3>
        {attempt ? <>
          <div className="ct-progress-score-row">
            <strong style={{ color: scoreColor(Number(attempt.overall_score)) }}>{Math.round(Number(attempt.overall_score))}<small>/100</small></strong>
            <span>Latest score</span>
          </div>
          <p className="ct-progress-meta"><CalendarDays size={14}/> {dateLabel(attempt.completed_at)} · {attempt.question_count} questions</p>
          <div className="ct-progress-track"><i style={{ width: Math.max(0, Math.min(100, Number(attempt.overall_score))) + "%", background: scoreColor(Number(attempt.overall_score)) }}/></div>
          <div className="ct-progress-domains">
            {attempt.domain_scores?.slice(0, 3).map((domain) => (
              <div key={domain.domainId}>
                <span>{domain.title}</span><b style={{ color: scoreColor(domain.score) }}>{domain.score === null ? "—" : domain.score + "%"}</b>
              </div>
            ))}
          </div>
        </> : <p className="ct-progress-empty">No completed assessment yet. Complete your first assessment to establish a baseline.</p>}
        <Link href={href} className="ct-progress-link">{attempt ? "Open assessment and history" : "Start assessment"} <ArrowRight size={16}/></Link>
      </article>
    );
  }

  return (
    <main className="ct-dashboard-app ct-clinic-app">
      <CyberTrustNavigation/>
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">My Security Clinic</span><span className="ct-breadcrumb-divider">/</span><strong>Progress &amp; Assessments</strong></div>
          <span className="ct-academy-top-label"><ChartNoAxesCombined size={16}/> SECURITY PROGRESS</span>
        </header>
        <div className="ct-dashboard-content ct-security-progress-content">
          <Link href="/pi/dashboard/security" className="ct-progress-back"><ArrowLeft size={16}/> My Security Clinic</Link>
          <section className="ct-progress-hero">
            <span className="ct-eyebrow">CYBERTRUST · YOUR SECURITY JOURNEY</span>
            <h1>Progress &amp; Assessment History</h1>
            <p>Review your latest personal and organisational security results, track domain-level performance and revisit your assessments as your protections improve.</p>
            <div className="ct-progress-summary">
              <div><span>ASSESSMENTS COMPLETED</span><strong>{loading ? "—" : total}</strong></div>
              <div><span>PERSONAL ASSESSMENTS</span><strong>{loading ? "—" : data.personal.length}</strong></div>
              <div><span>BUSINESS ASSESSMENTS</span><strong>{loading ? "—" : data.business.length}</strong></div>
            </div>
          </section>

          {error && <div className="ct-progress-error" role="alert">{error}<button onClick={() => void load()}><RefreshCw size={14}/> Try again</button></div>}
          {loading ? <div className="ct-progress-loading">Loading your assessment history…</div> : <>
            <section className="ct-progress-panels">
              <ScorePanel title="Personal Security" subtitle="INDIVIDUAL SECURITY" icon="personal" attempt={personalLatest} href="/pi/dashboard/security/personal"/>
              <ScorePanel title="Business Security" subtitle="ORGANISATIONAL SECURITY" icon="business" attempt={businessLatest} href="/pi/dashboard/security/business/assessment"/>
            </section>

            <section className="ct-progress-history">
              <div className="ct-progress-section-head"><div><span className="ct-eyebrow">YOUR RECORD</span><h2>Assessment history</h2></div><span>{total} total</span></div>
              {total === 0 ? <p className="ct-progress-empty">Your completed assessments will appear here. Start with a personal or business baseline.</p> : <>
                {data.personal.length > 0 && <div className="ct-progress-history-group">
                  <h3><UserRound size={17}/> Personal Security</h3>
                  {data.personal.map((attempt) => <div className="ct-progress-history-row" key={"p-" + attempt.id}>
                    <div><strong>{attempt.assessment_scope === "full" ? "Full personal assessment" : "Domain assessment"}</strong><small>{dateLabel(attempt.completed_at)} · {attempt.question_count} questions</small></div>
                    <b style={{ color: scoreColor(Number(attempt.overall_score)) }}>{Math.round(Number(attempt.overall_score))}/100</b>
                  </div>)}
                </div>}
                {data.business.length > 0 && <div className="ct-progress-history-group">
                  <h3><Building2 size={17}/> Business Security</h3>
                  {data.business.map((attempt) => <div className="ct-progress-history-row" key={"b-" + attempt.id}>
                    <div><strong>{attempt.organisation_name || "Organisation"} · {attempt.assessment_scope === "full" ? "Full baseline" : "Domain assessment"}</strong><small>{dateLabel(attempt.completed_at)} · {attempt.question_count} questions</small></div>
                    <b style={{ color: scoreColor(Number(attempt.overall_score)) }}>{Math.round(Number(attempt.overall_score))}/100</b>
                  </div>)}
                </div>}
              </>}
            </section>
          </>}

          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
        </div>
      </section>
      <style jsx>{`
        .ct-security-progress-content{max-width:1120px;margin:auto;padding-bottom:4rem}
        .ct-progress-back{display:inline-flex;align-items:center;gap:8px;margin:10px 0 20px;color:#83dcd4;text-decoration:none;font-size:13px;font-weight:800}
        .ct-progress-hero{padding:clamp(24px,4vw,42px);border:1px solid rgba(83,198,189,.25);border-radius:20px;background:radial-gradient(circle at 85% 10%,rgba(83,198,189,.16),transparent 22rem),linear-gradient(145deg,#102f40,#0b2433);box-shadow:0 16px 36px rgba(0,0,0,.2)}
        .ct-progress-hero h1{margin:10px 0;color:#f2f7fa;font-size:clamp(27px,4.5vw,42px);font-weight:900;letter-spacing:-.035em;line-height:1.15}
        .ct-progress-hero>p{max-width:760px;margin:0;color:#bdd0d9;font-size:14px;line-height:1.8}
        .ct-progress-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:25px}
        .ct-progress-summary>div{padding:14px 16px;border:1px solid rgba(120,166,190,.2);border-radius:13px;background:rgba(5,25,36,.38)}
        .ct-progress-summary span{display:block;color:#83dcd4;font-size:9px;font-weight:900;letter-spacing:.1em}
        .ct-progress-summary strong{display:block;margin-top:7px;color:#f2f7fa;font-size:25px;font-weight:900}
        .ct-progress-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:20px}
        .ct-progress-panel{min-width:0;padding:22px;border:1px solid rgba(120,166,190,.22);border-radius:17px;background:linear-gradient(145deg,#102f40,#0b2433);box-shadow:0 12px 28px rgba(0,0,0,.16)}
        .ct-progress-panel-head{display:flex;align-items:center;gap:12px}
        .ct-progress-icon{display:grid;width:44px;height:44px;place-items:center;border:1px solid rgba(83,198,189,.3);border-radius:12px;background:rgba(83,198,189,.12);color:#83dfd3}
        .ct-progress-kicker{color:#75d9d0;font-size:9px;font-weight:900;letter-spacing:.12em}
        .ct-progress-panel h3{margin:17px 0 10px;color:#f2f7fa;font-size:20px;font-weight:900}
        .ct-progress-score-row{display:flex;align-items:baseline;gap:10px}
        .ct-progress-score-row strong{font-size:37px;font-weight:950;line-height:1}
        .ct-progress-score-row small{font-size:15px}
        .ct-progress-score-row span{color:#a9c0cb;font-size:12px}
        .ct-progress-meta{display:flex;align-items:center;gap:6px;margin:10px 0;color:#a9c0cb;font-size:11px}
        .ct-progress-track{height:8px;overflow:hidden;border-radius:99px;background:#294b58}
        .ct-progress-track i{display:block;height:100%;border-radius:99px}
        .ct-progress-domains{display:grid;gap:7px;margin-top:14px}
        .ct-progress-domains>div{display:flex;justify-content:space-between;gap:12px;color:#bfd0d8;font-size:11px}
        .ct-progress-domains b{white-space:nowrap}
        .ct-progress-link{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:18px;padding-top:14px;border-top:1px solid rgba(207,225,239,.12);color:#8fe4d9;text-decoration:none;font-size:12px;font-weight:900}
        .ct-progress-history{margin-top:20px;padding:22px;border:1px solid rgba(120,166,190,.2);border-radius:17px;background:linear-gradient(145deg,#102a3a,#0b202e)}
        .ct-progress-section-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px}
        .ct-progress-section-head h2{margin:6px 0 0;color:#f2f7fa;font-size:22px;font-weight:900}
        .ct-progress-section-head>span{color:#8fd7ce;font-size:12px;font-weight:800}
        .ct-progress-history-group+ .ct-progress-history-group{margin-top:22px;padding-top:18px;border-top:1px solid rgba(207,225,239,.12)}
        .ct-progress-history-group h3{display:flex;align-items:center;gap:8px;margin:0 0 10px;color:#8fe4d9;font-size:13px;font-weight:900}
        .ct-progress-history-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:13px 0;border-top:1px solid rgba(207,225,239,.08)}
        .ct-progress-history-row>div{min-width:0}
        .ct-progress-history-row strong{display:block;overflow-wrap:anywhere;color:#f2f7fa;font-size:13px;font-weight:850}
        .ct-progress-history-row small{display:block;margin-top:4px;color:#a9c0cb;font-size:10px}
        .ct-progress-history-row>b{flex:0 0 auto;font-size:15px;font-weight:950}
        .ct-progress-empty,.ct-progress-loading{padding:16px;border:1px solid rgba(120,166,190,.15);border-radius:12px;background:rgba(5,25,36,.28);color:#b8cbd6;font-size:13px;line-height:1.7}
        .ct-progress-error{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;padding:13px;border:1px solid rgba(240,128,128,.3);border-radius:12px;background:rgba(240,128,128,.07);color:#ffc0c0;font-size:12px}
        .ct-progress-error button{display:flex;align-items:center;gap:6px;border:0;background:transparent;color:#91eee1;font-weight:800}
        @media(max-width:680px){.ct-progress-summary{grid-template-columns:1fr 1fr}.ct-progress-summary>div:first-child{grid-column:span 2}.ct-progress-panels{grid-template-columns:1fr}.ct-progress-panel{padding:19px}.ct-progress-history{padding:17px}.ct-progress-hero{padding:23px 19px}}
      `}</style>
    </main>
  );
}
