"use client";

import { useEffect, useMemo, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, ShieldCheck, Sparkles } from "lucide-react";

type Scenario = { id:string; slug:string; title:string; category:string; securityArea:string; region:string|null; difficulty:string; scenarioText:string; choices:string[]; explanation:string; learningObjective:string; warningSigns:string[]; skills:string[] };
type Attempt = { id:string; status:string };
type ApiResult = { scenarios?:Scenario[]; attempts?:{scenario_id:string;status:string}[]; entitlement?:{isPremium:boolean}; usage?:{scenariosUsed:number;freeScenarioLimit:number}; error?:string; code?:string; attemptId?:string; correct?:boolean; explanation?:string; learningObjective?:string; warningSigns?:string[]; alreadyAnswered?:boolean; };

export default function PublicSimulationLab() {
  const [scenarios,setScenarios]=useState<Scenario[]>([]);
  const [completed,setCompleted]=useState<string[]>([]);
  const [premium,setPremium]=useState(false);
  const [used,setUsed]=useState(0);
  const [limit,setLimit]=useState(2);
  const [loading,setLoading]=useState(true);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [active,setActive]=useState<Scenario|null>(null);
  const [attemptId,setAttemptId]=useState("");
  const [selected,setSelected]=useState<number|null>(null);
  const [answer,setAnswer]=useState<ApiResult|null>(null);
  const [premiumOpen,setPremiumOpen]=useState(false);
  const [finished,setFinished]=useState(false);
  const [category,setCategory]=useState("All");

  async function load() {
    setLoading(true); setError("");
    try {
      const response=await fetch("/api/cybakong/simulations",{credentials:"same-origin",cache:"no-store"});
      const data:ApiResult=await response.json().catch(()=>({}));
      if(!response.ok) throw new Error(data.error||"The Simulation Lab could not be loaded.");
      setScenarios(data.scenarios||[]);
      setCompleted((data.attempts||[]).filter(a=>a.status==="completed").map(a=>a.scenario_id));
      setPremium(data.entitlement?.isPremium===true);
      setUsed(data.usage?.scenariosUsed||0); setLimit(data.usage?.freeScenarioLimit||2);
    } catch(e) { setError(e instanceof Error?e.message:"The Simulation Lab could not be loaded."); }
    finally { setLoading(false); }
  }
  useEffect(()=>{void load();},[]);
  const categories=useMemo(()=>["All",...Array.from(new Set(scenarios.map(s=>s.category)))],[scenarios]);
  const visible=useMemo(()=>category==="All"?scenarios:scenarios.filter(s=>s.category===category),[scenarios,category]);

  async function start(scenario:Scenario) {
    setBusy(true);setError("");setAnswer(null);setSelected(null);setFinished(false);
    try {
      const response=await fetch("/api/cybakong/simulations",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"start",scenarioId:scenario.id})});
      const data:ApiResult=await response.json().catch(()=>({}));
      if(response.status===402&&data.code==="PREMIUM_REQUIRED"){setPremiumOpen(true);return;}
      if(!response.ok||!data.attemptId)throw new Error(data.error||"This simulation could not be started.");
      setActive(scenario);setAttemptId(data.attemptId);
    } catch(e){setError(e instanceof Error?e.message:"This simulation could not be started.");}
    finally{setBusy(false);}
  }
  async function submitAnswer() {
    if(!active||!attemptId||selected===null)return;
    setBusy(true);setError("");
    try {
      const response=await fetch("/api/cybakong/simulations",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"answer",attemptId,choiceIndex:selected})});
      const data:ApiResult=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||"Your answer could not be saved.");
      setAnswer(data);
    } catch(e){setError(e instanceof Error?e.message:"Your answer could not be saved.");}
    finally{setBusy(false);}
  }
  async function complete() {
    if(!attemptId)return;setBusy(true);setError("");
    try {
      const response=await fetch("/api/cybakong/simulations",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"complete",attemptId})});
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||"The simulation could not be completed.");
      setFinished(true);await load();
    } catch(e){setError(e instanceof Error?e.message:"The simulation could not be completed.");}
    finally{setBusy(false);}
  }

  return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area">
    <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Simulation Lab</strong></div><span className="ct-sim-topbar-tag"><ShieldCheck size={15}/> CYBAKONG PRACTICE</span></header>
    <div className="ct-dashboard-content public-sim-content">
      {active ? <section className="public-sim-session">
        <button className="public-sim-back" onClick={()=>{setActive(null);setAttemptId("");setAnswer(null);setSelected(null);setFinished(false);}}><ArrowLeft size={16}/> Back to simulations</button>
        <span className="public-sim-eyebrow">INTERACTIVE SCENARIO · {active.difficulty||"PRACTICE"}</span><h1>{active.title}</h1><p className="public-sim-lead">{active.scenarioText}</p>
        {!answer&&!finished&&<><h2>What would you do?</h2><div className="public-sim-choices">{active.choices.map((choice,index)=><button key={index} className={selected===index?"selected":""} onClick={()=>setSelected(index)}><span>{String.fromCharCode(65+index)}</span>{choice}</button>)}</div><button className="public-sim-primary" disabled={busy||selected===null} onClick={()=>void submitAnswer()}>{busy?<Loader2 className="spin"/>:"Submit decision"} <ArrowRight size={17}/></button></>}
        {answer&&!finished&&<div className="public-sim-feedback"><div className="public-sim-feedback-title"><CheckCircle2 size={20}/> Decision recorded</div><p>{answer.explanation||active.explanation}</p><strong>What to learn</strong><p>{answer.learningObjective||active.learningObjective}</p>{(answer.warningSigns||active.warningSigns||[]).length>0&&<><strong>Warning signs</strong><ul>{(answer.warningSigns||active.warningSigns).map((item,i)=><li key={i}>{item}</li>)}</ul></>}<button className="public-sim-primary" disabled={busy} onClick={()=>void complete()}>{busy?<Loader2 className="spin"/>:"Complete simulation"} <ArrowRight size={17}/></button></div>}
        {finished&&<div className="public-sim-feedback"><div className="public-sim-feedback-title"><CheckCircle2 size={20}/> Simulation completed</div><p>Your attempt has been saved to your public CybaKong progress.</p><button className="public-sim-primary" onClick={()=>{setActive(null);setAttemptId("");setAnswer(null);setSelected(null);setFinished(false);}}>Return to Simulation Lab <ArrowRight size={17}/></button></div>}
      </section>:<>
        <section className="public-sim-hero"><div><span className="public-sim-eyebrow"><Sparkles size={14}/> PRACTISE BEFORE IT HAPPENS</span><h1>CybaKong <span>Simulation Lab</span></h1><p>Make decisions in realistic situations inspired by the scams, account attacks and digital risks people face every day. Learn from each path before you meet the real thing.</p></div><div className="public-sim-stat"><strong>{scenarios.length}</strong><span>AVAILABLE SCENARIOS</span><small>{premium?"Premium access active":Math.max(0,limit-used)+" free scenario uses remaining"}</small></div></section>
        {error&&<div className="public-sim-error" role="alert">{error}</div>}
        <div className="public-sim-categories">{categories.map(item=><button key={item} className={category===item?"selected":""} onClick={()=>setCategory(item)}>{item}</button>)}</div>
        {loading?<div className="public-sim-loading"><Loader2 className="spin"/> Loading available simulations…</div>:<div className="public-sim-grid">{visible.map(s=><article className="public-sim-card" key={s.id}><div className="public-sim-card-meta"><span>{s.category}</span><span>{s.difficulty||"Practice"}</span></div><h2>{s.title}</h2><p>{s.scenarioText}</p><div className="public-sim-card-foot"><span>{completed.includes(s.id)?"Completed before":"Not completed"}</span><button disabled={busy} onClick={()=>void start(s)}>{busy?<Loader2 className="spin"/>:"Start simulation"} <ArrowRight size={15}/></button></div></article>)}</div>}
      </>}
    </div>
  </section>
  <PublicPremiumGate open={premiumOpen} onClose={()=>setPremiumOpen(false)} returnTo="/cybakong/simulations" message="Your two free Simulation Lab scenarios have been used. Upgrade to CybaKong Premium to continue practising and keep your saved progress."/>
  <style jsx>{`
    .public-sim-content{max-width:1180px;margin:auto;padding-bottom:4rem}.public-sim-hero{display:grid;grid-template-columns:minmax(0,1fr) 190px;gap:24px;align-items:center;padding:clamp(22px,4vw,42px);border:1px solid rgba(83,198,189,.28);border-radius:22px;background:radial-gradient(circle at 85% 10%,rgba(83,198,189,.18),transparent 22rem),linear-gradient(135deg,#09283a,#0c4352)}.public-sim-eyebrow{display:inline-flex;align-items:center;gap:7px;color:#77ddd2;font-size:10px;font-weight:900;letter-spacing:.13em}.public-sim-hero h1,.public-sim-session h1{color:#f2fafb;font-size:clamp(30px,5vw,48px);line-height:1.1;margin:14px 0}.public-sim-hero h1 span{color:#79ded3}.public-sim-hero p,.public-sim-lead{max-width:760px;color:#bdd3db;font-size:14px;line-height:1.8}.public-sim-stat{display:grid;gap:6px;padding:18px;border:1px solid #32636c;border-radius:15px;background:#0b2a38;text-align:center}.public-sim-stat strong{color:#7de1d6;font-size:42px}.public-sim-stat span{color:#d5eeee;font-size:10px;font-weight:900;letter-spacing:.1em}.public-sim-stat small{color:#9fbcc4;font-size:10px}.public-sim-categories{display:flex;gap:8px;overflow:auto;padding:22px 0 14px}.public-sim-categories button{flex:0 0 auto;padding:9px 13px;border:1px solid #2b5260;border-radius:30px;background:#0b2936;color:#bad0d7;font-size:11px;font-weight:750}.public-sim-categories button.selected{border-color:#68d8cd;background:#12424d;color:#8ce8de}.public-sim-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.public-sim-card,.public-sim-session{padding:20px;border:1px solid #28505c;border-radius:16px;background:linear-gradient(145deg,#102f40,#0a2533)}.public-sim-card-meta{display:flex;justify-content:space-between;gap:10px;color:#7dded3;font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.08em}.public-sim-card h2{margin:13px 0 8px;color:#f0f8f9;font-size:18px}.public-sim-card>p{min-height:72px;color:#b1c7cf;font-size:12px;line-height:1.7}.public-sim-card-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:14px;border-top:1px solid #254955;color:#a6c1c9;font-size:10px}.public-sim-card-foot button,.public-sim-primary{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:11px 14px;border:0;border-radius:10px;background:#5bd1c4;color:#082b33;font-size:11px;font-weight:900}.public-sim-card-foot button:disabled,.public-sim-primary:disabled{opacity:.5}.public-sim-session{max-width:900px;margin:0 auto;padding:clamp(20px,4vw,36px)}.public-sim-back{display:inline-flex;gap:7px;align-items:center;border:0;background:none;color:#83dcd4;font-weight:800}.public-sim-session h2{margin:25px 0 12px;color:#f1f8fa;font-size:18px}.public-sim-choices{display:grid;gap:10px}.public-sim-choices button{display:flex;align-items:flex-start;gap:12px;padding:15px;border:1px solid #2b5260;border-radius:12px;background:#0b2936;color:#e1eff1;text-align:left;line-height:1.6}.public-sim-choices button.selected{border-color:#68d8cd;background:#12424d}.public-sim-choices button span{display:grid;place-items:center;flex:0 0 25px;height:25px;border-radius:8px;background:#1c4854;color:#8ce8de;font-weight:900}.public-sim-primary{margin-top:20px;min-height:44px}.public-sim-feedback{margin-top:22px;padding:20px;border:1px solid #2d626b;border-radius:14px;background:#0b303d;color:#c4d9de;font-size:13px;line-height:1.7}.public-sim-feedback-title{display:flex;gap:9px;align-items:center;color:#8de7d9;font-size:16px;font-weight:900}.public-sim-feedback strong{color:#eaf5f6}.public-sim-error{margin:16px 0;padding:12px;border:1px solid #814d53;border-radius:10px;background:#401f29;color:#ffc5c8;font-size:12px}.public-sim-loading{display:flex;align-items:center;gap:10px;padding:35px;color:#b9d2d8}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}@media(max-width:700px){.public-sim-hero{grid-template-columns:1fr}.public-sim-grid{grid-template-columns:1fr}.public-sim-card>p{min-height:0}.public-sim-card-foot{align-items:flex-start;flex-direction:column}.public-sim-card-foot button{width:100%}}
  `}</style>
</main>;
}
