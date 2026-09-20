"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type Inquiry = {
  id: string;
  full_name: string;
  organization: string | null;
  email: string;
  phone: string | null;
  support_type: string;
  amount_or_budget: string | null;
  intended_support: string;
  message: string;
  consent: boolean;
  status: string;
  reviewer_notes: string | null;
  created_at: string;
  archived_at: string | null;
};

const statuses = ["Submitted","Under Review","Contacted","In Discussion","Confirmed","Declined","Closed"];

export default function SponsorInquiryAdmin() {
  const supabase = useMemo(() => createClient(), []);
  const [rows,setRows]=useState<Inquiry[]>([]);
  const [selectedId,setSelectedId]=useState<string|null>(null);
  const [filter,setFilter]=useState("All");
  const [status,setStatus]=useState("Submitted");
  const [notes,setNotes]=useState("");
  const [allowed,setAllowed]=useState<boolean|null>(null);
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [message,setMessage]=useState("");
  const [archiving,setArchiving]=useState(false);

  async function load(){
    setLoading(true);
    const {data:{user}}=await supabase.auth.getUser();
    if(!user){setAllowed(false);setLoading(false);return;}
    const {data:isRoot,error:rootError}=await supabase.rpc("is_root_admin");
    if(rootError||isRoot!==true){setAllowed(false);setLoading(false);return;}
    const {data,error}=await supabase.from("sponsor_inquiries").select("*").is("archived_at", null).order("created_at",{ascending:false});
    if(error){setMessage(error.message);setLoading(false);return;}
    const items=(data||[]) as Inquiry[];
    setRows(items);setAllowed(true);
    if(!selectedId&&items[0])setSelectedId(items[0].id);
    setLoading(false);
  }

  useEffect(()=>{void load();},[supabase]);
  const selected=rows.find(x=>x.id===selectedId)||null;
  useEffect(()=>{if(selected){setStatus(selected.status);setNotes(selected.reviewer_notes||"");}},[selected]);
  const filtered=filter==="All"?rows:rows.filter(x=>x.status===filter);

  async function archiveSelected(){
    if(!selected)return;
    const confirmed=window.confirm("Archive this sponsor enquiry? It will leave the active queue but remain stored for record-keeping.");
    if(!confirmed)return;
    setArchiving(true);setMessage("");
    const {error}=await supabase.from("sponsor_inquiries").update({archived_at:new Date().toISOString()}).eq("id",selected.id);
    setArchiving(false);
    if(error){setMessage("Could not archive the sponsor enquiry.");return;}
    setSelectedId(null);setMessage("Sponsor enquiry archived.");await load();
  }

  async function save(){
    if(!selected)return;
    setSaving(true);setMessage("");
    const {error}=await supabase.from("sponsor_inquiries").update({status,reviewer_notes:notes.trim()||null}).eq("id",selected.id);
    setSaving(false);
    if(error){setMessage(error.message);return;}
    setMessage("Sponsor enquiry review saved.");
    await load();
  }

  if(loading)return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading sponsor enquiries…</div></section></main>;
  if(allowed===false)return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>SPONSOR SUPPORT</span><h1>Access restricted</h1><p>These enquiries contain private contact and support information and are available only to Root Admin.</p><Link className="button primary" href="/admin">Back to Root Admin</Link></div></section></main>;

  return <main className="admin-statistics-page"><section className="admin-statistics-shell">
    <header className="admin-statistics-hero"><div className="admin-eyebrow">MISSION SUPPORT</div><h1>Sponsor Inquiry Review</h1><p>Review people and organizations who want to support the VERIFY BEFORE YOU TRUST mission.</p></header>
    <div className="team-review-toolbar"><div><span>FILTER</span><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></div><button type="button" onClick={()=>void load()} className="admin-refresh-button">Refresh enquiries</button></div>
    {message&&<div className="sponsor-review-message" role="status">{message}</div>}
    <div className="team-review-layout">
      <section className="admin-stat-section"><div className="admin-section-heading"><span>01 — QUEUE</span><h2>{filtered.length} Enquir{filtered.length===1?"y":"ies"}</h2></div>
        <div className="team-application-list">{filtered.map(item=><button key={item.id} type="button" onClick={()=>setSelectedId(item.id)} className="admin-overview-card team-application-item" style={{textAlign:"left",border:item.id===selectedId?"2px solid #d9aa20":undefined}}><span>{item.status}</span><strong>{item.full_name}</strong><small>{item.organization||item.support_type}</small><small>{item.support_type}</small></button>)}</div>
        {!filtered.length&&<div className="admin-overview-card"><strong>No sponsor enquiries found.</strong><small>New enquiries will appear here.</small></div>}
      </section>
      <section className="admin-stat-section"><div className="admin-section-heading"><span>02 — ENQUIRY DETAIL</span><h2>{selected?.full_name||"Select an enquiry"}</h2></div>
        {selected&&<><article className="admin-overview-card team-applicant-detail">
          <div><strong>Email</strong><a href={`mailto:${selected.email}`}>{selected.email}</a></div>
          {selected.organization&&<div><strong>Organization</strong><p>{selected.organization}</p></div>}
          {selected.phone&&<div><strong>Phone</strong><p>{selected.phone}</p></div>}
          <div><strong>Support type</strong><p>{selected.support_type}</p></div>
          {selected.amount_or_budget&&<div><strong>Amount / budget</strong><p>{selected.amount_or_budget}</p></div>}
          <div><strong>Intended support</strong><p>{selected.intended_support}</p></div>
          <div><strong>Message</strong><p>{selected.message}</p></div>
          <div><strong>Submitted</strong><p>{new Date(selected.created_at).toLocaleString("en-NG")}</p></div>
        </article>
        <div className="admin-overview-card team-review-controls"><label>Status<select value={status} onChange={e=>setStatus(e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label><label>Internal reviewer notes<textarea rows={7} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Record follow-up, conversations, decisions or next steps." /></label><div className="review-action-row">
<button type="button" onClick={()=>void save()} disabled={saving||archiving} className="admin-refresh-button">{saving?"Saving…":"Save Sponsor Review"}</button>
<button type="button" onClick={()=>void archiveSelected()} disabled={saving||archiving} className="admin-archive-button">{archiving?"Archiving…":"Archive Enquiry"}</button>
</div></div></>}
      </section>
    </div>
    <footer className="admin-statistics-footer"><Link href="/admin">Root Admin Dashboard</Link><Link href="/sponsor">Public Sponsor Page</Link><Link href="/admin/team-applications">Team Applications</Link></footer>
    <style jsx>{`
      .team-review-toolbar{display:flex;justify-content:space-between;align-items:end;gap:1rem;margin:1rem 0 1.5rem;flex-wrap:wrap}.team-review-toolbar>div{display:grid;gap:.35rem}.team-review-toolbar span{font-size:.72rem;font-weight:900;letter-spacing:.08em}.team-review-toolbar select{min-width:220px;padding:10px;border:1px solid #cbc5b9;border-radius:10px;background:#fffdf8;color:#27241f;font:inherit}.team-review-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1.25rem;align-items:start}.team-review-layout>section{min-width:0}.team-application-list{display:grid;gap:.7rem}.team-application-item{width:100%;color:#f5f3ed!important}.team-application-item span{color:#d9aa20!important;font-weight:800}.team-application-item strong{display:block;color:#f5f3ed!important;margin-top:.35rem}.team-application-item small{display:block;color:#c9d0cc!important;margin-top:.35rem}.team-applicant-detail{display:grid;gap:.9rem;overflow-wrap:anywhere;color:#f5f3ed!important}.team-applicant-detail strong{display:block;color:#d9aa20!important;font-size:1rem;margin-bottom:.2rem}.team-applicant-detail p,.team-applicant-detail a{color:#f5f3ed!important;white-space:pre-wrap;line-height:1.65;margin:0;overflow-wrap:anywhere}.team-review-controls{margin-top:1rem;color:#f5f3ed!important}.team-review-controls label{display:grid;gap:.4rem;margin-top:1rem;font-weight:800}.team-review-controls label:first-child{margin-top:0}.team-review-controls select,.team-review-controls textarea{width:100%;box-sizing:border-box;font:inherit;border:1px solid #cbc5b9;border-radius:10px;padding:11px;background:#fffdf8;color:#27241f}.team-review-controls textarea{resize:vertical}.sponsor-review-message{margin:0 0 1.25rem;padding:18px 20px;border:1px solid rgba(244,180,0,.42);border-radius:14px;background:#121d2d;color:#f5f3ed!important;font-weight:800;line-height:1.5;box-shadow:0 8px 24px rgba(0,0,0,.12)}
      .team-review-controls button{width:100%;margin-top:1rem}
      .review-action-row{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin-top:1rem}
      .review-action-row .admin-refresh-button{margin-top:0}
      .admin-archive-button{appearance:none;border:1px solid #7b2f36;border-radius:10px;padding:11px;background:#17202d;color:#f5f3ed;font:inherit;font-weight:900;cursor:pointer}
      .admin-archive-button:disabled{opacity:.55;cursor:not-allowed}
      @media(max-width:600px){.review-action-row{grid-template-columns:1fr}}@media(max-width:800px){.team-review-layout{grid-template-columns:1fr}.team-review-toolbar select{min-width:180px}}
    `}</style>
  </section></main>;
}
