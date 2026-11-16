"use client";

import { useCallback, useEffect, useState } from "react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Search, ShieldCheck, UserPlus, UserMinus, RefreshCw, Users } from "lucide-react";
import Link from "next/link";

type Member = { pi_uid: string; pi_username: string; is_moderator: boolean };
type Moderator = { pi_uid: string; username: string; appointed_by: string; granted_at: string; is_active: boolean };

const dateLabel = (value: string) => new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium", timeStyle: "short"
}).format(new Date(value));

export default function PioneerCommunityModeratorTeamPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [moderators, setModerators] = useState<Moderator[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async (term = query) => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/pi/community/moderation/team?q=" + encodeURIComponent(term), {
        credentials: "same-origin", cache: "no-store"
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The moderator team could not be loaded.");
      setMembers(Array.isArray(data.members) ? data.members : []);
      setModerators(Array.isArray(data.moderators) ? data.moderators : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "The moderator team could not be loaded.");
    } finally { setLoading(false); }
  }, [query]);

  useEffect(() => { void load(""); }, []);

  async function appoint(pi_uid: string) {
    if (busy) return;
    if (!window.confirm("Appoint this verified CyberTrust member as a Pioneer Community moderator?")) return;
    setBusy(pi_uid); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/community/moderation/team", {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pi_uid })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The moderator appointment could not be completed.");
      setNotice("Moderator appointed successfully.");
      await load();
    } catch (err) { setError(err instanceof Error ? err.message : "The appointment could not be completed."); }
    finally { setBusy(""); }
  }

  async function setActive(pi_uid: string, is_active: boolean) {
    if (busy) return;
    const message = is_active ? "Reactivate this moderator's access?" : "Deactivate this moderator's access?";
    if (!window.confirm(message)) return;
    setBusy(pi_uid); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/community/moderation/team", {
        method: "PATCH", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pi_uid, is_active })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The moderator status could not be updated.");
      setNotice(is_active ? "Moderator access reactivated." : "Moderator access deactivated.");
      await load();
    } catch (err) { setError(err instanceof Error ? err.message : "The moderator status could not be updated."); }
    finally { setBusy(""); }
  }

  return <div className="ct-community-shell">
    <CyberTrustNavigation />
    <main className="ct-community-main">
      <div className="ct-team-wrap">
        <Link href="/pi/dashboard/community/moderation" className="ct-team-back"><ArrowLeft size={16}/> Moderation Centre</Link>
        <header className="ct-team-hero">
          <div className="ct-team-kicker"><Users size={16}/> COMMUNITY LEADERSHIP</div>
          <h1>Moderator Management</h1>
          <p>Appoint trusted CyberTrust members and manage who can access the Pioneer Community Moderation Centre.</p>
        </header>
        {error && <div className="ct-team-message error" role="alert">{error}</div>}
        {notice && <div className="ct-team-message success" role="status">{notice}</div>}

        <section className="ct-team-panel">
          <div className="ct-team-heading"><div><h2>Appoint a moderator</h2><p>Search existing CyberTrust members by Pi username or Pi UID.</p></div><ShieldCheck size={22}/></div>
          <form className="ct-team-search" onSubmit={event => { event.preventDefault(); void load(); }}>
            <Search size={17}/>
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Enter at least 2 characters…" aria-label="Search members"/>
            <button type="submit" disabled={loading || query.trim().length < 2}>Search</button>
          </form>
          {members.length > 0 && <div className="ct-team-members">{members.map(member => <div className="ct-team-member" key={member.pi_uid}>
            <div><strong>{member.pi_username}</strong><span>Pi UID: {member.pi_uid}</span></div>
            {member.is_moderator ? <span className="ct-team-existing">Already appointed</span> :
              <button onClick={() => void appoint(member.pi_uid)} disabled={!!busy}><UserPlus size={15}/> Appoint</button>}
          </div>)}</div>}
          {query.trim().length >= 2 && !loading && members.length === 0 && <div className="ct-team-empty">No matching CyberTrust member was found.</div>}
          <p className="ct-team-hint">Only existing member profiles can be appointed. Each appointment is recorded in the moderation activity history.</p>
        </section>

        <section className="ct-team-panel">
          <div className="ct-team-heading"><div><h2>Moderator roster</h2><p>Current and previous moderator appointments.</p></div><button className="ct-team-refresh" onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> Refresh</button></div>
          {loading ? <div className="ct-team-empty">Loading moderator roster…</div> :
            moderators.length === 0 ? <div className="ct-team-empty">No moderator appointments have been recorded yet.</div> :
            <div className="ct-team-roster">{moderators.map(mod => <article className="ct-team-card" key={mod.pi_uid}>
              <div className="ct-team-card-top"><div><strong>{mod.username}</strong><span>Pi UID: {mod.pi_uid}</span></div>
                <span className={"ct-team-status " + (mod.is_active ? "active" : "inactive")}>{mod.is_active ? "Active" : "Inactive"}</span></div>
              <div className="ct-team-meta">Appointed {dateLabel(mod.granted_at)} · By {mod.appointed_by}</div>
              <div className="ct-team-card-actions">{mod.is_active
                ? <button className="deactivate" onClick={() => void setActive(mod.pi_uid, false)} disabled={!!busy || moderators.filter(m => m.is_active).length <= 1}><UserMinus size={15}/> Deactivate access</button>
                : <button onClick={() => void setActive(mod.pi_uid, true)} disabled={!!busy}><UserPlus size={15}/> Reactivate access</button>}
                {busy === mod.pi_uid && <span>Saving…</span>}
              </div>
            </article>)}</div>
          }
        </section>
      </div>
    </main>
    <style jsx>{`
      .ct-community-shell{min-height:100vh;background:#071722;color:#e8f4f5}.ct-community-main{margin-left:260px;min-height:100vh;padding:42px 34px 70px}
      .ct-team-wrap{max-width:1000px;margin:0 auto}.ct-team-back{display:inline-flex;align-items:center;gap:8px;color:#91c9ca;text-decoration:none;font-size:13px;font-weight:650;margin-bottom:28px}
      .ct-team-hero{margin-bottom:28px}.ct-team-kicker{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:11px;font-weight:800;letter-spacing:.13em}
      .ct-team-hero h1{font-size:clamp(28px,4vw,40px);letter-spacing:-.04em;margin:12px 0 8px;color:#f2ffff}.ct-team-hero p,.ct-team-heading p{margin:0;color:#9bb4bd;font-size:14px;line-height:1.65}
      .ct-team-panel{border:1px solid #1e4652;border-radius:18px;background:linear-gradient(145deg,#0d2633,#091d29);padding:23px;margin-bottom:18px}
      .ct-team-heading{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:18px}.ct-team-heading h2{margin:0 0 5px;font-size:18px;color:#69d6cb;letter-spacing:-.02em}.ct-team-heading>svg{color:#69d6cb}
      .ct-team-search{display:flex;align-items:center;gap:10px;border:1px solid #285361;background:#081d28;border-radius:11px;padding:7px 9px 7px 13px;color:#80b9bc}
      .ct-team-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:#e8f4f5;font-size:13px;padding:8px 0}.ct-team-search button,.ct-team-member button,.ct-team-card-actions button,.ct-team-refresh{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid #367f79;border-radius:8px;background:#164b52;color:#aaf0e3;padding:9px 12px;font-size:12px;font-weight:750;cursor:pointer}
      button:disabled{opacity:.45;cursor:not-allowed}.ct-team-members{display:grid;gap:8px;margin-top:14px}.ct-team-member{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid #214652;border-radius:10px;background:#0a202c}
      .ct-team-member>div,.ct-team-card-top>div{display:grid;gap:4px;min-width:0}.ct-team-member strong,.ct-team-card strong{color:#e5f6f6;font-size:13px}.ct-team-member span,.ct-team-card-top>div span{color:#7899a4;font-size:10px;overflow-wrap:anywhere}
      .ct-team-existing{color:#86d9c7!important;font-weight:700}.ct-team-hint{color:#7899a4;font-size:11px;line-height:1.6;margin:14px 0 0}
      .ct-team-roster{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.ct-team-card{border:1px solid #214652;border-radius:12px;background:#0a202c;padding:15px;min-width:0}
      .ct-team-card-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}.ct-team-status{border-radius:20px;padding:5px 9px;font-size:10px;font-weight:800;text-transform:uppercase}.ct-team-status.active{background:#16453c;color:#9cebd0}.ct-team-status.inactive{background:#3c2d3e;color:#e1c2ec}
      .ct-team-meta{color:#7899a4;font-size:11px;line-height:1.6;margin-top:13px}.ct-team-card-actions{display:flex;align-items:center;gap:10px;margin-top:13px;padding-top:12px;border-top:1px solid #1c3a45}.ct-team-card-actions button.deactivate{border-color:#684657;background:#382633;color:#f1c5d1}.ct-team-card-actions span{font-size:11px;color:#91c9ca}
      .ct-team-refresh{background:#102f3c;border-color:#285361;color:#d7eeee}.ct-team-empty{padding:24px;text-align:center;color:#8faeb7;font-size:13px}.ct-team-message{padding:12px 14px;border-radius:9px;margin:12px 0 16px;font-size:13px}.ct-team-message.error{background:#451f2a;color:#ffc4cd}.ct-team-message.success{background:#123c37;color:#a4f0dc}
      @media(max-width:900px){.ct-community-main{margin-left:0;padding:78px 16px 44px}}@media(max-width:620px){.ct-team-panel{padding:16px}.ct-team-roster{grid-template-columns:1fr}.ct-team-member{align-items:flex-start}.ct-team-member button{white-space:nowrap}}
    `}</style>
  </div>;
}
