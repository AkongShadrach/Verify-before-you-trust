import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type JsonItem = string | Record<string, any>;
type Incident = {
  id: string; slug: string; title: string; summary: string; subtitle: string | null; country: string; category: string;
  severity: string; status: string; date_reported: string | null; incident_date_label: string | null; case_intro: string | null;
  attack_chain: JsonItem[]; attack_chain_intro: string | null; timeline: JsonItem[]; timeline_intro: string | null;
  warning_signs: JsonItem[]; red_flags_intro: string | null; confirmed_facts: JsonItem[]; hypotheses: JsonItem[];
  lessons: JsonItem[]; response_steps: JsonItem[]; victim_actions: JsonItem[]; unknowns: JsonItem[];
  closing_title: string | null; closing_message: string | null; source_notes: JsonItem[]; emergency_steps: JsonItem[];
  related_tools: JsonItem[]; related_learning: JsonItem[];
};

const strings = (items: JsonItem[] = []) => items.filter((x): x is string => typeof x === "string");
const objects = (items: JsonItem[] = []) => items.filter((x): x is Record<string, any> => typeof x === "object" && x !== null);
const label = (x: JsonItem) => typeof x === "string" ? x : String(x.label ?? "");

export default async function IncidentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!supabase) notFound();
  const { data } = await supabase.from("incidents").select("*").eq("slug", slug).eq("published", true).is("archived_at", null).maybeSingle();
  if (!data) notFound();
  const incident = data as Incident;
  const timeline = objects(incident.timeline);
  const warnings = objects(incident.warning_signs);
  const tools = objects(incident.related_tools);
  const learning = objects(incident.related_learning);
  const victims = objects(incident.victim_actions);
  const unknowns = objects(incident.unknowns);
  const emergency = typeof incident.emergency_steps === "object" && !Array.isArray(incident.emergency_steps) ? incident.emergency_steps as Record<string, any> : {};
  const chain = incident.attack_chain.map(label);
  const incidentDate = incident.incident_date_label || "Date not available";
  const emergencyLabels = ["stop", "secure", "verify", "report"];

  return (
    <main>
      <style>{`
        .incident-warning-card{border-left:5px solid #d66a00!important;background:#fffaf0!important}
        .incident-warning-icon{color:#c84b1b!important}.incident-warning-label{color:#8e351d!important}
        .incident-case-action{border-top:1px solid #ead9c5;margin-top:16px;padding-top:14px;color:#6f2b18!important;font-weight:850}
        .incident-evidence-card{background:#080b09!important;color:#f5f3ed!important;border:1px solid #292f2b!important;border-top:4px solid #f4b400!important;opacity:1!important}
        .incident-evidence-card h2,.incident-evidence-card h3,.incident-evidence-card li,.incident-evidence-card strong{color:#f5f3ed!important;opacity:1!important}
        .incident-evidence-card p{color:#f0f3f1!important;opacity:1!important}
        .incident-evidence-card .evidence-title{color:#f4b400!important;font-weight:900;opacity:1!important}
        .evidence-intro{max-width:850px;color:#f0f3f1!important;line-height:1.75}
        .evidence-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:24px}
        .evidence-panel{background:#111612!important;border:1px solid #4b554f;border-radius:14px;padding:22px;color:#f5f3ed!important;opacity:1!important}
        .evidence-panel .evidence-label{color:#f4b400!important;font-size:.72rem;font-weight:900;letter-spacing:.12em;opacity:1!important}
        .evidence-panel p,.evidence-panel li{color:#f0f3f1!important;line-height:1.7;opacity:1!important}
        .evidence-panel ul{margin:12px 0 0;padding-left:22px}
        .evidence-empty{color:#cbd2ce!important;font-style:italic;line-height:1.7}
        .incident-emergency-card{background:#080b09!important;color:#f5f3ed!important;border:1px solid #292f2b!important;opacity:1!important}
        .incident-emergency-card h2,.incident-emergency-card li,.incident-emergency-card strong{color:#f5f3ed!important;opacity:1!important}
        .incident-emergency-card p{color:#f0f3f1!important;opacity:1!important}
        .incident-emergency-card .emergency-title{color:#f4b400!important;font-weight:900;opacity:1!important}
        .incident-emergency-card .card{background:#111612!important;color:#f5f3ed!important;opacity:1!important}
        .incident-emergency-card .card p{color:#f0f3f1!important;opacity:1!important}
        .incident-emergency-card .card div{color:#f4b400!important;opacity:1!important}
        .emergency-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:20px 0 24px}
        .emergency-step{border:1px solid rgba(244,180,0,.35);background:#111612;border-radius:12px;padding:14px 12px;text-align:center;color:#f5f3ed!important;font-weight:900;letter-spacing:.04em;opacity:1!important}
        .incident-closing-card{background:#080b09!important;color:#f5f3ed!important;border:1px solid #292f2b!important;opacity:1!important}
        .incident-closing-card h2{color:#f5f3ed!important;opacity:1!important}
        .incident-closing-card p{color:#f0f3f1!important;opacity:1!important}
        .incident-closing-card .eyebrow{color:#f4b400!important;opacity:1!important}
        @media(max-width:700px){.emergency-steps{grid-template-columns:repeat(2,1fr)}.evidence-grid{grid-template-columns:1fr}}
      `}</style>

      <section className="page-hero">
        <div className="eyebrow">CASE {incident.id.padStart(3,"0")} • {incident.category.toUpperCase()}</div>
        <h1>{incident.title}</h1>
        <p style={{color:"#0b4f71",fontWeight:900,fontSize:"clamp(1.05rem,2.2vw,1.35rem)",lineHeight:1.4}}>{incident.subtitle || incident.summary}</p>
        <div style={{marginTop:14,color:"#8a5a00",fontSize:".78rem",fontWeight:900}}>{incident.category} • {incident.country} • {incident.severity} severity</div>
        <div style={{marginTop:18,display:"inline-flex",padding:"9px 13px",border:"1px solid var(--line)",borderRadius:999,background:"var(--white)",color:"var(--muted)",fontSize:".78rem",fontWeight:850}}>INCIDENT DATE: {incidentDate.toUpperCase()}</div>
      </section>

      <section className="section" style={{paddingTop:24}}><div className="card" style={{borderTop:"4px solid #f4b400",padding:30}}><div className="eyebrow">CASE STATUS</div><h2 style={{marginTop:10}}>{incident.status}</h2><p style={{maxWidth:820,lineHeight:1.75}}>{incident.case_intro || incident.summary}</p><p style={{fontSize:".82rem",color:"var(--muted)",fontWeight:750}}>Report date: {incident.date_reported || "Not specified"}</p></div></section>

      {chain.length > 0 && <section className="section"><div className="section-intro"><div><div className="eyebrow">THE ATTACK CHAIN</div><h2>From the first trust decision to the outcome.</h2></div><p>{incident.attack_chain_intro || "Each step shows where verification could have interrupted the chain."}</p></div><div className="grid">{chain.map((step,i)=><div className="card" key={`${step}-${i}`} style={{position:"relative"}}><div className="eyebrow">STEP {String(i+1).padStart(2,"0")}</div><h3>{step}</h3>{i<chain.length-1&&<span aria-hidden="true" style={{position:"absolute",right:18,top:18,color:"#b87a00",fontWeight:900}}>→</span>}</div>)}</div></section>}

      {timeline.length>0&&<section className="section"><div className="section-intro"><div><div className="eyebrow">TIMELINE</div><h2>What happened during the incident.</h2></div><p>{incident.timeline_intro || "The timeline separates the reported sequence from later technical interpretation."}</p></div><div style={{display:"grid"}}>{timeline.map((x,i)=><article key={i} style={{display:"grid",gridTemplateColumns:"100px 1fr",gap:22,padding:"24px 0",borderTop:"1px solid var(--line)"}}><strong style={{color:"#b87a00",paddingTop:3}}>{String(x.time??"")}</strong><div><h3 style={{margin:"0 0 8px"}}>{String(x.title??"")}</h3><p style={{margin:0,lineHeight:1.7}}>{String(x.description??"")}</p></div></article>)}</div></section>}

      {warnings.length>0&&<section className="section"><div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Signals worth stopping for.</h2></div><p>{incident.red_flags_intro || "Recognize the signal, then learn the safer action."}</p></div><div className="grid">{warnings.map((x,i)=><article className="card incident-warning-card" key={i}><TriangleAlert size={22} className="incident-warning-icon" style={{marginBottom:12}}/><div className="eyebrow incident-warning-label">WARNING SIGNAL</div><h3 style={{marginTop:8}}>{String(x.signal??"")}</h3><div className="eyebrow incident-warning-label" style={{marginTop:18}}>WHAT TO DO INSTEAD</div><p style={{lineHeight:1.65}}>{String(x.what_to_do??"")}</p>{x.case_action&&<div className="incident-case-action">{String(x.case_action)}</div>}</article>)}</div></section>}

      {(victims.length>0 || unknowns.length>0) && <section className="section"><div className="grid">{victims.length>0&&<div className="card" style={{borderTop:"3px solid #2f8f62"}}><CheckCircle2 size={23} style={{marginBottom:12}}/><div className="eyebrow">WHAT THE VICTIM DID RIGHT</div>{victims.map((x,i)=><div key={i}><h3>{String(x.title??"")}</h3><p>{String(x.description??"")}</p></div>)}</div>}{unknowns.length>0&&<div className="card" style={{borderTop:"3px solid #b87a00"}}><CircleHelp size={23} style={{marginBottom:12}}/><div className="eyebrow">WHAT REMAINS UNKNOWN</div>{unknowns.map((x,i)=><div key={i}><h3>{String(x.title??"")}</h3><p>{String(x.description??"")}</p></div>)}</div>}</div></section>}

      <section className="section"><div className="card incident-evidence-card" style={{padding:30}}><div className="eyebrow evidence-title">READ INCIDENTS DIFFERENTLY</div><h2 style={{marginTop:10}}>Facts first. Hypotheses second.</h2><p className="evidence-intro">A good incident report tells you what is confirmed, what was reported, what is technically suspected and what remains unknown. We keep those categories separate so readers can learn from real events without turning assumptions into facts.</p><div className="evidence-grid">
        <div className="evidence-panel"><div className="evidence-label">CONFIRMED</div><p>These are facts directly documented in the source material or otherwise established for this case.</p>{strings(incident.confirmed_facts).length>0?<ul>{strings(incident.confirmed_facts).map((x,i)=><li key={i}>{x}</li>)}</ul>:<p className="evidence-empty">No confirmed facts are published here beyond the case description.</p>}</div>
        <div className="evidence-panel"><div className="evidence-label">REPORTED</div><p>This is what the available report says happened. It is presented as reported information rather than expanded into details the source did not establish.</p><p>{incident.case_intro || incident.summary}</p></div>
        <div className="evidence-panel"><div className="evidence-label">HYPOTHESIS</div><p>Technical explanations belong here only when they are actually supported or explicitly identified as possibilities.</p>{strings(incident.hypotheses).length>0?<ul>{strings(incident.hypotheses).map((x,i)=><li key={i}>{x}</li>)}</ul>:<p className="evidence-empty">No additional technical hypothesis is being asserted for this case.</p>}</div>
        <div className="evidence-panel"><div className="evidence-label">UNKNOWN</div><p>These are important details that the available reporting does not establish. We do not fill the gaps by guessing.</p>{strings(incident.unknowns).length>0?<ul>{strings(incident.unknowns).map((x,i)=><li key={i}>{x}</li>)}</ul>:<p className="evidence-empty">The available public material does not establish additional details in this category.</p>}</div>
      </div></div></section>

      {(incident.lessons.length>0 || incident.response_steps.length>0) && <section className="section"><div className="grid">{incident.lessons.length>0&&<div className="card"><div className="eyebrow" style={{color:"#0b4f71"}}>LESSONS FROM THIS CASE</div><ul style={{lineHeight:1.8}}>{strings(incident.lessons).map(x=><li key={x}>{x}</li>)}</ul></div>}{incident.response_steps.length>0&&<div className="card"><div className="eyebrow" style={{color:"#8a5a00"}}>WHAT TO DO NOW</div><ol style={{lineHeight:1.8}}>{strings(incident.response_steps).map(x=><li key={x}>{x}</li>)}</ol></div>}</div></section>}

      {(tools.length>0 || learning.length>0) && <section className="section"><div className="grid">{tools.length>0&&<div className="card" style={{borderTop:"4px solid #0b4f71"}}><div className="eyebrow">VERIFY TOOLS</div><h2>Use the right tool for the warning.</h2>{tools.map((x,i)=><div key={i} style={{marginTop:16,paddingTop:16,borderTop:i?"1px solid var(--line)":"0"}}><Link href={String(x.href||"#")} style={{fontWeight:900,color:"#0b4f71"}}>{String(x.label||"")} →</Link><p style={{margin:"6px 0 0",lineHeight:1.55}}>{String(x.reason||"")}</p></div>)}</div>}{learning.length>0&&<div className="card" style={{borderTop:"4px solid #f4b400"}}><div className="eyebrow">KEEP LEARNING</div><h2>Turn the incident into a security habit.</h2>{learning.map((x,i)=><div key={i} style={{marginTop:16,paddingTop:16,borderTop:i?"1px solid var(--line)":"0"}}><Link href={String(x.href||"/learn")} style={{fontWeight:900,color:"#8a5a00"}}>{String(x.label||"")} →</Link><p style={{margin:"6px 0 0",lineHeight:1.55}}>{String(x.reason||"")}</p></div>)}</div>}</div></section>}

      <section className="section"><div className="card incident-emergency-card" style={{padding:30}}><div className="eyebrow emergency-title">IF THIS HAPPENS TO YOU</div><h2 style={{marginTop:10}}>STOP. SECURE. VERIFY. REPORT.</h2><div className="emergency-steps">{emergencyLabels.map((key,i)=><div className="emergency-step" key={key}>{i+1}. {key.toUpperCase()}</div>)}</div><div className="grid" style={{marginTop:10}}>{emergencyLabels.map((key,i)=>emergency[key]&&<div className="card" key={key} style={{background:"#111612",border:"1px solid rgba(244,180,0,.25)",color:"#f5f3ed"}}><div style={{color:"#f4b400",fontWeight:900,letterSpacing:".05em",fontSize:".75rem"}}>{i+1}. {key.toUpperCase()}</div><p style={{color:"#f0f3f1",lineHeight:1.7,marginBottom:0}}> {String(emergency[key])}</p></div>)}</div></div></section>

      {incident.closing_title && <section className="section"><div className="card incident-closing-card" style={{padding:30}}><div className="eyebrow">VERIFY BEFORE YOU TRUST</div><h2 style={{marginTop:10}}>{incident.closing_title}</h2><p style={{lineHeight:1.75}}>{incident.closing_message}</p></div></section>}

      {strings(incident.source_notes).length>0 && <section className="section"><div style={{fontSize:".82rem",color:"var(--muted)"}}>{strings(incident.source_notes).map((x,i)=><p key={i}>{x}</p>)}</div></section>}

      <section className="section" style={{paddingBottom:80}}><Link className="button secondary" href="/incidents"><ArrowLeft size={17}/> Back to Incident Library</Link><div style={{marginTop:24,fontSize:"clamp(1.5rem,4vw,2.8rem)",fontWeight:900,letterSpacing:"-.05em"}}>VERIFY BEFORE YOU TRUST.</div></section>
    </main>
  );
}
