"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, RefreshCw, Search, Headset, MessageSquareText, Clock3, ShieldCheck, ChevronLeft, ChevronRight, Send, X } from "lucide-react";

type Note = { id: string; case_id: string; author_pi_uid: string; note: string; is_internal: boolean; created_at: string };
type CaseRow = {
  id: string; case_number: number; pi_uid: string; case_type: "support" | "consultancy"; category: string;
  subject: string; description: string; status: string; priority: string; assigned_admin_pi_uid: string | null;
  resolution_summary: string | null; created_at: string; updated_at: string; resolved_at: string | null;
  profile?: { pi_username?: string } | null; notes: Note[];
};
type Result = { cases: CaseRow[]; pagination: { page: number; page_size: number; total: number; total_pages: number } };
const fmt = (v: string) => new Date(v).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
const title = (v: string) => v.replaceAll("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());

export default function ConsultancySupportAdminPage() {
  const [data, setData] = useState<Result | null>(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<CaseRow | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const params = new URLSearchParams({ page: String(page), status, type });
      if (q.trim()) params.set("q", q.trim());
      const response = await fetch("/api/cybakong/admin/consultancy-support?" + params.toString(), { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not load consultancy and support cases.");
      setData(result);
      if (selected) setSelected((result.cases || []).find((item: CaseRow) => item.id === selected.id) || null);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not load cases."); }
    finally { setLoading(false); }
  }, [page, q, status, type]);

  useEffect(() => { void load(); }, [load]);

  const summary = useMemo(() => {
    const rows = data?.cases || [];
    return {
      open: rows.filter((x) => x.status === "open").length,
      active: rows.filter((x) => x.status === "in_progress" || x.status === "waiting_for_user").length,
      consultancy: rows.filter((x) => x.case_type === "consultancy").length,
    };
  }, [data]);

  async function updateCase(patch: Record<string, string>) {
    if (!selected) return;
    setSaving(true); setNotice("");
    try {
      const response = await fetch("/api/cybakong/admin/consultancy-support", { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: selected.id, ...patch }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Update failed.");
      setNotice("Case updated successfully.");
      await load();
    } catch (err) { setNotice(err instanceof Error ? err.message : "Update failed."); }
    finally { setSaving(false); }
  }
  async function addNote() {
    if (!selected || !note.trim()) return;
    setSaving(true); setNotice("");
    try {
      const response = await fetch("/api/cybakong/admin/consultancy-support", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ case_id: selected.id, note }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not save note.");
      setNote(""); setNotice("Internal note saved."); await load();
    } catch (err) { setNotice(err instanceof Error ? err.message : "Could not save note."); }
    finally { setSaving(false); }
  }

  return <div className="ct-support-shell">
    <CyberTrustNavigation />
    <main className="ct-support-main"><div className="ct-support-wrap">
      <Link href="/cybakong/admin" className="ct-support-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
      <header className="ct-support-hero">
        <span className="ct-support-eyebrow"><ShieldCheck size={16}/> ROOT ADMIN · MODULE 08</span>
        <h1>Consultancy &amp; <b>Support Oversight</b></h1>
        <p>A dedicated case workspace for CybaKong public CybaKong users. This module is isolated from the existing website consultancy request records.</p>
        <div className="ct-support-hero-foot"><span><Headset size={15}/> public CybaKong platform case management</span><button onClick={() => void load()} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Refresh</button></div>
      </header>

      <section className="ct-support-stats">
        <article><small>CASES IN THIS VIEW</small><strong>{data?.pagination.total ?? "—"}</strong></article>
        <article><small>OPEN ON THIS PAGE</small><strong>{summary.open}</strong></article>
        <article><small>ACTIVE / WAITING</small><strong>{summary.active}</strong></article>
        <article><small>CONSULTANCY ON PAGE</small><strong>{summary.consultancy}</strong></article>
      </section>

      <section className="ct-support-panel">
        <div className="ct-support-filters">
          <label className="ct-support-search"><Search size={17}/><input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search subject, description or email account"/></label>
          <select value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}><option value="all">All case types</option><option value="support">Support</option><option value="consultancy">Consultancy</option></select>
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="all">All statuses</option><option value="open">Open</option><option value="in_progress">In progress</option><option value="waiting_for_user">Waiting for user</option><option value="resolved">Resolved</option><option value="closed">Closed</option></select>
        </div>
        {loading && <div className="ct-support-state"><RefreshCw className="spin" size={20}/> Loading Pi cases…</div>}
        {!loading && error && <div className="ct-support-error"><strong>Case workspace unavailable</strong><p>{error}</p><button onClick={() => void load()}>Try again</button></div>}
        {!loading && !error && data && <>
          {data.cases.length === 0 ? <div className="ct-support-empty"><Headset size={28}/><strong>No Pi cases yet</strong><p>New consultancy and support records created for CybaKong public CybaKong users will appear here. Existing website consultancy requests are not included.</p></div> :
            <div className="ct-support-list">{data.cases.map((item) => <button className={"ct-support-case " + (selected?.id === item.id ? "chosen" : "")} key={item.id} onClick={() => { setSelected(item); setNotice(""); }}>
              <div className="ct-support-case-top"><span className="ct-support-case-number">CASE #{item.case_number}</span><span className={"ct-support-priority " + item.priority}>{title(item.priority)}</span></div>
              <strong>{item.subject}</strong><p>{item.description}</p>
              <div className="ct-support-case-meta"><span>{item.profile?.pi_username || item.pi_uid}</span><span>{title(item.case_type)} · {title(item.category)}</span><span className={"ct-support-status " + item.status}>{title(item.status)}</span><small>{fmt(item.created_at)}</small></div>
            </button>)}</div>}
          <div className="ct-support-pagination"><span>Page {data.pagination.page} of {data.pagination.total_pages} · {data.pagination.total} cases</span><div><button disabled={page <= 1} onClick={() => setPage((v) => v - 1)}><ChevronLeft size={15}/> Previous</button><button disabled={page >= data.pagination.total_pages} onClick={() => setPage((v) => v + 1)}>Next <ChevronRight size={15}/></button></div></div>
        </>}
      </section>

      <p className="ct-support-footnote">Privacy boundary: records are linked to CybaKong Pi profile UIDs and stored in dedicated Pi tables. Website consultancy records are untouched. Internal notes are Root Admin-only.</p>
    </div></main>

    {selected && <div className="ct-support-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelected(null); }}>
      <section className="ct-support-drawer" role="dialog" aria-modal="true" aria-label="Support case details">
        <div className="ct-support-drawer-head"><div><span>CASE #{selected.case_number}</span><h2>{selected.subject}</h2></div><button aria-label="Close details" onClick={() => setSelected(null)}><X size={19}/></button></div>
        <div className="ct-support-drawer-meta"><span>{selected.profile?.pi_username || selected.pi_uid}</span><span>{title(selected.case_type)} · {title(selected.category)}</span><span><Clock3 size={14}/> {fmt(selected.created_at)}</span></div>
        <p className="ct-support-description">{selected.description}</p>
        <div className="ct-support-edit-grid">
          <label>Status<select value={selected.status} disabled={saving} onChange={(e) => void updateCase({ status: e.target.value })}><option value="open">Open</option><option value="in_progress">In progress</option><option value="waiting_for_user">Waiting for user</option><option value="resolved">Resolved</option><option value="closed">Closed</option></select></label>
          <label>Priority<select value={selected.priority} disabled={saving} onChange={(e) => void updateCase({ priority: e.target.value })}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent</option></select></label>
        </div>
        <label className="ct-support-resolution">Resolution summary<textarea defaultValue={selected.resolution_summary || ""} key={selected.id + (selected.resolution_summary || "")} maxLength={3000} placeholder="Record how this case was resolved…" onBlur={(e) => { if (e.target.value !== (selected.resolution_summary || "")) void updateCase({ resolution_summary: e.target.value }); }}/></label>
        <div className="ct-support-notes-head"><h3><MessageSquareText size={17}/> Internal notes</h3><span>{selected.notes?.length || 0}</span></div>
        <div className="ct-support-notes">{(selected.notes || []).map((item) => <article key={item.id}><p>{item.note}</p><small>Root Admin · {fmt(item.created_at)}</small></article>)}{!selected.notes?.length && <p className="ct-support-no-notes">No internal notes have been added.</p>}</div>
        <div className="ct-support-add-note"><textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={5000} placeholder="Add an internal note (visible only to Root Admin)…"/><button disabled={saving || !note.trim()} onClick={() => void addNote()}><Send size={15}/> Add note</button></div>
        {notice && <p className="ct-support-notice" role="status">{notice}</p>}
      </section>
    </div>}

    <style jsx>{`
      .ct-support-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-support-main{margin-left:260px;min-height:100vh;padding:38px 30px 70px}.ct-support-wrap{max-width:1180px;margin:0 auto}.ct-support-back{display:inline-flex;align-items:center;gap:8px;color:#85dcd2;text-decoration:none;font-size:12px;font-weight:800;margin:0 0 18px}
      .ct-support-hero{padding:27px;border:1px solid #20505a;border-radius:20px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.17),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}.ct-support-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:900;letter-spacing:.13em}.ct-support-hero h1{color:#e8f5f5;font-size:clamp(30px,4vw,44px);letter-spacing:-.05em;margin:15px 0 7px}.ct-support-hero h1 b{color:#69d6cb}.ct-support-hero p{color:#a9c6cc;line-height:1.65;font-size:13px}.ct-support-hero-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:17px}.ct-support-hero-foot span{display:flex;gap:7px;align-items:center;color:#a5c5c9;font-size:11px}.ct-support-hero-foot button,.ct-support-error button{display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #367b76;border-radius:9px;background:#12434a;color:#dffaf6;font-size:11px;font-weight:850}
      .ct-support-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px;margin:16px 0}.ct-support-stats article{display:grid;gap:8px;padding:15px;border:1px solid #244b56;border-radius:13px;background:#0b2632}.ct-support-stats small{color:#91b0b8;font-size:9px;font-weight:900;letter-spacing:.08em}.ct-support-stats strong{color:#83e2d8;font-size:25px}
      .ct-support-panel{padding:17px;border:1px solid #244b56;border-radius:15px;background:linear-gradient(145deg,#102f3c,#091f2b)}.ct-support-filters{display:flex;gap:9px;margin-bottom:15px}.ct-support-search{display:flex;align-items:center;gap:8px;flex:1;min-width:160px;padding:0 11px;border:1px solid #315864;border-radius:9px;background:#071e29;color:#7ddbd1}.ct-support-search input{width:100%;min-width:0;padding:11px 0;border:0;outline:0;background:transparent;color:#e8f5f5;font-size:11px}.ct-support-filters select,.ct-support-edit-grid select{padding:10px;border:1px solid #315864;border-radius:9px;background:#071e29;color:#d8eeec;font-size:11px}
      .ct-support-state,.ct-support-empty,.ct-support-error{display:grid;justify-items:center;gap:10px;padding:42px 16px;text-align:center;color:#a8c5ca;font-size:12px}.ct-support-empty svg{color:#78d9ce}.ct-support-empty strong,.ct-support-error strong{color:#e4f5f2;font-size:15px}.ct-support-empty p{max-width:500px;margin:0;color:#c1d9de;font-size:13px;font-weight:500;line-height:1.7;opacity:1;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ct-support-error p{max-width:500px;margin:0;line-height:1.6;color:#c1d9de}.ct-support-list{display:grid;gap:9px}.ct-support-case{display:grid;gap:8px;width:100%;padding:15px;border:1px solid #284e59;border-radius:12px;background:#0a222e;color:#e5f4f2;text-align:left;cursor:pointer}.ct-support-case:hover,.ct-support-case.chosen{border-color:#5ac4b7;background:#10313a}.ct-support-case-top{display:flex;justify-content:space-between;align-items:center}.ct-support-case-number{color:#75cfc5;font-size:9px;font-weight:900;letter-spacing:.1em}.ct-support-case>strong{font-size:14px}.ct-support-case>p{margin:0;color:#9dbbc2;font-size:11px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.ct-support-case-meta{display:flex;align-items:center;gap:11px;flex-wrap:wrap;color:#91b0b8;font-size:10px}.ct-support-case-meta small{margin-left:auto}.ct-support-priority,.ct-support-status{padding:4px 7px;border-radius:20px;border:1px solid #42616a;color:#b6cbd0;font-size:9px;font-weight:800}.ct-support-priority.urgent{border-color:#a64d58;color:#ffb5bd}.ct-support-priority.high{border-color:#9b7443;color:#f2cf9a}.ct-support-status.open{color:#8de2d6}.ct-support-status.in_progress{color:#a9caff}.ct-support-status.waiting_for_user{color:#f0cf91}.ct-support-status.resolved,.ct-support-status.closed{color:#b8c8ca}
      .ct-support-pagination{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:15px;color:#91b0b8;font-size:10px}.ct-support-pagination>div{display:flex;gap:7px}.ct-support-pagination button{display:flex;align-items:center;gap:4px;padding:7px 9px;border:1px solid #315864;border-radius:8px;background:#0b2935;color:#cce5e3;font-size:10px}.ct-support-pagination button:disabled{opacity:.4}.ct-support-footnote{margin-top:15px;color:#82a5ad;font-size:10px;line-height:1.6}
      .ct-support-overlay{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;background:rgba(0,8,14,.72);backdrop-filter:blur(3px)}.ct-support-drawer{width:min(620px,100%);height:100%;overflow:auto;padding:24px;background:#081e2a;border-left:1px solid #315864;box-shadow:-20px 0 60px rgba(0,0,0,.35)}.ct-support-drawer-head{display:flex;justify-content:space-between;gap:15px}.ct-support-drawer-head span{color:#72d5ca;font-size:9px;font-weight:900;letter-spacing:.12em}.ct-support-drawer-head h2{margin:8px 0;color:#e5f4f2;font-size:22px}.ct-support-drawer-head button{width:34px;height:34px;border:1px solid #315864;border-radius:9px;background:#0d2a36;color:#d9efec}.ct-support-drawer-meta{display:flex;flex-wrap:wrap;gap:10px;color:#91b4bc;font-size:10px}.ct-support-drawer-meta span:last-child{display:flex;align-items:center;gap:5px}.ct-support-description{white-space:pre-wrap;padding:15px;border:1px solid #294d58;border-radius:10px;background:#0b2935;color:#c3dadd;font-size:12px;line-height:1.7}.ct-support-edit-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ct-support-edit-grid label,.ct-support-resolution{display:grid;gap:6px;color:#9dbbc2;font-size:10px;font-weight:800}.ct-support-edit-grid select{width:100%;margin-top:4px}.ct-support-resolution{margin-top:14px}.ct-support-resolution textarea,.ct-support-add-note textarea{width:100%;min-height:75px;resize:vertical;padding:10px;border:1px solid #315864;border-radius:9px;background:#071923;color:#e5f4f2;font:inherit;font-size:11px;line-height:1.5}.ct-support-notes-head{display:flex;justify-content:space-between;align-items:center;margin-top:20px}.ct-support-notes-head h3{display:flex;align-items:center;gap:7px;color:#d9efec;font-size:13px}.ct-support-notes-head span{color:#83dcd2;font-size:10px}.ct-support-notes{display:grid;gap:8px;max-height:190px;overflow:auto}.ct-support-notes article{padding:10px;border:1px solid #284e59;border-radius:9px;background:#0b2935}.ct-support-notes article p{margin:0 0 7px;color:#c4dadd;font-size:11px;line-height:1.5;white-space:pre-wrap}.ct-support-notes article small,.ct-support-no-notes{color:#819fa7;font-size:9px}.ct-support-add-note{display:grid;gap:8px;margin-top:10px}.ct-support-add-note button{justify-self:end;display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #367b76;border-radius:8px;background:#12434a;color:#e1f8f5;font-size:10px;font-weight:850}.ct-support-add-note button:disabled{opacity:.5}.ct-support-notice{padding:9px;border-radius:8px;background:#103b40;color:#a8eee3;font-size:10px}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
      @media(max-width:900px){.ct-support-main{margin-left:0;padding:78px 15px 45px}}@media(max-width:620px){.ct-support-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.ct-support-filters{flex-wrap:wrap}.ct-support-search{flex-basis:100%}.ct-support-filters select{flex:1;min-width:0}.ct-support-case-meta small{margin-left:0}.ct-support-drawer{padding:18px}}
    `}</style>
  </div>;
}
