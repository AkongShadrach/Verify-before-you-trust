"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, RefreshCw, ShieldCheck, Users, Clock3, Trophy } from "lucide-react";

type Participant = { user_id: string; username: string; baseline_xp: number; joined_at: string; availability: string; confirmation: string };
type Team = { participants: Participant[]; eligible_replacements: { user_id: string; username: string | null; role: string }[] };
type Competition = {
  id: string; title: string; description: string; starts_at: string; ends_at: string;
  status: string; lifecycle: string; community_a: { id: string; name: string } | null;
  community_b: { id: string; name: string } | null;
  teams: { a: Team; b: Team }; roster_controls_enabled: boolean; roster_controls_note: string;
};

const dateLabel = (value: string) => new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

export default function RootAdminCompetitionOperationsPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/cybakong/admin/competition-operations", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Competition operations could not be loaded.");
      setCompetitions(Array.isArray(data.competitions) ? data.competitions : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Competition operations could not be loaded.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);
  const visible = competitions.filter((item) => filter === "all" || item.lifecycle === filter);

  return <div className="ct-root-ops-shell">
    <CyberTrustNavigation />
    <main className="ct-root-ops-main">
      <div className="ct-root-ops-wrap">
        <Link href="/cybakong/admin" className="ct-root-ops-back"><ArrowLeft size={16}/> Root Admin Control Panel</Link>
        <header className="ct-root-ops-hero">
          <span><ShieldCheck size={16}/> CYBAKONG · GLOBAL ADMINISTRATION</span>
          <h1>Competition <b>Operations</b></h1>
          <p>Review inter-community competition state, both team rosters and eligible community members from the Root Admin workspace.</p>
          <div className="ct-root-ops-readonly"><ShieldCheck size={16}/> Read-only review · public email identity protected</div>
        </header>

        {error && <div className="ct-root-ops-error" role="alert">{error}<button onClick={() => void load()}>Retry</button></div>}
        <div className="ct-root-ops-toolbar">
          <div><h2>Inter-community competitions</h2><p>{competitions.length} competition records loaded</p></div>
          <button onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> Refresh</button>
        </div>
        <div className="ct-root-ops-filters">
          {["all","pending","accepted","active","completed","declined","cancelled"].map((value) =>
            <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{value === "all" ? "All" : value}</button>
          )}
        </div>

        {loading ? <div className="ct-root-ops-empty">Loading competition records…</div> :
          visible.length === 0 ? <div className="ct-root-ops-empty"><Trophy size={28}/><strong>No competitions in this view</strong><span>New inter-community competition records will appear here.</span></div> :
          <div className="ct-root-ops-list">{visible.map((item) => {
            const open = expanded === item.id;
            return <article className="ct-root-ops-card" key={item.id}>
              <button className="ct-root-ops-card-head" onClick={() => setExpanded(open ? null : item.id)} aria-expanded={open}>
                <span className="ct-root-ops-card-title"><strong>{item.title}</strong><small>{item.community_a?.name || "Community A"} <span>vs</span> {item.community_b?.name || "Community B"}</small></span>
                <span className={"ct-root-ops-status " + item.lifecycle}>{item.lifecycle.replaceAll("_"," ")}</span>
              </button>
              <div className="ct-root-ops-meta"><span><Clock3 size={14}/> Starts {dateLabel(item.starts_at)}</span><span>Ends {dateLabel(item.ends_at)}</span></div>
              {item.description && <p className="ct-root-ops-description">{item.description}</p>}
              <div className="ct-root-ops-counts">
                <span><Users size={15}/> {item.teams.a.participants.length} · {item.community_a?.name || "Team A"}</span>
                <span><Users size={15}/> {item.teams.b.participants.length} · {item.community_b?.name || "Team B"}</span>
              </div>
              {open && <div className="ct-root-ops-details">
                {([["a", item.community_a?.name || "Community A", item.teams.a], ["b", item.community_b?.name || "Community B", item.teams.b]] as const).map(([key, name, team]) =>
                  <section className="ct-root-ops-team" key={key}>
                    <h3>{name}</h3>
                    <p>{team.participants.length} selected participants</p>
                    {team.participants.length ? <div className="ct-root-ops-members">{team.participants.map((person) =>
                      <div key={person.user_id}><strong>{person.username}</strong><small>Account ID: {person.user_id}</small><small>Availability: Not recorded · Confirmation: Not recorded</small></div>
                    )}</div> : <div className="ct-root-ops-no-members">No participants currently recorded for this team.</div>}
                    <h4>Potential replacement pool</h4>
                    <p className="ct-root-ops-candidate-note">Community members not currently selected in this competition. This is an eligibility preview, not an approval.</p>
                    {team.eligible_replacements.length ? <div className="ct-root-ops-members">{team.eligible_replacements.map((person) =>
                      <div key={person.user_id}><strong>{person.username || "Pioneer"}</strong><small>Account ID: {person.user_id}</small><small>Community role: {person.role}</small></div>
                    )}</div> : <div className="ct-root-ops-no-members">No additional community members found.</div>}
                  </section>
                )}
                <div className="ct-root-ops-warning"><ShieldCheck size={16}/><span>{item.roster_controls_note} Roster editing is intentionally unavailable until confirmation, availability, final-lineup and audit states are implemented.</span></div>
              </div>}
              <button className="ct-root-ops-expand" onClick={() => setExpanded(open ? null : item.id)}>{open ? "Hide roster details" : "View both rosters and replacement pool"}</button>
            </article>;
          })}</div>
        }
      </div>
    </main>
    <style jsx>{`
      .ct-root-ops-shell{min-height:100vh;background:#061722;color:#e8f5f5}.ct-root-ops-main{margin-left:260px;min-height:100vh;padding:42px 34px 70px}.ct-root-ops-wrap{max-width:1080px;margin:0 auto}
      .ct-root-ops-back{display:inline-flex;align-items:center;gap:8px;color:#91c9ca;text-decoration:none;font-size:13px;font-weight:700;margin-bottom:25px}
      .ct-root-ops-hero{padding:28px;border:1px solid #20505a;border-radius:22px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.18),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%)}
      .ct-root-ops-hero>span{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:11px;font-weight:900;letter-spacing:.13em}.ct-root-ops-hero h1{color:#e8f5f5;font-size:clamp(32px,5vw,48px);letter-spacing:-.05em;margin:18px 0 8px}.ct-root-ops-hero h1 b{color:#69d6cb}.ct-root-ops-hero p{max-width:760px;color:#a9c6cc;line-height:1.7;font-size:14px}
      .ct-root-ops-readonly{display:inline-flex;align-items:center;gap:8px;margin-top:10px;padding:9px 12px;border:1px solid #34766f;border-radius:10px;color:#a6eadf;background:#103b40;font-size:11px;font-weight:800}
      .ct-root-ops-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:28px 0 14px}.ct-root-ops-toolbar h2{color:#e8f5f5;margin:0 0 5px;font-size:21px}.ct-root-ops-toolbar p{margin:0;color:#8eafb8;font-size:12px}
      .ct-root-ops-toolbar button,.ct-root-ops-error button{display:inline-flex;align-items:center;gap:7px;padding:10px 13px;border:1px solid #285361;border-radius:9px;background:#102f3c;color:#d7eeee;font-size:12px;font-weight:750;cursor:pointer}
      .ct-root-ops-filters{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px}.ct-root-ops-filters button{border:1px solid #285361;border-radius:20px;background:transparent;color:#9dbac1;padding:8px 12px;font-size:11px;text-transform:capitalize;cursor:pointer}.ct-root-ops-filters button.active{background:#164b52;border-color:#3c9c91;color:#9bf0e3}
      .ct-root-ops-list{display:grid;gap:13px}.ct-root-ops-card{padding:17px;border:1px solid #204650;border-radius:16px;background:linear-gradient(145deg,#102c38,#091f2b)}
      .ct-root-ops-card-head{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0;border:0;background:none;color:inherit;text-align:left;cursor:pointer}.ct-root-ops-card-title{display:grid;gap:7px;min-width:0}.ct-root-ops-card-title strong{font-size:16px;overflow-wrap:anywhere}.ct-root-ops-card-title small{color:#91b0b7;font-size:12px}.ct-root-ops-card-title small span{color:#69d6cb;padding:0 5px}
      .ct-root-ops-status{flex:0 0 auto;padding:6px 9px;border:1px solid #365c66;border-radius:20px;color:#b9d2d8;font-size:10px;text-transform:uppercase;font-weight:850}.ct-root-ops-status.active{color:#a5efdb;border-color:#287c6c}.ct-root-ops-status.completed{color:#d7d1a1}.ct-root-ops-status.pending{color:#ffd69a}
      .ct-root-ops-meta{display:flex;gap:15px;flex-wrap:wrap;margin-top:13px;color:#82a5af;font-size:11px}.ct-root-ops-meta span{display:inline-flex;align-items:center;gap:6px}
      .ct-root-ops-description{color:#a8c1c8;font-size:12px;line-height:1.6}.ct-root-ops-counts{display:flex;gap:9px;flex-wrap:wrap;margin-top:13px}.ct-root-ops-counts span{display:inline-flex;align-items:center;gap:7px;padding:8px 10px;border:1px solid #254d58;border-radius:9px;color:#b8d8dc;font-size:11px}
      .ct-root-ops-expand{margin-top:15px;border:0;background:transparent;color:#69d6cb;font-size:12px;font-weight:850;cursor:pointer;padding:4px 0}
      .ct-root-ops-details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px;padding-top:16px;border-top:1px solid #21434e}.ct-root-ops-team{min-width:0;padding:13px;border:1px solid #244c57;border-radius:12px;background:#0a202c}.ct-root-ops-team h3{margin:0;color:#dff5f2;font-size:15px}.ct-root-ops-team>p{color:#91b0b7;font-size:11px}.ct-root-ops-team h4{margin:17px 0 5px;color:#bfe6e1;font-size:12px}.ct-root-ops-candidate-note{line-height:1.5}
      .ct-root-ops-members{display:grid;gap:7px}.ct-root-ops-members>div{display:grid;gap:4px;padding:9px;border:1px solid #1e424d;border-radius:9px;background:#0d2935}.ct-root-ops-members strong{font-size:12px;color:#e0f1ef;overflow-wrap:anywhere}.ct-root-ops-members small{font-size:10px;color:#8faeb7;overflow-wrap:anywhere}.ct-root-ops-no-members{padding:12px;border:1px dashed #31545d;border-radius:9px;color:#8faeb7;font-size:11px}
      .ct-root-ops-warning{grid-column:1/-1;display:flex;gap:9px;padding:12px;border:1px solid #6b5835;border-radius:10px;background:#302d22;color:#f0d9a2;font-size:11px;line-height:1.6}.ct-root-ops-warning svg{flex:0 0 auto}
      .ct-root-ops-empty{min-height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;color:#8faeb7;font-size:13px}.ct-root-ops-empty strong{color:#d9eeee}
      .ct-root-ops-error{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid #71404a;border-radius:10px;background:#3a2029;color:#ffc4cd;font-size:12px;margin:14px 0}
      @media(max-width:900px){.ct-root-ops-main{margin-left:0;padding:78px 16px 45px}}@media(max-width:650px){.ct-root-ops-hero{padding:21px}.ct-root-ops-details{grid-template-columns:1fr}.ct-root-ops-toolbar{align-items:flex-start}.ct-root-ops-card-head{align-items:flex-start;flex-direction:column}}
    `}</style>
  </div>;
}
