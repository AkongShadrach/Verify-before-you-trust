"use client";

import { FormEvent, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Hero, Explain } from "@/components/ui";
import { createClient } from "@/lib/browser-client";

const categories = [
  { title: "General Security", description: "Everyday cybersecurity habits, privacy and digital safety." }, { title: "Scam Alerts", description: "Suspicious messages, payment requests and scam patterns." }, { title: "Nigeria & Africa", description: "Security situations and digital-safety issues relevant to African users." }, { title: "Payments & POS", description: "Payment verification, POS fraud and transfer scams." }, { title: "Account Security", description: "Passwords, MFA, recovery methods and compromised accounts." }, { title: "Crypto & Web3", description: "Wallet, transaction, network and Web3 security." }, { title: "Business Security", description: "Business accounts, payments, access and incident response." }, { title: "Book Discussions", description: "Lessons and practical ideas from VERIFY BEFORE YOU TRUST." },
] as const;
type Topic = { id: string; author_id: string; category: string; title: string; excerpt: string | null; content: string; status: string; is_pinned: boolean; created_at: string };
type PublicProfile = { id: string; username: string | null; display_name: string | null; avatar_url: string | null };
type TopicWithAuthor = Topic & { author: PublicProfile | null; replies: number };
function initials(profile: PublicProfile | null) { return (profile?.display_name || profile?.username || "User").trim().slice(0, 1).toUpperCase(); }
function formatDate(value: string) { return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(value)); }

function CommunityContent() {
  const router = useRouter(); const pathname = usePathname(); const searchParams = useSearchParams(); const supabase = useMemo(() => createClient(), []);
  const selectedCategory = searchParams.get("category") || "All"; const search = searchParams.get("q") || ""; const sort = searchParams.get("sort") === "oldest" ? "oldest" : "latest"; const page = Math.max(1, Number(searchParams.get("page") || "1") || 1); const pageSize = 12;
  const [topics, setTopics] = useState<TopicWithAuthor[]>([]); const [totalTopics, setTotalTopics] = useState(0); const [showComposer, setShowComposer] = useState(false); const composerRef = useRef<HTMLFormElement>(null); const titleInputRef = useRef<HTMLInputElement>(null); const [checkingAuth, setCheckingAuth] = useState(true); const [isLoggedIn, setIsLoggedIn] = useState(false); const [accountStatus, setAccountStatus] = useState<"active" | "restricted" | "suspended" | null>(null); const [title, setTitle] = useState(""); const [category, setCategory] = useState<(typeof categories)[number]["title"]>(categories[0].title); const [content, setContent] = useState(""); const [saving, setSaving] = useState(false); const [errorMessage, setErrorMessage] = useState("");
  const totalPages = Math.max(1, Math.ceil(totalTopics / pageSize));
  function updateFilters(updates: Record<string, string | null>) { const params = new URLSearchParams(searchParams.toString()); Object.entries(updates).forEach(([key, value]) => { if (!value || (key === "category" && value === "All") || (key === "sort" && value === "latest") || (key === "page" && value === "1")) params.delete(key); else params.set(key, value); }); router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`); }
  async function loadTopics() { setErrorMessage(""); let query = supabase.from("forum_topics").select("id,author_id,category,title,excerpt,content,status,is_pinned,created_at", { count: "exact" }).in("status", ["published", "locked"]); if (selectedCategory !== "All") query = query.eq("category", selectedCategory); if (search.trim()) { const escaped = search.trim().replace(/,/g, " "); query = query.or(`title.ilike.%${escaped}%,excerpt.ilike.%${escaped}%,content.ilike.%${escaped}%`); } query = query.order("is_pinned", { ascending: false }).order("created_at", { ascending: sort === "oldest" }).range((page - 1) * pageSize, page * pageSize - 1); const { data, error, count } = await query; if (error || !data) { setErrorMessage("We could not load community discussions right now."); return; } const rows = data as Topic[]; setTotalTopics(count || 0); const authorIds = [...new Set(rows.map((row) => row.author_id))]; const { data: profiles } = authorIds.length ? await supabase.from("community_public_profiles").select("id,username,display_name,avatar_url").in("id", authorIds) : { data: [] as PublicProfile[] }; const profileMap = new Map((profiles || []).map((profile) => [profile.id, profile as PublicProfile])); const { data: replies } = rows.length ? await supabase.from("forum_replies").select("topic_id").eq("status", "published").in("topic_id", rows.map((row) => row.id)) : { data: [] as { topic_id: string }[] }; const replyCounts = new Map<string, number>(); (replies || []).forEach((reply) => replyCounts.set(reply.topic_id, (replyCounts.get(reply.topic_id) || 0) + 1)); setTopics(rows.map((row) => ({ ...row, author: profileMap.get(row.author_id) || null, replies: replyCounts.get(row.id) || 0 })));
  }
  useEffect(() => { let mounted = true; async function start() { const { data: { user } } = await supabase.auth.getUser(); if (!mounted) return; setIsLoggedIn(Boolean(user)); if (user) { const { data: profile } = await supabase.from("profiles").select("account_status").eq("id", user.id).maybeSingle(); if (mounted) setAccountStatus((profile?.account_status as "active" | "restricted" | "suspended" | undefined) || "active"); } else setAccountStatus(null); setCheckingAuth(false); } void start(); const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => { setIsLoggedIn(Boolean(session?.user)); if (session?.user) { const { data: profile } = await supabase.from("profiles").select("account_status").eq("id", session.user.id).maybeSingle(); setAccountStatus((profile?.account_status as "active" | "restricted" | "suspended" | undefined) || "active"); } else setAccountStatus(null); }); return () => { mounted = false; subscription.unsubscribe(); }; }, [supabase]);
  useEffect(() => { void loadTopics(); }, [selectedCategory, search, sort, page]);
  useEffect(() => { if (!showComposer) return; const timer = window.setTimeout(() => { composerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); titleInputRef.current?.focus({ preventScroll: true }); }, 80); return () => window.clearTimeout(timer); }, [showComposer]);
  function openComposer() { setErrorMessage(""); if (checkingAuth) return; if (!isLoggedIn) { router.push("/login?next=/community"); return; } if (accountStatus !== "active") { setErrorMessage(accountStatus === "suspended" ? "Your account is suspended from community participation." : "Your account is restricted from creating or editing community content."); return; } setShowComposer(true); }
  async function submitTopic(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setErrorMessage(""); if (accountStatus !== "active") { setErrorMessage(accountStatus === "suspended" ? "Your account is suspended from community participation." : "Your account is restricted from creating or editing community content."); return; } const cleanTitle = title.trim(); const cleanContent = content.trim(); if (cleanTitle.length < 5 || cleanContent.length < 10) { setErrorMessage("Add a clear title and at least 10 characters of useful discussion content."); return; } setSaving(true); const { data: { user } } = await supabase.auth.getUser(); if (!user) { setSaving(false); router.push("/login?next=/community"); return; } const { data, error } = await supabase.from("forum_topics").insert({ author_id: user.id, category, title: cleanTitle, excerpt: cleanContent.slice(0, 220), content: cleanContent, status: "published", is_pinned: false, view_count: 0 }).select("id").single(); setSaving(false); if (error || !data) { setErrorMessage(error?.message || "Could not publish your discussion."); return; } setTitle(""); setContent(""); setShowComposer(false); router.push(`/community/${data.id}`); }
  const participationBlocked = accountStatus === "restricted" || accountStatus === "suspended";
  return <main className="community-page"><style>{`
  .community-page {
    background: linear-gradient(180deg, #f4f9fc 0%, #edf4f7 52%, #f8fafb 100%);
    color: #172b38;
  }
  .community-page .page-hero {
    position: relative;
    isolation: isolate;
    max-width: none;
    overflow: hidden;
    padding: clamp(3.25rem, 7vw, 5.5rem) max(24px, calc((100vw - 1240px) / 2)) 4rem;
    color: #ffffff;
    background: linear-gradient(125deg, #126b91 0%, #1683a8 48%, #176b86 100%) !important;
    border-radius: 0 0 34px 34px;
    box-shadow: 0 18px 40px rgba(11, 61, 92, .12);
  }
  .community-page .page-hero::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background:
      radial-gradient(circle at 88% 12%, rgba(255,255,255,.2), transparent 28%),
      radial-gradient(circle at 12% 100%, rgba(244,180,0,.16), transparent 32%);
  }
  .community-page .page-hero .eyebrow { color: #ffe07a !important; text-shadow: none; }
  .community-page .page-hero h1 { color: #fff !important; text-shadow: 0 2px 16px rgba(0,25,40,.10); }
  .community-page .page-hero p {
    color: #f0faff !important;
    font-size: clamp(1.05rem, 2vw, 1.2rem);
    line-height: 1.8;
    max-width: 760px;
  }
  .community-page .section { background: transparent; color: #172b38; }
  .community-page .community-head small,
  .community-page .section-heading small,
  .community-page .section > small { color: #08749a !important; font-weight: 850; text-shadow: none; }
  .community-page .section-heading h2,
  .community-page .community-head h2,
  .community-page .section h2,
  .community-page .section h3 { color: #12374c; }
  .community-page .section p,
  .community-page .section label,
  .community-page .section .card p { color: #465e6c; }
  .community-page .card,
  .community-page .result,
  .community-page .notice,
  .community-page form.card {
    background: linear-gradient(145deg, #ffffff 0%, #f7fbfd 100%) !important;
    color: #172b38 !important;
    border: 1px solid #d4e3ea;
    box-shadow: 0 10px 28px rgba(11,61,92,.065);
  }
  .community-page .card h3,
  .community-page .card h3 a,
  .community-page .result strong,
  .community-page form strong { color: #12374c; }
  .community-page .result {
    border-top: 4px solid #e7b52e;
    border-radius: 22px;
  }
  .community-page .explain {
    border-top-color: #d9e5eb;
  }
  .community-page .result .explain {
    margin-top: 1rem;
    padding: 14px 16px;
    border: 1px solid rgba(255,255,255,.22);
    border-radius: 14px;
    background: rgba(255,255,255,.07);
  }
  .community-page .result .explain summary {
    color: #ffd45c !important;
    font-weight: 800;
    cursor: pointer;
  }
  .community-page .result details.explain > div,
  .community-page .result details.explain[open] > div,
  .community-page .result details.explain > div * {
    margin-top: 12px;
    padding: 14px 16px;
    border-radius: 10px;
    background: #f7fbfd !important;
    color: #243b49 !important;
    -webkit-text-fill-color: #243b49 !important;
    opacity: 1 !important;
    line-height: 1.75;
    text-shadow: none !important;
  }
  .community-page .result details.explain > div * {
    padding: 0;
    margin-top: 0;
    background: transparent !important;
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
    opacity: 1 !important;
  }
  .community-page .result details.explain > div,
  .community-page .result details.explain[open] > div {
    background: rgba(255,255,255,.08) !important;
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
  }
  .community-page .result details.explain > div,
  .community-page .result details.explain > div p,
  .community-page .result details.explain > div span {
    color: #ffffff !important;
    -webkit-text-fill-color: #ffffff !important;
  }
  .community-page .result details.explain summary {
    color: #ffd45c !important;
    -webkit-text-fill-color: #ffd45c !important;
  }
  .community-page .leaderboard-eyebrow,
  .community-page .competition-arena-top-five,
  .community-page .section .leaderboard-label {
    color: #f4b400 !important;
    -webkit-text-fill-color: #f4b400 !important;
    opacity: 1 !important;
    text-shadow: none !important;
  }
  .community-page .callout {
    background: linear-gradient(135deg, #fff8e2 0%, #fffdf6 100%);
    border: 1px solid #f0d477;
    border-left: 5px solid #e4ad1c;
    color: #4d421e;
  }
  .community-page input,
  .community-page textarea,
  .community-page select {
    background: #fff;
    color: #172b38;
    border-color: #c7d9e2;
  }
  .community-page input::placeholder,
  .community-page textarea::placeholder { color: #718590; opacity: 1; }
  .community-page .button.secondary {
    background: #fff;
    color: #124e6b;
    border-color: #c7d9e2;
  }
  .community-page .button.primary {
    background: linear-gradient(135deg, #0d5b7c, #147da0);
    border-color: #0d5b7c;
    color: #fff;
  }
  @media (max-width: 560px) {
    .community-page .page-hero {
      padding: 3.25rem 20px 3.5rem;
      border-radius: 0 0 26px 26px;
    }
    .community-page .page-hero p { color: #f0faff !important; }
    .community-page .section { padding-top: 38px; padding-bottom: 38px; }
  }
`}</style><Hero eyebrow="COMMUNITY" title="Learn from people. Verify what you hear.">A moderated discussion space for cybersecurity experiences, questions and scam alerts.</Hero>
    <section className="section narrow"><div className="result"><strong>Community is for learning. It is not a place for blind trust.</strong><p>People can share experiences, warnings and questions here, but user-generated information should never automatically be treated as fact.</p><p>Never post passwords, OTPs, PINs, recovery phrases, private keys or unnecessary sensitive personal information.</p><Explain term="Community safety">If a discussion involves money, account access, identity, cryptocurrency, private information or another high-impact decision, verify the important claim through an independent and trusted source.</Explain></div></section>
    <section className="section"><div className="community-head"><div><small>COMMUNITY FORUM</small><h2>Discuss. Learn. Verify.</h2><p>Ask questions, share experiences and help others recognise warning signs.</p></div><button className="button primary" onClick={openComposer} disabled={checkingAuth || participationBlocked}>{checkingAuth ? "Checking..." : !isLoggedIn ? "Join the discussion" : accountStatus === "suspended" ? "Community participation suspended" : accountStatus === "restricted" ? "Community posting restricted" : "Start a discussion"}</button></div>
      {participationBlocked && <div className="notice" role="status" style={{ marginBottom: "1rem" }}><strong>{accountStatus === "suspended" ? "Community participation is suspended." : "Community posting is restricted."}</strong><p style={{ margin: ".35rem 0 0" }}>{accountStatus === "suspended" ? "You can still read public discussions, but you cannot post, reply or react." : "You can still read public discussions. Creating, editing and reacting to community content is currently unavailable for your account."}</p></div>}
      <div className="card" style={{ marginBottom: "1rem" }}><div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: ".75rem", alignItems: "center" }}><input aria-label="Search community discussions" value={search} onChange={(event) => updateFilters({ q: event.target.value, page: "1" })} placeholder="Search discussions..." /><button className="button secondary" type="button" onClick={() => updateFilters({ q: null, category: null, page: "1" })}>Clear</button></div><div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", marginTop: ".8rem", alignItems: "center" }}>{(["All", ...categories.map((item) => item.title)] as string[]).map((item) => <button key={item} type="button" className={selectedCategory === item ? "button primary" : "button secondary"} style={{ padding: ".55rem .8rem", fontSize: ".85rem" }} onClick={() => updateFilters({ category: item, page: "1" })}>{item}</button>)}<label style={{ marginLeft: "auto", display: "flex", gap: ".45rem", alignItems: "center", fontSize: ".9rem" }}><span>Sort</span><select aria-label="Sort discussions" value={sort} onChange={(event) => updateFilters({ sort: event.target.value, page: "1" })}><option value="latest">Latest</option><option value="oldest">Oldest</option></select></label></div></div>
      {errorMessage && <div className="notice" role="alert" style={{ marginBottom: "1rem" }}>{errorMessage}</div>}
      {showComposer && <form ref={composerRef} id="new-community-discussion" className="card" onSubmit={submitTopic} style={{ marginBottom: "1.5rem" }}><small>NEW DISCUSSION</small><h3>Start a useful conversation</h3><p style={{ color: "#60707a" }}>Share what you know without exposing private or sensitive information.</p><label style={{ display: "grid", gap: ".4rem", marginTop: "1rem" }}><strong>Category</strong><select value={category} onChange={(event) => setCategory(event.target.value as typeof category)}>{categories.map((item) => <option key={item.title}>{item.title}</option>)}</select></label><label style={{ display: "grid", gap: ".4rem", marginTop: ".9rem" }}><strong>Title</strong><input ref={titleInputRef} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} placeholder="What would you like to discuss?" /></label><label style={{ display: "grid", gap: ".4rem", marginTop: ".9rem" }}><strong>Your discussion</strong><textarea value={content} onChange={(event) => setContent(event.target.value)} maxLength={10000} rows={7} placeholder="Explain the situation, question or lesson..." /></label><div style={{ display: "flex", gap: ".7rem", flexWrap: "wrap", marginTop: "1rem" }}><button className="button primary" disabled={saving}>{saving ? "Publishing..." : "Publish discussion"}</button><button className="button secondary" type="button" onClick={() => setShowComposer(false)}>Cancel</button></div></form>}
      <div className="section-heading"><small>RECENT DISCUSSIONS</small><h2>{totalTopics ? `Showing ${Math.min((page - 1) * pageSize + 1, totalTopics)}–${Math.min(page * pageSize, totalTopics)} of ${totalTopics}` : "No discussions found."}</h2><p>{totalTopics ? "Open a discussion to read the full post and join the conversation." : "Try another search or category, or start the first discussion."}</p></div>
      <div className="grid">{topics.map((topic) => <article className="card" key={topic.id}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "flex-start" }}><small>{topic.category}</small>{topic.is_pinned && <strong style={{ color: "var(--brand-gold)" }}>PINNED</strong>}</div><h3 style={{ marginTop: ".55rem" }}><Link href={`/community/${topic.id}`}>{topic.title}</Link></h3><p>{topic.excerpt || topic.content.slice(0, 220)}</p><div style={{ display: "flex", alignItems: "center", gap: ".6rem", marginTop: "1rem", color: "#64737c", fontSize: ".88rem" }}><Link href={`/community/profile/${topic.author_id}`} aria-label={`View ${topic.author?.display_name || topic.author?.username || "community member"}'s profile`}>{topic.author?.avatar_url ? <img src={topic.author.avatar_url} alt="" style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover" }} /> : <span style={{ width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--blue)", color: "white", fontWeight: 800 }}>{initials(topic.author)}</span>}</Link><Link href={`/community/profile/${topic.author_id}`}>{topic.author?.display_name || topic.author?.username || "Community member"}</Link><span>·</span><span>{formatDate(topic.created_at)}</span><span>·</span><span>{topic.replies} {topic.replies === 1 ? "reply" : "replies"}</span></div></article>)}</div>
      {totalPages > 1 && <nav aria-label="Community pagination" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: ".75rem", marginTop: "2rem", flexWrap: "wrap" }}><button className="button secondary" disabled={page <= 1} onClick={() => updateFilters({ page: String(page - 1) })}>Previous</button><span aria-live="polite">Page {Math.min(page, totalPages)} of {totalPages}</span><button className="button secondary" disabled={page >= totalPages} onClick={() => updateFilters({ page: String(page + 1) })}>Next</button></nav>}
    </section>
    <section className="section"><div className="section-heading"><small>COMMUNITY CATEGORIES</small><h2>Choose a conversation.</h2><p>Explore security topics and learn from other people's experiences.</p></div><div className="grid">{categories.map((item) => <button key={item.title} type="button" className="card" style={{ textAlign: "left", cursor: "pointer" }} onClick={() => { updateFilters({ category: item.title, page: "1" }); window.scrollTo({ top: 700, behavior: "smooth" }); }}><h3>{item.title}</h3><p>{item.description}</p></button>)}</div></section>
    <section className="section narrow"><div className="callout"><strong>Community rule</strong><p>A claim can be confidently stated, widely shared or posted by someone who appears trustworthy and still require independent verification.</p><p><strong>VERIFY BEFORE YOU TRUST.</strong></p></div></section>
  </main>;
}
export default function Community() { return <Suspense fallback={<main><section className="section narrow"><div className="card"><p>Loading community...</p></div></section></main>}><CommunityContent /></Suspense>; }
