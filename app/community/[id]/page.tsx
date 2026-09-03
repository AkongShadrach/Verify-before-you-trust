"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Explain } from "@/components/ui";
import { createClient } from "@/lib/browser-client";

type Topic = {
  id: string;
  author_id: string;
  category: string;
  title: string;
  content: string;
  status: string;
  is_pinned: boolean;
  view_count: number;
  created_at: string;
};

type Profile = { id: string; username: string | null; display_name: string | null; avatar_url: string | null };
type Reaction = "helpful" | "insightful";
type Reply = { id: string; topic_id: string; author_id: string; content: string; created_at: string };
type ReplyView = Reply & { author: Profile | null; helpful: number; insightful: number; mine: Reaction[] };

function initials(profile: Profile | null) { return (profile?.display_name || profile?.username || "U").trim().slice(0, 1).toUpperCase(); }
function formatDate(value: string) { return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }

export default function CommunityDiscussion() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [author, setAuthor] = useState<Profile | null>(null);
  const [replies, setReplies] = useState<ReplyView[]>([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [topicReactions, setTopicReactions] = useState({ helpful: 0, insightful: 0, mine: [] as Reaction[] });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [reporting, setReporting] = useState(false);
  const [reportReason, setReportReason] = useState("spam");
  const [reportDetails, setReportDetails] = useState("");
  const [reportSaving, setReportSaving] = useState(false);
  const [reportingReplyId, setReportingReplyId] = useState("");
  const [replyReportReason, setReplyReportReason] = useState("spam");
  const [replyReportDetails, setReplyReportDetails] = useState("");
  const [replyReportSaving, setReplyReportSaving] = useState(false);
  const [editingTopic, setEditingTopic] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editSaving, setEditSaving] = useState(false);
  const [editingReplyId, setEditingReplyId] = useState("");
  const [editReplyText, setEditReplyText] = useState("");
  const [replyEditSaving, setReplyEditSaving] = useState(false);
  const [deleteSaving, setDeleteSaving] = useState("");

  async function load() {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    const userId = user?.id || "";
    setCurrentUserId(userId);
    setIsLoggedIn(Boolean(user));

    const { data: topicData, error } = await supabase.from("forum_topics")
      .select("id,author_id,category,title,content,status,is_pinned,view_count,created_at")
      .eq("id", params.id).maybeSingle();
    if (error || !topicData) { setMessage("This discussion could not be found."); setLoading(false); return; }

    const currentTopic = topicData as Topic;
    setTopic(currentTopic);
    const [{ data: profile }, { data: replyData }, { data: topicReactionData }] = await Promise.all([
      supabase.from("community_public_profiles").select("id,username,display_name,avatar_url").eq("id", currentTopic.author_id).maybeSingle(),
      supabase.from("forum_replies").select("id,topic_id,author_id,content,created_at").eq("topic_id", currentTopic.id).eq("status", "published").order("created_at", { ascending: true }),
      supabase.from("forum_topic_reactions").select("user_id,reaction").eq("topic_id", currentTopic.id),
    ]);
    setAuthor((profile as Profile | null) || null);
    const rows = (replyData || []) as Reply[];
    const ids = [...new Set(rows.map((reply) => reply.author_id))];
    const { data: profiles } = ids.length ? await supabase.from("community_public_profiles").select("id,username,display_name,avatar_url").in("id", ids) : { data: [] as Profile[] };
    const profileMap = new Map((profiles || []).map((item) => [item.id, item as Profile]));
    const replyIds = rows.map((reply) => reply.id);
    const { data: replyReactionData } = replyIds.length ? await supabase.from("forum_reply_reactions").select("reply_id,user_id,reaction").in("reply_id", replyIds) : { data: [] as { reply_id: string; user_id: string; reaction: Reaction }[] };
    const topicReactionRows = (topicReactionData || []) as Array<{ user_id: string; reaction: Reaction }>;
    setTopicReactions({ helpful: topicReactionRows.filter((item) => item.reaction === "helpful").length, insightful: topicReactionRows.filter((item) => item.reaction === "insightful").length, mine: topicReactionRows.filter((item) => item.user_id === userId).map((item) => item.reaction) });
    const replyReactionRows = (replyReactionData || []) as Array<{ reply_id: string; user_id: string; reaction: Reaction }>;
    setReplies(rows.map((reply) => {
      const reactions = replyReactionRows.filter((item) => item.reply_id === reply.id);
      return { ...reply, author: profileMap.get(reply.author_id) || null, helpful: reactions.filter((item) => item.reaction === "helpful").length, insightful: reactions.filter((item) => item.reaction === "insightful").length, mine: reactions.filter((item) => item.user_id === userId).map((item) => item.reaction) };
    }));
    setLoading(false);
  }

  useEffect(() => {
    void load();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => { setIsLoggedIn(Boolean(session?.user)); setCurrentUserId(session?.user?.id || ""); });
    return () => subscription.unsubscribe();
  }, [params.id, supabase]);

  useEffect(() => {
    let active = true;
    async function recordView() {
      const { error } = await supabase.rpc("increment_forum_topic_view_count", { topic_id: params.id });
      if (!error && active) setTopic((current) => current ? { ...current, view_count: current.view_count + 1 } : current);
    }
    void recordView();
    return () => { active = false; };
  }, [params.id, supabase]);

  function beginTopicEdit() { if (!topic) return; setEditTitle(topic.title); setEditContent(topic.content); setMessage(""); setEditingTopic(true); }

  async function saveTopicEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!topic || topic.author_id !== currentUserId || topic.status !== "published") return;
    const cleanTitle = editTitle.trim(), cleanContent = editContent.trim();
    if (cleanTitle.length < 5 || cleanContent.length < 10) { setMessage("Use a title of at least 5 characters and discussion content of at least 10 characters."); return; }
    setEditSaving(true); setMessage("");
    const { error } = await supabase.from("forum_topics").update({ title: cleanTitle, excerpt: cleanContent.slice(0, 220), content: cleanContent }).eq("id", topic.id).eq("author_id", currentUserId);
    setEditSaving(false);
    if (error) { setMessage("Could not update your discussion. Please try again."); return; }
    setEditingTopic(false); await load(); setMessage("Discussion updated.");
  }

  async function removeTopic() {
    if (!topic || topic.author_id !== currentUserId || topic.status !== "published") return;
    if (!window.confirm("Remove this discussion from the community? It will no longer be publicly visible.")) return;
    setDeleteSaving("topic"); setMessage("");
    const { error } = await supabase.from("forum_topics").update({ status: "removed" }).eq("id", topic.id).eq("author_id", currentUserId).eq("status", "published");
    setDeleteSaving("");
    if (error) { setMessage("Could not remove your discussion. Please try again."); return; }
    router.push("/community");
  }

  function beginReplyEdit(reply: ReplyView) { setEditingReplyId(reply.id); setEditReplyText(reply.content); setMessage(""); }

  async function saveReplyEdit(event: FormEvent<HTMLFormElement>, replyId: string) {
    event.preventDefault();
    const cleanContent = editReplyText.trim();
    if (!cleanContent || cleanContent.length > 5000) { setMessage("Reply content must contain between 1 and 5,000 characters."); return; }
    setReplyEditSaving(true); setMessage("");
    const { error } = await supabase.from("forum_replies").update({ content: cleanContent }).eq("id", replyId).eq("author_id", currentUserId).eq("status", "published");
    setReplyEditSaving(false);
    if (error) { setMessage("Could not update your reply. Please try again."); return; }
    setEditingReplyId(""); await load(); setMessage("Reply updated.");
  }

  async function removeReply(replyId: string) {
    const reply = replies.find((item) => item.id === replyId);
    if (!reply || reply.author_id !== currentUserId) return;
    if (!window.confirm("Remove this reply from the community?")) return;
    setDeleteSaving(replyId); setMessage("");
    const { error } = await supabase.from("forum_replies").update({ status: "removed" }).eq("id", replyId).eq("author_id", currentUserId).eq("status", "published");
    setDeleteSaving("");
    if (error) { setMessage("Could not remove your reply. Please try again."); return; }
    await load(); setMessage("Reply removed.");
  }

  async function toggleTopicReaction(reaction: Reaction) {
    if (!isLoggedIn) { router.push(`/login?next=/community/${params.id}`); return; }
    const { data: { user } } = await supabase.auth.getUser(); if (!user) return;
    setMessage("");
    if (topicReactions.mine.includes(reaction)) await supabase.from("forum_topic_reactions").delete().eq("topic_id", params.id).eq("user_id", user.id).eq("reaction", reaction);
    else await supabase.from("forum_topic_reactions").insert({ topic_id: params.id, user_id: user.id, reaction });
    await load();
  }

  async function toggleReplyReaction(replyId: string, reaction: Reaction) {
    if (!isLoggedIn) { router.push(`/login?next=/community/${params.id}`); return; }
    const { data: { user } } = await supabase.auth.getUser(); if (!user) return;
    const current = replies.find((reply) => reply.id === replyId); if (!current) return;
    setMessage("");
    if (current.mine.includes(reaction)) await supabase.from("forum_reply_reactions").delete().eq("reply_id", replyId).eq("user_id", user.id).eq("reaction", reaction);
    else await supabase.from("forum_reply_reactions").insert({ reply_id: replyId, user_id: user.id, reaction });
    await load();
  }

  async function submitTopicReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isLoggedIn) { router.push(`/login?next=/community/${params.id}`); return; }
    setReportSaving(true); setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setReportSaving(false); router.push(`/login?next=/community/${params.id}`); return; }
    const { error } = await supabase.from("forum_reports").insert({ reporter_id: user.id, topic_id: params.id, reason: reportReason, details: reportDetails.trim() || null, status: "open" });
    setReportSaving(false);
    if (error) { setMessage("We could not submit that report. Please try again."); return; }
    setReportDetails(""); setReporting(false); setMessage("Report submitted. Thank you for helping keep the community safe.");
  }

  async function submitReplyReport(event: FormEvent<HTMLFormElement>, replyId: string) {
    event.preventDefault();
    if (!isLoggedIn) { router.push(`/login?next=/community/${params.id}`); return; }
    setReplyReportSaving(true); setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setReplyReportSaving(false); router.push(`/login?next=/community/${params.id}`); return; }
    const { error } = await supabase.from("forum_reports").insert({ reporter_id: user.id, reply_id: replyId, reason: replyReportReason, details: replyReportDetails.trim() || null, status: "open" });
    setReplyReportSaving(false);
    if (error) { setMessage("We could not submit that report. Please try again."); return; }
    setReplyReportDetails(""); setReportingReplyId(""); setMessage("Reply report submitted. Thank you for helping keep the community safe.");
  }

  async function submitReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setMessage(""); const cleanReply = replyText.trim();
    if (!cleanReply) return;
    if (!isLoggedIn) { router.push(`/login?next=/community/${params.id}`); return; }
    if (topic?.status === "locked") { setMessage("This discussion is locked and no longer accepts replies."); return; }
    setSaving(true); const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setSaving(false); router.push(`/login?next=/community/${params.id}`); return; }
    const { error } = await supabase.from("forum_replies").insert({ topic_id: params.id, author_id: user.id, content: cleanReply, status: "published" });
    setSaving(false); if (error) { setMessage(error.message || "Could not publish your reply."); return; }
    setReplyText(""); await load();
  }

  if (loading) return <main><section className="section narrow"><div className="card"><p>Loading discussion...</p></div></section></main>;
  if (!topic) return <main><section className="section narrow"><div className="card"><h2>Discussion unavailable</h2><p>{message}</p><Link className="button primary" href="/community">Back to Community</Link></div></section></main>;
  const ownsTopic = topic.author_id === currentUserId && topic.status === "published" && !topic.is_pinned;

  return <main>
    <section className="section narrow" style={{ paddingTop: "2rem" }}>
      <Link href="/community" style={{ fontWeight: 800 }}>← Back to Community</Link>
      <article className="card" style={{ marginTop: "1.25rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}><small>{topic.category}</small>{topic.is_pinned && <strong style={{ color: "var(--brand-gold)" }}>PINNED</strong>}</div>
        {editingTopic ? <form onSubmit={saveTopicEdit} style={{ marginTop: "1rem" }}><label style={{ display: "grid", gap: ".4rem" }}><strong>Title</strong><input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} maxLength={180} /></label><label style={{ display: "grid", gap: ".4rem", marginTop: ".9rem" }}><strong>Discussion</strong><textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} maxLength={10000} rows={8} /></label><div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: ".9rem" }}><button className="button primary" disabled={editSaving}>{editSaving ? "Saving..." : "Save changes"}</button><button className="button secondary" type="button" onClick={() => setEditingTopic(false)}>Cancel</button></div></form> : <><h1 style={{ marginTop: ".7rem" }}>{topic.title}</h1><div style={{ display: "flex", alignItems: "center", gap: ".65rem", color: "#64737c", fontSize: ".9rem", marginBottom: "1.2rem" }}>{author?.avatar_url ? <img src={author.avatar_url} alt="" style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover" }} /> : <span style={{ width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--blue)", color: "white", fontWeight: 800 }}>{initials(author)}</span>}<Link href={`/community/profile/${author?.id || topic.author_id}`}>{author?.display_name || author?.username || "Community member"}</Link><span>·</span><span>{formatDate(topic.created_at)}</span><span>·</span><span>{topic.view_count.toLocaleString()} views</span></div><div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{topic.content}</div></>}
        <div style={{ display: "flex", gap: ".55rem", flexWrap: "wrap", marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid rgba(0,0,0,.08)" }}><button type="button" className={topicReactions.mine.includes("helpful") ? "button primary" : "button secondary"} onClick={() => void toggleTopicReaction("helpful")}>Helpful · {topicReactions.helpful}</button><button type="button" className={topicReactions.mine.includes("insightful") ? "button primary" : "button secondary"} onClick={() => void toggleTopicReaction("insightful")}>Insightful · {topicReactions.insightful}</button>{ownsTopic && !editingTopic && <button type="button" className="button secondary" onClick={beginTopicEdit}>Edit</button>}{ownsTopic && !editingTopic && <button type="button" className="button secondary" disabled={deleteSaving === "topic"} onClick={() => void removeTopic()}>{deleteSaving === "topic" ? "Removing..." : "Remove"}</button>}{isLoggedIn && !ownsTopic && <button type="button" className="button secondary" onClick={() => setReporting((value) => !value)}>Report</button>}</div>
        {reporting && <form onSubmit={submitTopicReport} className="result" style={{ marginTop: "1rem" }}><strong>Report this discussion</strong><p>Use reports for spam, scams, harassment, privacy concerns or unsafe advice.</p><label style={{ display: "grid", gap: ".4rem", marginTop: ".8rem" }}><strong>Reason</strong><select value={reportReason} onChange={(e) => setReportReason(e.target.value)}><option value="spam">Spam</option><option value="scam">Scam or suspicious activity</option><option value="harassment">Harassment</option><option value="privacy">Privacy concern</option><option value="unsafe_advice">Unsafe advice</option><option value="other">Other</option></select></label><label style={{ display: "grid", gap: ".4rem", marginTop: ".8rem" }}><strong>Details (optional)</strong><textarea value={reportDetails} onChange={(e) => setReportDetails(e.target.value)} maxLength={2000} rows={4} placeholder="Tell the moderation team what needs attention..." /></label><div style={{ display: "flex", gap: ".7rem", flexWrap: "wrap", marginTop: ".8rem" }}><button className="button primary" disabled={reportSaving}>{reportSaving ? "Submitting..." : "Submit report"}</button><button className="button secondary" type="button" onClick={() => setReporting(false)}>Cancel</button></div></form>}
      </article>
      <div className="result" style={{ marginTop: "1rem" }}><strong>VERIFY BEFORE YOU TRUST.</strong><p>Community discussions are useful starting points, not automatic proof. Verify important claims independently.</p><Explain term="Stay safe">Never share passwords, OTPs, PINs, recovery phrases, private keys or other secrets in a discussion.</Explain></div>
      <section style={{ marginTop: "2rem" }}>
        <div className="section-heading"><small>REPLIES</small><h2>{replies.length} {replies.length === 1 ? "reply" : "replies"}</h2></div>
        <div style={{ display: "grid", gap: "1rem" }}>{replies.map((reply) => { const ownsReply = reply.author_id === currentUserId; return <article className="card" key={reply.id}>
          <div style={{ display: "flex", alignItems: "center", gap: ".65rem", color: "#64737c", fontSize: ".88rem", marginBottom: ".8rem" }}>{reply.author?.avatar_url ? <img src={reply.author.avatar_url} alt="" style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover" }} /> : <span style={{ width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--blue)", color: "white", fontWeight: 800 }}>{initials(reply.author)}</span>}<Link href={`/community/profile/${reply.author?.id || reply.author_id}`} style={{ fontWeight: 800, color: "var(--blue)" }}>{reply.author?.display_name || reply.author?.username || "Community member"}</Link><span>·</span><span>{formatDate(reply.created_at)}</span></div>
          {editingReplyId === reply.id ? <form onSubmit={(event) => void saveReplyEdit(event, reply.id)}><textarea value={editReplyText} onChange={(e) => setEditReplyText(e.target.value)} rows={6} maxLength={5000} /><div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: ".7rem" }}><button className="button primary" disabled={replyEditSaving}>{replyEditSaving ? "Saving..." : "Save changes"}</button><button className="button secondary" type="button" onClick={() => setEditingReplyId("")}>Cancel</button></div></form> : <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.75, margin: 0 }}>{reply.content}</p>}
          <div style={{ display: "flex", gap: ".55rem", flexWrap: "wrap", marginTop: "1rem" }}><button type="button" className={reply.mine.includes("helpful") ? "button primary" : "button secondary"} style={{ padding: ".45rem .7rem", fontSize: ".82rem" }} onClick={() => void toggleReplyReaction(reply.id, "helpful")}>Helpful · {reply.helpful}</button><button type="button" className={reply.mine.includes("insightful") ? "button primary" : "button secondary"} style={{ padding: ".45rem .7rem", fontSize: ".82rem" }} onClick={() => void toggleReplyReaction(reply.id, "insightful")}>Insightful · {reply.insightful}</button>{ownsReply && editingReplyId !== reply.id && <button type="button" className="button secondary" style={{ padding: ".45rem .7rem", fontSize: ".82rem" }} onClick={() => beginReplyEdit(reply)}>Edit</button>}{ownsReply && editingReplyId !== reply.id && <button type="button" className="button secondary" disabled={deleteSaving === reply.id} onClick={() => void removeReply(reply.id)}>{deleteSaving === reply.id ? "Removing..." : "Remove"}</button>}{isLoggedIn && !ownsReply && <button type="button" className="button secondary" style={{ padding: ".45rem .7rem", fontSize: ".82rem" }} onClick={() => { setReportingReplyId(reportingReplyId === reply.id ? "" : reply.id); setMessage(""); }}>Report</button>}</div>
          {reportingReplyId === reply.id && <form onSubmit={(event) => void submitReplyReport(event, reply.id)} className="result" style={{ marginTop: ".9rem" }}><strong>Report this reply</strong><label style={{ display: "grid", gap: ".4rem", marginTop: ".7rem" }}><strong>Reason</strong><select value={replyReportReason} onChange={(e) => setReplyReportReason(e.target.value)}><option value="spam">Spam</option><option value="scam">Scam or suspicious activity</option><option value="harassment">Harassment</option><option value="privacy">Privacy concern</option><option value="unsafe_advice">Unsafe advice</option><option value="other">Other</option></select></label><label style={{ display: "grid", gap: ".4rem", marginTop: ".7rem" }}><strong>Details (optional)</strong><textarea value={replyReportDetails} onChange={(e) => setReplyReportDetails(e.target.value)} maxLength={2000} rows={3} placeholder="Tell the moderation team what needs attention..." /></label><div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: ".7rem" }}><button className="button primary" disabled={replyReportSaving}>{replyReportSaving ? "Submitting..." : "Submit report"}</button><button className="button secondary" type="button" onClick={() => setReportingReplyId("")}>Cancel</button></div></form>}
        </article>; })}</div>
      </section>
      <section style={{ marginTop: "2rem" }}>{message && <div className="notice" role="alert" style={{ marginBottom: "1rem" }}>{message}</div>}{topic.status === "locked" ? <div className="notice"><strong>Discussion locked</strong><p>This discussion is no longer accepting new replies.</p></div> : <form className="card" onSubmit={submitReply}><small>JOIN THE CONVERSATION</small><h3>{isLoggedIn ? "Add a reply" : "Sign in to reply"}</h3><textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} rows={6} maxLength={5000} placeholder="Share a useful, respectful response..." disabled={!isLoggedIn || saving} /><div style={{ marginTop: ".8rem", display: "flex", gap: ".7rem", flexWrap: "wrap" }}><button className="button primary" type="submit" disabled={saving}>{saving ? "Publishing..." : isLoggedIn ? "Post reply" : "Sign in to reply"}</button>{!isLoggedIn && <Link className="button secondary" href={`/login?next=/community/${params.id}`}>Sign in</Link>}</div></form>}</section>
    </section>
  </main>;
}
