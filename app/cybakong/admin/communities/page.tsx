"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Search, RefreshCw, UsersRound, School, Building2, Users, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";

type Community = {
  id: string; name: string; description: string; community_type: "school" | "organization" | "group";
  owner_email: string; owner_username: string; created_at: string; member_count: number;
  administrator_count: number; status: "active";
};
type ResponseData = { communities: Community[]; pagination: { page: number; page_size: number; total: number; total_pages: number } };
const fmt = (n: number) => new Intl.NumberFormat("en-NG").format(n || 0);
const date = (v: string) => v ? new Date(v).toLocaleDateString("en-NG", { dateStyle: "medium" }) : "Not recorded";

export default function RootAdminCommunityAdministrationPage() {
  const [data, setData] = useState<ResponseData | null>(null);
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async (q: string, p: number) => {
    setLoading(true); setError("");
    try {
      const params = new URLSearchParams({ page: String(p) });
      if (q) params.set("q", q);
      const response = await fetch("/api/cybakong/admin/communities?" + params.toString(), { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not load communities.");
      setData(result as ResponseData);
    } catch (e) { setError(e instanceof Error ? e.message : "Could not load communities."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(term, page); }, [load, term, page]);

  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setPage(1); setTerm(search.trim()); };
  const schools = data?.communities.filter(c => c.community_type === "school").length || 0;
  const organizations = data?.communities.filter(c => c.community_type === "organization").length || 0;

  return <div className="ct-communities-shell">
    <CyberTrustNavigation />
    <main className="ct-communities-main"><div className="ct-communities-wrap">
      <Link href="/cybakong/admin" className="ct-communities-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
      <header className="ct-communities-hero">
        <span className="ct-communities-eyebrow"><ShieldCheck size={16}/> ROOT ADMIN · MODULE 03</span>
        <h1>Community <b>Administration</b></h1>
        <p>Oversee schools, organisations and groups across CybaKong. Review community ownership, administrators and membership from one global workspace.</p>
        <div className="ct-communities-hero-bottom"><span><UsersRound size={15}/> Global community directory</span><button onClick={() => void load(term, page)} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Refresh</button></div>
      </header>

      <section className="ct-communities-stats">
        <article><span><UsersRound size={18}/></span><small>REGISTERED COMMUNITIES</small><strong>{fmt(data?.pagination.total || 0)}</strong></article>
        <article><span><School size={18}/></span><small>SCHOOLS ON THIS PAGE</small><strong>{fmt(schools)}</strong></article>
        <article><span><Building2 size={18}/></span><small>ORGANISATIONS ON THIS PAGE</small><strong>{fmt(organizations)}</strong></article>
      </section>

      <section className="ct-communities-panel">
        <form className="ct-communities-search" onSubmit={submit}>
          <div><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by community name…" aria-label="Search community name"/></div>
          <button type="submit" disabled={loading}>Search communities</button>
          {term && <button type="button" className="clear" onClick={() => { setSearch(""); setTerm(""); setPage(1); }}>Clear</button>}
        </form>

        {loading && <div className="ct-communities-state"><RefreshCw size={21} className="spin"/> Loading communities…</div>}
        {!loading && error && <div className="ct-communities-state error"><strong>Community directory unavailable</strong><p>{error}</p><button onClick={() => void load(term, page)}>Try again</button></div>}
        {!loading && !error && data && <>
          <div className="ct-communities-results"><span>{fmt(data.pagination.total)} registered communities</span><span>Newest first · {fmt(data.pagination.page)} / {fmt(data.pagination.total_pages)}</span></div>
          {data.communities.length === 0 ? <div className="ct-communities-state">No communities found.</div> :
            <div className="ct-communities-list">{data.communities.map(c => <article className="ct-community-card" key={c.id}>
              <div className="ct-community-card-top"><div className="ct-community-icon">{c.community_type === "school" ? <School size={21}/> : c.community_type === "organization" ? <Building2 size={21}/> : <Users size={21}/>}</div><span className="ct-community-active">Registered</span></div>
              <div className="ct-community-type">{c.community_type.replace("_", " ").toUpperCase()}</div>
              <h2>{c.name}</h2>
              <p>{c.description || "No community description has been added."}</p>
              <div className="ct-community-owner"><span>COMMUNITY OWNER</span><strong>{c.owner_username}</strong><code>{c.owner_email}</code></div>
              <div className="ct-community-metrics"><span><Users size={14}/><b>{fmt(c.member_count)}</b> members</span><span><ShieldCheck size={14}/><b>{fmt(c.administrator_count)}</b> admins</span></div>
              <footer>Created {date(c.created_at)}</footer>
            </article>)}</div>}
          <div className="ct-communities-pagination"><span>Page {fmt(data.pagination.page)} of {fmt(data.pagination.total_pages)}</span><div><button disabled={page <= 1 || loading} onClick={() => setPage(p => Math.max(1, p - 1))}><ChevronLeft size={16}/> Previous</button><button disabled={page >= data.pagination.total_pages || loading} onClick={() => setPage(p => p + 1)}>Next <ChevronRight size={16}/></button></div></div>
        </>}
      </section>
      <p className="ct-communities-note">This first release is a read-only oversight directory. Community ownership, administrator and member details are displayed from existing Pi community records. Administrative changes will be added only with explicit permission checks and audit logging.</p>
    </div></main>
    <style jsx>{`
      .ct-communities-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-communities-main{margin-left:260px;min-height:100vh;padding:38px 30px 70px}.ct-communities-wrap{max-width:1180px;margin:0 auto}.ct-communities-back{display:inline-flex;align-items:center;gap:8px;color:#85dcd2;text-decoration:none;font-size:12px;font-weight:800;margin:0 0 18px}
      .ct-communities-hero{padding:27px;border:1px solid #20505a;border-radius:20px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.17),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}.ct-communities-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:900;letter-spacing:.13em}.ct-communities-hero h1{color:#e8f5f5;font-size:clamp(31px,4vw,44px);letter-spacing:-.05em;margin:15px 0 7px}.ct-communities-hero h1 b{color:#69d6cb}.ct-communities-hero p{color:#a9c6cc;line-height:1.65;font-size:13px}.ct-communities-hero-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}.ct-communities-hero-bottom span{display:flex;align-items:center;gap:7px;color:#a5c5c9;font-size:11px}.ct-communities-hero-bottom button,.ct-communities-search button,.ct-communities-state button{display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #367b76;border-radius:9px;background:#12434a;color:#dffaf6;font-size:11px;font-weight:850}
      .ct-communities-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0}.ct-communities-stats article{display:grid;gap:8px;padding:16px;border:1px solid #244b56;border-radius:14px;background:linear-gradient(145deg,#102f3c,#091f2b)}.ct-communities-stats article>span{display:grid;place-items:center;width:34px;height:34px;border:1px solid #2e7774;border-radius:10px;background:#12434a;color:#7de0d4}.ct-communities-stats small{color:#91b0b8;font-size:9px;font-weight:900;letter-spacing:.09em}.ct-communities-stats strong{color:#83e2d8;font-size:25px}
      .ct-communities-panel{padding:18px;border:1px solid #244b56;border-radius:15px;background:linear-gradient(145deg,#102f3c,#091f2b)}.ct-communities-search{display:flex;gap:9px;align-items:center}.ct-communities-search>div{display:flex;align-items:center;gap:9px;flex:1;min-width:0;padding:0 12px;border:1px solid #315864;border-radius:10px;background:#071e29;color:#7ddbd1}.ct-communities-search input{width:100%;min-width:0;padding:12px 0;border:0;outline:0;background:transparent;color:#e8f5f5;font-size:12px}.ct-communities-search input::placeholder{color:#7798a1}.ct-communities-search .clear{border-color:#49616a;background:transparent;color:#b4cbd0}
      .ct-communities-results{display:flex;justify-content:space-between;gap:10px;margin:20px 0 12px;color:#91b0b8;font-size:10px}.ct-communities-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.ct-community-card{min-width:0;padding:16px;border:1px solid #294e58;border-radius:13px;background:#0a2430}.ct-community-card-top{display:flex;align-items:center;justify-content:space-between}.ct-community-icon{display:grid;place-items:center;width:40px;height:40px;border:1px solid #2e7774;border-radius:11px;background:#12434a;color:#7de0d4}.ct-community-active{padding:5px 8px;border:1px solid #34766f;border-radius:20px;background:#103b40;color:#a6eadf;font-size:9px;font-weight:850}.ct-community-type{margin-top:13px;color:#78b7b8;font-size:9px;font-weight:900;letter-spacing:.1em}.ct-community-card h2{margin:6px 0;color:#e5f4f1;font-size:16px;overflow-wrap:anywhere}.ct-community-card p{min-height:34px;color:#9dbbc2;font-size:11px;line-height:1.55}.ct-community-owner{display:grid;gap:4px;padding:10px;border:1px solid #244752;border-radius:9px;background:#071e29}.ct-community-owner span{color:#7fa7b0;font-size:8px;font-weight:900;letter-spacing:.1em}.ct-community-owner strong{color:#d8efeb;font-size:11px}.ct-community-owner code{color:#8ebdc0;font-size:9px;overflow-wrap:anywhere}.ct-community-metrics{display:flex;flex-wrap:wrap;gap:14px;margin-top:12px;color:#9dbbc2;font-size:10px}.ct-community-metrics span{display:flex;align-items:center;gap:5px}.ct-community-metrics svg{color:#77d8cd}.ct-community-metrics b{color:#e2f3f0}.ct-community-card footer{margin-top:12px;padding-top:10px;border-top:1px solid #203f49;color:#789ba4;font-size:9px}
      .ct-communities-pagination{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;color:#8eafb8;font-size:10px}.ct-communities-pagination>div{display:flex;gap:8px}.ct-communities-pagination button{display:flex;align-items:center;gap:5px;padding:8px 10px;border:1px solid #315864;border-radius:8px;background:#0b2935;color:#c6e0e1;font-size:10px}.ct-communities-pagination button:disabled,.ct-communities-search button:disabled{opacity:.45;cursor:not-allowed}.ct-communities-state{display:flex;flex-direction:column;align-items:center;gap:10px;padding:28px;color:#a9c7cd;text-align:center;font-size:11px}.ct-communities-state.error{color:#ffc4cd}.ct-communities-state p{color:#b8a2a7}.ct-communities-note{margin-top:14px;color:#789ba4;font-size:9px;line-height:1.7}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
      @media(max-width:1000px){.ct-communities-main{margin-left:0;padding:78px 16px 45px}}@media(max-width:620px){.ct-communities-hero{padding:21px}.ct-communities-stats{gap:8px}.ct-communities-stats article{padding:12px}.ct-communities-stats strong{font-size:20px}.ct-communities-stats small{font-size:8px}.ct-communities-panel{padding:12px}.ct-communities-search{flex-wrap:wrap}.ct-communities-search>div{flex-basis:100%}.ct-communities-list{grid-template-columns:1fr}.ct-communities-results{font-size:9px}.ct-communities-pagination{align-items:flex-start;flex-direction:column}}
    `}</style>
  </div>;
}
