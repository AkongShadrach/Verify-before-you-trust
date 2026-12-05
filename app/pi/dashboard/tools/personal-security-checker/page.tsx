"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import SecurityToolPremiumCard, { useSecurityToolPremiumGate } from "@/components/pi/SecurityToolPremiumGate";
import { PERSONAL_SECURITY_DOMAINS } from "@/lib/cybertrust-security/personal-assessment";
import { AlertTriangle, ArrowRight, CheckCircle2, ClipboardCheck, ShieldCheck, Target } from "lucide-react";

type Answer = "yes" | "partial" | "no";
const quickDomains = PERSONAL_SECURITY_DOMAINS.map((domain) => ({
  ...domain,
  questions: domain.questions.slice(0, 2),
}));
const answerOptions: { value: Answer; label: string; description: string }[] = [
  { value: "yes", label: "Yes", description: "This protection is in place and I use it." },
  { value: "partial", label: "Partly", description: "I do this sometimes, or I am not fully sure." },
  { value: "no", label: "No", description: "I do not currently have this protection." },
];

export default function CybaKongPersonalSecurityCheckerPage() {
  const { premiumRequired, setPremiumRequired, premiumCardRef } = useSecurityToolPremiumGate();
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [activeDomain, setActiveDomain] = useState(quickDomains[0].id);
  const previousDomainRef = useRef(activeDomain);

  useEffect(() => {
    if (previousDomainRef.current === activeDomain) return;
    previousDomainRef.current = activeDomain;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("ct-psc-first-question")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activeDomain]);
  const [showResults, setShowResults] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const totalQuestions = quickDomains.reduce((count, domain) => count + domain.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const active = quickDomains.find((domain) => domain.id === activeDomain) ?? quickDomains[0];
  const domainProgress = active.questions.filter((question) => answers[question.id]).length;
  const results = useMemo(() => quickDomains.map((domain) => {
    const responses = domain.questions.map((question) => answers[question.id]).filter(Boolean) as Answer[];
    const score = responses.length ? Math.round(responses.reduce((sum, answer) => sum + (answer === "yes" ? 100 : answer === "partial" ? 50 : 0), 0) / responses.length) : null;
    return { id: domain.id, title: domain.title, score, answered: responses.length, total: domain.questions.length, gaps: domain.questions.filter((question) => answers[question.id] === "no" || answers[question.id] === "partial").map((question) => ({ ...question, domainTitle: domain.title, response: answers[question.id] })) };
  }), [answers]);
  const overall = results.reduce((sum, domain) => sum + domain.gaps.length, 0);
  const score = answeredCount ? Math.round(Object.values(answers).reduce((sum, answer) => sum + (answer === "yes" ? 100 : answer === "partial" ? 50 : 0), 0) / answeredCount) : 0;

  function setAnswer(id: string, value: Answer) {
    setAnswers((previous) => ({ ...previous, [id]: value }));
    setShowResults(false);
  }

  function reset() {
    setAnswers({});
    setShowResults(false);
    setActiveDomain(quickDomains[0].id);
    setExpanded(null);
  }

  async function revealResults() {
    try {
      const response = await fetch("/api/cybakong/tools/personal-security-checker", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 402 && data.code === "PREMIUM_REQUIRED") {
          setPremiumRequired(true);
          return;
        }
        throw new Error(typeof data.error === "string" ? data.error : "Your security check could not be recorded.");
      }
      setPremiumRequired(false);
      setShowResults(true);
    } catch (cause) {
      console.error(cause);
    }
  }

  return (
    <main className="ct-psc-app">
      <CyberTrustNavigation />
      <section className="ct-psc-main">
        <header className="ct-psc-topbar"><span>WORKSPACE / TOOLS / PERSONAL SECURITY CHECKER</span><strong>CybaKong</strong></header>
        <div className="ct-psc-content">
          <div className="ct-psc-heading">
            <span className="ct-psc-eyebrow"><ShieldCheck size={15}/> PERSONAL DIGITAL SAFETY CHECK</span>
            <h1>How protected are you in everyday digital life?</h1>
            <p>Run a quick check across ten areas of personal security. Identify habits that are already protecting you and the gaps worth addressing next.</p>
          </div>
          <div className="ct-psc-note"><AlertTriangle size={19}/><div><strong>This is a self-check, not a device scan.</strong><p>CybaKong does not inspect your phone, accounts, passwords or settings. Answer based on what you have actually configured. Never enter passwords, OTPs, PINs, recovery phrases or private keys.</p></div></div>

          <section className="ct-psc-check-card">
            <div className="ct-psc-overview"><div><span>QUICK SECURITY CHECK</span><h2>Ten areas. Twenty practical controls.</h2><p>Answer both checks in each area. Choose the response that best describes your current practice.</p></div><div className="ct-psc-counter"><strong>{answeredCount}/{totalQuestions}</strong><small>answered</small></div></div>
            <div className="ct-psc-progress-track"><i style={{width:(answeredCount/totalQuestions*100)+"%"}}/></div>
            <div className="ct-psc-domain-tabs">{quickDomains.map((domain,index)=><button type="button" key={domain.id} className={activeDomain===domain.id?"active":""} onClick={()=>setActiveDomain(domain.id)}><span>{String(index+1).padStart(2,"0")}</span><strong>{domain.title}</strong><small>{domain.questions.filter((question)=>answers[question.id]).length}/2</small></button>)}</div>
            <div className="ct-psc-domain-heading"><div><span>AREA {String(active.order).padStart(2,"0")} OF 10</span><h3>{active.title}</h3><p>{active.description}</p></div><div className="ct-psc-domain-count">{domainProgress}/2</div></div>
            <div id="ct-psc-first-question" className="ct-psc-questions">{active.questions.map((question,index)=><article className="ct-psc-question" key={question.id}><div className="ct-psc-question-top"><span>CHECK {index+1}</span>{answers[question.id]&&<CheckCircle2 size={17}/>}</div><h4>{question.prompt}</h4><p>{question.why}</p><div className="ct-psc-options">{answerOptions.map((option)=><button type="button" key={option.value} onClick={()=>setAnswer(question.id,option.value)} className={answers[question.id]===option.value?"selected":""}><strong>{option.label}</strong><small>{option.description}</small></button>)}</div>{answers[question.id]&&answers[question.id]!=="yes"&&<div className="ct-psc-recommendation"><Target size={16}/><span><strong>Suggested improvement:</strong> {question.recommendation}</span></div>}</article>)}</div>
            <div className="ct-psc-navigation"><button type="button" className="ct-psc-back" disabled={active.order===1} onClick={()=>setActiveDomain(quickDomains[active.order-2].id)}>Previous area</button>{active.order<10?<button type="button" className="ct-psc-next" onClick={()=>setActiveDomain(quickDomains[active.order].id)}>Next area <ArrowRight size={16}/></button>:<button type="button" className="ct-psc-next" onClick={()=>void revealResults()} disabled={answeredCount!==totalQuestions}>View my results <ArrowRight size={16}/></button>}</div>
            {answeredCount===totalQuestions&&<button type="button" className="ct-psc-view-results" onClick={()=>setShowResults(true)}>View my security summary</button>}
          </section>

          {premiumRequired && <SecurityToolPremiumCard cardRef={premiumCardRef} onClose={() => setPremiumRequired(false)} onSuccess={() => { setPremiumRequired(false); void revealResults(); }} />}

           {showResults&&<section className="ct-psc-results" aria-live="polite">
            <div className="ct-psc-result-hero"><div><span>YOUR QUICK CHECK SUMMARY</span><h2>{score>=80?"Good security foundations":score>=55?"Some important gaps to address":"Your protection needs attention"}</h2><p>This score reflects your answers to the twenty self-check controls. It is an awareness indicator, not a technical security rating.</p></div><div className="ct-psc-score"><strong>{score}</strong><small>Self-check score / 100</small></div></div>
            <div className="ct-psc-results-grid">{results.map((domain)=><article key={domain.id}><div><strong>{domain.title}</strong><b>{domain.score}/100</b></div><div className="ct-psc-mini-track"><i style={{width:(domain.score??0)+"%"}}/></div><small>{domain.gaps.length} improvement point(s) identified</small></article>)}</div>
            <div className="ct-psc-priorities"><h3>Areas to work on</h3>{overall?results.flatMap((domain)=>domain.gaps).map((gap)=><article key={gap.id}><span>{gap.domainTitle}</span><strong>{gap.title}</strong><p>{gap.recommendation}</p></article>):<p>You marked all twenty controls as in place. Keep reviewing them as your devices, accounts and online activities change.</p>}</div>
            <div className="ct-psc-next-steps"><strong>Want a more detailed assessment?</strong><p>The Personal Security Clinic has the full 100-question assessment across the same ten security domains, with weighted scoring, assessment history and a personalised action plan.</p><Link href="/pi/dashboard/security/personal">Open the full Personal Security Clinic <ArrowRight size={16}/></Link></div>
            <div className="ct-psc-result-actions"><button type="button" className="ct-psc-next" onClick={reset}>Start a new quick check</button><Link href="/pi/dashboard/security/progress">View progress &amp; history <ArrowRight size={15}/></Link></div>
          </section>}

          <div className="ct-psc-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
        </div>
      </section>
      <style jsx>{`
        .ct-psc-app{min-height:100vh;background:#071923;color:#eaf4f5}.ct-psc-main{margin-left:260px;min-height:100vh}.ct-psc-topbar{height:68px;padding:0 34px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #183541;color:#a9c5cc;font-size:11px;letter-spacing:.08em}.ct-psc-topbar strong{color:#e7f4f4;letter-spacing:0;font-size:13px}.ct-psc-content{max-width:1050px;margin:0 auto;padding:38px 32px 28px}.ct-psc-heading{margin-bottom:22px}.ct-psc-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#7fe0d5;font-size:11px;font-weight:850;letter-spacing:.14em}.ct-psc-heading h1{margin:14px 0 10px;color:#f2f8fb;font-size:clamp(34px,4vw,48px);font-weight:850;line-height:1.12;letter-spacing:-.04em}.ct-psc-heading p,.ct-psc-overview p,.ct-psc-domain-heading p{max-width:790px;color:#b0c7ce;line-height:1.75}.ct-psc-note{display:flex;gap:12px;padding:16px;border:1px solid #6c5d32;border-radius:12px;background:#302a1b;color:#fff0b8;margin-bottom:20px}.ct-psc-note svg{flex:0 0 auto}.ct-psc-note strong{color:#fff5d4}.ct-psc-note p{margin:5px 0 0;color:#f0e4bd;font-size:12px;line-height:1.65}.ct-psc-check-card,.ct-psc-results{padding:23px;border:1px solid #214653;border-radius:17px;background:linear-gradient(145deg,#102b38,#0b202b)}.ct-psc-overview{display:flex;justify-content:space-between;gap:15px;align-items:center}.ct-psc-overview>div:first-child>span,.ct-psc-domain-heading>div:first-child>span,.ct-psc-result-hero>div:first-child>span{color:#80dcd2;font-size:10px;font-weight:850;letter-spacing:.13em}.ct-psc-overview h2{margin:7px 0;color:#edf8f8;font-size:22px}.ct-psc-overview p{margin:0;font-size:13px}.ct-psc-counter{text-align:center;flex:0 0 auto}.ct-psc-counter strong,.ct-psc-counter small{display:block}.ct-psc-counter strong{color:#83ded4;font-size:23px}.ct-psc-counter small{color:#a9c3ca;font-size:10px}.ct-psc-progress-track,.ct-psc-mini-track{height:7px;overflow:hidden;border-radius:20px;background:#203b46}.ct-psc-progress-track{margin:17px 0}.ct-psc-progress-track i,.ct-psc-mini-track i{display:block;height:100%;border-radius:20px;background:linear-gradient(90deg,#42a99e,#83e3d7);transition:width .2s}.ct-psc-domain-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.ct-psc-domain-tabs button{min-width:0;min-height:77px;padding:9px;border:1px solid #294b57;border-radius:10px;background:#0a202b;color:#c4d9de;text-align:left;cursor:pointer}.ct-psc-domain-tabs button.active{border-color:#69d4c9;background:#123b43}.ct-psc-domain-tabs button span,.ct-psc-domain-tabs button strong,.ct-psc-domain-tabs button small{display:block}.ct-psc-domain-tabs button span{color:#7dded3;font-size:9px;font-weight:850}.ct-psc-domain-tabs button strong{margin:5px 0;color:#e5f3f4;font-size:11px;line-height:1.35}.ct-psc-domain-tabs button small{color:#a9c3ca;font-size:10px}.ct-psc-domain-heading{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:22px 0 14px;padding-bottom:14px;border-bottom:1px solid #294b57}.ct-psc-domain-heading h3{margin:5px 0;color:#effafa;font-size:20px}.ct-psc-domain-heading p{margin:0;font-size:12px}.ct-psc-domain-count{color:#83ded4;font-size:21px;font-weight:850}.ct-psc-questions{display:grid;gap:13px;scroll-margin-top:24px}.ct-psc-question{padding:16px;border:1px solid #294b57;border-radius:12px;background:#0a202b}.ct-psc-question-top{display:flex;justify-content:space-between;color:#80ded4}.ct-psc-question-top span{font-size:9px;font-weight:850;letter-spacing:.12em}.ct-psc-question h4{margin:9px 0;color:#effafa;font-size:15px;line-height:1.5}.ct-psc-question>p{margin:0;color:#afc6cd;font-size:12px;line-height:1.6}.ct-psc-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}.ct-psc-options button{padding:11px;border:1px solid #355562;border-radius:9px;background:#102a36;color:#dcebed;text-align:left;cursor:pointer}.ct-psc-options button.selected{border-color:#69d4c9;background:#143f45;box-shadow:inset 0 0 0 1px #69d4c9}.ct-psc-options strong,.ct-psc-options small{display:block}.ct-psc-options strong{display:block;color:#83ded4;font-size:13px;font-weight:850;line-height:1.35}.ct-psc-options small{margin-top:5px;color:#b7cfd4;font-size:10px;line-height:1.45}.ct-psc-options button.selected strong{color:#a0f0e6}.ct-psc-options button:focus-visible{outline:2px solid #83ded4;outline-offset:3px}.ct-psc-recommendation{display:flex;gap:8px;margin-top:12px;padding:10px;border-radius:8px;background:#302a1b;color:#f0e4bd;font-size:11px;line-height:1.55}.ct-psc-recommendation strong{color:#83ded4;font-weight:850}.ct-psc-recommendation svg{flex:0 0 auto;color:#e6c36d}.ct-psc-navigation{display:flex;justify-content:space-between;gap:10px;margin-top:18px}.ct-psc-back,.ct-psc-next{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:43px;padding:0 15px;border-radius:9px;font-size:12px;font-weight:800;cursor:pointer}.ct-psc-back{border:1px solid #355763;background:#102c39;color:#d5e6e9}.ct-psc-back:disabled,.ct-psc-next:disabled{opacity:.4;cursor:not-allowed}.ct-psc-next{border:1px solid #64d3c7;background:linear-gradient(110deg,#69d6c9,#3ba99f);color:#06252b}.ct-psc-view-results{width:100%;margin-top:11px;padding:11px;border:1px solid #477b72;border-radius:9px;background:#102f36;color:#8ce8dc;font-weight:800;cursor:pointer}.ct-psc-results{margin-top:20px;scroll-margin-top:20px}.ct-psc-result-hero{display:flex;justify-content:space-between;gap:20px;padding:19px;border:1px solid #37646a;border-radius:12px;background:#0b242e}.ct-psc-result-hero h2{margin:8px 0;color:#effafa;font-size:23px}.ct-psc-result-hero p{max-width:680px;color:#bfd3d8;font-size:12px;line-height:1.65}.ct-psc-score{min-width:115px;align-self:center;text-align:center}.ct-psc-score strong,.ct-psc-score small{display:block}.ct-psc-score strong{color:#83ded4;font-size:43px}.ct-psc-score small{color:#c1d5da;font-size:10px}.ct-psc-results-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:16px 0}.ct-psc-results-grid article{padding:13px;border:1px solid #294b57;border-radius:10px;background:#0a202b}.ct-psc-results-grid article>div:first-child{display:flex;justify-content:space-between;gap:10px}.ct-psc-results-grid strong{color:#e8f5f6;font-size:12px}.ct-psc-results-grid b{color:#83ded4;font-size:12px}.ct-psc-mini-track{margin:9px 0 6px}.ct-psc-results-grid small{color:#a9c3ca;font-size:10px}.ct-psc-priorities h3{color:#effafa;font-size:17px}.ct-psc-priorities article{margin:9px 0;padding:13px;border:1px solid #294b57;border-radius:10px;background:#0a202b}.ct-psc-priorities article span,.ct-psc-priorities article strong{display:block}.ct-psc-priorities article span{color:#80dcd2;font-size:10px;font-weight:800}.ct-psc-priorities article strong{margin-top:4px;color:#effafa;font-size:13px}.ct-psc-priorities article p,.ct-psc-priorities>p{color:#c1d5da;font-size:12px;line-height:1.6}.ct-psc-next-steps{margin-top:17px;padding:16px;border:1px solid #37646a;border-radius:11px;background:#0b242e}.ct-psc-next-steps>strong{color:#effafa}.ct-psc-next-steps p{color:#bfd3d8;font-size:12px;line-height:1.6}.ct-psc-next-steps a,.ct-psc-result-actions a{display:inline-flex;align-items:center;gap:7px;color:#83e2d8;text-decoration:none;font-size:12px;font-weight:800}.ct-psc-result-actions{display:flex;align-items:center;gap:17px;flex-wrap:wrap;margin-top:15px}.ct-psc-footer-divider{width:100%;height:1px;margin:28px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}.ct-psc-content .cybakong-brand-footer-content{margin:14px 0 0}@media(max-width:900px){.ct-psc-main{margin-left:0}.ct-psc-content{padding:28px 18px}.ct-psc-topbar{padding:0 12px;gap:8px}.ct-psc-topbar span{flex:1;min-width:0;margin-left:92px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11px;letter-spacing:.08em}.ct-psc-topbar strong{flex:0 0 auto}}@media(max-width:650px){.ct-psc-domain-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.ct-psc-options{grid-template-columns:1fr}.ct-psc-check-card,.ct-psc-results{padding:16px}.ct-psc-result-hero{flex-direction:column}.ct-psc-score{text-align:left}.ct-psc-results-grid{grid-template-columns:1fr}}
      `}</style>
    </main>
  );
}
