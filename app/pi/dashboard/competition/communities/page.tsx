"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { Users, GraduationCap, Building2, Copy, Plus, LogIn, Trophy, ArrowRight, RefreshCw } from "lucide-react";

type Community = { id: string; name: string; description: string | null; community_type: "school" | "organization" | "group"; join_code?: string; role: "owner" | "admin" | "member"; member_count: number; created_at: string };
type DiscoverableCommunity = { id: string; name: string; description: string | null; community_type: "school" | "organization" | "group"; member_count: number; competition_requests_enabled: boolean };
type Payload = { communities: Community[]; discoverable?: DiscoverableCommunity[]; user: { pi_uid: string; username: string } };

export default function CyberTrustCommunityCompetitionsPage() {
  const [data, setData] = useState<Payload | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"school" | "organization" | "group">("group");
  const [joinCode, setJoinCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [discoveryQuery, setDiscoveryQuery] = useState("");
  const [discoverable, setDiscoverable] = useState<DiscoverableCommunity[]>([]);
  const [discoveryBusy, setDiscoveryBusy] = useState(false);
  const [discoverySearched, setDiscoverySearched] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/pi/competition/communities", { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your communities could not be loaded.");
      setData(result as Payload);
    } catch (e) { setError(e instanceof Error ? e.message : "Your communities could not be loaded."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function searchCommunities(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const query = discoveryQuery.trim();
    if (query.length < 2) {
      setError("Enter at least two characters to search public communities.");
      return;
    }
    setDiscoveryBusy(true); setError(""); setDiscoverySearched(false);
    try {
      const response = await fetch(`/api/pi/competition/communities?discover=true&q=${encodeURIComponent(query)}`, { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Public communities could not be searched.");
      setDiscoverable(Array.isArray(result.discoverable) ? result.discoverable : []);
      setDiscoverySearched(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Public communities could not be searched.");
    } finally { setDiscoveryBusy(false); }
  }

  async function action(body: Record<string, unknown>) {
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/competition/communities", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "The community action could not be completed.");
      if (body.action === "create") {
        setNotice(`Community created. Share this join code: ${result.community?.join_code || ""}`);
        setName(""); setDescription("");
      } else {
        setNotice(`You have joined ${result.community?.name || "the community"}.`);
        setJoinCode("");
      }
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "The community action could not be completed."); }
    finally { setBusy(false); }
  }

  async function createCommunity(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await action({ action: "create", name: name.trim(), description: description.trim(), community_type: type });
  }
  async function joinCommunity(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await action({ action: "join", join_code: joinCode.trim().toUpperCase() });
  }
  async function copyCode(code: string) {
    try { await navigator.clipboard.writeText(code); setNotice("Community join code copied."); }
    catch { setNotice(`Copy this join code: ${code}`); }
  }

  return <div className="ct-communities-page"><CyberTrustNavigation/><main className="ct-communities-main"><div className="ct-communities-wrap">
    <header className="ct-communities-hero"><div className="ct-communities-kicker"><Users size={16}/> CYBERTRUST · PIONEER NETWORK</div><h1>Community <span>Competitions</span></h1><p>Build a team of pioneers, grow cybersecurity skills together and represent your school, organisation or group in the CyberTrust network.</p><div className="ct-communities-hero-stats"><span><Users size={15}/> {data?.communities.length ?? "—"} communities joined</span><span><Trophy size={15}/> XP-powered team standings</span></div></header>

    {notice && <div className="ct-communities-notice" role="status">{notice}</div>}
    {error && <div className="ct-communities-error" role="alert">{error}<button onClick={() => void load()}>Try again</button></div>}

    <div className="ct-communities-action-grid">
      <section className="ct-communities-panel"><div className="ct-communities-kicker"><Plus size={15}/> START A TEAM</div><h2>Create a community</h2><p>Set up a team and invite pioneers using a private join code.</p>
        <form onSubmit={createCommunity}>
          <label>Community name<input value={name} onChange={e=>setName(e.target.value)} minLength={3} maxLength={80} required placeholder="e.g. Yakurr Cyber Safety Club"/></label>
          <label>Community type<select value={type} onChange={e=>setType(e.target.value as typeof type)}><option value="group">Friends or community group</option><option value="school">School</option><option value="organization">Organisation</option></select></label>
          <label>Description (optional)<textarea value={description} onChange={e=>setDescription(e.target.value)} maxLength={500} rows={3} placeholder="What brings your members together?"/></label>
          <button className="ct-communities-primary" disabled={busy}><Plus size={16}/>{busy ? "Please wait…" : "Create community"}</button>
        </form>
      </section>
      <section className="ct-communities-panel"><div className="ct-communities-kicker"><LogIn size={15}/> JOIN A TEAM</div><h2>Have an invite code?</h2><p>Enter the 12-character code shared by a community owner or administrator.</p>
        <form onSubmit={joinCommunity}>
          <label>Community join code<input className="ct-communities-code-input" value={joinCode} onChange={e=>setJoinCode(e.target.value.toUpperCase().replace(/[^A-F0-9]/g,"").slice(0,12))} minLength={12} maxLength={12} required placeholder="12-character code"/></label>
          <button className="ct-communities-secondary" disabled={busy}><LogIn size={16}/>{busy ? "Joining…" : "Join community"}</button>
        </form>
        <div className="ct-communities-callout">Your community identity is linked to your verified Pi account. Never share your Pi password, wallet passphrase or private keys with a community administrator.</div>
      </section>
    </div>

    <section className="ct-communities-panel ct-communities-list"><div className="ct-communities-list-head"><div><div className="ct-communities-kicker">YOUR TEAMS</div><h2>My communities</h2><p>Open a team to view its member roster and XP standings.</p></div><button className="ct-communities-refresh" onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> Refresh</button></div>
      {loading ? <div className="ct-communities-empty">Loading your communities…</div> : data?.communities.length ? <div className="ct-communities-cards">{data.communities.map(c=><article className="ct-communities-card" key={c.id}>
        <div className="ct-communities-card-icon">{c.community_type === "school" ? <GraduationCap size={22}/> : c.community_type === "organization" ? <Building2 size={22}/> : <Users size={22}/>}</div>
        <div className="ct-communities-card-info"><strong>{c.name}</strong><span>{c.community_type} · {c.member_count} {c.member_count === 1 ? "member" : "members"} · {c.role}</span>{c.description && <p>{c.description}</p>}
          {c.join_code && <div className="ct-communities-join-code">JOIN CODE <b>{c.join_code}</b><button title="Copy join code" onClick={() => void copyCode(c.join_code!)}><Copy size={14}/></button></div>}
        </div>
        <Link href={`/pi/dashboard/competition/communities/${c.id}`}>Team standings <ArrowRight size={16}/></Link>
      </article>)}</div> : <div className="ct-communities-empty"><Users size={30}/><strong>You have not joined a community yet.</strong><span>Create a new team or enter an invitation code to get started.</span></div>}
    </section>

    <section className="ct-communities-panel ct-communities-list">
      <div className="ct-communities-list-head"><div><div className="ct-communities-kicker">PUBLIC DIRECTORY</div><h2>Discover communities</h2><p>Search communities that have chosen to be publicly discoverable. Hidden communities do not appear here.</p></div></div>
      <form className="ct-community-discovery-form" onSubmit={searchCommunities}>
        <label>Community name<input value={discoveryQuery} onChange={e => setDiscoveryQuery(e.target.value)} minLength={2} maxLength={60} placeholder="Search schools, organisations or groups"/></label>
        <button className="ct-communities-secondary" disabled={discoveryBusy || discoveryQuery.trim().length < 2}><Users size={15}/>{discoveryBusy ? "Searching…" : "Search public communities"}</button>
      </form>
      {discoverySearched && (discoverable.length ? <div className="ct-communities-cards">{discoverable.map(c => <article className="ct-communities-card" key={c.id}>
        <div className="ct-communities-card-icon">{c.community_type === "school" ? <GraduationCap size={22}/> : c.community_type === "organization" ? <Building2 size={22}/> : <Users size={22}/>}</div>
        <div className="ct-communities-card-info"><strong>{c.name}</strong><span>{c.community_type} · {c.member_count} {c.member_count === 1 ? "member" : "members"} · Publicly discoverable</span>{c.description && <p>{c.description}</p>}<small>{c.competition_requests_enabled ? "Accepts community connection requests" : "Not accepting community connection requests"}</small></div>
        <Link href="/pi/dashboard/competition/intercommunity">Community competitions <ArrowRight size={16}/></Link>
      </article>)}</div> : <div className="ct-communities-empty"><Users size={28}/><strong>No public communities found.</strong><span>Try another name. Private communities are intentionally excluded from public search.</span></div>)}
    </section>
  </div></main>
  <style jsx global>{`
    .ct-communities-page{min-height:100vh;background:#061722;color:#e8f5f5}.ct-communities-main{margin-left:260px;min-height:100vh;padding:40px 32px 70px}.ct-communities-wrap{max-width:1120px;margin:0 auto}.ct-communities-hero,.ct-communities-panel{border:1px solid #24515a;border-radius:20px;background:linear-gradient(145deg,#103440,#09232f);padding:clamp(18px,3vw,28px)}.ct-communities-kicker{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:950;letter-spacing:.14em}.ct-communities-hero h1{font-size:clamp(34px,6vw,58px);letter-spacing:-.05em;color:#effafa;margin:16px 0 8px}.ct-communities-hero h1 span{color:#69d6cb}.ct-communities-hero>p,.ct-communities-panel>p,.ct-communities-list-head p{max-width:760px;color:#a2c0c6;font-size:13px;line-height:1.75;margin:0}.ct-communities-hero-stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}.ct-communities-hero-stats span{display:inline-flex;align-items:center;gap:7px;padding:8px 11px;border:1px solid #2a5b62;border-radius:30px;color:#aee8df;font-size:10px}
    .ct-communities-action-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:15px}.ct-communities-panel h2{font-size:21px;color:#eaf8f6;margin:9px 0 7px}.ct-communities-panel form{display:grid;gap:12px;margin-top:16px}.ct-communities-panel label{display:grid;gap:6px;color:#c3dcdd;font-size:11px;font-weight:800}.ct-communities-panel input,.ct-communities-panel select,.ct-communities-panel textarea{width:100%;min-width:0;border:1px solid #2b5862;border-radius:9px;background:#09232f;color:#effafa;padding:11px 12px;font:inherit}.ct-communities-panel input:focus,.ct-communities-panel select:focus,.ct-communities-panel textarea:focus{outline:2px solid #69d6cb;outline-offset:1px}.ct-communities-primary,.ct-communities-secondary{min-height:43px;display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;padding:0 14px;font-size:11px;font-weight:900;cursor:pointer}.ct-communities-primary{background:linear-gradient(110deg,#39d5b2,#72e2ce);border:1px solid #66dfce;color:#062b2b}.ct-communities-secondary{background:#123944;border:1px solid #32636a;color:#b9eee5}.ct-communities-primary:disabled,.ct-communities-secondary:disabled{opacity:.5;cursor:wait}.ct-communities-code-input{text-transform:uppercase;letter-spacing:.16em}.ct-communities-callout{margin-top:17px;padding:12px;border:1px solid #24565a;border-radius:10px;background:#0d3439;color:#9fcac5;font-size:10px;line-height:1.65}
    .ct-community-discovery-form{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:10px;margin:16px 0}.ct-community-discovery-form label{display:grid;gap:6px;color:#c3dcdd;font-size:11px;font-weight:800}.ct-community-discovery-form input{width:100%;min-width:0;border:1px solid #2b5862;border-radius:9px;background:#09232f;color:#effafa;padding:11px 12px;font:inherit}.ct-community-discovery-form small{color:#8eb4ba}.ct-communities-card-info small{color:#80b8b3;font-size:9px}
    .ct-communities-list{margin-top:15px}.ct-communities-list-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:16px}.ct-communities-refresh{display:flex;align-items:center;gap:7px;border:1px solid #32616a;border-radius:9px;padding:8px 10px;background:#123944;color:#b9eee5;font-size:10px;font-weight:850}.ct-communities-cards{display:grid;gap:9px}.ct-communities-card{display:grid;grid-template-columns:42px minmax(0,1fr) auto;align-items:center;gap:12px;padding:13px;border:1px solid #204954;border-radius:13px;background:#0b2632;min-width:0}.ct-communities-card-icon{width:40px;height:40px;display:grid;place-items:center;border:1px solid #2b656a;border-radius:12px;background:#15434a;color:#75dfd0}.ct-communities-card-info{display:grid;gap:5px;min-width:0}.ct-communities-card-info>strong{color:#e7f7f4;font-size:13px}.ct-communities-card-info>span{color:#8eb4ba;font-size:10px;text-transform:capitalize}.ct-communities-card-info p{margin:0;color:#a2bdc2;font-size:11px;line-height:1.55}.ct-communities-join-code{display:flex;align-items:center;gap:8px;color:#7faeb1;font-size:9px;letter-spacing:.08em}.ct-communities-join-code b{color:#e7d58e;font-size:11px;letter-spacing:.13em}.ct-communities-join-code button{display:grid;place-items:center;border:0;background:transparent;color:#78dfd0;padding:3px}.ct-communities-card>a{display:flex;align-items:center;gap:7px;color:#70ddcf;text-decoration:none;font-size:10px;font-weight:900;white-space:nowrap}.ct-communities-empty{display:grid;justify-items:center;gap:9px;padding:35px 10px;text-align:center;color:#91b4bb;font-size:11px}.ct-communities-empty strong{color:#dff5f1;font-size:13px}.ct-communities-notice,.ct-communities-error{margin-top:13px;padding:12px 14px;border-radius:10px;font-size:11px}.ct-communities-notice{border:1px solid #28665d;background:#103b38;color:#a9f0df}.ct-communities-error{border:1px solid #754c55;background:#38242c;color:#f0c4c9}.ct-communities-error button{margin-left:10px;background:transparent;border:0;color:#a8e9df;text-decoration:underline}
    @media(max-width:900px){.ct-communities-main{margin-left:0;padding:80px 16px 50px}}@media(max-width:650px){.ct-communities-main{padding:76px 12px 40px}.ct-community-discovery-form{grid-template-columns:1fr}.ct-communities-action-grid{grid-template-columns:1fr}.ct-communities-list-head{align-items:flex-start}.ct-communities-card{grid-template-columns:34px minmax(0,1fr)}.ct-communities-card-icon{width:32px;height:32px}.ct-communities-card>a{grid-column:2}.ct-communities-hero{padding:20px 17px}}
  `}</style>
  </div>;
}
