"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Hero } from "@/components/ui";
import { createClient } from "@/lib/browser-client";

type Report = { id: string; reporter_id: string; topic_id: string | null; reply_id: string | null; reason: string; details: string | null; status: string; created_at: string };
type Profile = { id: string; display_name: string | null; username: string | null };
type Topic = { id: string; title: string; status: string };
type Reply = { id: string; topic_id: string; content: string; status: string };

export default function CommunityModeration() {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [reports, setReports] = useState<Report[]>([]);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [topics, setTopics] = useState<Record<string, Topic>>({});
  const [replies, setReplies] = useState<Record<string, Reply>>({});
  const [filter, setFilter] = useState("open");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function load() {
    setError("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.replace("/login?next=/security-hub/community-moderation"); return; }
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    if (!profile || !["admin", "consultant"].includes(profile.role)) { setAllowed(false); setChecking(false); return; }
    setAllowed(true);
    let query = supabase.from("forum_reports").select("id,reporter_id,topic_id,reply_id,reason,details,status,created_at").order("created_at", { ascending: false }).limit(100);
    if (filter !== "all") query = query.eq("status", filter);
    const { data, error: reportError } = await query;
    if (reportError) { setError("We could not load community reports."); setChecking(false); return; }
    const rows = (data || []) as Report[];
    setReports(rows);
    const ids = [...new Set(rows.flatMap((r) => [r.reporter_id, r.topic_id, r.reply_id].filter(Boolean) as string[]))];
    const [{ data: ps }, { data: ts }, { data: rs }] = await Promise.all([
      rows.length ? supabase.from("profiles").select("id,display_name,username").in("id", rows.map((r) => r.reporter_id)) : Promise.resolve({ data: [] as Profile[] }),
      rows.some((r) => r.topic_id) ? supabase.from("forum_topics").select("id,title,status").in("id", rows.filter((r) => r.topic_id).map((r) => r.topic_id!)) : Promise.resolve({ data: [] as Topic[] }),
      rows.some((r) => r.reply_id) ? supabase.from("forum_replies").select("id,topic_id,content,status").in("id", rows.filter((r) => r.reply_id).map((r) => r.reply_id!)) : Promise.resolve({ data: [] as Reply[] }),
    ]);
    setProfiles(Object.fromEntries((ps || []).map((p) => [p.id, p])));
    setTopics(Object.fromEntries((ts || []).map((t) => [t.id, t])));
    setReplies(Object.fromEntries((rs || []).map((r) => [r.id, r])));
    void ids;
    setChecking(false);
  }

  useEffect(() => { void load(); }, [filter]);

  async function moderate(report: Report, action: "reviewed" | "dismissed" | "actioned", contentAction?: "hide" | "lock" | "unlock") {
    setBusy(report.id); setError("");
    if (contentAction) {
      if (report.topic_id) {
        const nextStatus = contentAction === "hide" ? "hidden" : contentAction === "lock" ? "locked" : "published";
        const { error: e } = await supabase.from("forum_topics").update({ status: nextStatus }).eq("id", report.topic_id);
        if (e) setError(e.message);
      } else if (report.reply_id && contentAction === "hide") {
        const { error: e } = await supabase.from("forum_replies").update({ status: "hidden" }).eq("id", report.reply_id);
        if (e) setError(e.message);
      }
    }
    const { error: reportError } = await supabase.from("forum_reports").update({ status: action }).eq("id", report.id);
    if (reportError) setError(reportError.message);
    setBusy("");
    await load();
  }

  if (checking) return <main><section className="section narrow"><div className="card">Checking moderation access…</div></section></main>;
  if (!allowed) return <main><Hero eyebrow="COMMUNITY MODERATION" title="Access restricted">Only authorized administrators and consultants can manage community reports.</Hero><section className="section narrow"><div className="card"><p>Your account does not have moderation privileges.</p><Link className="button secondary" href="/security-hub">Return to Security Hub</Link></div></section></main>;

  return <main>
    <Hero eyebrow="COMMUNITY MODERATION" title="Review community reports">Handle reported discussions and replies without exposing moderation controls to ordinary members.</Hero>
    <section className="section">
      <div className="card" style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", alignItems: "center", marginBottom: "1.2rem" }}>
        {[["open","Open"],["reviewed","Reviewed"],["actioned","Actioned"],["dismissed","Dismissed"],["all","All"]].map(([value,label]) => <button key={value} className={filter === value ? "button primary" : "button secondary"} onClick={() => setFilter(value)}>{label}</button>)}
        <Link className="button secondary" href="/community" style={{ marginLeft: "auto" }}>View Community</Link>
      </div>
      {error && <div className="notice" role="alert" style={{ marginBottom: "1rem" }}>{error}</div>}
      <div className="section-heading"><small>REPORT QUEUE</small><h2>{reports.length} report{reports.length === 1 ? "" : "s"}</h2><p>Review the reported content, decide what action is appropriate, then record the report outcome.</p></div>
      <div className="grid">
        {reports.map((report) => {
          const reporter = profiles[report.reporter_id];
          const topic = report.topic_id ? topics[report.topic_id] : null;
          const reply = report.reply_id ? replies[report.reply_id] : null;
          return <article className="card" key={report.id}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}><small>{report.reason.replace("_", " ").toUpperCase()}</small><strong>{report.status.toUpperCase()}</strong></div>
            <h3 style={{ marginTop: ".6rem" }}>{topic ? topic.title : "Reported reply"}</h3>
            {reply && <p style={{ borderLeft: "3px solid var(--brand-gold)", paddingLeft: ".8rem" }}>{reply.content}</p>}
            <p>{report.details || "No additional details provided."}</p>
            <small>Reported by {reporter?.display_name || reporter?.username || "Community member"} · {new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(report.created_at))}</small>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", marginTop: "1rem" }}>
              {topic && <Link className="button secondary" href={`/community/${topic.id}`}>Open discussion</Link>}
              {report.status === "open" && <>
                <button className="button secondary" disabled={busy === report.id} onClick={() => void moderate(report, "dismissed")}>Dismiss</button>
                {topic && <button className="button secondary" disabled={busy === report.id} onClick={() => void moderate(report, "actioned", "lock")}>Lock topic</button>}
                {topic && <button className="button secondary" disabled={busy === report.id} onClick={() => void moderate(report, "actioned", "hide")}>Hide topic</button>}
                {reply && <button className="button secondary" disabled={busy === report.id} onClick={() => void moderate(report, "actioned", "hide")}>Hide reply</button>}
                <button className="button primary" disabled={busy === report.id} onClick={() => void moderate(report, "reviewed")}>{busy === report.id ? "Saving…" : "Mark reviewed"}</button>
              </>}
            </div>
          </article>;
        })}
      </div>
      {!reports.length && <div className="card"><h3>No reports in this queue.</h3><p>That is good news. Keep reviewing new reports as they arrive.</p></div>}
    </section>
    <section className="section narrow"><div className="callout"><strong>Moderation principle</strong><p>Act on content based on the community rules and evidence. Do not treat a report itself as proof that a claim is false or that a user is malicious.</p></div></section>
  </main>;
}
