"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type Incident = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  country: string;
  category: string;
  severity: string;
  status: string;
  date_reported: string | null;
  incident_date_label: string | null;
  incident_date: string | null;
  case_intro: string | null;
  attack_chain_intro: string | null;
  timeline_intro: string | null;
  red_flags_intro: string | null;
  closing_title: string | null;
  closing_message: string | null;
  published: boolean;
  archived_at: string | null;
};

const emptyIncident: Incident = {
  id: "", slug: "", title: "", summary: "", country: "Nigeria", category: "", severity: "Medium", status: "Preliminary",
  date_reported: null, incident_date_label: null, incident_date: null, case_intro: null, attack_chain_intro: null,
  timeline_intro: null, red_flags_intro: null, closing_title: null, closing_message: null, published: true, archived_at: null,
};

function formatDate(value: string | null) {
  if (!value) return "Not provided";
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(value));
}

export default function IncidentManagementPage() {
  const supabase = useMemo(() => createClient(), []);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [selected, setSelected] = useState<Incident | null>(null);
  const [draft, setDraft] = useState<Incident>(emptyIncident);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true); setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAllowed(false); setLoading(false); return; }
    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) { setAllowed(false); setLoading(false); return; }
    const { data, error } = await supabase.from("incidents").select("id,slug,title,summary,country,category,severity,status,date_reported,incident_date_label,incident_date,case_intro,attack_chain_intro,timeline_intro,red_flags_intro,closing_title,closing_message,published,archived_at").order("incident_date", { ascending: false, nullsFirst: false }).order("id", { ascending: false });
    if (error) { setMessage(error.message || "Could not load incidents."); setAllowed(true); setLoading(false); return; }
    const rows = (data || []) as Incident[];
    setIncidents(rows); setAllowed(true);
    if (selected) {
      const refreshed = rows.find((item) => item.id === selected.id);
      if (refreshed) { setSelected(refreshed); setDraft(refreshed); }
    }
    setLoading(false);
  }

  useEffect(() => { void load(); }, [supabase]);

  function choose(item: Incident) { setSelected(item); setDraft(item); setMessage(""); }
  function setField<K extends keyof Incident>(key: K, value: Incident[K]) { setDraft((current) => ({ ...current, [key]: value })); }

  async function save() {
    if (!selected) return;
    if (!draft.title.trim() || !draft.slug.trim() || !draft.summary.trim() || !draft.category.trim()) { setMessage("Title, slug, summary and category are required."); return; }
    setSaving(true); setMessage("");
    const payload = {
      slug: draft.slug.trim(), title: draft.title.trim(), summary: draft.summary.trim(), country: draft.country.trim() || "Nigeria",
      category: draft.category.trim(), severity: draft.severity, status: draft.status, date_reported: draft.date_reported || null,
      incident_date_label: draft.incident_date_label?.trim() || null, incident_date: draft.incident_date || null,
      case_intro: draft.case_intro?.trim() || null, attack_chain_intro: draft.attack_chain_intro?.trim() || null,
      timeline_intro: draft.timeline_intro?.trim() || null, red_flags_intro: draft.red_flags_intro?.trim() || null,
      closing_title: draft.closing_title?.trim() || null, closing_message: draft.closing_message?.trim() || null, published: draft.published,
    };
    const { error } = await supabase.from("incidents").update(payload).eq("id", selected.id);
    setSaving(false);
    if (error) { setMessage(error.message || "Could not save incident."); return; }
    setMessage("Incident updated successfully."); await load();
  }

  async function archive() {
    if (!selected) return;
    const isArchived = Boolean(selected.archived_at);
    const confirmed = window.confirm(
      isArchived
        ? `Restore CASE ${selected.id} to the active incident list?`
        : `Archive CASE ${selected.id} — ${selected.title}? It will be hidden from the public library and kept for record-keeping.`
    );
    if (!confirmed) return;
    setSaving(true); setMessage("");
    const { error } = await supabase
      .from("incidents")
      .update({ archived_at: isArchived ? null : new Date().toISOString() })
      .eq("id", selected.id);
    setSaving(false);
    if (error) { setMessage(error.message || "Could not update the archive status."); return; }
    setMessage(isArchived ? `CASE ${selected.id} restored to the active list.` : `CASE ${selected.id} archived.`);
    await load();
  }

  async function remove() {
    if (!selected) return;
    const confirmed = window.confirm(`Delete CASE ${selected.id} — ${selected.title}? This permanently removes the incident from the Incident Library.`);
    if (!confirmed) return;
    setSaving(true); setMessage("");
    const { error } = await supabase.from("incidents").delete().eq("id", selected.id);
    setSaving(false);
    if (error) { setMessage(error.message || "Could not delete incident."); return; }
    setSelected(null); setDraft(emptyIncident); setMessage(`CASE ${selected.id} was deleted.`); await load();
  }

  if (loading) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading incident management…</div></section></main>;
  if (allowed === false) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>INCIDENT MANAGEMENT</span><h1>Access restricted</h1><p>Incident management is available only to the protected Root Admin account.</p><Link className="button primary" href="/admin">Back to Root Admin</Link></div></section></main>;

  return <main className="admin-statistics-page incident-management-page"><section className="admin-statistics-shell incident-management-shell">
    <header className="admin-statistics-hero"><div className="admin-eyebrow">INCIDENT LIBRARY</div><h1>Incident Management</h1><p>Review, edit, publish, unpublish or permanently delete Incident Library cases.</p></header>
    <div className="admin-statistics-notice"><strong>{incidents.length} INCIDENT{incidents.length === 1 ? "" : "S"}</strong><span>Only the protected Root Admin can change public incident records. Unpublishing hides a case without deleting its record.</span></div>
    {message && <div className="admin-error" style={{ marginBottom: "1.5rem" }}>{message}</div>}
    <div className="incident-management-layout">
      <section className="admin-stat-section incident-management-list"><div className="admin-section-heading"><span>01 — INCIDENTS</span><h2>All cases</h2></div>
        <div className="incident-list">{incidents.map((item) => <button key={item.id} type="button" className="admin-overview-card incident-list-item" onClick={() => choose(item)} style={{ textAlign: "left", border: selected?.id === item.id ? "2px solid #b4232d" : undefined }}><span>CASE {item.id} · {item.archived_at ? "ARCHIVED" : item.published ? "PUBLISHED" : "UNPUBLISHED"}</span><strong>{item.title}</strong><small>{item.category} · {item.severity}</small><small>{item.incident_date_label || formatDate(item.incident_date)} · {item.country}</small></button>)}</div>
      </section>
      <section className="admin-stat-section incident-management-editor"><div className="admin-section-heading"><span>02 — EDITOR</span><h2>{selected ? `CASE ${selected.id}` : "Select an incident"}</h2></div>
        {!selected ? <div className="admin-overview-card"><strong>Select a case from the list.</strong><small>Edit its public content or manage publication.</small></div> : <div className="admin-overview-card incident-editor-card">
          <label>Title<input value={draft.title} onChange={(e) => setField("title", e.target.value)} /></label>
          <label>Slug<input value={draft.slug} onChange={(e) => setField("slug", e.target.value)} /></label>
          <label>Summary<textarea rows={4} value={draft.summary} onChange={(e) => setField("summary", e.target.value)} /></label>
          <div className="editor-grid"><label>Category<input value={draft.category} onChange={(e) => setField("category", e.target.value)} /></label><label>Country<input value={draft.country} onChange={(e) => setField("country", e.target.value)} /></label><label>Severity<select value={draft.severity} onChange={(e) => setField("severity", e.target.value)}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label><label>Status<input value={draft.status} onChange={(e) => setField("status", e.target.value)} /></label><label>Incident date<input type="date" value={draft.incident_date || ""} onChange={(e) => setField("incident_date", e.target.value || null)} /></label><label>Date reported<input type="date" value={draft.date_reported || ""} onChange={(e) => setField("date_reported", e.target.value || null)} /></label></div>
          <label>Incident date label<input value={draft.incident_date_label || ""} onChange={(e) => setField("incident_date_label", e.target.value || null)} placeholder="e.g. August 2026" /></label>
          <label>Case introduction<textarea rows={5} value={draft.case_intro || ""} onChange={(e) => setField("case_intro", e.target.value || null)} /></label>
          <label>Attack-chain introduction<textarea rows={3} value={draft.attack_chain_intro || ""} onChange={(e) => setField("attack_chain_intro", e.target.value || null)} /></label>
          <label>Timeline introduction<textarea rows={3} value={draft.timeline_intro || ""} onChange={(e) => setField("timeline_intro", e.target.value || null)} /></label>
          <label>Red-flags introduction<textarea rows={3} value={draft.red_flags_intro || ""} onChange={(e) => setField("red_flags_intro", e.target.value || null)} /></label>
          <label>Closing title<input value={draft.closing_title || ""} onChange={(e) => setField("closing_title", e.target.value || null)} /></label>
          <label>Closing message<textarea rows={4} value={draft.closing_message || ""} onChange={(e) => setField("closing_message", e.target.value || null)} /></label>
          <label className="publish-toggle"><input type="checkbox" checked={draft.published} onChange={(e) => setField("published", e.target.checked)} /><span>Published — visible in the public Incident Library</span></label>
          <div className="editor-actions"><button type="button" className="admin-refresh-button" disabled={saving} onClick={() => void save()}>{saving ? "Saving…" : "Save Changes"}</button><Link className="admin-refresh-button" href={`/incidents/${selected.slug}`}>View Public Case →</Link><button type="button" className="admin-archive-button" disabled={saving} onClick={() => void archive()}>{draft.archived_at ? "Restore Incident" : "Archive Incident"}</button><button type="button" className="admin-danger-button" disabled={saving} onClick={() => void remove()}>Delete Incident</button></div>
          <p className="admin-editor-note">Delete is permanent. Use <strong>Published off</strong> when you only want to temporarily remove a case from the public library.</p>
        </div>}
      </section>
    </div>
    <footer className="admin-statistics-footer"><Link href="/admin">Root Admin Dashboard</Link><Link href="/admin/incident-submissions">Incident Review</Link><Link href="/incidents">Incident Library</Link><button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh incidents</button></footer>
    <style jsx>{`
      .incident-management-page,.incident-management-shell{width:100%;min-width:0;max-width:100%;overflow-x:hidden}
      .incident-management-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1.25rem;align-items:start;width:100%;min-width:0}
      .incident-management-layout>section{min-width:0;width:100%}.incident-list{display:grid;gap:.7rem}.incident-list-item{width:100%;min-width:0;overflow:hidden}.incident-list-item span,.incident-list-item strong,.incident-list-item small{display:block;overflow-wrap:anywhere}.incident-list-item strong{margin-top:.4rem}.incident-list-item small{margin-top:.3rem}.incident-editor-card{display:grid;gap:.9rem;min-width:0}.incident-editor-card label{display:grid;gap:.4rem;font-weight:800;color:#f5f3ed;min-width:0}.incident-editor-card input,.incident-editor-card textarea,.incident-editor-card select{width:100%;box-sizing:border-box;min-width:0;max-width:100%;font:inherit;border:1px solid #56605b;border-radius:10px;padding:11px;background:#fffdf8;color:#27241f;-webkit-text-fill-color:#27241f}.incident-editor-card textarea{resize:vertical}.editor-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.8rem}.publish-toggle{display:flex!important;grid-template-columns:none!important;align-items:center;gap:.6rem}.publish-toggle input{width:18px;height:18px}.editor-actions{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:.7rem;margin-top:.4rem}.admin-archive-button{font:inherit;font-weight:900;border:1px solid #d9aa20;border-radius:10px;padding:11px;background:#17202d;color:#f5f3ed;cursor:pointer}.admin-archive-button:disabled{opacity:.55;cursor:not-allowed}.admin-danger-button{font:inherit;font-weight:900;border:1px solid #b4232d;border-radius:10px;padding:11px;background:#b4232d;color:#fff;cursor:pointer}.admin-danger-button:disabled,.admin-refresh-button:disabled{opacity:.55;cursor:not-allowed}.admin-editor-note{color:#c9d0cc!important;font-size:.9rem;line-height:1.5}.incident-management-page a.admin-refresh-button{text-decoration:none;text-align:center;display:inline-flex;align-items:center;justify-content:center}
      @media(max-width:800px){.incident-management-layout{grid-template-columns:minmax(0,1fr)!important}.incident-management-shell{padding-left:15px!important;padding-right:15px!important}.editor-grid,.editor-actions{grid-template-columns:1fr!important}}
    `}</style>
  </section></main>;
}
