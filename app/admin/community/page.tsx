"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type Report = { id: string; reporter_id: string; topic_id: string | null; reply_id: string | null; reason: string; details: string | null; status: string; created_at: string };
type Topic = { id: string; title: string; status: string };
type Reply = { id: string; topic_id: string; content: string; status: string };
type Profile = { id: string; username: string | null; display_name: string | null };
type ModerationAction = { id: string; actor_id: string; actor_display_name: string | null; actor_username: string | null; topic_id: string | null; reply_id: string | null; report_id: string | null; action: string; previous_status: string | null; new_status: string | null; reason: string | null; created_at: string };

const reportStatuses = ["open", "reviewed", "dismissed", "actioned"] as const;
const contentStatuses = ["published", "hidden", "removed", "locked"] as const;

function formatDate(value: string) { return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }
function labelFor(value: string) { return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()); }

export default function CommunityModerationPage() {
  const supabase = useMemo(() => createClient(), []);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [root, setRoot] = useState(false);
  const [reports, setReports] = useState<Report[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [actions, setActions] = useState<ModerationAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true); setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAllowed(false); setLoading(false); return; }

    const [{ data: profile }, { data: isRoot }] = await Promise.all([
      supabase.from("profiles").select("role").eq("id", user.id).maybeSingle(),
      supabase.rpc("is_root_admin"),
    ]);
    const isModerator = profile?.role === "admin" || profile?.role === "consultant";
    setAllowed(isModerator); setRoot(isRoot === true);
    if (!isModerator) { setLoading(false); return; }

    const [{ data: reportData, error: reportError }, { data: topicData }, { data: replyData }] = await Promise.all([
      supabase.from("forum_reports").select("id,reporter_id,topic_id,reply_id,reason,details,status,created_at").order("created_at", { ascending: false }).limit(100),
      supabase.from("forum_topics").select("id,title,status").order("created_at", { ascending: false }).limit(100),
      supabase.from("forum_replies").select("id,topic_id,content,status").order("created_at", { ascending: false }).limit(200),
    ]);
    if (reportError) { setMessage("We could not load community moderation data."); setLoading(false); return; }

    const uniqueIds = [...new Set((reportData || []).map((item) => item.reporter_id))];
    const { data: profileData } = uniqueIds.length
      ? await supabase.from("community_public_profiles").select("id,username,display_name").in("id", uniqueIds)
      : { data: [] as Profile[] };

    let actionData: ModerationAction[] = [];
    if (isRoot === true) {
      const { data, error } = await supabase.rpc("root_list_moderation_actions");
      if (!error) actionData = (data || []) as ModerationAction[];
    }

    setReports((reportData || []) as Report[]); setTopics((topicData || []) as Topic[]); setReplies((replyData || []) as Reply[]);
    setProfiles((profileData || []) as Profile[]); setActions(actionData); setLoading(false);
  }

  useEffect(() => { void load(); const { data: { subscription } } = supabase.auth.onAuthStateChange(() => void load()); return () => subscription.unsubscribe(); }, [supabase]);

  async function recordAction(target: { topic_id?: string; reply_id?: string; report_id?: string }, action: string, previousStatus: string | null, newStatus: string | null) {
    const { error } = await supabase.rpc("record_forum_moderation_action", {
      p_topic_id: target.topic_id ?? null,
      p_reply_id: target.reply_id ?? null,
      p_report_id: target.report_id ?? null,
      p_action: action,
      p_previous_status: previousStatus,
      p_new_status: newStatus,
      p_reason: null,
    });
    if (error) setMessage("The moderation change was saved, but its audit entry could not be recorded.");
  }

  async function updateReport(id: string, status: string) {
    const previous = reports.find((report) => report.id === id)?.status ?? null;
    if (previous === status) return;
    const { error } = await supabase.from("forum_reports").update({ status }).eq("id", id);
    if (error) { setMessage("Could not update the report."); return; }
    const action = status === "dismissed" ? "dismiss_report" : status === "actioned" ? "action_report" : "review_report";
    await recordAction({ report_id: id }, action, previous, status);
    setReports((current) => current.map((report) => report.id === id ? { ...report, status } : report));
  }
  async function updateTopic(id: string, status: string) {
    const previous = topics.find((topic) => topic.id === id)?.status ?? null;
    if (previous === status) return;
    const { error } = await supabase.from("forum_topics").update({ status }).eq("id", id);
    if (error) { setMessage("Could not update the discussion."); return; }
    const action = status === "locked" ? "lock" : status === "removed" ? "remove" : status === "hidden" ? "hide" : "publish";
    await recordAction({ topic_id: id }, action, previous, status);
    setTopics((current) => current.map((topic) => topic.id === id ? { ...topic, status } : topic));
  }
  async function updateReply(id: string, status: string) {
    const previous = replies.find((reply) => reply.id === id)?.status ?? null;
    if (previous === status) return;
    const { error } = await supabase.from("forum_replies").update({ status }).eq("id", id);
    if (error) { setMessage("Could not update the reply."); return; }
    const action = status === "removed" ? "remove" : status === "hidden" ? "hide" : "publish";
    await recordAction({ reply_id: id }, action, previous, status);
    setReplies((current) => current.map((reply) => reply.id === id ? { ...reply, status } : reply));
  }

  const profileMap = new Map(profiles.map((profile) => [profile.id, profile]));
  const topicMap = new Map(topics.map((topic) => [topic.id, topic]));
  const replyMap = new Map(replies.map((reply) => [reply.id, reply]));

  if (loading) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading community moderation…</div></section></main>;
  if (allowed === false) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>COMMUNITY MODERATION</span><h1>Access restricted</h1><p>This area is available only to authorised administrators and consultants.</p><Link className="button primary" href="/community">Back to Community</Link></div></section></main>;

  return <main className="admin-statistics-page"><section className="admin-statistics-shell">
    <header className="admin-statistics-hero"><div className="admin-eyebrow">VERIFY BEFORE YOU TRUST</div><h1>Community Moderation</h1><p>Review reports and keep discussions useful, respectful and safe.</p></header>
    <div className="admin-statistics-notice"><strong>{root ? "ROOT ADMIN VIEW" : "MODERATOR VIEW"}</strong><span>Use moderation actions carefully. Removing or hiding content should be based on the community rules and the reported issue.</span></div>
    {message && <div className="admin-error" style={{ marginBottom: "1.5rem" }}>{message}</div>}

    <section className="admin-stat-section"><div className="admin-section-heading"><span>01 — REPORTS</span><h2>Reported content</h2></div>
      {!reports.length ? <div className="admin-overview-card"><strong>No reports yet.</strong><small>The community has no moderation reports to review.</small></div> : <div style={{ display: "grid", gap: "1rem" }}>{reports.map((report) => { const reporter = profileMap.get(report.reporter_id); const topic = report.topic_id ? topicMap.get(report.topic_id) : null; const reply = report.reply_id ? replyMap.get(report.reply_id) : null; const target = topic ? topic.title : reply ? reply.content : "Unavailable content"; return <article className="admin-overview-card" key={report.id}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}><div><span>{labelFor(report.reason)} · {formatDate(report.created_at)}</span><strong style={{ display: "block", marginTop: ".4rem" }}>{target.slice(0, 240)}</strong><small>Reported by {reporter?.display_name || reporter?.username || "Community member"}</small>{report.details && <p style={{ marginTop: ".7rem" }}>{report.details}</p>}</div><select value={report.status} onChange={(event) => void updateReport(report.id, event.target.value)} aria-label="Report status">{reportStatuses.map((status) => <option key={status} value={status}>{labelFor(status)}</option>)}</select></div><small style={{ display: "block", marginTop: ".7rem" }}>{topic ? `Topic status: ${labelFor(topic.status)}` : reply ? `Reply status: ${labelFor(reply.status)}` : "Target no longer available"}</small></article>; })}</div>}
    </section>

    <section className="admin-stat-section"><div className="admin-section-heading"><span>02 — DISCUSSIONS</span><h2>Content controls</h2></div><div style={{ display: "grid", gap: "1rem" }}>{topics.map((topic) => <article className="admin-overview-card" key={topic.id}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}><div><Link href={`/community/${topic.id}`} style={{ fontWeight: 800 }}>{topic.title}</Link><small style={{ display: "block", marginTop: ".35rem" }}>Current status: {labelFor(topic.status)}</small></div><select value={topic.status} onChange={(event) => void updateTopic(topic.id, event.target.value)} aria-label={`Status for ${topic.title}`}>{contentStatuses.map((status) => <option key={status} value={status}>{labelFor(status)}</option>)}</select></div></article>)}</div></section>

    <section className="admin-stat-section"><div className="admin-section-heading"><span>03 — REPLIES</span><h2>Reply controls</h2></div><div style={{ display: "grid", gap: "1rem" }}>{replies.map((reply) => <article className="admin-overview-card" key={reply.id}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}><div><small>Reply in discussion</small><p style={{ margin: ".35rem 0 0" }}>{reply.content.slice(0, 280)}</p><small>Current status: {labelFor(reply.status)}</small></div><select value={reply.status} onChange={(event) => void updateReply(reply.id, event.target.value)} aria-label="Reply status">{contentStatuses.filter((status) => status !== "locked").map((status) => <option key={status} value={status}>{labelFor(status)}</option>)}</select></div></article>)}</div></section>

    {root && <section className="admin-stat-section"><div className="admin-section-heading"><span>04 — ACCOUNTABILITY</span><h2>Moderation audit trail</h2></div>{!actions.length ? <div className="admin-overview-card"><strong>No moderation actions recorded yet.</strong><small>Future moderation changes will appear here with the acting administrator, target, status transition and timestamp.</small></div> : <div style={{ display: "grid", gap: "1rem" }}>{actions.map((entry) => <article className="admin-overview-card" key={entry.id}><strong>{labelFor(entry.action)}</strong><small style={{ display: "block", marginTop: ".35rem" }}>{entry.actor_display_name || entry.actor_username || "Administrator"} · {formatDate(entry.created_at)}</small><small style={{ display: "block", marginTop: ".35rem" }}>{entry.previous_status ? `${labelFor(entry.previous_status)} → ${labelFor(entry.new_status || "")}` : `New status: ${labelFor(entry.new_status || "")}`}</small></article>)}</div>}</section>}

    <footer className="admin-statistics-footer"><Link href="/community">Back to Community</Link>{root && <Link href="/admin/users">Root Administration</Link>}<button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh moderation</button></footer>
  </section></main>;
}
