"use client";

import { FormEvent, Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Hero, Explain } from "@/components/ui";
import { createClient } from "@/lib/browser-client";
import { Radio, Trophy, Users, ShieldCheck } from "lucide-react";

const categories = [
  { title: "General Security", description: "Everyday cybersecurity habits, privacy and digital safety." }, { title: "Scam Alerts", description: "Suspicious messages, payment requests and scam patterns." }, { title: "Nigeria & Africa", description: "Security situations and digital-safety issues relevant to African users." }, { title: "Payments & POS", description: "Payment verification, POS fraud and transfer scams." }, { title: "Account Security", description: "Passwords, MFA, recovery methods and compromised accounts." }, { title: "Crypto & Web3", description: "Wallet, transaction, network and Web3 security." }, { title: "Business Security", description: "Business accounts, payments, access and incident response." }, { title: "Book Discussions", description: "Lessons and practical ideas from VERIFY BEFORE YOU TRUST." },
] as const;
type PublicCompetition = { competition_id: string; competition_title: string; competition_description: string; community_name: string; competition_type: string; starts_at: string; ends_at: string; competition_status: "upcoming" | "live" | "completed" | "cancelled" };
type PublicMatchScore = { match_id:string; match_status:string; current_round:number; current_question:number; teams:Array<{team_number:number;community_id:string;community_name:string;total_points:number;current_round_points:number;correct_answers:number}> };
type Topic = { id: string; author_id: string; category: string; title: string; excerpt: string | null; content: string; status: string; is_pinned: boolean; created_at: string };
type PublicProfile = { id: string; username: string | null; display_name: string | null; avatar_url: string | null };
type CommunityLeaderboardPlayer = { user_id: string; total_xp: number | null; level: number | null; display_name?: string | null; username?: string | null; avatar_url?: string | null };
type TopicWithAuthor = Topic & { author: PublicProfile | null; replies: number };
function initials(profile: PublicProfile | null) { return (profile?.display_name || profile?.username || "User").trim().slice(0, 1).toUpperCase(); }
function formatDate(value: string) { return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(value)); }

function CommunityContent() {
  const router = useRouter(); const pathname = usePathname(); const searchParams = useSearchParams(); const supabase = useMemo(() => createClient(), []);
  const selectedCategory = searchParams.get("category") || "All"; const search = searchParams.get("q") || ""; const sort = searchParams.get("sort") === "oldest" ? "oldest" : "latest"; const page = Math.max(1, Number(searchParams.get("page") || "1") || 1); const pageSize = 12;
  const [topics, setTopics] = useState<TopicWithAuthor[]>([]); const [publicCompetitions, setPublicCompetitions] = useState<PublicCompetition[]>([]); const [publicMatchScores,setPublicMatchScores]=useState<Record<string,PublicMatchScore>>({}); const [communityLeaders, setCommunityLeaders] = useState<CommunityLeaderboardPlayer[]>([]); const [leaderboardLoadError, setLeaderboardLoadError] = useState(false); const [competitionLoadError, setCompetitionLoadError] = useState(false); const [totalTopics, setTotalTopics] = useState(0); const [showComposer, setShowComposer] = useState(false); const [checkingAuth, setCheckingAuth] = useState(true); const [isLoggedIn, setIsLoggedIn] = useState(false); const [accountStatus, setAccountStatus] = useState<"active" | "restricted" | "suspended" | null>(null); const [title, setTitle] = useState(""); const [category, setCategory] = useState<(typeof categories)[number]["title"]>(categories[0].title); const [content, setContent] = useState(""); const [saving, setSaving] = useState(false); const [errorMessage, setErrorMessage] = useState(""); const composerRef = useRef<HTMLFormElement>(null); const titleInputRef = useRef<HTMLInputElement>(null);
  const totalPages = Math.max(1, Math.ceil(totalTopics / pageSize));
  function updateFilters(updates: Record<string, string | null>) { const params = new URLSearchParams(searchParams.toString()); Object.entries(updates).forEach(([key, value]) => { if (!value || (key === "category" && value === "All") || (key === "sort" && value === "latest") || (key === "page" && value === "1")) params.delete(key); else params.set(key, value); }); router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`); }
  async function loadTopics() { setErrorMessage(""); let query = supabase.from("forum_topics").select("id,author_id,category,title,excerpt,content,status,is_pinned,created_at", { count: "exact" }).in("status", ["published", "locked"]); if (selectedCategory !== "All") query = query.eq("category", selectedCategory); if (search.trim()) { const escaped = search.trim().replace(/,/g, " "); query = query.or(`title.ilike.%${escaped}%,excerpt.ilike.%${escaped}%,content.ilike.%${escaped}%`); } query = query.order("is_pinned", { ascending: false }).order("created_at", { ascending: sort === "oldest" }).range((page - 1) * pageSize, page * pageSize - 1); const { data, error, count } = await query; if (error || !data) { setErrorMessage("We could not load community discussions right now."); return; } const rows = data as Topic[]; setTotalTopics(count || 0); const authorIds = [...new Set(rows.map((row) => row.author_id))]; const { data: profiles } = authorIds.length ? await supabase.from("community_public_profiles").select("id,username,display_name,avatar_url").in("id", authorIds) : { data: [] as PublicProfile[] }; const profileMap = new Map((profiles || []).map((profile) => [profile.id, profile as PublicProfile])); const { data: replies } = rows.length ? await supabase.from("forum_replies").select("topic_id").eq("status", "published").in("topic_id", rows.map((row) => row.id)) : { data: [] as { topic_id: string }[] }; const replyCounts = new Map<string, number>(); (replies || []).forEach((reply) => replyCounts.set(reply.topic_id, (replyCounts.get(reply.topic_id) || 0) + 1)); setTopics(rows.map((row) => ({ ...row, author: profileMap.get(row.author_id) || null, replies: replyCounts.get(row.id) || 0 })));
  }
  useEffect(() => { let mounted = true; async function start() { const { data: { user } } = await supabase.auth.getUser(); if (!mounted) return; setIsLoggedIn(Boolean(user)); if (user) { const { data: profile } = await supabase.from("profiles").select("account_status").eq("id", user.id).maybeSingle(); if (mounted) setAccountStatus((profile?.account_status as "active" | "restricted" | "suspended" | undefined) || "active"); } else setAccountStatus(null); setCheckingAuth(false); } void start(); const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => { setIsLoggedIn(Boolean(session?.user)); if (session?.user) { const { data: profile } = await supabase.from("profiles").select("account_status").eq("id", session.user.id).maybeSingle(); setAccountStatus((profile?.account_status as "active" | "restricted" | "suspended" | undefined) || "active"); } else setAccountStatus(null); }); return () => { mounted = false; subscription.unsubscribe(); }; }, [supabase]);
  useEffect(() => { void loadTopics(); }, [selectedCategory, search, sort, page]);
  useEffect(() => { if (!showComposer) return; const timer = window.setTimeout(() => { composerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); titleInputRef.current?.focus({ preventScroll: true }); }, 100); return () => window.clearTimeout(timer); }, [showComposer]);
  useEffect(() => { let mounted = true; async function loadPublicCompetitions() { const { data, error } = await supabase.rpc("get_public_community_competition_announcements", { p_limit: 8 }); if (!mounted) return; if (error) { setCompetitionLoadError(true); return; } setCompetitionLoadError(false); setPublicCompetitions((data || []) as PublicCompetition[]); } void loadPublicCompetitions(); const timer = window.setInterval(() => void loadPublicCompetitions(), 60000); return () => { mounted = false; window.clearInterval(timer); }; }, [supabase]);
  useEffect(() => { let mounted = true; async function loadLiveMatchScores() { const live = publicCompetitions.filter(item => item.competition_status === "live" && item.competition_type === "inter-community"); if (!live.length) { setPublicMatchScores({}); return; } const entries = await Promise.all(live.map(async item => { const {data,error} = await supabase.rpc("get_public_intercommunity_match_score",{p_competition_id:item.competition_id}); return [item.competition_id, !error && data ? data as PublicMatchScore : null] as const; })); if (!mounted) return; setPublicMatchScores(previous => { const next={...previous}; for (const [id,score] of entries) if(score) next[id]=score; return next; }); } void loadLiveMatchScores(); const timer=window.setInterval(()=>void loadLiveMatchScores(),2000); return()=>{mounted=false;window.clearInterval(timer)}; },[supabase,publicCompetitions]);
  useEffect(() => { let mounted = true; async function loadCommunityLeaderboard() { const { data, error } = await supabase.rpc("get_competition_leaderboard_with_avatars", { p_limit: 5 }); if (!mounted) return; if (error) { setLeaderboardLoadError(true); return; } setLeaderboardLoadError(false); setCommunityLeaders((data || []) as CommunityLeaderboardPlayer[]); } void loadCommunityLeaderboard(); const timer = window.setInterval(() => void loadCommunityLeaderboard(), 60000); return () => { mounted = false; window.clearInterval(timer); }; }, [supabase]);
  function openComposer() { setErrorMessage(""); if (checkingAuth) return; if (!isLoggedIn) { router.push("/login?next=/community"); return; } if (accountStatus !== "active") { setErrorMessage(accountStatus === "suspended" ? "Your account is suspended from community participation." : "Your account is restricted from creating or editing community content."); return; } setShowComposer(true); }
  async function submitTopic(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setErrorMessage(""); if (accountStatus !== "active") { setErrorMessage(accountStatus === "suspended" ? "Your account is suspended from community participation." : "Your account is restricted from creating or editing community content."); return; } const cleanTitle = title.trim(); const cleanContent = content.trim(); if (cleanTitle.length < 5 || cleanContent.length < 10) { setErrorMessage("Add a clear title and at least 10 characters of useful discussion content."); return; } setSaving(true); const { data: { user } } = await supabase.auth.getUser(); if (!user) { setSaving(false); router.push("/login?next=/community"); return; } const { data, error } = await supabase.from("forum_topics").insert({ author_id: user.id, category, title: cleanTitle, excerpt: cleanContent.slice(0, 220), content: cleanContent, status: "published", is_pinned: false, view_count: 0 }).select("id").single(); setSaving(false); if (error || !data) { setErrorMessage(error?.message || "Could not publish your discussion."); return; } setTitle(""); setContent(""); setShowComposer(false); router.push(`/community/${data.id}`); }
  const participationBlocked = accountStatus === "restricted" || accountStatus === "suspended";
  return <main className="community-page"><Hero eyebrow="COMMUNITY" title="Learn from people. Verify what you hear.">A moderated discussion space for cybersecurity experiences, questions and scam alerts.</Hero>

    <style jsx global>{`
      .community-quick-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.7rem;padding-top:.25rem;padding-bottom:.25rem}.community-quick-links>a{display:grid;gap:.35rem;align-content:start;min-width:0;padding:1rem;border:1px solid rgba(85,215,247,.2);border-radius:.9rem;background:linear-gradient(145deg,rgba(85,215,247,.055),rgba(255,255,255,.025));text-decoration:none;color:inherit;transition:transform .18s ease,border-color .18s ease}.community-quick-links>a:hover{transform:translateY(-2px);border-color:rgba(85,215,247,.55)}.community-quick-links>a>span{font-size:1.35rem}.community-quick-links>a strong{font-size:.88rem;overflow-wrap:anywhere}.community-quick-links>a small{font-size:.74rem;line-height:1.4;color:var(--muted,#657681)}@media(max-width:720px){.community-quick-links{grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem}.community-quick-links>a{padding:.8rem}.community-quick-links>a strong{font-size:.82rem}}@media(prefers-reduced-motion:reduce){.community-quick-links>a{transition:none}.community-quick-links>a:hover{transform:none}}
      .community-page{--community-ink:#f1f8fb;--community-muted:#b6cbd5;--community-line:rgba(145,204,222,.2);--community-panel:rgba(7,38,55,.88);min-height:100vh;padding-bottom:4rem;background:radial-gradient(ellipse at 50% -10%,rgba(18,121,154,.3),transparent 42rem),linear-gradient(180deg,#061522 0%,#09283a 48%,#061522 100%);color:var(--community-ink)}
      .community-page .section{color:var(--community-ink)}
      .community-page .section p,.community-page .section-heading p,.community-page .community-head p{color:var(--community-muted)!important}
      .community-page h1,.community-page h2,.community-page h3,.community-page strong{color:#f2f9fc}
      .community-page .section-heading small,.community-page .community-head small{color:#55d7ef;font-weight:850;letter-spacing:.12em}
      .community-page .card,.community-page .result,.community-page .callout{color:var(--community-ink)!important;background:linear-gradient(145deg,rgba(12,55,75,.92),rgba(5,30,45,.96))!important;border:1px solid var(--community-line)!important;border-radius:1.15rem;box-shadow:0 16px 42px rgba(0,0,0,.16)}
      .community-page .result{border-top:4px solid #e4b52e!important;padding:1.4rem}
      .community-page .result p,.community-page .callout p{color:#c4d8e1!important}
       /* Community rule is an important safety warning, not a standard content card. */
       .community-page .section.narrow > .callout {
         position:relative;
         overflow:hidden;
         background:linear-gradient(135deg,#fff7df 0%,#fffdf5 100%)!important;
         color:#263746!important;
         border:1px solid #edc85d!important;
         border-left:6px solid #d99a00!important;
         border-radius:1rem!important;
         box-shadow:0 14px 34px rgba(0,0,0,.14)!important;
         padding:1.5rem!important;
       }
       .community-page .section.narrow > .callout::before {
         content:"⚠ SAFETY NOTICE";
         display:block;
         margin-bottom:.8rem;
         color:#8a5700;
         font-size:.78rem;
         font-weight:900;
         letter-spacing:.12em;
       }
       .community-page .section.narrow > .callout > strong {
         display:block;
         color:#6c4700!important;
         font-size:1.2rem;
         line-height:1.45;
       }
       .community-page .section.narrow > .callout p,
       .community-page .section.narrow > .callout p strong {
         color:#344552!important;
         -webkit-text-fill-color:#344552!important;
         line-height:1.75;
       }
       .community-page .section.narrow > .callout p:last-child strong {
         color:#8a5700!important;
         -webkit-text-fill-color:#8a5700!important;
         font-weight:900;
       }
       @media(max-width:560px) {
         .community-page .section.narrow > .callout { padding:1.2rem!important; }
       }
       .community-page .result details.explain,
       .community-page .result details.explain > div,
       .community-page .result details.explain[open] > div,
       .community-page .result details.explain > div p,
       .community-page .result details.explain > div span,
       .community-page .result details.explain > div strong {
         color:#fff!important;
         -webkit-text-fill-color:#fff!important;
         opacity:1!important;
         text-shadow:none!important;
       }
       .community-page .result details.explain > div {
         background:rgba(255,255,255,.07)!important;
         border:1px solid rgba(255,255,255,.18);
         border-radius:.75rem;
         padding:1rem;
         line-height:1.75;
       }
       .community-page .community-leaderboard-heading small {
         color:#f4b400!important;
         -webkit-text-fill-color:#f4b400!important;
         opacity:1!important;
         text-shadow:none!important;
       }
       /* The community safety/disclaimer panel should read as a clear warning. */
       .community-page .section.narrow > .result {
         position:relative;
         overflow:hidden;
         background:linear-gradient(135deg,#fff7df 0%,#fffdf6 100%)!important;
         color:#263746!important;
         border:1px solid #edc85d!important;
         border-left:6px solid #d99a00!important;
         border-top:1px solid #edc85d!important;
         border-radius:1rem!important;
         box-shadow:0 14px 34px rgba(0,0,0,.14)!important;
         padding:1.5rem!important;
       }
       .community-page .section.narrow > .result::before {
         content:"⚠ SAFETY NOTICE";
         display:block;
         margin-bottom:.85rem;
         color:#8a5700!important;
         -webkit-text-fill-color:#8a5700!important;
         font-size:.78rem;
         font-weight:900;
         letter-spacing:.12em;
       }
       .community-page .section.narrow > .result > strong {
         display:block;
         color:#6c4700!important;
         -webkit-text-fill-color:#6c4700!important;
         font-size:1.2rem;
         line-height:1.5;
       }
       .community-page .section.narrow > .result > p,
       .community-page .section.narrow > .result > p strong {
         color:#344552!important;
         -webkit-text-fill-color:#344552!important;
         line-height:1.75;
       }
       .community-page .section.narrow > .result details.explain {
         border-top:1px solid #e1c66f!important;
       }
       .community-page .section.narrow > .result details.explain summary {
         color:#8a5700!important;
         -webkit-text-fill-color:#8a5700!important;
         font-weight:850;
       }
       .community-page .section.narrow > .result details.explain > div,
       .community-page .section.narrow > .result details.explain[open] > div,
       .community-page .section.narrow > .result details.explain > div p,
       .community-page .section.narrow > .result details.explain > div span,
       .community-page .section.narrow > .result details.explain > div strong {
         background:#fffaf0!important;
         color:#344552!important;
         -webkit-text-fill-color:#344552!important;
         opacity:1!important;
         text-shadow:none!important;
       }
       .community-page .section.narrow > .result details.explain > div {
         border:1px solid #efdfaa!important;
         border-radius:.75rem;
         padding:1rem!important;
         line-height:1.75;
       }
       @media(max-width:560px) {
         .community-page .section.narrow > .result { padding:1.2rem!important; }
       }
      .community-page .result strong,.community-page .callout strong{color:#fff}
      .community-page input,.community-page select,.community-page textarea{background:#f5f9fb!important;color:#102c3b!important;border:1px solid #aac0cc!important;border-radius:.75rem}
      .community-page input::placeholder,.community-page textarea::placeholder{color:#607782}
      .community-page .community-competition-panel,.community-page .community-leaderboard-panel{background:linear-gradient(145deg,rgba(10,55,76,.94),rgba(5,29,44,.97))!important;border-color:rgba(244,190,49,.28)!important;border-radius:1.25rem;box-shadow:0 20px 55px rgba(0,0,0,.2)}
      .community-page .community-competition-heading p,.community-page .community-leaderboard-heading p{color:#bcd1da!important}
      .community-page .community-competition-ticker{border-color:rgba(85,215,247,.22)}
      .community-page .community-competition-ticker-track span{color:#d9edf4}
      .community-page .community-competition-card,.community-page .community-leaderboard-row{background:rgba(255,255,255,.045);border-color:rgba(145,204,222,.2)}
      .community-page .community-competition-card h3,.community-page .community-leaderboard-player strong{color:#f5fbff}
      .community-page .community-competition-card p,.community-page .community-competition-card>small,.community-page .community-leaderboard-player small{color:#b6cbd5}
      .community-page .community-competition-empty{background:rgba(255,255,255,.035);border-color:rgba(85,215,247,.22)}
      .community-page .community-competition-empty p{color:#b6cbd5}
      .community-page .community-quick-links>a{background:linear-gradient(145deg,rgba(10,55,76,.9),rgba(5,29,44,.96));border-color:var(--community-line);color:#f1f8fb;border-radius:1rem;box-shadow:0 12px 30px rgba(0,0,0,.12)}
      .community-page .community-quick-links>a strong{color:#f1f8fb}
      .community-page .community-quick-links>a small{color:#b6cbd5}
      .community-page .community-quick-links>a:hover{border-color:rgba(85,215,247,.6)}
      .community-page .grid>.card h3,.community-page .grid>.card a{color:#f3faff}
      .community-page .grid>.card p{color:#b6cbd5!important}
      .community-page .grid>.card:hover{border-color:rgba(85,215,247,.42)!important;transform:translateY(-2px)}
       /* Published discussion cards are reading surfaces: use a bright, accessible paper-like card. */
       .community-page #community-forum .grid > article.card {
         background:#ffffff!important;
         color:#172b36!important;
         border:1px solid #d7e1e7!important;
         border-radius:1.15rem!important;
         box-shadow:0 12px 30px rgba(0,0,0,.12)!important;
       }
       .community-page #community-forum .grid > article.card h3,
       .community-page #community-forum .grid > article.card h3 a {
         color:#102b3a!important;
         -webkit-text-fill-color:#102b3a!important;
       }
       .community-page #community-forum .grid > article.card p {
         color:#344b58!important;
         -webkit-text-fill-color:#344b58!important;
       }
       .community-page #community-forum .grid > article.card > div:first-child small {
         color:#536b78!important;
         -webkit-text-fill-color:#536b78!important;
       }
       .community-page #community-forum .grid > article.card > div:last-child,
       .community-page #community-forum .grid > article.card > div:last-child span {
         color:#526774!important;
       }
       .community-page #community-forum .grid > article.card > div:last-child a {
         color:#174d68!important;
         -webkit-text-fill-color:#174d68!important;
       }
       .community-page #community-forum .grid > article.card:hover {
         border-color:#b6cbd6!important;
         box-shadow:0 16px 34px rgba(0,0,0,.16)!important;
       }
      .community-page .notice{background:rgba(255,193,7,.1)!important;border:1px solid rgba(244,190,49,.28);border-radius:.85rem;color:#fff}
      .community-page .notice p{color:#d2e0e7!important}
      .community-page .section-heading{margin-bottom:1.2rem}
       .community-page .community-recent-discussions {
         margin-top:2.75rem;
         padding:2.25rem 1.5rem 1.5rem;
         border-top:3px solid #e5b52b;
         border-radius:1.25rem;
         background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.018));
         box-shadow:0 -10px 28px rgba(0,0,0,.06);
       }
       .community-page .community-recent-discussions .section-heading { margin-bottom:1.5rem; }
       .community-page .community-recent-discussions .section-heading small {
         display:inline-block;
         margin-bottom:.35rem;
         color:#55d7ef!important;
         font-size:.82rem;
         letter-spacing:.13em;
       }
       .community-page .community-recent-discussions .section-heading h2 { margin-top:.45rem; }
       @media(max-width:700px) {
         .community-page .community-recent-discussions {
           margin-top:2.5rem;
           padding:1.75rem 1rem 1rem;
           border-top-width:3px;
           border-radius:1rem;
         }
       }
      .community-page .community-head{gap:1.2rem;align-items:flex-start}
      .community-page .community-head h2{color:#f2f9fc}
      .community-page .button.secondary{background:rgba(255,255,255,.055);border-color:rgba(145,204,222,.28);color:#eaf7fb}
      .community-page .button.secondary:hover{background:rgba(85,215,247,.1);border-color:rgba(85,215,247,.55)}
      @media(max-width:700px){.community-page .section{padding-top:1.5rem;padding-bottom:1.5rem}.community-page .result{padding:1.15rem;border-radius:1rem}.community-page .community-head{flex-direction:column}.community-page .community-head .button{width:100%;justify-content:center}.community-page .community-competition-heading h2,.community-page .community-leaderboard-heading h2{font-size:1.3rem}}

      .community-competition-panel{display:grid;gap:1rem;border:1px solid rgba(244,190,49,.35);background:linear-gradient(135deg,rgba(244,190,49,.07),rgba(85,215,247,.055));overflow:hidden}
      .community-competition-heading{display:flex;justify-content:space-between;gap:1rem;align-items:flex-start}.community-competition-heading small{color:var(--brand-gold);font-weight:850;letter-spacing:.1em}.community-competition-heading h2{margin:.35rem 0}.community-competition-heading p{margin:0;max-width:42rem;color:var(--muted,#657681);line-height:1.55}.community-live-dot{width:.7rem;height:.7rem;flex:0 0 auto;border-radius:50%;background:#36c98f;box-shadow:0 0 0 5px rgba(54,201,143,.13);margin:.6rem}
      .community-competition-ticker{overflow:hidden;border-block:1px solid rgba(85,215,247,.18);padding:.75rem 0;white-space:nowrap}.community-competition-ticker-track{display:flex;width:max-content;animation:communityTicker 42s linear infinite}.community-competition-ticker:hover .community-competition-ticker-track{animation-play-state:paused}.community-competition-ticker-track span{padding:0 1.5rem;color:var(--foreground,#16313e);font-size:.82rem}.community-competition-ticker-track b{color:#16865d;font-size:.7rem;letter-spacing:.04em}.community-competition-ticker-track i{color:var(--brand-gold);font-style:normal}
      .community-live-announcement{position:relative;isolation:isolate;display:grid;gap:1rem;padding:1rem;border-radius:1.35rem;overflow:hidden;text-decoration:none;color:#f4fbff;background:radial-gradient(ellipse at 15% 20%,rgba(0,194,255,.2),transparent 42%),radial-gradient(ellipse at 88% 80%,rgba(190,45,255,.2),transparent 44%),linear-gradient(125deg,#062b48 0%,#071d3c 52%,#32104b 100%);border:1px solid rgba(70,219,255,.9);box-shadow:0 0 0 1px rgba(177,70,255,.28) inset,0 16px 38px rgba(0,0,0,.28),0 0 28px rgba(0,190,255,.12);transition:transform .2s ease,box-shadow .2s ease}
      .community-live-announcement:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.18;background:repeating-linear-gradient(135deg,transparent 0 28px,rgba(77,210,255,.32) 29px 42px,transparent 43px 70px);pointer-events:none}
      .community-live-announcement:hover{transform:translateY(-2px);box-shadow:0 20px 44px rgba(0,0,0,.34),0 0 32px rgba(0,190,255,.2)}
      .community-live-announcement-top{display:flex;justify-content:space-between;align-items:center;gap:.65rem;flex-wrap:wrap}
      .community-live-match-pill,.community-live-title-pill{display:inline-flex;align-items:center;justify-content:center;gap:.45rem;border-radius:99px;padding:.55rem .8rem;font-size:.72rem;font-weight:950;letter-spacing:.035em}
      .community-live-match-pill{background:linear-gradient(110deg,#ff274d,#b90d45);color:#fff;border:1px solid #ff8194;box-shadow:0 0 18px rgba(255,35,82,.35)}
      .community-live-title-pill{background:rgba(16,23,52,.72);border:1px solid #f6cb3d;color:#ffdc62;max-width:100%;overflow-wrap:anywhere}
      .community-live-versus{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:.45rem;align-items:center}
      .community-live-team{display:flex;align-items:center;justify-content:center;gap:.6rem;min-width:0;min-height:5.2rem;padding:.8rem .65rem;border-radius:1.1rem;text-align:center;font-size:clamp(.85rem,3.3vw,1.05rem);line-height:1.3;overflow-wrap:anywhere}
      .community-live-team svg{flex:none}.community-live-team strong{overflow-wrap:anywhere}
      .community-live-team.team-blue{background:linear-gradient(135deg,rgba(0,157,255,.32),rgba(10,56,142,.82));border:1px solid #16c9ff;color:#dff8ff;box-shadow:inset 0 0 20px rgba(0,194,255,.12)}
      .community-live-team.team-blue svg{color:#23d7ff}
      .community-live-team.team-purple{background:linear-gradient(135deg,rgba(169,40,255,.35),rgba(92,15,132,.82));border:1px solid #e14bff;color:#fff0ff;box-shadow:inset 0 0 20px rgba(209,60,255,.12)}
      .community-live-team.team-purple svg{color:#ef8cff}
      .community-live-vs{display:grid;justify-items:center;gap:.15rem;color:#ffdc62;text-shadow:0 0 14px rgba(255,193,45,.6);font-size:1.05rem}
      .community-live-vs svg{color:#ffcf3d}.community-live-vs b{font-size:1.1rem}
      .community-live-cta{display:flex;justify-content:center;align-items:center;gap:.5rem;padding-top:.75rem;border-top:1px solid rgba(103,220,255,.22);color:#66e7f2;font-weight:900;font-size:.88rem}
      .community-live-score-preview{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.55rem}.community-live-score-team{display:grid;gap:.28rem;padding:.65rem .7rem;border-radius:.85rem;min-width:0}.community-live-score-team strong{font-size:.7rem;line-height:1.3;overflow-wrap:anywhere}.community-live-score-team b{font-size:1.12rem;color:#fff}.community-live-score-team b small{font-size:.58rem;letter-spacing:.07em}.community-live-score-team span{font-size:.58rem;font-weight:950;letter-spacing:.08em}.score-blue{background:rgba(0,153,255,.16);border:1px solid rgba(35,215,255,.5);color:#bdeeff}.score-blue span{color:#6ee4ff}.score-purple{background:rgba(175,52,255,.15);border:1px solid rgba(225,75,255,.48);color:#f4d6ff}.score-purple span{color:#ed9bff}
      .community-live-dates{display:flex;align-items:center;justify-content:center;gap:.45rem;flex-wrap:wrap;padding:.65rem .25rem;border-top:1px solid rgba(103,220,255,.18);border-bottom:1px solid rgba(103,220,255,.18);color:#c6e8f4;font-size:.7rem}.community-live-dates span{color:#75cfe7;font-size:.62rem;font-weight:900;letter-spacing:.08em}.community-live-dates strong{color:#fff;font-size:.72rem}.community-live-dates i{color:#ffda68;font-style:normal;font-weight:900}
      @media(max-width:430px){.community-live-announcement{padding:.8rem}.community-live-team{flex-direction:column;gap:.35rem;padding:.65rem .4rem;font-size:.78rem}.community-live-team svg{width:24px;height:24px}.community-live-match-pill,.community-live-title-pill{font-size:.65rem;padding:.45rem .65rem}}
      .community-completed-announcements{display:grid;gap:.8rem;margin:.9rem 0}.community-completed-announcement{display:grid;gap:.75rem;padding:1.1rem;border:1px solid rgba(244,190,49,.38);border-radius:1rem;background:linear-gradient(145deg,rgba(18,57,76,.96),rgba(6,30,45,.98));box-shadow:inset 0 1px 0 rgba(255,255,255,.035)}.community-completed-top{display:flex;align-items:center;justify-content:space-between;gap:.6rem;flex-wrap:wrap}.community-completed-top>small{font-size:.62rem;letter-spacing:.08em;color:#9abac8}.community-completed-pill{display:inline-flex;align-items:center;gap:.4rem;padding:.4rem .65rem;border:1px solid rgba(244,190,49,.38);border-radius:99px;background:rgba(244,190,49,.12);color:#ffe18a;font-size:.7rem;font-weight:950;letter-spacing:.06em}.community-completed-announcement h3{margin:0;color:#f4fbff;font-size:1.12rem}.community-completed-versus{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:.6rem;padding:.85rem;border:1px solid rgba(111,201,226,.17);border-radius:.8rem;background:rgba(255,255,255,.035)}.community-completed-versus strong{color:#eaf8fd;text-align:center;font-size:.9rem;overflow-wrap:anywhere}.community-completed-versus span{color:#f4c64f;font-size:.7rem;font-weight:950}.community-completed-announcement p{margin:0;color:#a9c5d1;font-size:.76rem}.community-completed-results{display:flex;align-items:center;justify-content:center;gap:.5rem;padding:.85rem 1rem;border:1px solid rgba(85,215,247,.35);border-radius:.75rem;background:linear-gradient(100deg,#10445a,#12364c);color:#b8f0ff;text-align:center;text-decoration:none;font-size:.86rem;font-weight:900}.community-completed-results:hover{border-color:#69dff5;background:linear-gradient(100deg,#15566d,#17445c)}@media(max-width:430px){.community-completed-versus{gap:.35rem;padding:.7rem}.community-completed-versus strong{font-size:.78rem}}\n            .community-competition-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.75rem}.community-competition-card{display:flex;flex-direction:column;align-items:flex-start;gap:.45rem;padding:1rem;border:1px solid rgba(85,215,247,.2);border-radius:.85rem;background:rgba(255,255,255,.035);min-width:0}.community-competition-card-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.4rem;width:100%;align-items:center}.community-competition-card-top small{font-size:.58rem;letter-spacing:.05em;color:var(--muted,#657681)}.community-competition-status{font-size:.7rem;font-weight:850;border-radius:1rem;padding:.25rem .5rem;background:rgba(100,120,130,.12)}.community-competition-status.live{color:#087c52;background:rgba(54,201,143,.14)}.community-competition-status.upcoming{color:#906b00;background:rgba(244,190,49,.16)}.community-competition-status.completed{color:#647681}.community-competition-card h3{margin:.3rem 0 0;font-size:1rem;overflow-wrap:anywhere}.community-competition-card p{margin:0;font-size:.82rem;color:var(--muted,#657681)}.community-competition-card>small{font-size:.72rem;color:var(--muted,#657681)}.community-competition-link{margin-top:auto;padding-top:.65rem;font-size:.8rem;font-weight:800;color:var(--blue,#1685a5);text-decoration:none}.community-competition-empty{padding:1rem;border:1px dashed rgba(85,215,247,.25);border-radius:.8rem}.community-competition-empty p{margin:.45rem 0 0;line-height:1.55;color:var(--muted,#657681);font-size:.88rem}.community-competition-actions{display:flex;gap:.65rem;flex-wrap:wrap}
      .community-leaderboard-panel{display:grid;gap:1rem;border:1px solid rgba(85,215,247,.22);background:linear-gradient(135deg,rgba(85,215,247,.055),rgba(244,190,49,.035))}.community-leaderboard-heading{display:flex;justify-content:space-between;gap:1rem;align-items:flex-start}.community-leaderboard-heading small{font-size:.68rem;letter-spacing:.1em;font-weight:850;color:var(--blue,#1685a5)}.community-leaderboard-heading h2{margin:.35rem 0}.community-leaderboard-heading p{margin:0;max-width:42rem;line-height:1.55;color:var(--muted,#657681)}.community-leaderboard-heading>span{font-size:1.7rem}.community-leaderboard-list{display:grid;gap:.5rem}.community-leaderboard-row{display:flex;align-items:center;gap:.75rem;min-width:0;padding:.7rem .8rem;border:1px solid rgba(85,215,247,.16);border-radius:.8rem;background:rgba(255,255,255,.025)}.community-leaderboard-rank{width:1.8rem;height:1.8rem;flex:0 0 auto;display:grid;place-items:center;border-radius:.55rem;background:rgba(100,120,130,.12);font-weight:900;font-size:.8rem}.community-leaderboard-rank.rank-1{color:#946b00;background:rgba(244,190,49,.18)}.community-leaderboard-rank.rank-2{color:#607681;background:rgba(130,160,175,.18)}.community-leaderboard-rank.rank-3{color:#9a6746;background:rgba(185,120,75,.14)}.community-leaderboard-avatar{width:2.5rem;height:2.5rem;flex:0 0 auto;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:rgba(85,215,247,.12);color:var(--blue,#1685a5);font-weight:850}.community-leaderboard-avatar img{width:100%;height:100%;object-fit:cover}.community-leaderboard-player{display:grid;gap:.2rem;min-width:0;flex:1}.community-leaderboard-player strong{overflow-wrap:anywhere;font-size:.9rem}.community-leaderboard-player small{color:var(--muted,#657681);font-size:.75rem}.community-leaderboard-xp{white-space:nowrap;font-size:.88rem;font-variant-numeric:tabular-nums}.community-leaderboard-xp small{color:var(--muted,#657681);font-size:.7rem}
      @keyframes communityTicker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
      @media(max-width:720px){.community-competition-grid{grid-template-columns:1fr}.community-competition-card{padding:.9rem}.community-competition-heading h2{font-size:1.25rem}}
      @media(prefers-reduced-motion:reduce){.community-competition-ticker-track{animation:none}}
    `}</style>

    <section className="section narrow community-quick-links" aria-label="Community quick navigation">
      <Link href="#community-forum"><span aria-hidden="true">💬</span><strong>Discussions</strong><small>Ask, share and learn</small></Link>
      <Link href="/competition/communities/discover"><span aria-hidden="true">🌐</span><strong>Discover communities</strong><small>Find groups and schools</small></Link>
      <Link href="/competition/communities"><span aria-hidden="true">🤝</span><strong>Manage communities</strong><small>Membership and events</small></Link>
      <Link href="/competition"><span aria-hidden="true">🏆</span><strong>Competition Arena</strong><small>Rankings and challenges</small></Link>
    </section>
    <section className="section narrow"><div className="result"><strong>Community is for learning. It is not a place for blind trust.</strong><p>People can share experiences, warnings and questions here, but user-generated information should never automatically be treated as fact.</p><p>Never post passwords, OTPs, PINs, recovery phrases, private keys or unnecessary sensitive personal information.</p><Explain term="Community safety">If a discussion involves money, account access, identity, cryptocurrency, private information or another high-impact decision, verify the important claim through an independent and trusted source.</Explain></div></section>
    <section className="section narrow">
      <div className="card community-competition-panel">
        <div className="community-competition-heading"><div><small>COMPETITION ARENA · LIVE UPDATES</small><h2>Cybersecurity competitions</h2><p>Public community competitions, upcoming challenges and recent results. All from the existing Competition Arena.</p></div><span className="community-live-dot" aria-hidden="true" /></div>
        {publicCompetitions.length > 0 ? <>
          {publicCompetitions.filter(item => item.competition_status === "live" && item.competition_type === "inter-community").map(item => {
            const sides = item.community_name.split(/\s+vs\s+/i);
            const leftName = sides[0]?.trim() || "Community One";
            const rightName = sides.slice(1).join(" vs ").trim() || "Community Two";
            return <Link key={item.competition_id} href={"/competition/communities/intercommunity/watch/"+item.competition_id} className="community-live-announcement" aria-label={`Live match: ${leftName} versus ${rightName}. ${item.competition_title}`}>
              <div className="community-live-announcement-top">
                <span className="community-live-match-pill"><Radio size={17}/> LIVE MATCH</span>
                <span className="community-live-title-pill"><Trophy size={17}/>{item.competition_title}</span>
              </div>
              <div className="community-live-versus">
                <div className="community-live-team team-blue"><Users size={30}/><strong>{leftName}</strong></div>
                <div className="community-live-vs"><ShieldCheck size={27}/><b>VS</b></div>
                <div className="community-live-team team-purple"><Users size={30}/><strong>{rightName}</strong></div>
              </div>
              {publicMatchScores[item.competition_id] && <div className="community-live-score-preview">
                {publicMatchScores[item.competition_id].teams.map(team => {
                  const leader = publicMatchScores[item.competition_id].teams.reduce((best,current)=>current.total_points>best.total_points?current:best,publicMatchScores[item.competition_id].teams[0]);
                  return <div className={team.team_number===1?"community-live-score-team score-blue":"community-live-score-team score-purple"} key={team.community_id}>
                    <strong>{team.community_name}</strong><b>{Number(team.total_points||0).toLocaleString("en-NG")} <small>POINTS</small></b>
                    <span>{team.total_points===leader.total_points && publicMatchScores[item.competition_id].teams[0].total_points===publicMatchScores[item.competition_id].teams[1]?.total_points?"LEVEL":" "+(team.community_id===leader.community_id?"LEADING":"TRAILING")}</span>
                  </div>;
                })}
              </div>}
              <div className="community-live-dates"><span>STARTS</span><strong>{new Intl.DateTimeFormat("en-NG",{dateStyle:"medium",timeStyle:"short"}).format(new Date(item.starts_at))}</strong><i>—</i><span>ENDS</span><strong>{new Intl.DateTimeFormat("en-NG",{dateStyle:"medium",timeStyle:"short"}).format(new Date(item.ends_at))}</strong></div><span className="community-live-cta">Watch live competition <span aria-hidden="true">→</span></span>
            </Link>;
          })}
          {publicCompetitions.some(item => item.competition_status !== "live" || item.competition_type !== "inter-community") && <div className="community-competition-ticker" aria-label="Competition announcements"><div className="community-competition-ticker-track">{[...publicCompetitions.filter(item => item.competition_status !== "live" || item.competition_type !== "inter-community"), ...publicCompetitions.filter(item => item.competition_status !== "live" || item.competition_type !== "inter-community")].map((item, index) => <span key={item.competition_id + "-" + index}><b>{item.competition_status === "live" ? "● LIVE" : item.competition_status === "upcoming" ? "UP NEXT" : "RESULTS"}</b> {item.competition_title} <i>·</i> {item.community_name}</span>)}</div></div>}
          {publicCompetitions.filter(item => item.competition_status === "completed" && item.competition_type === "inter-community").length > 0 && <div className="community-completed-announcements" aria-label="Recent completed community matches">
            {publicCompetitions.filter(item => item.competition_status === "completed" && item.competition_type === "inter-community").map(item => {
              const sides = item.community_name.split(/\\s+vs\\s+/i);
              const leftName = sides[0]?.trim() || "Community One";
              const rightName = sides.slice(1).join(" vs ").trim() || "Community Two";
              return <article className="community-completed-announcement" key={item.competition_id}>
                <div className="community-completed-top"><span className="community-completed-pill"><Trophy size={15}/> MATCH COMPLETED</span><small>COMMUNITY VS COMMUNITY</small></div>
                <h3>{item.competition_title}</h3>
                <div className="community-completed-versus"><strong>{leftName}</strong><span>VS</span><strong>{rightName}</strong></div>
                <p>{new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(item.starts_at))} – {new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(item.ends_at))}</p>
                <Link className="community-completed-results" href={"/competition/communities/intercommunity/watch/" + item.competition_id}>View final results & standings <span aria-hidden="true">→</span></Link>
              </article>;
            })}
          </div>}
          <div className="community-competition-grid">{publicCompetitions.filter(item => !(item.competition_status === "live" && item.competition_type === "inter-community") && !(item.competition_status === "completed" && item.competition_type === "inter-community")).slice(0, 3).map((item) => <article className="community-competition-card" key={item.competition_id}>
            <div className="community-competition-card-top"><span className={"community-competition-status " + item.competition_status}>{item.competition_status === "live" ? "● Live now" : item.competition_status === "upcoming" ? "Upcoming" : "Completed"}</span><small>COMMUNITY CHALLENGE</small></div>
            <h3>{item.competition_title}</h3><p>{item.community_name}</p>
            <small>{new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(item.starts_at))} – {new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(item.ends_at))}</small>
            <Link className="community-competition-link" href="/competition/communities">{item.competition_status === "completed" ? "View results & standings →" : "View competition →"}</Link>
          </article>)}</div>
        </> : <div className="community-competition-empty"><strong>{competitionLoadError ? "Competition updates are temporarily unavailable." : "Your next cybersecurity challenge starts here."}</strong><p>{competitionLoadError ? "You can still explore the Competition Arena directly." : "There are no public community competitions to announce right now. When organizers create discoverable competitions, announcements will appear here automatically."}</p></div>}
        <div className="community-competition-actions"><Link className="button primary" href="/competition/communities">Explore community competitions →</Link><Link className="button secondary" href="/competition">Individual leaderboard</Link></div>
      </div>
    </section>
    <section className="section narrow"><div className="card community-leaderboard-panel">
      <div className="community-leaderboard-heading"><div><small>COMPETITION ARENA · TOP 5</small><h2>Cybersecurity leaderboard</h2><p>Recognise the players building their skills through missions and challenges. Rankings are drawn from the existing Competition Arena.</p></div><span aria-hidden="true">🏆</span></div>
      {leaderboardLoadError ? <div className="community-competition-empty"><strong>Leaderboard preview is temporarily unavailable.</strong><p>Open the Competition Arena to see the full standings.</p></div> : communityLeaders.length === 0 ? <div className="community-competition-empty"><strong>The leaderboard is ready for its first players.</strong><p>Complete missions and challenges to earn XP and appear here.</p></div> : <div className="community-leaderboard-list">{communityLeaders.map((player,index)=><div className="community-leaderboard-row" key={player.user_id}><span className={"community-leaderboard-rank rank-"+(index+1)}>{index+1}</span><span className="community-leaderboard-avatar">{player.avatar_url ? <img src={player.avatar_url} alt="" loading="lazy"/> : <span>{(player.display_name || player.username || "U").trim().slice(0,1).toUpperCase()}</span>}</span><span className="community-leaderboard-player"><strong>{player.display_name?.trim() || (player.username ? "@"+player.username : "Security Player")}</strong><small>Level {player.level ?? 1}</small></span><strong className="community-leaderboard-xp">{(player.total_xp ?? 0).toLocaleString()} <small>XP</small></strong></div>)}</div>}
      <div className="community-competition-actions"><Link className="button primary" href="/competition">View full leaderboard →</Link><Link className="button secondary" href="/missions">Earn XP in missions</Link></div>
    </div></section>
    <section className="section" id="community-forum"><div className="community-head"><div><small>COMMUNITY FORUM</small><h2>Discuss. Learn. Verify.</h2><p>Ask questions, share experiences and help others recognise warning signs.</p></div><button className="button primary" onClick={openComposer} disabled={checkingAuth || participationBlocked}>{checkingAuth ? "Checking..." : !isLoggedIn ? "Join the discussion" : accountStatus === "suspended" ? "Community participation suspended" : accountStatus === "restricted" ? "Community posting restricted" : "Start a discussion"}</button></div>
      {participationBlocked && <div className="notice" role="status" style={{ marginBottom: "1rem" }}><strong>{accountStatus === "suspended" ? "Community participation is suspended." : "Community posting is restricted."}</strong><p style={{ margin: ".35rem 0 0" }}>{accountStatus === "suspended" ? "You can still read public discussions, but you cannot post, reply or react." : "You can still read public discussions. Creating, editing and reacting to community content is currently unavailable for your account."}</p></div>}
      <div className="card" style={{ marginBottom: "1rem" }}><div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto", gap: ".75rem", alignItems: "center" }}><input aria-label="Search community discussions" value={search} onChange={(event) => updateFilters({ q: event.target.value, page: "1" })} placeholder="Search discussions..." /><button className="button secondary" type="button" onClick={() => updateFilters({ q: null, category: null, page: "1" })}>Clear</button></div><div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", marginTop: ".8rem", alignItems: "center" }}>{(["All", ...categories.map((item) => item.title)] as string[]).map((item) => <button key={item} type="button" className={selectedCategory === item ? "button primary" : "button secondary"} style={{ padding: ".55rem .8rem", fontSize: ".85rem" }} onClick={() => updateFilters({ category: item, page: "1" })}>{item}</button>)}<label style={{ marginLeft: "auto", display: "flex", gap: ".45rem", alignItems: "center", fontSize: ".9rem" }}><span>Sort</span><select aria-label="Sort discussions" value={sort} onChange={(event) => updateFilters({ sort: event.target.value, page: "1" })}><option value="latest">Latest</option><option value="oldest">Oldest</option></select></label></div></div>
      {errorMessage && <div className="notice" role="alert" style={{ marginBottom: "1rem" }}>{errorMessage}</div>}
      {showComposer && <form ref={composerRef} id="new-community-discussion" className="card" onSubmit={submitTopic} style={{ marginBottom: "1.5rem" }}><small>NEW DISCUSSION</small><h3>Start a useful conversation</h3><p style={{ color: "#60707a" }}>Share what you know without exposing private or sensitive information.</p><label style={{ display: "grid", gap: ".4rem", marginTop: "1rem" }}><strong>Category</strong><select value={category} onChange={(event) => setCategory(event.target.value as typeof category)}>{categories.map((item) => <option key={item.title}>{item.title}</option>)}</select></label><label style={{ display: "grid", gap: ".4rem", marginTop: ".9rem" }}><strong>Title</strong><input ref={titleInputRef} value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} placeholder="What would you like to discuss?" /></label><label style={{ display: "grid", gap: ".4rem", marginTop: ".9rem" }}><strong>Your discussion</strong><textarea value={content} onChange={(event) => setContent(event.target.value)} maxLength={10000} rows={7} placeholder="Explain the situation, question or lesson..." /></label><div style={{ display: "flex", gap: ".7rem", flexWrap: "wrap", marginTop: "1rem" }}><button className="button primary" disabled={saving}>{saving ? "Publishing..." : "Publish discussion"}</button><button className="button secondary" type="button" onClick={() => setShowComposer(false)}>Cancel</button></div></form>}
      <div className="community-recent-discussions">
      <div className="section-heading"><small>RECENT DISCUSSIONS</small><h2>{totalTopics ? `Showing ${Math.min((page - 1) * pageSize + 1, totalTopics)}–${Math.min(page * pageSize, totalTopics)} of ${totalTopics}` : "No discussions found."}</h2><p>{totalTopics ? "Open a discussion to read the full post and join the conversation." : "Try another search or category, or start the first discussion."}</p></div>
      <div className="grid">{topics.map((topic) => <article className="card" key={topic.id}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "flex-start" }}><small>{topic.category}</small>{topic.is_pinned && <strong style={{ color: "var(--brand-gold)" }}>PINNED</strong>}</div><h3 style={{ marginTop: ".55rem" }}><Link href={`/community/${topic.id}`}>{topic.title}</Link></h3><p>{topic.excerpt || topic.content.slice(0, 220)}</p><div style={{ display: "flex", alignItems: "center", gap: ".6rem", marginTop: "1rem", color: "#64737c", fontSize: ".88rem" }}><Link href={`/community/profile/${topic.author_id}`} aria-label={`View ${topic.author?.display_name || topic.author?.username || "community member"}'s profile`}>{topic.author?.avatar_url ? <img src={topic.author.avatar_url} alt="" style={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover" }} /> : <span style={{ width: 34, height: 34, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--blue)", color: "white", fontWeight: 800 }}>{initials(topic.author)}</span>}</Link><Link href={`/community/profile/${topic.author_id}`}>{topic.author?.display_name || topic.author?.username || "Community member"}</Link><span>·</span><span>{formatDate(topic.created_at)}</span><span>·</span><span>{topic.replies} {topic.replies === 1 ? "reply" : "replies"}</span></div></article>)}</div>
      {totalPages > 1 && <nav aria-label="Community pagination" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: ".75rem", marginTop: "2rem", flexWrap: "wrap" }}><button className="button secondary" disabled={page <= 1} onClick={() => updateFilters({ page: String(page - 1) })}>Previous</button><span aria-live="polite">Page {Math.min(page, totalPages)} of {totalPages}</span><button className="button secondary" disabled={page >= totalPages} onClick={() => updateFilters({ page: String(page + 1) })}>Next</button></nav>}
      </div>
    </section>
    <section className="section"><div className="section-heading"><small>COMMUNITY CATEGORIES</small><h2>Choose a conversation.</h2><p>Explore security topics and learn from other people's experiences.</p></div><div className="grid">{categories.map((item) => <button key={item.title} type="button" className="card" style={{ textAlign: "left", cursor: "pointer" }} onClick={() => { updateFilters({ category: item.title, page: "1" }); window.scrollTo({ top: 700, behavior: "smooth" }); }}><h3>{item.title}</h3><p>{item.description}</p></button>)}</div></section>
    <section className="section narrow"><div className="callout"><strong>Community rule</strong><p>A claim can be confidently stated, widely shared or posted by someone who appears trustworthy and still require independent verification.</p><p><strong>VERIFY BEFORE YOU TRUST.</strong></p></div></section>
  </main>;
}
export default function Community() { return <Suspense fallback={<main><section className="section narrow"><div className="card"><p>Loading community...</p></div></section></main>}><CommunityContent /></Suspense>; }
