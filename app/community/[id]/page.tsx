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
  created_at: string;
};

type Profile = {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
};

type Reply = {
  id: string;
  topic_id: string;
  author_id: string;
  content: string;
  created_at: string;
};

function initials(profile: Profile | null) {
  return (profile?.display_name || profile?.username || "U").trim().slice(0, 1).toUpperCase();
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default function CommunityDiscussion() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [author, setAuthor] = useState<Profile | null>(null);
  const [replies, setReplies] = useState<Array<Reply & { author: Profile | null }>>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    const { data: topicData, error } = await supabase
      .from("forum_topics")
      .select("id,author_id,category,title,content,status,is_pinned,created_at")
      .eq("id", params.id)
      .maybeSingle();

    if (error || !topicData) {
      setMessage("This discussion could not be found.");
      setLoading(false);
      return;
    }

    const currentTopic = topicData as Topic;
    setTopic(currentTopic);

    const [{ data: profile }, { data: replyData }] = await Promise.all([
      supabase.from("community_public_profiles").select("id,username,display_name,avatar_url").eq("id", currentTopic.author_id).maybeSingle(),
      supabase.from("forum_replies").select("id,topic_id,author_id,content,created_at").eq("topic_id", currentTopic.id).eq("status", "published").order("created_at", { ascending: true }),
    ]);

    setAuthor((profile as Profile | null) || null);
    const rows = (replyData || []) as Reply[];
    const ids = [...new Set(rows.map((reply) => reply.author_id))];
    const { data: profiles } = ids.length
      ? await supabase.from("community_public_profiles").select("id,username,display_name,avatar_url").in("id", ids)
      : { data: [] as Profile[] };
    const map = new Map((profiles || []).map((item) => [item.id, item as Profile]));
    setReplies(rows.map((reply) => ({ ...reply, author: map.get(reply.author_id) || null })));
    setLoading(false);
  }

  useEffect(() => {
    void load();
    supabase.auth.getUser().then(({ data: { user } }) => setIsLoggedIn(Boolean(user)));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setIsLoggedIn(Boolean(session?.user)));
    return () => subscription.unsubscribe();
  }, [params.id, supabase]);

  async function submitReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (!replyText.trim()) return;
    if (!isLoggedIn) {
      router.push(`/login?next=/community/${params.id}`);
      return;
    }
    if (topic?.status === "locked") {
      setMessage("This discussion is locked and no longer accepts replies.");
      return;
    }

    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setSaving(false);
      router.push(`/login?next=/community/${params.id}`);
      return;
    }

    const { error } = await supabase.from("forum_replies").insert({
      topic_id: params.id,
      author_id: user.id,
      content: replyText.trim(),
      status: "published",
    });
    setSaving(false);
    if (error) {
      setMessage(error.message || "Could not publish your reply.");
      return;
    }
    setReplyText("");
    await load();
  }

  if (loading) {
    return <main><section className="section narrow"><div className="card"><p>Loading discussion...</p></div></section></main>;
  }

  if (!topic) {
    return <main><section className="section narrow"><div className="card"><h2>Discussion unavailable</h2><p>{message}</p><Link className="button primary" href="/community">Back to Community</Link></div></section></main>;
  }

  return (
    <main>
      <section className="section narrow" style={{ paddingTop: "2rem" }}>
        <Link href="/community" style={{ fontWeight: 800 }}>← Back to Community</Link>

        <article className="card" style={{ marginTop: "1.25rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
            <small>{topic.category}</small>
            {topic.is_pinned && <strong style={{ color: "var(--brand-gold)" }}>PINNED</strong>}
          </div>
          <h1 style={{ marginTop: ".7rem" }}>{topic.title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: ".65rem", color: "#64737c", fontSize: ".9rem", marginBottom: "1.2rem" }}>
            {author?.avatar_url ? <img src={author.avatar_url} alt="" style={{ width: 38, height: 38, borderRadius: "50%", objectFit: "cover" }} /> : <span style={{ width: 38, height: 38, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--blue)", color: "white", fontWeight: 800 }}>{initials(author)}</span>}
            <span>{author?.display_name || author?.username || "Community member"}</span>
            <span>·</span>
            <span>{formatDate(topic.created_at)}</span>
          </div>
          <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{topic.content}</div>
        </article>

        <div className="result" style={{ marginTop: "1rem" }}>
          <strong>VERIFY BEFORE YOU TRUST.</strong>
          <p>Community discussions are useful starting points, not automatic proof. Verify important claims independently.</p>
          <Explain term="Stay safe">
            Never share passwords, OTPs, PINs, recovery phrases, private keys or other secrets in a discussion.
          </Explain>
        </div>

        <section style={{ marginTop: "2rem" }}>
          <div className="section-heading">
            <small>REPLIES</small>
            <h2>{replies.length} {replies.length === 1 ? "reply" : "replies"}</h2>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            {replies.map((reply) => (
              <article className="card" key={reply.id}>
                <div style={{ display: "flex", alignItems: "center", gap: ".65rem", color: "#64737c", fontSize: ".88rem", marginBottom: ".8rem" }}>
                  {reply.author?.avatar_url ? <img src={reply.author.avatar_url} alt="" style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover" }} /> : <span style={{ width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--blue)", color: "white", fontWeight: 800 }}>{initials(reply.author)}</span>}
                  <strong style={{ color: "var(--blue)" }}>{reply.author?.display_name || reply.author?.username || "Community member"}</strong>
                  <span>·</span>
                  <span>{formatDate(reply.created_at)}</span>
                </div>
                <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.75, margin: 0 }}>{reply.content}</p>
              </article>
            ))}
          </div>
        </section>

        <section style={{ marginTop: "2rem" }}>
          {message && <div className="notice" role="alert" style={{ marginBottom: "1rem" }}>{message}</div>}
          {topic.status === "locked" ? (
            <div className="notice"><strong>Discussion locked</strong><p>This discussion is no longer accepting new replies.</p></div>
          ) : (
            <form className="card" onSubmit={submitReply}>
              <small>JOIN THE CONVERSATION</small>
              <h3>{isLoggedIn ? "Add a reply" : "Sign in to reply"}</h3>
              <textarea value={replyText} onChange={(event) => setReplyText(event.target.value)} rows={6} maxLength={5000} placeholder="Share a useful, respectful response..." disabled={!isLoggedIn || saving} />
              <div style={{ marginTop: ".8rem", display: "flex", gap: ".7rem", flexWrap: "wrap" }}>
                <button className="button primary" type="submit" disabled={saving}>{saving ? "Publishing..." : isLoggedIn ? "Post reply" : "Sign in to reply"}</button>
                {!isLoggedIn && <Link className="button secondary" href={`/login?next=/community/${params.id}`}>Sign in</Link>}
              </div>
            </form>
          )}
        </section>
      </section>
    </main>
  );
}
