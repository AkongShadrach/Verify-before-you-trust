"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type Submission = {
  id: string;
  submitted_at: string;
  status: string;
  reporter_name: string | null;
  reporter_email: string | null;
  reporter_phone: string | null;
  incident_date: string | null;
  country: string | null;
  state_region: string | null;
  category: string;
  amount_involved: number | null;
  amount_currency: string | null;
  what_happened: string;
  warning_signs: string | null;
  what_happened_after: string | null;
  actions_taken: string | null;
  evidence_available: boolean;
  evidence_description: string | null;
  consent_to_follow_up: boolean;
  consent_to_anonymized_publication: boolean;
  reviewer_notes: string | null;
  reviewed_at: string | null;
  published_incident_id: string | null;
  updated_at: string;
};

const statuses = ["Submitted", "Under Review", "Needs More Information", "Verified", "Published", "Rejected", "Private/Restricted"];

function formatDate(value: string | null) {
  if (!value) return "Not provided";
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function labelFor(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function IncidentSubmissionReviewPage() {
  const supabase = useMemo(() => createClient(), []);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState("Submitted");
  const [notes, setNotes] = useState("");
  const [publishedIncidentId, setPublishedIncidentId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAllowed(false); setLoading(false); return; }
    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) { setAllowed(false); setLoading(false); return; }
    const { data, error } = await supabase.from("incident_submissions").select("*").order("submitted_at", { ascending: false });
    if (error) { setMessage(error.message || "Could not load incident submissions."); setLoading(false); return; }
    const rows = (data || []) as Submission[];
    setSubmissions(rows);
    setAllowed(true);
    if (!selectedId && rows[0]) setSelectedId(rows[0].id);
    setLoading(false);
  }

  useEffect(() => { void load(); }, [supabase]);

  const selected = submissions.find((item) => item.id === selectedId) || null;

  useEffect(() => {
    if (!selected) return;
    setStatus(selected.status);
    setNotes(selected.reviewer_notes || "");
    setPublishedIncidentId(selected.published_incident_id || "");
  }, [selectedId, selected]);

  async function saveReview() {
    if (!selected) return;
    if (status === "Published" && !publishedIncidentId.trim()) {
      setMessage("A published submission must be linked to an existing Incident Library case ID.");
      return;
    }
    setSaving(true); setMessage("");
    const { error } = await supabase.from("incident_submissions").update({
      status,
      reviewer_notes: notes.trim() || null,
      published_incident_id: publishedIncidentId.trim() || null,
      reviewed_at: new Date().toISOString(),
    }).eq("id", selected.id);
    setSaving(false);
    if (error) { setMessage(error.message || "Could not save the review."); return; }
    setMessage("Review status and notes saved.");
    await load();
  }

  if (loading) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading incident review queue…</div></section></main>;
  if (allowed === false) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>INCIDENT REVIEW</span><h1>Access restricted</h1><p>Incident submissions contain private reports and are available only to the protected Root Admin account.</p><Link className="button primary" href="/security-hub">Back to Security Hub</Link></div></section></main>;

  const pendingCount = submissions.filter((item) => !["Published", "Rejected", "Private/Restricted"].includes(item.status)).length;

  return <main className="admin-statistics-page"><section className="admin-statistics-shell">
    <header className="admin-statistics-hero"><div className="admin-eyebrow">INCIDENT LIBRARY</div><h1>Incident Submission Review</h1><p>Review community reports before they can become public educational cases.</p></header>
    <div className="admin-statistics-notice"><strong>{pendingCount} ACTIVE REVIEW{pendingCount === 1 ? "" : "S"}</strong><span>Reports remain separate from the published Incident Library. Publication requires a reviewed incident record.</span></div>
    {message && <div className="admin-error" style={{ marginBottom: "1.5rem" }}>{message}</div>}
    <div style={{ display: "grid", gridTemplateColumns: "minmax(260px,.75fr) minmax(0,1.5fr)", gap: "1.25rem", alignItems: "start" }}>
      <section className="admin-stat-section" style={{ marginTop: 0 }}><div className="admin-section-heading"><span>01 — QUEUE</span><h2>Submissions</h2></div>{!submissions.length ? <div className="admin-overview-card"><strong>No submissions yet.</strong><small>New public incident reports will appear here.</small></div> : <div style={{ display: "grid", gap: ".7rem" }}>{submissions.map((item) => <button key={item.id} type="button" onClick={() => setSelectedId(item.id)} className="admin-overview-card" style={{ textAlign: "left", border: item.id === selectedId ? "2px solid #b4232d" : undefined, cursor: "pointer" }}><span>{labelFor(item.status)}</span><strong style={{ display: "block", marginTop: ".35rem" }}>{item.category}</strong><small style={{ display: "block", marginTop: ".35rem" }}>{item.country || "Country not provided"} · {formatDate(item.submitted_at)}</small><small style={{ display: "block", marginTop: ".35rem" }}>{item.what_happened.slice(0, 110)}{item.what_happened.length > 110 ? "…" : ""}</small></button>)}</div>}</section>
      <section className="admin-stat-section" style={{ marginTop: 0 }}>{!selected ? <div className="admin-overview-card"><strong>Select a submission</strong><small>Choose a report from the review queue.</small></div> : <>
        <div className="admin-section-heading"><span>02 — REPORT DETAIL</span><h2>{selected.category}</h2></div>
        <article className="admin-overview-card" style={{ display: "grid", gap: ".75rem" }}>
          <div><strong>Submitted</strong><small style={{ display: "block", marginTop: ".25rem" }}>{formatDate(selected.submitted_at)}</small></div>
          <div><strong>Location</strong><small style={{ display: "block", marginTop: ".25rem" }}>{[selected.state_region, selected.country].filter(Boolean).join(", ") || "Not provided"}</small></div>
          <div><strong>Incident date</strong><small style={{ display: "block", marginTop: ".25rem" }}>{selected.incident_date || "Not provided"}</small></div>
          {selected.amount_involved !== null && <div><strong>Reported amount</strong><small style={{ display: "block", marginTop: ".25rem" }}>{selected.amount_currency || ""} {selected.amount_involved.toLocaleString("en-NG")}</small></div>}
          <div><strong>What happened</strong><p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{selected.what_happened}</p></div>
          {selected.warning_signs && <div><strong>Warning signs</strong><p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{selected.warning_signs}</p></div>}
          {selected.what_happened_after && <div><strong>Afterwards</strong><p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{selected.what_happened_after}</p></div>}
          {selected.actions_taken && <div><strong>Actions taken</strong><p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{selected.actions_taken}</p></div>}
          <div><strong>Evidence available</strong><small style={{ display: "block", marginTop: ".25rem" }}>{selected.evidence_available ? `Yes — ${selected.evidence_description || "type not described"}` : "No"}</small></div>
          <div><strong>Reporter contact</strong><small style={{ display: "block", marginTop: ".25rem" }}>{selected.reporter_name || "Name not provided"}{selected.reporter_email ? ` · ${selected.reporter_email}` : ""}{selected.reporter_phone ? ` · ${selected.reporter_phone}` : ""}</small></div>
          <div><strong>Follow-up consent</strong><small style={{ display: "block", marginTop: ".25rem" }}>{selected.consent_to_follow_up ? "Yes" : "No"}</small></div>
          <div><strong>Anonymized publication consent</strong><small style={{ display: "block", marginTop: ".25rem" }}>{selected.consent_to_anonymized_publication ? "Yes" : "No"}</small></div>
        </article>
        <div className="admin-overview-card" style={{ marginTop: "1rem" }}>
          <label style={{ display: "grid", gap: ".4rem", fontWeight: 800 }}>Review status<select value={status} onChange={(event) => setStatus(event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label style={{ display: "grid", gap: ".4rem", marginTop: "1rem", fontWeight: 800 }}>Linked published incident ID (required for Published)<input value={publishedIncidentId} onChange={(event) => setPublishedIncidentId(event.target.value)} placeholder="e.g. 012" /></label>
          <label style={{ display: "grid", gap: ".4rem", marginTop: "1rem", fontWeight: 800 }}>Reviewer notes<textarea rows={6} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Record what was checked, what remains uncertain, and what should happen next." /></label>
          <button type="button" onClick={() => void saveReview()} disabled={saving} className="admin-refresh-button" style={{ marginTop: "1rem" }}>{saving ? "Saving…" : "Save Review"}</button>
        </div>
      </>}</section>
    </div>
    <footer className="admin-statistics-footer"><Link href="/admin">Root Admin Dashboard</Link><Link href="/incidents">Incident Library</Link><Link href="/incidents/submit">Public Submission Form</Link><button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh queue</button></footer>
    <style jsx>{`@media(max-width:800px){main .admin-statistics-shell>div[style*="grid-template-columns"]{grid-template-columns:1fr!important}}button.admin-overview-card{width:100%;font:inherit;color:inherit;background:inherit}select,input,textarea{font:inherit;border:1px solid #cbc5b9;border-radius:10px;padding:11px;background:#fffdf8;color:#27241f}label{color:#39352f}p{color:#625d55}`}</style>
  </section></main>;
}
