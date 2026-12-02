"use client";

import { FormEvent, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import CyberTrustAnnouncements from "@/components/pi/CyberTrustAnnouncements";
import CyberTrustCompetitionAnnouncements from "@/components/pi/CyberTrustCompetitionAnnouncements";
import { Search, MessageCircle, Plus, ShieldCheck, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

type Topic = {
  id: string; pi_uid: string; pi_username: string; category: string; title: string;
  excerpt: string | null; content: string; status: string; is_pinned: boolean;
  view_count: number; created_at: string; updated_at: string;
  author: { pi_uid: string; username: string }; replies: number;
};
type Feed = { topics: Topic[]; pagination: { page: number; pageSize: number; total: number; totalPages: number }; categories: string[] };

function dateLabel(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(value));
}

function PioneerCommunityContent() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const category = params.get("category") || "All";
  const search = params.get("q") || "";
  const sort = params.get("sort") === "oldest" ? "oldest" : "latest";
  const page = Math.max(1, Number(params.get("page") || "1") || 1);
  const [feed, setFeed] = useState<Feed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const composerRef = useRef<HTMLFormElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [newCategory, setNewCategory] = useState("General Security");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const updateFilters = useCallback((updates: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || (key === "category" && value === "All") || (key === "sort" && value === "latest") || (key === "page" && value === "1")) next.delete(key);
      else next.set(key, value);
    });
    router.push(pathname + (next.toString() ? "?" + next.toString() : ""));
  }, [params, pathname, router]);

  const loadFeed = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const query = new URLSearchParams({ category, q: search, sort, page: String(page) });
      const response = await fetch("/api/pi/community/topics?" + query.toString(), { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The community could not be loaded.");
      setFeed(data as Feed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The Pioneer Community could not be loaded.");
    } finally { setLoading(false); }
  }, [category, search, sort, page]);

  useEffect(() => { void loadFeed(); }, [loadFeed]);

  useEffect(() => {
    if (!composerOpen) return;
    const frame = window.requestAnimationFrame(() => {
      composerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      titleInputRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [composerOpen]);

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setNotice("");
    const cleanTitle = title.trim(), cleanBody = body.trim();
    if (cleanTitle.length < 5 || cleanBody.length < 10) { setNotice("Add a title of at least 5 characters and a discussion of at least 10 characters."); return; }
    setSaving(true);
    try {
      const response = await fetch("/api/pi/community/topics", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: cleanTitle, content: cleanBody, category: newCategory }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Your discussion could not be published.");
      setTitle(""); setBody(""); setComposerOpen(false); setNotice("Your discussion has been published.");
      await loadFeed();
    } catch (err) { setNotice(err instanceof Error ? err.message : "Your discussion could not be published."); }
    finally { setSaving(false); }
  }

  const categories = feed?.categories ?? ["General Security", "Scam Alerts", "Pi Network & Crypto", "Wallet & Account Security", "Payments & Transactions", "Privacy & Identity", "Business Security", "Community Updates"];
  const categoryLabel = (value: string) => value === "Pi Network & Crypto" ? "Cryptocurrency & Digital Wallets" : value;
  const totalPages = feed?.pagination.totalPages ?? 1;

  return <main className="ct-dashboard-app ct-pioneer-community">
    <CyberTrustNavigation />
    <section className="ct-main-area">
    <div className="ct-community-shell">
      <header className="ct-community-hero">
        <div className="ct-community-eyebrow"><UsersIcon /> CYBAKONG · COMMUNITY</div>
        <h1><span>Community</span></h1>
        <p>Connect with other members, exchange cybersecurity knowledge, discuss digital safety and help build a more secure community.</p>
        <div className="ct-community-hero-actions">
          <button type="button" className="ct-primary-button" onClick={() => setComposerOpen(v => !v)}><Plus size={18}/>{composerOpen ? "Close composer" : "Start a discussion"}</button>
          <a className="ct-secondary-button" href="#community-discussions">Explore discussions <ArrowRight size={17}/></a>
        </div>
      </header>

      <CyberTrustAnnouncements />
      <CyberTrustCompetitionAnnouncements />

      <section className="ct-community-safety">
        <ShieldCheck size={25}/>
        <div><strong>Learn together. Verify independently.</strong><p>Never share passwords, OTPs, PINs, wallet passphrases, private keys or sensitive personal information. Treat community posts as user-generated information, not verified security advice.</p></div>
      </section>

      {composerOpen && <form ref={composerRef} className="ct-community-composer" onSubmit={publish}>
        <div className="ct-section-kicker">NEW COMMUNITY DISCUSSION</div><h2>Start a useful conversation</h2>
        <label>Category<select value={newCategory} onChange={e => setNewCategory(e.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Discussion title<input ref={titleInputRef} value={title} onChange={e => setTitle(e.target.value)} maxLength={180} placeholder="What would you like to discuss?"/></label>
        <label>Your discussion<textarea value={body} onChange={e => setBody(e.target.value)} maxLength={10000} rows={6} placeholder="Share the question, experience or security lesson. Do not include private credentials."/></label>
        {notice && <p className="ct-community-notice" role="status">{notice}</p>}
        <div className="ct-community-form-actions"><button className="ct-primary-button" disabled={saving}>{saving ? "Publishing..." : "Publish discussion"}</button><button className="ct-secondary-button" type="button" onClick={() => setComposerOpen(false)}>Cancel</button></div>
      </form>}

      <section id="community-discussions" className="ct-community-feed">
        <div className="ct-community-section-heading"><div><div className="ct-section-kicker">COMMUNITY</div><h2>Discussions & conversations</h2><p>Ask questions, share experience and learn from other members.</p></div><span className="ct-community-count">{feed?.pagination.total ?? "—"} POSTS</span></div>
        <div className="ct-community-filters">
          <div className="ct-community-search"><Search size={18}/><input aria-label="Search discussions" placeholder="Search discussions..." value={search} onChange={e => updateFilters({ q: e.target.value, page: "1" })}/></div>
          <select aria-label="Sort discussions" value={sort} onChange={e => updateFilters({ sort: e.target.value, page: "1" })}><option value="latest">Latest first</option><option value="oldest">Oldest first</option></select>
        </div>
        <div className="ct-community-categories"><button className={category === "All" ? "active" : ""} onClick={() => updateFilters({ category: "All", page: "1" })}>All topics</button>{categories.map(item => <button key={item} className={category === item ? "active" : ""} onClick={() => updateFilters({ category: item, page: "1" })}>{categoryLabel(item)}</button>)}</div>
        {error && <div className="ct-community-error" role="alert">{error}<button onClick={() => void loadFeed()}>Try again</button></div>}
        {loading ? <div className="ct-community-empty">Loading community discussions...</div> : !error && feed?.topics.length === 0 ? <div className="ct-community-empty"><MessageCircle size={30}/><h3>No discussions yet</h3><p>Be among the first members to start a useful conversation.</p><button className="ct-primary-button" onClick={() => setComposerOpen(true)}>Start a discussion</button></div> : <div className="ct-community-topic-list">{feed?.topics.map(topic => <article className="ct-community-topic" key={topic.id}>
          <div className="ct-topic-meta"><span>{topic.category}</span>{topic.is_pinned && <b>PINNED</b>}</div>
          <h3><Link href={"/pi/dashboard/community/"+topic.id}>{topic.title}</Link></h3><p>{topic.excerpt || topic.content.slice(0, 220)}</p>
          <div className="ct-topic-footer"><span className="ct-topic-avatar">{(topic.pi_username || "M").slice(0,1).toUpperCase()}</span><strong>{topic.pi_username || "Member"}</strong><span>·</span><span>{dateLabel(topic.created_at)}</span><span>·</span><span>{topic.replies} {topic.replies === 1 ? "reply" : "replies"}</span><span>·</span><span>{topic.view_count} views</span></div>
        </article>)}</div>}
        {totalPages > 1 && <nav className="ct-community-pagination" aria-label="Discussion pages"><button disabled={page <= 1} onClick={() => updateFilters({ page: String(page - 1) })}><ChevronLeft size={17}/> Previous</button><span>Page {page} of {totalPages}</span><button disabled={page >= totalPages} onClick={() => updateFilters({ page: String(page + 1) })}>Next <ChevronRight size={17}/></button></nav>}
      </section>
      <footer className="ct-community-footer"><strong>CybaKong</strong><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
    </div>
    </section>
    <style jsx global>{`
      .ct-pioneer-community{min-height:100vh;background:radial-gradient(ellipse at 50% -10%,rgba(25,135,147,.2),transparent 42rem),linear-gradient(180deg,#061723 0%,#071d2b 100%);color:#effbfc;padding:0 0 3rem 0}
      .ct-community-shell{max-width:1120px;margin:0 auto;padding:2rem clamp(1rem,3vw,2rem) 0}
      .ct-community-hero{padding:clamp(1.6rem,5vw,3.5rem);border:1px solid rgba(101,218,204,.25);border-radius:1.6rem;background:radial-gradient(ellipse at 90% 0%,rgba(22,135,142,.22),transparent 45%),linear-gradient(145deg,#0b3040,#092432 70%,#071c29);box-shadow:0 20px 55px rgba(0,0,0,.22)}
      .ct-community-eyebrow,.ct-section-kicker{display:flex;align-items:center;gap:.6rem;color:#69decf;font-size:.76rem;font-weight:950;letter-spacing:.14em}
      .ct-community-hero h1{margin:1rem 0 .7rem;font-size:clamp(2.5rem,7vw,4.5rem);line-height:1.02;letter-spacing:-.055em;color:#f5fbfc}.ct-community-hero h1 span{color:#69d9ce}
      .ct-community-hero>p{max-width:760px;color:#b6cbd3;font-size:clamp(1rem,2.5vw,1.2rem);line-height:1.8}
      .ct-community-hero-actions,.ct-community-form-actions{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem}
      .ct-primary-button,.ct-secondary-button{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;min-height:46px;padding:.75rem 1.1rem;border-radius:.8rem;font-weight:850;text-decoration:none;cursor:pointer;border:1px solid transparent}
      .ct-primary-button{background:linear-gradient(110deg,#43dfb5,#77e6d5);color:#05252b;border-color:#62e3d1}.ct-secondary-button{background:rgba(255,255,255,.045);color:#c4e6e4;border-color:rgba(110,207,201,.28)}
      .ct-community-safety{display:flex;gap:1rem;align-items:flex-start;margin:1.25rem 0;padding:1.2rem 1.35rem;border:1px solid rgba(102,220,202,.28);border-radius:1rem;background:rgba(15,61,62,.36);color:#72dfcf}.ct-community-safety strong{color:#e8fbf8}.ct-community-safety p{margin:.35rem 0 0;color:#b6ced0;line-height:1.7}
      .ct-community-composer,.ct-community-feed{margin-top:1.4rem;scroll-margin-top:1.25rem;padding:clamp(1rem,3vw,1.7rem);border:1px solid rgba(117,181,195,.18);border-radius:1.2rem;background:linear-gradient(145deg,rgba(12,43,57,.95),rgba(7,29,42,.97))}
      .ct-community-composer h2,.ct-community-section-heading h2{margin:.55rem 0;color:#f3fbfc;font-size:clamp(1.4rem,3vw,2rem)}
      .ct-community-composer label{display:grid;gap:.45rem;margin-top:1rem;color:#d5e9e9;font-weight:750}.ct-community-composer input,.ct-community-composer select,.ct-community-composer textarea,.ct-community-search input,.ct-community-filters select{width:100%;min-width:0;padding:.8rem .9rem;border:1px solid rgba(125,185,194,.28);border-radius:.7rem;background:#0a2634;color:#f2fbfb;font:inherit}.ct-community-composer input:focus,.ct-community-composer textarea:focus,.ct-community-composer select:focus,.ct-community-search input:focus{outline:2px solid #64d9cb;outline-offset:2px}
      .ct-community-section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem}.ct-community-section-heading p{margin:.35rem 0 0;color:#a9c3cb}.ct-community-count{color:#75dacc;font-size:.72rem;font-weight:900;letter-spacing:.12em;white-space:nowrap}
      .ct-community-filters{display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:.7rem;margin-top:1.4rem}.ct-community-search{display:flex;align-items:center;gap:.55rem;padding-left:.8rem;border:1px solid rgba(125,185,194,.28);border-radius:.7rem;background:#0a2634;color:#73d9ce}.ct-community-search input{border:0;background:transparent;outline:0!important}
      .ct-community-categories{display:flex;gap:.5rem;overflow-x:auto;padding:.9rem 0 1.1rem;scrollbar-width:thin}.ct-community-categories button{flex:0 0 auto;padding:.55rem .85rem;border:1px solid rgba(117,181,195,.2);border-radius:99px;background:rgba(255,255,255,.035);color:#b9d1d7;font-weight:750;cursor:pointer}.ct-community-categories button.active{background:rgba(77,215,193,.14);border-color:#5acfc2;color:#8ce8dc}
      .ct-community-topic-list{display:grid;gap:.8rem}.ct-community-topic{padding:1.1rem 1.2rem;border:1px solid rgba(117,181,195,.2);border-radius:1rem;background:linear-gradient(145deg,rgba(16,55,69,.88),rgba(9,36,50,.95))}.ct-topic-meta{display:flex;justify-content:space-between;gap:.8rem;color:#7ddace;font-size:.72rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.ct-topic-meta b{color:#f3cb62}.ct-community-topic h3{margin:.7rem 0 .4rem;color:#f2fbfc;font-size:1.2rem}.ct-community-topic h3 a{color:inherit;text-decoration:none}.ct-community-topic h3 a:hover{color:#79e2d5}.ct-community-topic>p{margin:0;color:#b4cbd2;line-height:1.7;white-space:pre-wrap}.ct-topic-footer{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin-top:1rem;color:#9db8c1;font-size:.8rem}.ct-topic-footer strong{color:#d8f1ee}.ct-topic-avatar{width:1.8rem;height:1.8rem;display:grid;place-items:center;border-radius:50%;background:#15545a;color:#8ce8dc;font-weight:900}
      .ct-community-empty,.ct-community-error{display:grid;justify-items:center;gap:.65rem;padding:2.5rem 1rem;text-align:center;border:1px dashed rgba(117,181,195,.25);border-radius:1rem;color:#b8cfd4}.ct-community-empty h3{margin:0;color:#effafa}.ct-community-empty p{margin:0}.ct-community-error{color:#ffd0c8}.ct-community-error button{border:0;background:transparent;color:#75e2d4;text-decoration:underline;font-weight:850;cursor:pointer}
      .ct-community-notice{color:#8ce8dc}.ct-community-pagination{display:flex;justify-content:center;align-items:center;gap:1rem;margin-top:1.3rem;color:#b9d0d6}.ct-community-pagination button{display:flex;align-items:center;gap:.25rem;padding:.6rem .8rem;border:1px solid rgba(117,181,195,.25);border-radius:.65rem;background:rgba(255,255,255,.04);color:#d5eeee;font-weight:800}.ct-community-pagination button:disabled{opacity:.35;cursor:not-allowed}
      .ct-community-footer{display:grid;justify-items:center;gap:.45rem;margin:2.5rem 0 0;padding:1.4rem;border-top:1px solid rgba(117,181,195,.16);color:#8eaeb7;text-align:center}.ct-community-footer strong{color:#d7f4f0;font-size:1.05rem}
      @media(max-width:600px){.ct-community-filters{grid-template-columns:1fr}.ct-community-section-heading{align-items:flex-start;flex-direction:column}.ct-topic-footer{font-size:.73rem}.ct-community-shell{padding-top:1rem}}
    `}</style>
  </main>;
}

function UsersIcon() { return <MessageCircle size={17} aria-hidden="true"/>; }

export default function PioneerCommunityPage() {
  return <Suspense fallback={<main className="ct-community-empty">Loading CybaKong Community...</main>}><PioneerCommunityContent/></Suspense>;
}
