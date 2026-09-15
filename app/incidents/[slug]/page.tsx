import Link from "next/link";
import { ArrowLeft, CheckCircle2, CircleHelp, TriangleAlert } from "lucide-react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type JsonItem = string | Record<string, string | number>;
type Incident = {
  id: string; slug: string; title: string; summary: string; country: string; category: string;
  severity: string; status: string; date_reported: string | null; incident_date_label: string | null;
  attack_chain: JsonItem[]; timeline: JsonItem[]; warning_signs: JsonItem[]; confirmed_facts: JsonItem[];
  hypotheses: JsonItem[]; lessons: JsonItem[]; response_steps: JsonItem[]; related_tools: JsonItem[]; related_learning: JsonItem[];
};

const strings = (items: JsonItem[]) => items.filter((x): x is string => typeof x === "string");
const objects = (items: JsonItem[]) => items.filter((x): x is Record<string, string | number> => typeof x === "object" && x !== null);
const label = (x: JsonItem) => typeof x === "string" ? x : String(x.label ?? "");

export default async function IncidentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!supabase) notFound();
  const { data } = await supabase.from("incidents").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (!data) notFound();
  const incident = data as Incident;
  const timeline = objects(incident.timeline);
  const warnings = objects(incident.warning_signs);
  const tools = objects(incident.related_tools);
  const learning = objects(incident.related_learning);
  const chain = incident.attack_chain.map(label);
  const incidentDate = incident.incident_date_label || "Date not available";

  return (
    <main>
      <style>{`
        .incident-warning-card{border-left:5px solid #d66a00!important;background:#fffaf0!important}
        .incident-warning-icon{color:#c84b1b!important}.incident-warning-label{color:#8e351d!important}
        .incident-case-action{border-top:1px solid #ead9c5;margin-top:16px;padding-top:14px;color:#6f2b18!important;font-weight:850}
        .incident-emergency-card{background:#080b09!important;color:#f5f3ed!important;border:1px solid #292f2b!important}
        .incident-emergency-card h2,.incident-emergency-card li,.incident-emergency-card strong{color:#f5f3ed!important}
        .incident-emergency-card p{color:#c9d0cc!important}.incident-emergency-card .emergency-title{color:#f4b400!important;font-weight:900}
        .emergency-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:20px 0 24px}
        .emergency-step{border:1px solid rgba(244,180,0,.35);background:#111612;border-radius:12px;padding:14px 12px;text-align:center;color:#f5f3ed!important;font-weight:900;letter-spacing:.04em}
        @media(max-width:700px){.emergency-steps{grid-template-columns:repeat(2,1fr)}}
      `}</style>

      <section className="page-hero">
        <div className="eyebrow">CASE {incident.id.padStart(3,"0")} • {incident.category.toUpperCase()}</div>
        <h1>{incident.title}</h1>
        <p style={{color:"#0b4f71",fontWeight:900,fontSize:"clamp(1.05rem,2.2vw,1.35rem)",lineHeight:1.4}}>{incident.summary}</p>
        <div style={{marginTop:14,color:"#8a5a00",fontSize:".78rem",fontWeight:900}}>{incident.category} • {incident.country} • {incident.severity} severity</div>
        <div style={{marginTop:18,display:"inline-flex",padding:"9px 13px",border:"1px solid var(--line)",borderRadius:999,background:"var(--white)",color:"var(--muted)",fontSize:".78rem",fontWeight:850}}>INCIDENT DATE: {incidentDate.toUpperCase()}</div>
      </section>

      <section className="section" style={{paddingTop:24}}><div className="card" style={{borderTop:"4px solid #f4b400",padding:30}}><div className="eyebrow">CASE STATUS</div><h2 style={{marginTop:10}}>{incident.status} post-incident reconstruction</h2><p style={{maxWidth:820,lineHeight:1.75}}>This public case separates documented or reported facts from technical hypotheses. Personal victim information and raw evidence are not published.</p><p style={{fontSize:".82rem",color:"var(--muted)",fontWeight:750}}>Report date: {incident.date_reported || "Not specified"}</p></div></section>

      <section className="section"><div className="section-intro"><div><div className="eyebrow">THE ATTACK CHAIN</div><h2>From the first trust decision to the financial activity.</h2></div><p>Each step shows where verification could have interrupted the chain.</p></div><div className="grid">{chain.map((step,i)=><div className="card" key={`${step}-${i}`} style={{position:"relative"}}><div className="eyebrow">STEP {String(i+1).padStart(2,"0")}</div><h3>{step}</h3>{i<chain.length-1&&<span aria-hidden="true" style={{position:"absolute",right:18,top:18,color:"#b87a00",fontWeight:900}}>→</span>}</div>)}</div></section>

      {timeline.length>0&&<section className="section"><div className="section-intro"><div><div className="eyebrow">TIMELINE</div><h2>What happened during the incident.</h2></div><p>The timeline separates the reported sequence from later technical interpretation.</p></div><div style={{display:"grid"}}>{timeline.map((x,i)=><article key={i} style={{display:"grid",gridTemplateColumns:"100px 1fr",gap:22,padding:"24px 0",borderTop:"1px solid var(--line)"}}><strong style={{color:"#b87a00",paddingTop:3}}>{String(x.time??"")}</strong><div><h3 style={{margin:"0 0 8px"}}>{String(x.title??"")}</h3><p style={{margin:0,lineHeight:1.7}}>{String(x.description??"")}</p></div></article>)}</div></section>}

      <section className="section"><div className="section-intro"><div><div className="eyebrow">RED FLAGS</div><h2>Signals worth stopping for.</h2></div><p>Recognize the signal, then learn the safer action.</p></div><div className="grid">{warnings.map((x,i)=><article className="card incident-warning-card" key={i}><TriangleAlert size={22} className="incident-warning-icon" style={{marginBottom:12}}/><div className="eyebrow incident-warning-label">WARNING SIGNAL</div><h3 style={{marginTop:8}}>{String(x.signal??"")}</h3><div className="eyebrow incident-warning-label" style={{marginTop:18}}>WHAT TO DO INSTEAD</div><p style={{lineHeight:1.65}}>{String(x.what_to_do??"")}</p><div className="incident-case-action">{String(x.case_action??"")}</div></article>)}</div></section>

      <section className="section"><div className="grid"><div className="card" style={{borderTop:"3px solid #2f8f62"}}><CheckCircle2 size={23} style={{marginBottom:12}}/><div className="eyebrow">WHAT THE VICTIM DID RIGHT</div><h3>He refused to enter the PIN.</h3><p>When a message claimed an unfamiliar transaction had occurred and asked for his banking PIN, he questioned the request instead of supplying the credential.</p></div><div className="card" style={{borderTop:"3px solid #b87a00"}}><CircleHelp size={23} style={{marginBottom:12}}/><div className="eyebrow">WHAT REMAINS UNKNOWN</div><h3>The exact technical mechanism.</h3><p>{strings(incident.hypotheses).join(" ")}</p></div></div></section>

      <section className="section"><div className="section-intro"><div><div className="eyebrow">FACTS / HYPOTHESES</div><h2>Facts first. Hypotheses second.</h2></div><p>Keeping these categories separate is part of the lesson.</p></div><div className="grid"><div className="card"><div className="eyebrow" style={{color:"#2f8f62"}}>DOCUMENTED / REPORTED FACTS</div><ul style={{lineHeight:1.8}}>{strings(incident.confirmed_facts).map(x=><li key={x}>{x}</li>)}</ul></div><div className="card"><div className="eyebrow" style={{color:"#b87a00"}}>TECHNICAL HYPOTHESES</div><ul style={{lineHeight:1.8}}>{strings(incident.hypotheses).map(x=><li key={x}>{x}</li>)}</ul></div></div></section>

      <section className="section"><div className="grid"><div className="card"><div className="eyebrow" style={{color:"#0b4f71"}}>LESSONS FROM THIS CASE</div><ul style={{lineHeight:1.8}}>{strings(incident.lessons).map(x=><li key={x}>{x}</li>)}</ul></div><div className="card"><div className="eyebrow" style={{color:"#8a5a00"}}>WHAT TO DO NOW</div><ol style={{lineHeight:1.8}}>{strings(incident.response_steps).map(x=><li key={x}>{x}</li>)}</ol></div></div></section>

      <section className="section"><div className="grid"><div className="card" style={{borderTop:"4px solid #0b4f71"}}><div className="eyebrow">VERIFY TOOLS</div><h2>Use the right tool for the warning.</h2>{tools.map((x,i)=><div key={i} style={{marginTop:16,paddingTop:16,borderTop:i?"1px solid var(--line)":"0"}}><Link href={String(x.href||"#")} style={{fontWeight:900,color:"#0b4f71"}}>{String(x.label||"")} →</Link><p style={{margin:"6px 0 0",lineHeight:1.55}}>{String(x.reason||"")}</p></div>)}</div><div className="card" style={{borderTop:"4px solid #f4b400"}}><div className="eyebrow">KEEP LEARNING</div><h2>Turn the incident into a security habit.</h2>{learning.map((x,i)=><div key={i} style={{marginTop:16,paddingTop:16,borderTop:i?"1px solid var(--line)":"0"}}><Link href={String(x.href||"/learn")} style={{fontWeight:900,color:"#8a5a00"}}>{String(x.label||"")} →</Link><p style={{margin:"6px 0 0",lineHeight:1.55}}>{String(x.reason||"")}</p></div>)}</div></div></section>

      <section className="section"><div className="card incident-emergency-card" style={{padding:30}}><div className="eyebrow emergency-title">IF THIS HAPPENS TO YOU</div><h2 style={{marginTop:10}}>STOP. SECURE. VERIFY. REPORT.</h2><div className="emergency-steps"><div className="emergency-step">1. STOP</div><div className="emergency-step">2. SECURE</div><div className="emergency-step">3. VERIFY</div><div className="emergency-step">4. REPORT</div></div><ol style={{lineHeight:1.8}}>{strings(incident.response_steps).map(x=><li key={x}>{x}</li>)}</ol></div></section>

      <section className="section" style={{paddingBottom:80}}><Link className="button secondary" href="/incidents"><ArrowLeft size={17}/> Back to Incident Library</Link><div style={{marginTop:24,fontSize:"clamp(1.5rem,4vw,2.8rem)",fontWeight:900,letterSpacing:"-.05em"}}>VERIFY BEFORE YOU TRUST.</div></section>
    </main>
  );
}
