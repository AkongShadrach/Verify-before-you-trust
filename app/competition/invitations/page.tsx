"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Check, Clock3, Search, Send, ShieldCheck, Trophy, X } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

type Player = { user_id: string; display_name: string | null; username: string | null };
type Invitation = {
  id: string;
  inviter_id: string;
  invitee_id: string;
  status: "pending" | "accepted" | "declined" | "cancelled";
  created_at: string;
  responded_at: string | null;
  other_user_id: string;
  other_display_name: string | null;
  other_username: string | null;
};

function nameOf(p: { display_name?: string | null; username?: string | null }) {
  return p.display_name?.trim() || (p.username ? `@${p.username}` : "Security Player");
}

export default function CompetitionInvitationsPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Player[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [matchLinks, setMatchLinks] = useState<Record<string, string>>({});
  const [matchStatuses, setMatchStatuses] = useState<Record<string, string>>({});

  const loadInvitations = useCallback(async () => {
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    setUserId(auth.user?.id ?? null);
    if (!auth.user) {
      setInvitations([]);
      setLoading(false);
      return;
    }
    const { data, error: loadError } = await supabase.rpc("get_my_competition_invitations");
    if (loadError) setError("We couldn't load your invitations. Please refresh and try again.");
    else {
      const rows = (data ?? []) as Invitation[];
      setInvitations(rows);
      const acceptedIds = rows.filter((i) => i.status === "accepted").map((i) => i.id);
      if (acceptedIds.length) {
        const { data: matches } = await supabase.from("competition_matches").select("id,invitation_id,status").in("invitation_id", acceptedIds);
        const links: Record<string, string> = {};
        const statuses: Record<string, string> = {};
        (matches ?? []).forEach((m) => { links[m.invitation_id] = m.id; statuses[m.invitation_id] = m.status; });
        setMatchLinks(links);
        setMatchStatuses(statuses);
      } else { setMatchLinks({}); setMatchStatuses({}); }
    }
    setLoading(false);
  }, []);

  useEffect(() => { void loadInvitations(); }, [loadInvitations]);

  useEffect(() => {
    if (loading || typeof window === "undefined" || !window.location.hash.startsWith("#invitation-")) return;
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" }));
  }, [loading, invitations]);

  async function searchPlayers() {
    setError("");
    setMessage("");
    if (query.trim().length < 2) {
      setResults([]);
      setError("Enter at least two characters to find a player.");
      return;
    }
    setSearching(true);
    const { data, error: searchError } = await createClient().rpc("search_competition_players", { p_query: query.trim() });
    if (searchError) {
      setError("Player search is temporarily unavailable.");
      setResults([]);
    } else {
      setResults((data ?? []) as Player[]);
      if (!data?.length) setMessage("No players found. Try their exact username or another name.");
    }
    setSearching(false);
  }

  async function sendInvite(player: Player) {
    if (!userId) {
      setError("Please sign in before inviting a player.");
      return;
    }
    setBusyId(player.user_id);
    setError("");
    setMessage("");
    const existing = invitations.find((i) =>
      i.status === "pending" &&
      ((i.inviter_id === userId && i.invitee_id === player.user_id) ||
       (i.inviter_id === player.user_id && i.invitee_id === userId))
    );
    if (existing) {
      setError("There is already a pending invitation between you and this player.");
      setBusyId(null);
      return;
    }
    const response = await fetch("/api/competition/invitations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "send", invitee_id: player.user_id }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) setError(result.error || "The invitation could not be sent. Please try again.");
    else {
      setMessage(`Competition invitation sent to ${nameOf(player)}.`);
      await loadInvitations();
    }
    setBusyId(null);
  }

  async function respond(invitation: Invitation, status: "accepted" | "declined") {
    setBusyId(invitation.id);
    setError("");
    setMessage("");
    const response = await fetch("/api/competition/invitations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "respond", invitation_id: invitation.id, status }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) setError(result.error || "We couldn't update that invitation. Please refresh and try again.");
    else {
      setMessage(status === "accepted"
        ? "Invitation accepted. Your competition preparation room is ready."
        : "Invitation declined.");
      await loadInvitations();
    }
    setBusyId(null);
  }

  const incoming = invitations.filter((i) => i.invitee_id === userId);
  const outgoing = invitations.filter((i) => i.inviter_id === userId);

  return (
    <main className="invite-page">
            <SecurityCommandNav active="competition" />
      
      <div className="invite-shell">
        <header className="invite-hero" style={{position:"relative"}}><SecurityHubAccountBar anchored />
          <div className="invite-mark"><Trophy size={25} /></div>
          <p className="invite-eyebrow">INDIVIDUAL COMPETITIONS</p>
          <h1 className="invite-title">Challenge a Friend</h1>
          <p>Find another player, send a challenge, and manage the invitations you receive.</p>
          <div className="invite-note"><ShieldCheck size={17} /> Invitations are private to the people involved.</div>
          <Link className="invite-matches-link" href="/competition/matches">View my active and completed competitions →</Link>
        </header>

        {!userId && !loading && <section className="invite-card invite-auth"><strong className="invite-auth-title">Sign in to compete with friends.</strong><p>You need an account to send or respond to competition invitations.</p><Link href="/login">Sign in</Link></section>}

        {userId && <section className="invite-card">
          <span className="invite-label">NEW CHALLENGE</span>
          <h2 className="invite-heading">Find a player</h2>
          <form className="invite-search" onSubmit={(e) => { e.preventDefault(); void searchPlayers(); }}>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by username or display name" aria-label="Search players" maxLength={60} />
            <button type="submit" disabled={searching}><Search size={16}/>{searching ? "Searching…" : "Search"}</button>
          </form>
          {results.length > 0 && <div className="invite-results">{results.map((player) => <div className="invite-player" key={player.user_id}>
            <div className="invite-avatar">{nameOf(player).slice(0, 1).toUpperCase()}</div>
            <div className="invite-player-name"><strong className="invite-player-title">{nameOf(player)}</strong><small>{player.username ? `@${player.username}` : "Verify Before You Trust player"}</small></div>
            <button className="invite-send" onClick={() => void sendInvite(player)} disabled={busyId === player.user_id}><Send size={15}/>{busyId === player.user_id ? "Sending" : "Invite"}</button>
          </div>)}</div>}
        </section>}

        {message && <div className="invite-alert success" role="status">{message}</div>}
        {error && <div className="invite-alert failure" role="alert">{error}</div>}

        {userId && <section className="invite-card">
          <div className="invite-section-heading"><div><span className="invite-label">YOUR INBOX</span><h2 className="invite-heading">Incoming invitations</h2></div><span className="invite-count">{incoming.filter(i => i.status === "pending").length} pending</span></div>
          {loading ? <p className="invite-empty">Loading invitations…</p> : incoming.length === 0 ? <p className="invite-empty">No invitations yet. When another player challenges you, it will appear here.</p> :
            <div className="invite-list">{incoming.map((i) => <article className="invite-item" id={`invitation-${i.id}`} key={i.id}>
              <div className="invite-item-main"><div className="invite-avatar"><Trophy size={16}/></div><div><strong className="invite-player-title">{nameOf({display_name:i.other_display_name, username:i.other_username})}</strong><small>Sent {new Date(i.created_at).toLocaleDateString()}</small></div></div>
              <div className="invite-actions">{i.status === "pending" ? <><button className="invite-accept" disabled={busyId === i.id} onClick={() => void respond(i,"accepted")}><Check size={15}/> Accept</button><button className="invite-decline" disabled={busyId === i.id} onClick={() => void respond(i,"declined")}><X size={15}/> Decline</button></> : <div className="invite-actions"><span className={`invite-status ${i.status}`}>{i.status}</span>{i.status === "accepted" && matchLinks[i.id] && (matchStatuses[i.id] === "completed" ? <><span className="invite-status completed">Completed</span><Link className="invite-open-room" href={`/competition/matches?match=${matchLinks[i.id]}#match-${matchLinks[i.id]}`}>View results →</Link></> : <Link className="invite-open-room" href={`/competition/matches/${matchLinks[i.id]}`}>Open match room →</Link>)}</div>}</div>
            </article>)}</div>}
        </section>}

        {userId && <section className="invite-card">
          <div className="invite-section-heading"><div><span className="invite-label">CHALLENGES YOU SENT</span><h2 className="invite-heading">Sent invitations</h2></div><Clock3 size={18} className="invite-muted"/></div>
          {loading ? <p className="invite-empty">Loading sent invitations…</p> : outgoing.length === 0 ? <p className="invite-empty">Invitations you send will be listed here, along with their response status.</p> :
            <div className="invite-list">{outgoing.map((i) => <article className="invite-item" key={i.id}>
              <div className="invite-item-main"><div className="invite-avatar"><Trophy size={16}/></div><div><strong>{nameOf({display_name:i.other_display_name, username:i.other_username})}</strong><small>Sent {new Date(i.created_at).toLocaleDateString()}</small></div></div>
              <div className="invite-actions"><span className={`invite-status ${i.status}`}>{i.status === "pending" ? "Awaiting response" : i.status}</span>{i.status === "accepted" && matchLinks[i.id] && (matchStatuses[i.id] === "completed" ? <><span className="invite-status completed">Completed</span><Link className="invite-open-room" href={`/competition/matches?match=${matchLinks[i.id]}#match-${matchLinks[i.id]}`}>View results →</Link></> : <Link className="invite-open-room" href={`/competition/matches/${matchLinks[i.id]}`}>Open match room →</Link>)}</div>
            </article>)}</div>}
        </section>}

        <section className="invite-foot"><strong>Next up: live head-to-head progress</strong><p>Invitation handling is the first foundation. Once accepted challenges are in place, we’ll connect them to match duration, XP progress, live standings, and final results.</p></section>
      </div>
      <style jsx global>{`

        .invite-page{position:relative}
        .invite-page .security-hub-account-bar{position:absolute;top:0;left:0;right:0;width:100%;height:0;padding:0 38px;z-index:70;pointer-events:none}
        .invite-page .security-hub-account-menu{position:absolute;top:86px;right:38px;pointer-events:auto}
        .invite-page .security-hub-account-trigger{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(244,180,0,.62);background:rgba(255,255,255,.92);color:#0b3d5c;border-radius:999px;padding:4px 7px 4px 4px;box-shadow:0 8px 22px rgba(11,61,92,.08),0 0 0 4px rgba(244,180,0,.05)}
        .invite-page .security-hub-account-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0b3d5c;color:#fff;font-size:.95rem;font-weight:900}
        .invite-page .security-hub-account-avatar img,.invite-page .security-hub-account-summary-avatar img{width:100%;height:100%;display:block;object-fit:cover}
        .invite-page .security-hub-account-chevron{transition:transform .18s ease}
        .invite-page .security-hub-account-chevron.open{transform:rotate(180deg)}
        .invite-page .security-hub-account-panel{position:absolute;right:0;top:calc(100% + 10px);width:285px;padding:8px;border:1px solid #d9e2e8;border-radius:18px;background:#fff;color:#17212b;box-shadow:0 18px 45px rgba(11,61,92,.16);z-index:80}
        .invite-page .security-hub-account-summary{display:flex;align-items:center;gap:11px;padding:9px 9px 12px;border-bottom:1px solid #d9e2e8;margin-bottom:5px;min-width:0}
        .invite-page .security-hub-account-summary-avatar{width:46px;height:46px;flex:0 0 auto;overflow:hidden;display:grid;place-items:center;border-radius:50%;background:#0b3d5c;color:#fff;font-weight:900}
        .invite-page .security-hub-account-summary div{min-width:0}
        .invite-page .security-hub-account-summary strong,.invite-page .security-hub-account-summary span,.invite-page .security-hub-account-summary small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .invite-page .security-hub-account-summary strong{font-size:.88rem}
        .invite-page .security-hub-account-summary span{margin-top:2px;color:#64727d;font-size:.72rem}
        .invite-page .security-hub-account-summary small{margin-top:4px;color:#64727d;font-size:.7rem;font-weight:750}
        .invite-page .security-hub-account-summary small i{display:inline-block;width:7px;height:7px;margin-right:5px;border-radius:50%;background:#32b879}
        .invite-page .security-hub-account-link{width:100%;min-height:45px;display:flex;align-items:center;gap:11px;padding:10px 11px;border:0;border-radius:11px;background:transparent;color:inherit;font-size:.82rem;font-weight:750;text-decoration:none;text-align:left;cursor:pointer}
        .invite-page .security-hub-account-link:hover{background:rgba(18,97,141,.08);color:#12618d}
        @media(max-width:760px){.invite-page .security-hub-account-bar{padding:0 18px}.invite-page .security-hub-account-menu{top:100px;right:18px}}
        @media(max-width:560px){.invite-page .security-hub-account-menu{top:175px;right:18px}.invite-page .security-hub-account-avatar{width:50px;height:50px}}
        .invite-page{min-height:100vh;padding:1rem 1rem 7rem;background:radial-gradient(ellipse at 50% -10%,rgba(28,158,197,.18),transparent 38rem),#06131f;color:#edf7fb}.invite-shell{width:min(100%,850px);margin:0 auto}.invite-back{display:inline-flex;align-items:center;gap:.45rem;margin:.25rem 0 1.1rem;color:#a8c3d0;text-decoration:none;font-size:.88rem}.invite-hero{padding:1.5rem 1rem;text-align:center;border:1px solid rgba(99,208,238,.22);border-radius:1.2rem;background:linear-gradient(145deg,rgba(9,50,72,.95),rgba(5,26,42,.96))}.invite-mark{display:grid;place-items:center;width:3.2rem;height:3.2rem;margin:0 auto .8rem;border-radius:1rem;color:#ffd76a;background:rgba(244,190,49,.13);border:1px solid rgba(244,190,49,.36)}.invite-eyebrow,.invite-label{font-size:.68rem;letter-spacing:.13em;font-weight:850;color:#67d9ff}.invite-eyebrow{margin:0 0 .45rem}.invite-hero h1{margin:0;font-size:clamp(1.8rem,5vw,2.5rem)}.invite-title{color:#f4fbff!important;text-shadow:0 1px 0 rgba(0,0,0,.2)}.invite-hero>p:not(.invite-eyebrow){max-width:34rem;margin:.65rem auto;color:#b5ced8;font-size:.9rem}.invite-note{display:flex;align-items:center;justify-content:center;gap:.4rem;color:#a9c8d5;font-size:.76rem;margin-top:1rem}.invite-matches-link{display:inline-block;margin-top:.75rem;color:#68d9ff;text-decoration:none;font-size:.78rem;font-weight:800}.invite-card{margin-top:1rem;padding:1rem;border:1px solid rgba(111,191,217,.18);border-radius:1.1rem;background:rgba(8,29,44,.88)}.invite-card h2{margin:.25rem 0 .85rem;font-size:1.25rem}.invite-heading{color:#f1f8fc!important;text-shadow:none!important}.invite-player-title{color:#f0f8fc!important;text-shadow:none!important}.invite-item-main strong,.invite-player-name strong{color:#f0f8fc!important}.invite-search{display:flex;gap:.5rem}.invite-search input{flex:1;min-width:0;border:1px solid rgba(117,205,230,.25);border-radius:.75rem;padding:.8rem .85rem;background:#071c2b;color:#effaff;font:inherit;font-size:.86rem;outline:none}.invite-search input:focus{border-color:#55d7f7}.invite-search button,.invite-send,.invite-accept,.invite-decline{display:inline-flex;align-items:center;justify-content:center;gap:.35rem;border:0;border-radius:.7rem;padding:.7rem .8rem;font:inherit;font-size:.78rem;font-weight:800;cursor:pointer}.invite-search button{background:#55d7f7;color:#032333}.invite-send{background:rgba(85,215,247,.13);border:1px solid rgba(85,215,247,.3);color:#8fe7ff}.invite-results,.invite-list{display:grid;gap:.5rem;margin-top:.8rem}.invite-player,.invite-item{display:flex;align-items:center;justify-content:space-between;gap:.65rem;padding:.7rem;border:1px solid rgba(108,174,199,.14);border-radius:.8rem;background:rgba(255,255,255,.025)}.invite-avatar{flex:0 0 2.25rem;width:2.25rem;height:2.25rem;display:grid;place-items:center;border-radius:.7rem;background:rgba(83,194,225,.1);border:1px solid rgba(83,194,225,.18);color:#79dfff;font-weight:850}.invite-player-name,.invite-item-main{display:flex;align-items:center;gap:.65rem;min-width:0}.invite-player-name{flex:1;display:grid;gap:.2rem}.invite-player-name strong,.invite-item-main strong{font-size:.83rem;overflow-wrap:anywhere}.invite-player-name small,.invite-item-main small{display:block;margin-top:.2rem;color:#94b2bf;font-size:.69rem}.invite-section-heading{display:flex;align-items:center;justify-content:space-between;gap:.6rem}.invite-section-heading h2{margin:.2rem 0 0}.invite-count{font-size:.7rem;color:#83e6c4;border:1px solid rgba(83,226,174,.25);background:rgba(83,226,174,.08);border-radius:999px;padding:.35rem .55rem;white-space:nowrap}.invite-item-main{flex:1}.invite-actions{display:flex;gap:.4rem;flex-wrap:wrap;justify-content:flex-end}.invite-accept{background:#61e4b4;color:#03291d}.invite-decline{background:rgba(255,110,110,.1);border:1px solid rgba(255,110,110,.25);color:#ffaaaa}.invite-open-room{display:inline-flex;align-items:center;padding:.45rem .6rem;border-radius:.65rem;background:rgba(85,215,247,.12);border:1px solid rgba(85,215,247,.25);color:#8fe7ff;text-decoration:none;font-size:.68rem;font-weight:850}.invite-status{font-size:.7rem;text-transform:capitalize;border-radius:999px;padding:.4rem .55rem;white-space:nowrap;color:#a9c5cf;background:rgba(255,255,255,.06)}.invite-status.accepted{color:#76e5ba;background:rgba(83,226,174,.1)}.invite-status.completed{color:#ffe18a;background:rgba(244,190,49,.12);border:1px solid rgba(244,190,49,.25)}.invite-status.declined,.invite-status.cancelled{color:#ffaaaa;background:rgba(255,110,110,.09)}.invite-empty{padding:.8rem .2rem;margin:0;color:#91afbc;font-size:.82rem;line-height:1.5}.invite-muted{color:#91afbc}.invite-alert{margin-top:.8rem;border-radius:.75rem;padding:.8rem .9rem;font-size:.8rem;line-height:1.45}.invite-alert.success{color:#9af0c9;border:1px solid rgba(83,226,174,.25);background:rgba(83,226,174,.08)}.invite-alert.failure{color:#ffb8b8;border:1px solid rgba(255,110,110,.25);background:rgba(255,110,110,.08)}.invite-auth p,.invite-foot p{color:#bdd2dc!important;font-size:.82rem;line-height:1.5}.invite-auth-title{display:block;color:#f2f9fc!important;text-shadow:none!important;-webkit-text-fill-color:#f2f9fc!important}.invite-auth a{display:inline-block;margin-top:.3rem;padding:.65rem .9rem;border-radius:.7rem;background:#55d7f7;color:#032333;text-decoration:none;font-weight:850;font-size:.8rem}.invite-foot{margin:1rem 0;padding:1rem;border:1px solid rgba(104,208,236,.18);border-radius:1rem;background:linear-gradient(120deg,rgba(10,49,68,.88),rgba(6,28,43,.9))}.invite-foot strong{font-size:.95rem;color:#f0f8fc!important}.invite-foot p{color:#bdd2dc!important}.invite-foot p{margin:.4rem 0 0}.invite-page button:disabled{opacity:.55;cursor:wait}@media(max-width:520px){.invite-page{padding:.8rem .7rem 7rem}.invite-card{padding:.8rem}.invite-search{flex-direction:column}.invite-search button{min-height:2.6rem}.invite-item{align-items:flex-start;flex-direction:column}.invite-item-main{width:100%}.invite-actions{width:100%;justify-content:stretch}.invite-actions button{flex:1}.invite-status{align-self:flex-start}}
      `}</style>
    </main>
  );
}
