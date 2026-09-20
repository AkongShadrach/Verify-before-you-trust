"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type Submission = {
  id: string; submitted_at: string; status: string;
  reporter_name: string | null; reporter_email: string | null; reporter_phone: string | null;
  incident_date: string | null; country: string | null; state_region: string | null; category: string;
  amount_involved: number | null; amount_currency: string | null; what_happened: string;
  warning_signs: string | null; what_happened_after: string | null; actions_taken: string | null;
  evidence_available: boolean; evidence_description: string | null;
  consent_to_follow_up: boolean; consent_to_anonymized_publication: boolean;
  reviewer_notes: string | null; reviewed_at: string | null; published_incident_id: string | null; updated_at: string; archived_at: string | null;
};

const statuses = ["Submitted", "Under Review", "Needs More Information", "Verified", "Published", "Rejected", "Private/Restricted"];

function formatDate(value: string | null) {
  if (!value) return "Not provided";
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}
function labelFor(value: string) { return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()); }

export default function IncidentSubmissionReviewPage() {
  const supabase = useMemo(() => createClient(), []);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState("Submitted");
  const [notes, setNotes] = useState("");
  const [publishedIncidentId, setPublishedIncidentId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [archiving, setArchiving] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true); setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAllowed(false); setLoading(false); return; }
    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) { setAllowed(false); setLoading(false); return; }
    const { data, error } = await supabase.from("incident_submissions").select("*").is("archived_at", null).order("submitted_at", { ascending: false });
    if (error) { setMessage(error.message || "Could not load incident submissions."); setLoading(false); return; }
    const rows = (data || []) as Submission[];
    setSubmissions(rows); setAllowed(true);
    if (!selectedId && rows[0]) setSelectedId(rows[0].id);
    setLoading(false);
  }
  useEffect(() => { void load(); }, [supabase]);
  const selected = submissions.find((item) => item.id === selectedId) || null;
  useEffect(() => {
    if (!selected) return;
    setStatus(selected.status); setNotes(selected.reviewer_notes || ""); setPublishedIncidentId(selected.published_incident_id || "");
  }, [selectedId, selected]);

  async function saveReview() {
    if (!selected) return;
    if (status === "Published") { setMessage("Use “Publish as new Incident” to create a public Incident Library case, or enter an existing case ID to link this submission."); return; }
    setSaving(true); setMessage("");
    const { error } = await supabase.from("incident_submissions").update({ status, reviewer_notes: notes.trim() || null, published_incident_id: publishedIncidentId.trim() || null, reviewed_at: new Date().toISOString() }).eq("id", selected.id);
    setSaving(false);
    if (error) { setMessage(error.message || "Could not save the review."); return; }
    setMessage("Review status and notes saved."); await load();
  }

  async function archiveSelected(){
    if(!selected)return;
    const confirmed=window.confirm("Archive this incident submission? It will leave the active review queue but remain stored for record-keeping.");
    if(!confirmed)return;
    setArchiving(true);setMessage("");
    const {error}=await supabase.from("incident_submissions").update({archived_at:new Date().toISOString()}).eq("id",selected.id);
    setArchiving(false);
    if(error){setMessage("Could not archive the incident submission.");return;}
    setSelectedId(null);setMessage("Incident submission archived.");await load();
  }

  async function publishAsNewIncident() {
    if (!selected) return;
    if (!selected.consent_to_anonymized_publication) { setMessage("This submission does not have anonymized-publication consent and cannot be published."); return; }
    const confirmed = window.confirm(`Publish this ${selected.category} submission as a new Incident Library case? The report will be anonymized and assigned the next available case ID.`);
    if (!confirmed) return;
    setSaving(true); setMessage("");
    const { data, error } = await supabase.rpc("root_publish_incident_submission", { p_submission_id: selected.id });
    setSaving(false);
    if (error) { setMessage(error.message || "Could not publish the submission."); return; }
    setPublishedIncidentId(String(data || ""));
    setStatus("Published");
    setMessage(`Published successfully as CASE ${String(data || "")} .`);
    await load();
  }

  if (loading) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading incident review queue…</div></section></main>;
  if (allowed === false) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>INCIDENT REVIEW</span><h1>Access restricted</h1><p>Incident submissions contain private reports and are available only to the protected Root Admin account.</p><Link className="button primary" href="/security-hub">Back to Security Hub</Link></div></section></main>;
  const pendingCount = submissions.filter((item) => !["Published", "Rejected", "Private/Restricted"].includes(item.status)).length;
  return <main className="admin-statistics-page incident-review-page"><section className="admin-statistics-shell incident-review-shell">
    <header className="admin-statistics-hero"><div className="admin-eyebrow">INCIDENT LIBRARY</div><h1>Incident Submission Review</h1><p>Review community reports before they can become public educational cases.</p></header>
    <div className="admin-statistics-notice"><strong>{pendingCount} ACTIVE REVIEW{pendingCount === 1 ? "" : "S"}</strong><span>Reports remain separate from the published Incident Library until a Root Admin publishes one.</span></div>
    {message && <div className="admin-error" style={{ marginBottom: "1.5rem" }}>{message}</div>}
    <div className="incident-review-layout">
      <section className="admin-stat-section incident-review-queue"><div className="admin-section-heading"><span>01 — QUEUE</span><h2>Submissions</h2></div>{!submissions.length ? <div className="admin-overview-card"><strong>No submissions yet.</strong><small>New public incident reports will appear here.</small></div> : <div className="incident-review-list">{submissions.map((item) => <button key={item.id} type="button" onClick={() => setSelectedId(item.id)} className="admin-overview-card incident-review-item" style={{ textAlign: "left", border: item.id === selectedId ? "2px solid #b4232d" : undefined }}><span>{labelFor(item.status)}</span><strong>{item.category}</strong><small>{item.country || "Country not provided"} · {formatDate(item.submitted_at)}</small><small>{item.what_happened.slice(0, 110)}{item.what_happened.length > 110 ? "…" : ""}</small></button>)}</div>}</section>
      <section className="admin-stat-section incident-review-detail">{!selected ? <div className="admin-overview-card"><strong>Select a submission</strong><small>Choose a report from the review queue.</small></div> : <>
        <div className="admin-section-heading"><span>02 — REPORT DETAIL</span><h2>{selected.category}</h2></div>
        <article className="admin-overview-card incident-detail-card">
          <div><strong>Submitted</strong><small>{formatDate(selected.submitted_at)}</small></div>
          <div><strong>Location</strong><small>{[selected.state_region, selected.country].filter(Boolean).join(", ") || "Not provided"}</small></div>
          <div><strong>Incident date</strong><small>{selected.incident_date || "Not provided"}</small></div>
          {selected.amount_involved !== null && <div><strong>Reported amount</strong><small>{selected.amount_currency || ""} {selected.amount_involved.toLocaleString("en-NG")}</small></div>}
          <div><strong>What happened</strong><p>{selected.what_happened}</p></div>
          {selected.warning_signs && <div><strong>Warning signs</strong><p>{selected.warning_signs}</p></div>}
          {selected.what_happened_after && <div><strong>Afterwards</strong><p>{selected.what_happened_after}</p></div>}
          {selected.actions_taken && <div><strong>Actions taken</strong><p>{selected.actions_taken}</p></div>}
          <div><strong>Evidence available</strong><small>{selected.evidence_available ? `Yes — ${selected.evidence_description || "type not described"}` : "No"}</small></div>
          <div><strong>Reporter contact</strong><small>{selected.reporter_name || "Name not provided"}{selected.reporter_email ? ` · ${selected.reporter_email}` : ""}{selected.reporter_phone ? ` · ${selected.reporter_phone}` : ""}</small></div>
          <div><strong>Follow-up consent</strong><small>{selected.consent_to_follow_up ? "Yes" : "No"}</small></div>
          <div><strong>Anonymized publication consent</strong><small>{selected.consent_to_anonymized_publication ? "Yes" : "No"}</small></div>
        </article>
        <div className="admin-overview-card incident-review-controls">
          <label>Review status<select value={status} onChange={(event) => setStatus(event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Linked published incident ID<input value={publishedIncidentId} onChange={(event) => setPublishedIncidentId(event.target.value)} placeholder="e.g. 012" /></label>
          <label>Reviewer notes<textarea rows={6} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Record what was checked, what remains uncertain, and what should happen next." /></label>
          <div className="review-action-row">
            <button type="button" onClick={() => void saveReview()} disabled={saving||archiving} className="admin-refresh-button">{saving ? "Saving…" : "Save Review"}</button>
            {selected.status !== "Published" && <button type="button" onClick={() => void publishAsNewIncident()} disabled={saving||archiving} className="admin-publish-button">{saving ? "Publishing…" : "Publish as New Incident"}</button>}
            <button type="button" onClick={() => void archiveSelected()} disabled={saving||archiving} className="admin-archive-button">{archiving ? "Archiving…" : "Archive Submission"}</button>
          </div>
        </div>
      </>}</section>
    </div>
    <footer className="admin-statistics-footer"><Link href="/admin">Root Admin Dashboard</Link><Link href="/admin/incidents">Incident Management</Link><Link href="/incidents">Incident Library</Link><Link href="/incidents/submit">Public Submission Form</Link><button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh queue</button></footer>
    <style jsx>{`
      .incident-review-page,.incident-review-shell{width:100%;min-width:0;max-width:100%;overflow-x:hidden}
      .incident-review-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1.25rem;align-items:start;width:100%;min-width:0}.incident-review-layout>section{min-width:0;width:100%}
      .incident-review-list{display:grid;gap:.7rem;min-width:0}.incident-review-item{width:100%;min-width:0;overflow:hidden;color:#f5f3ed!important}.incident-review-item span{color:#d9aa20!important;font-weight:800}.incident-review-item strong{display:block;color:#f5f3ed!important;margin-top:.35rem}.incident-review-item small{display:block;color:#c9d0cc!important;margin-top:.35rem;overflow-wrap:anywhere}
      .incident-detail-card{display:grid;gap:.75rem;min-width:0;overflow-wrap:anywhere;color:#f5f3ed!important}.incident-detail-card strong{display:block;color:#d9aa20!important;font-size:1.12rem}.incident-detail-card small{display:block;color:#f5f3ed!important;margin-top:.25rem;overflow-wrap:anywhere}.incident-detail-card p{color:#f5f3ed!important;white-space:pre-wrap;line-height:1.65;overflow-wrap:anywhere;margin:.25rem 0 0}
      .incident-review-controls{margin-top:1rem;min-width:0;color:#f5f3ed!important}.incident-review-controls label{display:grid;gap:.4rem;margin-top:1rem;font-weight:800;color:#f5f3ed!important;min-width:0}.incident-review-controls label:first-child{margin-top:0}.incident-review-controls select,.incident-review-controls input,.incident-review-controls textarea{width:100%;min-width:0;max-width:100%;font:inherit;border:1px solid #cbc5b9;border-radius:10px;padding:11px;background:#fffdf8;color:#27241f;box-sizing:border-box}.incident-review-controls textarea{resize:vertical}.review-action-row{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin-top:1rem}.admin-archive-button{font:inherit;font-weight:900;border:1px solid #7b2f36;border-radius:10px;padding:11px;background:#17202d;color:#f5f3ed;cursor:pointer}.admin-archive-button:disabled{opacity:.55;cursor:not-allowed}.admin-publish-button{font:inherit;font-weight:900;border:1px solid #d9aa20;border-radius:10px;padding:11px;background:#d9aa20;color:#111;cursor:pointer}.admin-publish-button:disabled,.admin-refresh-button:disabled{opacity:.55;cursor:not-allowed}
      @media(max-width:800px){.review-action-row{grid-template-columns:1fr!important}.incident-review-layout{grid-template-columns:minmax(0,1fr)!important;gap:1rem}.incident-review-layout>section{width:100%;max-width:100%;min-width:0}.incident-review-shell{padding-left:15px!important;padding-right:15px!important}.review-action-row{grid-template-columns:1fr!important}.incident-review-detail{overflow:visible}}
    `}</style>
  </section></main>;
}
