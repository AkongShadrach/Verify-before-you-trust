"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";

type Profile = { id: string; username: string | null; display_name: string | null; avatar_url: string | null; created_at: string };
type Topic = { id: string; category: string; title: string; excerpt: string | null; created_at: string; status: string; is_pinned: boolean };

function initials(profile: Profile | null) { return (profile?.display_name || profile?.username || "U").trim().slice(0, 1).toUpperCase(); }
function formatDate(value: string) { return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(value)); }

export default function CommunityProfile() {
  const params = useParams<{ id: string }>();
  const supabase = useMemo(() => createClient(), []);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [replyCount, setReplyCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      const [{ data: profileData, error: profileError }, { data: topicData }] = await Promise.all([
        supabase.from("community_public_profiles").select("id,username,display_name,avatar_url,created_at").eq("id", params.id).maybeSingle(),
        supabase.from("forum_topics").select("id,category,title,excerpt,created_at,status,is_pinned").eq("author_id", params.id).in("status", ["published", "locked"]).order("created_at", { ascending: false }).limit(30),
      ]);
      if (profileError || !profileData) { setMessage("This community profile could not be found."); setLoading(false); return; }
      const rows = (topicData || []) as Topic[];
      setProfile(profileData as Profile);
      setTopics(rows);
      if (rows.length) {
        const { data: replies } = await supabase.from("forum_replies").select("id,topic_id").eq("author_id", params.id).eq("status", "published");
        setReplyCount((replies || []).length);
      }
      setLoading(false);
    }
    void load();
  }, [params.id, supabase]);

  if (loading) return <main><section className="section narrow"><div className="card"><p>Loading community profile...</p></div></section></main>;
  if (!profile) return <main><section className="section narrow"><div className="card"><h2>Profile unavailable</h2><p>{message}</p><Link className="button primary" href="/community">Back to Community</Link></div></section></main>;

  const name = profile.display_name || profile.username || "Community member";
  return <main>
    <section className="section narrow" style={{ paddingTop: "2rem" }}>
      <Link href="/community" style={{ fontWeight: 800 }}>← Back to Community</Link>
      <article className="card" style={{ marginTop: "1.25rem", textAlign: "center" }}>
        {profile.avatar_url ? <img src={profile.avatar_url} alt="" style={{ width: 88, height: 88, borderRadius: "50%", objectFit: "cover", margin: "0 auto 1rem" }} /> : <div style={{ width: 88, height: 88, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--blue)", color: "white", fontWeight: 800, fontSize: "2rem", margin: "0 auto 1rem" }}>{initials(profile)}</div>}
        <small>COMMUNITY MEMBER</small>
        <h1 style={{ marginTop: ".4rem" }}>{name}</h1>
        {profile.username && <p>@{profile.username}</p>}
        <p style={{ color: "#64737c" }}>Member since {formatDate(profile.created_at)}</p>
        <div className="grid" style={{ marginTop: "1.25rem" }}>
          <div className="card"><strong style={{ fontSize: "1.8rem" }}>{topics.length}</strong><p>Public discussions</p></div>
          <div className="card"><strong style={{ fontSize: "1.8rem" }}>{replyCount}</strong><p>Public replies</p></div>
        </div>
      </article>

      <section style={{ marginTop: "2rem" }}>
        <div className="section-heading"><small>PUBLIC DISCUSSIONS</small><h2>{topics.length ? "Discussions by this member." : "No public discussions yet."}</h2></div>
        <div style={{ display: "grid", gap: "1rem" }}>
          {topics.map((topic) => <article className="card" key={topic.id}>
            <small>{topic.category}{topic.is_pinned ? " · PINNED" : ""}</small>
            <h3 style={{ marginTop: ".5rem" }}><Link href={`/community/${topic.id}`}>{topic.title}</Link></h3>
            <p>{topic.excerpt || "Open this discussion to read the full post."}</p>
            <small>{formatDate(topic.created_at)}</small>
          </article>)}
        </div>
      </section>

      <div className="result" style={{ marginTop: "2rem" }}><strong>Privacy & safety</strong><p>This profile shows only information intended for public community use. Never use a community profile as proof of someone's identity, expertise or trustworthiness.</p><p><strong>VERIFY BEFORE YOU TRUST.</strong></p></div>
    </section>
  </main>;
}
