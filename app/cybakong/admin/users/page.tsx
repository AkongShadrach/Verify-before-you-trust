"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Search, RefreshCw, Users, ShieldCheck, Clock3, UserCheck, ChevronLeft, ChevronRight } from "lucide-react";

type UserRow = {
  email: string;
  pi_username: string;
  created_at: string | null;
  last_login_at: string | null;
  onboarding_completed: boolean;
};
type DirectoryResponse = {
  users: UserRow[];
  pagination: { page: number; page_size: number; total: number; total_pages: number };
  generated_at: string;
};

const number = (value: number) => new Intl.NumberFormat("en-NG").format(value || 0);
const date = (value: string | null) => value ? new Date(value).toLocaleDateString("en-NG", { dateStyle: "medium" }) : "Not recorded";
const dateTime = (value: string | null) => value ? new Date(value).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" }) : "No login recorded";

export default function RootAdminUserManagementPage() {
  const [data, setData] = useState<DirectoryResponse | null>(null);
  const [search, setSearch] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async (term: string, pageNumber: number) => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: String(pageNumber) });
      if (term) params.set("q", term);
      const response = await fetch("/api/cybakong/admin/users?" + params.toString(), { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not load the user directory.");
      setData(result as DirectoryResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the user directory.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(activeSearch, page); }, [activeSearch, page, load]);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setActiveSearch(search.trim());
  };

  return <div className="ct-users-shell">
    <CyberTrustNavigation />
    <main className="ct-users-main">
      <div className="ct-users-wrap">
        <Link href="/cybakong/admin" className="ct-users-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
        <header className="ct-users-hero">
          <span className="ct-users-eyebrow"><ShieldCheck size={16}/> ROOT ADMIN · MODULE 02</span>
          <h1>User <b>Management</b></h1>
          <p>Search and inspect registered public CybaKong accounts, onboarding progress and recorded login activity.</p>
          <div className="ct-users-hero-bottom"><span><Users size={15}/> Restricted global user directory</span><button onClick={() => void load(activeSearch, page)} disabled={loading}><RefreshCw size={15} className={loading ? "spin" : ""}/> Refresh</button></div>
        </header>

        <section className="ct-users-summary">
          <article><span><Users size={17}/></span><small>REGISTERED USERS</small><strong>{number(data?.pagination.total || 0)}</strong></article>
          <article><span><UserCheck size={17}/></span><small>RESULTS ON THIS PAGE</small><strong>{number(data?.users.length || 0)}</strong></article>
          <article><span><Clock3 size={17}/></span><small>PAGE</small><strong>{data ? number(data.pagination.page) + " / " + number(data.pagination.total_pages) : "—"}</strong></article>
        </section>

        <section className="ct-users-panel">
          <form className="ct-users-search" onSubmit={submitSearch}>
            <div><Search size={18}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by public CybaKong username or email account…" aria-label="Search by public CybaKong username or email account"/></div>
            <button type="submit" disabled={loading}>Search users</button>
            {activeSearch && <button type="button" className="clear" onClick={() => { setSearch(""); setActiveSearch(""); setPage(1); }}>Clear</button>}
          </form>

          {loading && <div className="ct-users-state"><RefreshCw className="spin" size={21}/> Loading user records…</div>}
          {!loading && error && <div className="ct-users-error"><strong>User directory unavailable</strong><p>{error}</p><button onClick={() => void load(activeSearch, page)}>Try again</button></div>}
          {!loading && !error && data && <>
            <div className="ct-users-results"><span>{number(data.pagination.total)} matching account{data.pagination.total === 1 ? "" : "s"}</span><span>Sorted by newest registration</span></div>
            {data.users.length === 0 ? <div className="ct-users-empty">No users match this search.</div> : <div className="ct-users-table-wrap"><table>
              <thead><tr><th>PUBLIC USER</th><th>EMAIL ADDRESS</th><th>REGISTERED</th><th>LAST LOGIN</th><th>ONBOARDING</th></tr></thead>
              <tbody>{data.users.map((user) => <tr key={user.email}>
                <td><strong>{user.pi_username}</strong><small>Public CybaKong account</small></td>
                <td><code>{user.email}</code></td>
                <td>{date(user.created_at)}</td>
                <td>{dateTime(user.last_login_at)}</td>
                <td><span className={"ct-users-status " + (user.onboarding_completed ? "complete" : "pending")}>{user.onboarding_completed ? "Completed" : "Pending"}</span></td>
              </tr>)}</tbody>
            </table></div>}
            <div className="ct-users-pagination"><span>Page {number(data.pagination.page)} of {number(data.pagination.total_pages)}</span><div><button disabled={page <= 1 || loading} onClick={() => setPage((value) => Math.max(1, value - 1))}><ChevronLeft size={16}/> Previous</button><button disabled={page >= data.pagination.total_pages || loading} onClick={() => setPage((value) => value + 1)}>Next <ChevronRight size={16}/></button></div></div>
          </>}
        </section>
        <p className="ct-users-footnote">This module currently provides read-only account inspection. Account suspension, restoration and other enforcement actions will only be enabled after their database fields, application-wide access checks and audit requirements are verified.</p>
      </div>
    </main>
    <style jsx>{`
      .ct-users-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-users-main{margin-left:260px;min-height:100vh;padding:38px 30px 70px}.ct-users-wrap{max-width:1180px;margin:0 auto}.ct-users-back{display:inline-flex;align-items:center;gap:8px;color:#85dcd2;text-decoration:none;font-size:12px;font-weight:800;margin:0 0 18px}
      .ct-users-hero{padding:27px;border:1px solid #20505a;border-radius:20px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.17),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}.ct-users-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:900;letter-spacing:.13em}.ct-users-hero h1{color:#e8f5f5;font-size:clamp(31px,4vw,44px);letter-spacing:-.05em;margin:15px 0 7px}.ct-users-hero h1 b{color:#69d6cb}.ct-users-hero p{color:#a9c6cc;line-height:1.65;font-size:13px}.ct-users-hero-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}.ct-users-hero-bottom span{display:flex;align-items:center;gap:7px;color:#a5c5c9;font-size:11px}.ct-users-hero-bottom button,.ct-users-search button,.ct-users-error button{display:flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #367b76;border-radius:9px;background:#12434a;color:#dffaf6;font-size:11px;font-weight:850}
      .ct-users-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0}.ct-users-summary article{display:grid;gap:8px;padding:16px;border:1px solid #244b56;border-radius:14px;background:linear-gradient(145deg,#102f3c,#091f2b)}.ct-users-summary article>span{display:grid;place-items:center;width:34px;height:34px;border:1px solid #2e7774;border-radius:10px;background:#12434a;color:#7de0d4}.ct-users-summary small{color:#91b0b8;font-size:9px;font-weight:900;letter-spacing:.09em}.ct-users-summary strong{color:#83e2d8;font-size:25px}
      .ct-users-panel{padding:18px;border:1px solid #244b56;border-radius:15px;background:linear-gradient(145deg,#102f3c,#091f2b)}.ct-users-search{display:flex;gap:9px;align-items:center}.ct-users-search>div{display:flex;align-items:center;gap:9px;flex:1;min-width:0;padding:0 12px;border:1px solid #315864;border-radius:10px;background:#071e29;color:#7ddbd1}.ct-users-search input{width:100%;min-width:0;padding:12px 0;border:0;outline:0;background:transparent;color:#e8f5f5;font-size:12px}.ct-users-search input::placeholder{color:#7798a1}.ct-users-search .clear{border-color:#49616a;background:transparent;color:#b4cbd0}
      .ct-users-results{display:flex;justify-content:space-between;gap:10px;margin:20px 0 10px;color:#91b0b8;font-size:10px}.ct-users-table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;text-align:left;white-space:nowrap}th{padding:12px 10px;border-bottom:1px solid #31515b;color:#7fa7b0;font-size:9px;letter-spacing:.08em}td{padding:14px 10px;border-bottom:1px solid #203f49;color:#a9c4ca;font-size:10px}td strong{display:block;color:#e2f3f0;font-size:11px}td small{display:block;margin-top:4px;color:#7699a2;font-size:9px}td code{color:#9edbd5;font-size:9px}.ct-users-status{display:inline-block;padding:5px 8px;border:1px solid;border-radius:20px;font-size:9px;font-weight:850}.ct-users-status.complete{border-color:#34766f;background:#103b40;color:#a6eadf}.ct-users-status.pending{border-color:#79633a;background:#382f1e;color:#e8cf91}
      .ct-users-pagination{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;color:#8eafb8;font-size:10px}.ct-users-pagination>div{display:flex;gap:8px}.ct-users-pagination button{display:flex;align-items:center;gap:5px;padding:8px 10px;border:1px solid #315864;border-radius:8px;background:#0b2935;color:#c6e0e1;font-size:10px}.ct-users-pagination button:disabled,.ct-users-search button:disabled{opacity:.45;cursor:not-allowed}.ct-users-state,.ct-users-error,.ct-users-empty{display:flex;flex-direction:column;align-items:center;gap:10px;padding:28px;color:#a9c7cd;text-align:center;font-size:11px}.ct-users-error{color:#ffc4cd}.ct-users-error p{color:#b8a2a7}.ct-users-footnote{margin-top:14px;color:#789ba4;font-size:9px;line-height:1.7}.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
      @media(max-width:1000px){.ct-users-main{margin-left:0;padding:78px 16px 45px}}@media(max-width:620px){.ct-users-hero{padding:21px}.ct-users-summary{gap:8px}.ct-users-summary article{padding:12px}.ct-users-summary strong{font-size:20px}.ct-users-summary small{font-size:8px}.ct-users-panel{padding:12px}.ct-users-search{flex-wrap:wrap}.ct-users-search>div{flex-basis:100%}.ct-users-results{font-size:9px}.ct-users-pagination{align-items:flex-start;flex-direction:column}}
    `}</style>
  </div>;
}
