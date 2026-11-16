"use client";

import { useCallback, useEffect, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Flag, RefreshCw, ShieldCheck, Eye, CheckCircle2, Clock3, XCircle } from "lucide-react";
import Link from "next/link";

type AuditEvent = {
  id: string; moderator_pi_uid: string; moderator_username: string; action: string;
  topic_id: string | null; reply_id: string | null; report_id: string | null; target_moderator_pi_uid: string | null; announcement_id: string | null;
  details: Record<string, unknown>; created_at: string;
};

type Report = {
  id: string; reporter_pi_uid: string; topic_id: string | null; reply_id: string | null;
  reason: string; details: string | null; status: string; created_at: string;
  target: { type: "topic" | "reply"; content: null | {
    id: string; pi_uid: string; pi_username: string; title?: string; content: string;
    status: string; is_pinned?: boolean; topic_id?: string;
  } };
};

const dateLabel = (value: string) => new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium", timeStyle: "short"
}).format(new Date(value));

export default function PioneerCommunityModerationPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [status, setStatus] = useState("open");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [view, setView] = useState<"reports" | "activity">("reports");
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/pi/community/moderation?status=" + status, {
        credentials: "same-origin", cache: "no-store"
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The moderation queue could not be loaded.");
      setReports(Array.isArray(data.reports) ? data.reports : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The moderation queue could not be loaded.");
    } finally { setLoading(false); }
  }, [status]);

  useEffect(() => { void load(); }, [load]);

  const loadHistory = useCallback(async () => {
    setHistoryLoading(true); setError("");
    try {
      const response = await fetch("/api/pi/community/moderation?history=1", {
        credentials: "same-origin", cache: "no-store"
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The activity history could not be loaded.");
      setEvents(Array.isArray(data.events) ? data.events : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The activity history could not be loaded.");
    } finally { setHistoryLoading(false); }
  }, []);

  useEffect(() => { if (view === "activity") void loadHistory(); }, [view, loadHistory]);

  async function updateReport(reportId: string, nextStatus: "reviewing" | "resolved" | "dismissed") {
    if (busy) return;
    setBusy(reportId); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/community/moderation", {
        method: "PATCH", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId, status: nextStatus })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The moderation action could not be completed.");
      setNotice("Report status updated.");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "The moderation action could not be completed.");
    } finally { setBusy(""); }
  }

  async function moderateContent(reportId: string, action: "remove_content" | "lock_topic" | "unlock_topic" | "pin_topic" | "unpin_topic", topicId?: string) {
    const prompt = action === "remove_content"
      ? "Remove this reported content from the Pioneer Community? This is a soft removal and can be reviewed later."
      : action === "lock_topic"
        ? "Lock this discussion? Members will no longer be able to add replies."
        : action === "unlock_topic"
          ? "Unlock this discussion and allow replies again?"
          : action === "pin_topic"
            ? "Pin this discussion to the top of the community feed?"
            : "Unpin this discussion?";
    if (!window.confirm(prompt) || busy) return;
    setBusy(reportId); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/community/moderation", {
        method: "PATCH", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action === "pin_topic" || action === "unpin_topic"
          ? { topicId, action } : { reportId, action })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The moderation action could not be completed.");
      setNotice(action === "remove_content" ? "Reported content removed and report resolved."
        : action === "lock_topic" ? "Discussion locked and report resolved."
        : action === "unlock_topic" ? "Discussion unlocked and report resolved."
        : action === "pin_topic" ? "Discussion pinned to the community feed."
        : "Discussion unpinned.");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "The moderation action could not be completed.");
    } finally { setBusy(""); }
  }

  return <div className="ct-community-shell">
    <CyberTrustNavigation />
    <main className="ct-community-main">
      <div className="ct-mod-wrap">
        <Link href="/pi/dashboard/community" className="ct-mod-back"><ArrowLeft size={16}/> Pioneer Community</Link>
        <header className="ct-mod-hero">
          <div className="ct-mod-kicker"><ShieldCheck size={16}/> COMMUNITY SAFETY</div>
          <h1>Moderation Centre</h1>
          <p>Review member reports and manage the status of reported discussions and replies.</p>
        </header>

        <div className="ct-mod-team-link"><Link href="/pi/dashboard/community/moderation/team"><ShieldCheck size={15}/> Manage moderator team</Link></div>
        <div className="ct-mod-view-tabs" role="tablist" aria-label="Moderation views">
          <button role="tab" aria-selected={view === "reports"} className={view === "reports" ? "active" : ""} onClick={() => setView("reports")}>Report queue</button>
          <button role="tab" aria-selected={view === "activity"} className={view === "activity" ? "active" : ""} onClick={() => setView("activity")}>Activity history</button>
        </div>
        {view === "reports" ? <section className="ct-mod-panel">
          <div className="ct-mod-toolbar">
            <div><h2>Report queue</h2><p>Reports are visible only to explicitly authorized moderators.</p></div>
            <button className="ct-mod-refresh" onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> Refresh</button>
          </div>
          <div className="ct-mod-filters" aria-label="Filter reports">
            {["open","reviewing","resolved","dismissed","all"].map(value =>
              <button key={value} onClick={() => setStatus(value)} className={status === value ? "active" : ""}>{value === "all" ? "All reports" : value[0].toUpperCase()+value.slice(1)}</button>
            )}
          </div>
          {error && <div className="ct-mod-message error" role="alert">{error}</div>}
          {notice && <div className="ct-mod-message success" role="status">{notice}</div>}
          {loading ? <div className="ct-mod-empty">Loading moderation reports…</div> :
            reports.length === 0 ? <div className="ct-mod-empty"><Flag size={24}/><strong>No reports in this queue</strong><span>New member reports will appear here.</span></div> :
            <div className="ct-mod-list">{reports.map(report => {
              const item = report.target.content;
              return <article className="ct-mod-report" key={report.id}>
                <div className="ct-mod-report-top">
                  <span className="ct-mod-reason"><Flag size={14}/>{report.reason}</span>
                  <span className={"ct-mod-status " + report.status}>{report.status}</span>
                </div>
                <div className="ct-mod-target-label">{report.target.type === "topic" ? "REPORTED DISCUSSION" : "REPORTED REPLY"}</div>
                {item ? <>
                  {item.title && <h3>{item.title}</h3>}
                  <p className="ct-mod-content">{item.content}</p>
                  <div className="ct-mod-author">Posted by <strong>{item.pi_username}</strong> · Pi UID: {item.pi_uid}</div>
                  {item.status !== "published" && <div className="ct-mod-warning">This content is currently marked “{item.status}”.</div>}
                </> : <div className="ct-mod-warning">The reported content is no longer available.</div>}
                {report.details && <div className="ct-mod-details"><strong>Report details</strong><p>{report.details}</p></div>}
                <div className="ct-mod-meta">Reported {dateLabel(report.created_at)} · Reporter Pi UID: {report.reporter_pi_uid}</div>
                <div className="ct-mod-actions">
                  {report.status === "open" && <button onClick={() => void updateReport(report.id,"reviewing")} disabled={!!busy}><Eye size={15}/> Mark reviewing</button>}
                  {(report.status === "open" || report.status === "reviewing") && <>
                    <button className="resolve" onClick={() => void updateReport(report.id,"resolved")} disabled={!!busy}><CheckCircle2 size={15}/> Resolve</button>
                    <button className="dismiss" onClick={() => void updateReport(report.id,"dismissed")} disabled={!!busy}><XCircle size={15}/> Dismiss</button>
                    {item?.status === "published" && <button className="dismiss" onClick={() => void moderateContent(report.id,"remove_content")} disabled={!!busy}><XCircle size={15}/> Remove content</button>}
                    {report.target.type === "topic" && item?.status === "published" && <button onClick={() => void moderateContent(report.id,"lock_topic")} disabled={!!busy}><ShieldCheck size={15}/> Lock discussion</button>}
                    {report.target.type === "topic" && item?.status === "locked" && <button onClick={() => void moderateContent(report.id,"unlock_topic")} disabled={!!busy}><ShieldCheck size={15}/> Unlock discussion</button>}
                    {report.target.type === "topic" && item?.status !== "removed" && item?.is_pinned === false && <button onClick={() => void moderateContent(report.id,"pin_topic",item.id)} disabled={!!busy}><ShieldCheck size={15}/> Pin discussion</button>}
                    {report.target.type === "topic" && item?.status !== "removed" && item?.is_pinned === true && <button onClick={() => void moderateContent(report.id,"unpin_topic",item.id)} disabled={!!busy}><ShieldCheck size={15}/> Unpin discussion</button>}
                  </>}
                  {busy === report.id && <span className="ct-mod-working"><Clock3 size={14}/> Saving…</span>}
                </div>
              </article>;
            })}</div>
          }
        </section> : <section className="ct-mod-panel">
          <div className="ct-mod-toolbar">
            <div><h2>Moderation activity</h2><p>Recent actions performed by authorized CyberTrust moderators.</p></div>
            <button className="ct-mod-refresh" onClick={() => void loadHistory()} disabled={historyLoading}><RefreshCw size={15}/> Refresh</button>
          </div>
          {error && <div className="ct-mod-message error" role="alert">{error}</div>}
          {historyLoading ? <div className="ct-mod-empty">Loading moderation activity…</div> :
            events.length === 0 ? <div className="ct-mod-empty"><ShieldCheck size={24}/><strong>No activity recorded yet</strong><span>Moderator actions will appear here as they happen.</span></div> :
            <div className="ct-mod-list">{events.map(event => <article className="ct-mod-report" key={event.id}>
              <div className="ct-mod-report-top">
                <span className="ct-mod-reason"><ShieldCheck size={14}/>{event.action.replaceAll("_"," ")}</span>
                <span className="ct-mod-meta">{dateLabel(event.created_at)}</span>
              </div>
              <div className="ct-mod-content">Performed by <strong>{event.moderator_username}</strong></div>
              <div className="ct-mod-meta">
                {event.topic_id ? "Discussion: " + event.topic_id : ""}
                {event.reply_id ? "Reply: " + event.reply_id : ""}
                {event.report_id ? "Report: " + event.report_id : ""}\n                {event.target_moderator_pi_uid ? "Moderator: " + event.target_moderator_pi_uid : ""}
                {event.announcement_id ? "Announcement: " + event.announcement_id : ""}
              </div>
              {Object.keys(event.details || {}).length > 0 && <div className="ct-mod-details"><strong>Action details</strong><p>{JSON.stringify(event.details, null, 2)}</p></div>}
            </article>)}</div>
          }
        </section>}
      </div>
    </main>
    <style jsx>{`
      .ct-community-shell{min-height:100vh;background:#071722;color:#e8f4f5}
      .ct-community-main{margin-left:260px;min-height:100vh;padding:42px 34px 70px}
      .ct-mod-wrap{max-width:1060px;margin:0 auto}
      .ct-mod-back{display:inline-flex;align-items:center;gap:8px;color:#91c9ca;text-decoration:none;font-size:13px;font-weight:650;margin-bottom:28px}
      .ct-mod-hero{margin-bottom:30px}.ct-mod-kicker{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:11px;font-weight:800;letter-spacing:.13em}
      .ct-mod-hero h1{font-size:clamp(28px,4vw,40px);letter-spacing:-.04em;margin:12px 0 8px;color:#f2ffff}
      .ct-mod-hero p,.ct-mod-toolbar p{margin:0;color:#9bb4bd;font-size:14px;line-height:1.65}
      .ct-mod-team-link{display:flex;justify-content:flex-end;margin:-12px 0 14px}.ct-mod-team-link a{display:inline-flex;align-items:center;gap:8px;border:1px solid #367f79;border-radius:9px;background:#123b42;color:#aaf0e3;padding:9px 12px;text-decoration:none;font-size:12px;font-weight:750}.ct-mod-view-tabs{display:flex;gap:8px;margin:0 0 14px}
      .ct-mod-view-tabs button{border:1px solid #285361;border-radius:9px;background:transparent;color:#9dbac1;padding:10px 14px;font-size:12px;font-weight:750;cursor:pointer}
      .ct-mod-view-tabs button.active{background:#164b52;border-color:#3c9c91;color:#9bf0e3}
      .ct-mod-panel{border:1px solid #1e4652;border-radius:18px;background:linear-gradient(145deg,#0d2633,#091d29);padding:24px}
      .ct-mod-toolbar{display:flex;align-items:center;justify-content:space-between;gap:16px}.ct-mod-toolbar h2{margin:0 0 5px;font-size:19px}
      .ct-mod-refresh,.ct-mod-filters button,.ct-mod-actions button{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid #285361;border-radius:9px;background:#102f3c;color:#d7eeee;padding:9px 12px;font-size:12px;font-weight:700;cursor:pointer}
      .ct-mod-refresh:disabled,.ct-mod-actions button:disabled{opacity:.5;cursor:wait}
      .ct-mod-filters{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0}.ct-mod-filters button{background:transparent;color:#9dbac1;text-transform:capitalize}
      .ct-mod-filters button.active{background:#164b52;border-color:#3c9c91;color:#9bf0e3}
      .ct-mod-message{padding:12px 14px;border-radius:9px;margin:12px 0;font-size:13px}.ct-mod-message.error{background:#451f2a;color:#ffc4cd}.ct-mod-message.success{background:#123c37;color:#a4f0dc}
      .ct-mod-empty{min-height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#8faeb7;font-size:13px}.ct-mod-empty strong{color:#d9eeee;font-size:15px}
      .ct-mod-list{display:grid;gap:14px}.ct-mod-report{border:1px solid #214652;border-radius:13px;background:#0a202c;padding:18px}
      .ct-mod-report-top{display:flex;justify-content:space-between;gap:12px;align-items:center}.ct-mod-reason{display:flex;align-items:center;gap:7px;color:#f4c58c;text-transform:capitalize;font-size:12px;font-weight:800}
      .ct-mod-status{border-radius:20px;padding:5px 9px;font-size:10px;text-transform:uppercase;letter-spacing:.07em;font-weight:800;background:#273e4a;color:#b9d2d8}
      .ct-mod-status.open{background:#49351f;color:#ffd69a}.ct-mod-status.reviewing{background:#173d55;color:#a7dfff}.ct-mod-status.resolved{background:#16453c;color:#9cebd0}.ct-mod-status.dismissed{background:#3c2d3e;color:#e1c2ec}
      .ct-mod-target-label{margin-top:17px;color:#65cfc5;font-size:10px;font-weight:800;letter-spacing:.12em}
      .ct-mod-report h3{font-size:17px;margin:8px 0;color:#efffff}.ct-mod-content{white-space:pre-wrap;overflow-wrap:anywhere;color:#c1d5d9;font-size:13px;line-height:1.7;margin:8px 0}
      .ct-mod-author,.ct-mod-meta{color:#7899a4;font-size:11px;line-height:1.6}.ct-mod-author strong{color:#b6d9dc}
      .ct-mod-details{margin-top:14px;padding:12px;border-radius:9px;background:#102b37;color:#b9d1d6;font-size:12px}.ct-mod-details p{white-space:pre-wrap;margin:6px 0 0;line-height:1.6}
      .ct-mod-warning{margin-top:10px;color:#ffc98e;font-size:12px}.ct-mod-meta{margin-top:14px}
      .ct-mod-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px;padding-top:13px;border-top:1px solid #1c3a45}
      .ct-mod-actions button.resolve{border-color:#287c6c;background:#123e39;color:#a8f0da}.ct-mod-actions button.dismiss{border-color:#684657;background:#382633;color:#f1c5d1}
      .ct-mod-working{display:inline-flex;align-items:center;gap:6px;color:#91c9ca;font-size:11px}
      @media(max-width:900px){.ct-community-main{margin-left:0;padding:78px 16px 44px}.ct-mod-panel{padding:17px}.ct-mod-toolbar{align-items:flex-start}}
    `}</style>
  </div>;
}
