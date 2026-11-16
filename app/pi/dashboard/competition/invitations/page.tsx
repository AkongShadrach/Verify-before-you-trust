"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Check, Clock3, Search, Send, Swords, Trophy, Users, X, RefreshCw } from "lucide-react";

type Player = { pi_uid: string; username: string };
type Invitation = {
  id: string; inviter_pi_uid: string; invitee_pi_uid: string; status: "pending" | "accepted" | "declined" | "cancelled";
  created_at: string; responded_at: string | null; direction: "incoming" | "outgoing";
  other_pi_uid: string; other_username: string;
};

export default function CyberTrustCompetitionInvitationsPage() {
  const [userUid, setUserUid] = useState("");
  const [query, setQuery] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/pi/competition/invitations", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not load your invitations.");
      setUserUid(data.user?.uid || "");
      setInvitations(data.invitations || []);
    } catch (err) { setError(err instanceof Error ? err.message : "Could not load invitations."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  async function searchPlayers(event: FormEvent) {
    event.preventDefault(); setError(""); setMessage("");
    if (query.trim().length < 2) { setPlayers([]); setError("Enter at least two characters to search."); return; }
    setSearching(true);
    try {
      const response = await fetch("/api/pi/competition/invitations?q=" + encodeURIComponent(query.trim()), { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Player search is unavailable.");
      setPlayers(data.players || []);
      if (!data.players?.length) setMessage("No pioneers found. Try another Pi username.");
    } catch (err) { setError(err instanceof Error ? err.message : "Player search failed."); }
    finally { setSearching(false); }
  }

  async function act(action: "send" | "respond", player?: Player, invitation?: Invitation, status?: "accepted" | "declined") {
    const key = player?.pi_uid || invitation?.id || "";
    setBusy(key); setError(""); setMessage("");
    try {
      const response = await fetch("/api/pi/competition/invitations", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action === "send" ? { action, invitee_pi_uid: player?.pi_uid } : { action, invitation_id: invitation?.id, status }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The invitation could not be processed.");
      setMessage(action === "send" ? `Challenge invitation sent to @${player?.username}.` : status === "accepted" ? "Invitation accepted. Your competition is ready for the match-room stage." : "Invitation declined.");
      if (action === "send") setPlayers(current => current.filter(item => item.pi_uid !== player?.pi_uid));
      await load();
    } catch (err) { setError(err instanceof Error ? err.message : "The invitation could not be processed."); }
    finally { setBusy(""); }
  }

  const incoming = invitations.filter(item => item.direction === "incoming");
  const outgoing = invitations.filter(item => item.direction === "outgoing");
  const pendingIncoming = incoming.filter(item => item.status === "pending").length;

  return <main className="ct-dashboard-app ct-competition-invitations">
    <CyberTrustNavigation />
    <section className="ct-main-area">
      <div className="ct-invite-content">
        <Link href="/pi/dashboard/competition" className="ct-invite-back"><ArrowLeft size={16}/> Competition Centre</Link>
        <header className="ct-invite-hero">
          <span className="ct-invite-eyebrow"><Swords size={15}/> INDIVIDUAL COMPETITIONS</span>
          <h1>Challenge a <span>Friend</span></h1>
          <p>Find another CyberTrust pioneer, send a head-to-head challenge and manage the invitations you receive.</p>
          <div className="ct-invite-trust"><Trophy size={16}/> Private invitations · Verified Pi identities</div>
        </header>

        {message && <div className="ct-invite-alert success" role="status">{message}</div>}
        {error && <div className="ct-invite-alert error" role="alert">{error}</div>}

        <section className="ct-invite-card">
          <div className="ct-invite-card-heading"><span className="ct-invite-icon"><Search size={20}/></span><div><span className="ct-invite-label">NEW CHALLENGE</span><h2>Find a pioneer</h2></div></div>
          <form className="ct-invite-search" onSubmit={searchPlayers}>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by Pi username" aria-label="Search by Pi username" maxLength={60}/>
            <button type="submit" disabled={searching}><Search size={16}/>{searching ? "Searching…" : "Search"}</button>
          </form>
          <p className="ct-invite-hint">Search for an existing CyberTrust member by their Pi username.</p>
          {players.length > 0 && <div className="ct-invite-list">{players.map(player => <article className="ct-invite-player" key={player.pi_uid}>
            <span className="ct-invite-avatar">{player.username.slice(0,1).toUpperCase()}</span><div className="ct-invite-person"><strong>@{player.username}</strong><small>CyberTrust Pioneer</small></div>
            <button className="ct-invite-send" onClick={() => void act("send",player)} disabled={busy === player.pi_uid}><Send size={15}/>{busy === player.pi_uid ? "Sending…" : "Invite"}</button>
          </article>)}</div>}
        </section>

        <section className="ct-invite-card">
          <div className="ct-invite-section-head"><div><span className="ct-invite-label">YOUR INBOX</span><h2>Incoming invitations</h2></div><span className="ct-invite-count">{pendingIncoming} pending</span></div>
          {loading ? <p className="ct-invite-empty">Loading invitations…</p> : incoming.length === 0 ? <p className="ct-invite-empty">No invitations yet. Challenges from other pioneers will appear here.</p> :
            <div className="ct-invite-list">{incoming.map(item => <article className="ct-invite-row" key={item.id}>
              <div className="ct-invite-player"><span className="ct-invite-avatar"><Trophy size={16}/></span><div className="ct-invite-person"><strong>@{item.other_username}</strong><small>Received {new Date(item.created_at).toLocaleDateString()}</small></div></div>
              <div className="ct-invite-actions">{item.status === "pending" ? <><button className="ct-invite-accept" disabled={busy === item.id} onClick={() => void act("respond",undefined,item,"accepted")}><Check size={15}/> Accept</button><button className="ct-invite-decline" disabled={busy === item.id} onClick={() => void act("respond",undefined,item,"declined")}><X size={15}/> Decline</button></> : <span className={"ct-invite-status " + item.status}>{item.status}</span>}</div>
            </article>)}</div>}
        </section>

        <section className="ct-invite-card">
          <div className="ct-invite-section-head"><div><span className="ct-invite-label">CHALLENGES YOU SENT</span><h2>Sent invitations</h2></div><Clock3 size={19} color="#69d6cb"/></div>
          {loading ? <p className="ct-invite-empty">Loading sent invitations…</p> : outgoing.length === 0 ? <p className="ct-invite-empty">Invitations you send will appear here with their response status.</p> :
            <div className="ct-invite-list">{outgoing.map(item => <article className="ct-invite-row" key={item.id}>
              <div className="ct-invite-player"><span className="ct-invite-avatar"><Users size={16}/></span><div className="ct-invite-person"><strong>@{item.other_username}</strong><small>Sent {new Date(item.created_at).toLocaleDateString()}</small></div></div>
              <span className={"ct-invite-status " + item.status}>{item.status === "pending" ? "Awaiting response" : item.status}</span>
            </article>)}</div>}
        </section>
        <div className="ct-invite-foot"><strong>What happens after acceptance?</strong><p>Accepted challenges will move into the match-room workflow, where both pioneers can prepare and follow the competition. That is the next stage we are adapting from the existing general competition engine.</p></div>
        <button className="ct-invite-refresh" onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> Refresh invitations</button>
      </div>
    </section>
    <style jsx global>{`
      .ct-competition-invitations{min-height:100vh;background:#061722;color:#e8f5f5}.ct-competition-invitations .ct-main-area{margin-left:260px;min-height:100vh;padding:35px 30px 70px}.ct-invite-content{max-width:900px;margin:0 auto}.ct-invite-back{display:inline-flex;align-items:center;gap:8px;color:#8dc8c5;text-decoration:none;font-size:12px;font-weight:800;margin-bottom:16px}
      .ct-invite-hero{padding:28px;border:1px solid #20505a;border-radius:23px;background:radial-gradient(ellipse at 85% 10%,rgba(54,190,171,.18),transparent 45%),linear-gradient(135deg,#103441,#09212d)}.ct-invite-eyebrow{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;letter-spacing:.14em;font-weight:900}.ct-invite-hero h1{font-size:clamp(34px,5vw,54px);line-height:1.05;letter-spacing:-.05em;margin:17px 0 10px;color:#e9f7f5}.ct-invite-hero h1 span{color:#69d6cb}.ct-invite-hero p{max-width:650px;color:#a4c1c7;font-size:14px;line-height:1.7;margin:0}.ct-invite-trust{display:flex;align-items:center;gap:8px;margin-top:19px;color:#8bded1;font-size:11px;font-weight:800}
      .ct-invite-card{margin-top:15px;padding:21px;border:1px solid #204650;border-radius:18px;background:linear-gradient(145deg,#102c38,#091f2b)}.ct-invite-card-heading{display:flex;align-items:center;gap:12px;margin-bottom:17px}.ct-invite-icon{width:43px;height:43px;border-radius:13px;background:#153f48;border:1px solid #28616a;color:#69d6cb;display:grid;place-items:center}.ct-invite-label{color:#69d6cb;font-size:9px;letter-spacing:.13em;font-weight:900}.ct-invite-card h2{margin:4px 0 0;color:#e5f5f3;font-size:21px}.ct-invite-search{display:flex;gap:9px}.ct-invite-search input{flex:1;min-width:0;border:1px solid #2a5660;border-radius:12px;background:#071d29;color:#dff3ef;padding:13px 14px;font:inherit;font-size:13px;outline:none}.ct-invite-search input:focus{border-color:#69d6cb}.ct-invite-search button,.ct-invite-send,.ct-invite-accept,.ct-invite-decline,.ct-invite-refresh{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:10px;padding:11px 14px;font-size:12px;font-weight:850;cursor:pointer}.ct-invite-search button,.ct-invite-send{border:0;background:linear-gradient(110deg,#39d5b2,#72e2ce);color:#062b2b}.ct-invite-hint{color:#83aab1;font-size:11px;margin:10px 0 0}.ct-invite-list{display:grid;gap:8px;margin-top:14px}.ct-invite-player,.ct-invite-row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0}.ct-invite-player{flex:1}.ct-invite-row{padding:12px;border:1px solid #204650;border-radius:12px;background:#0b2632}.ct-invite-avatar{width:39px;height:39px;flex:0 0 39px;border-radius:13px;display:grid;place-items:center;background:#153f48;border:1px solid #28616a;color:#69d6cb;font-weight:900}.ct-invite-person{display:grid;gap:4px;min-width:0}.ct-invite-person strong{font-size:13px;color:#e5f5f3;overflow-wrap:anywhere}.ct-invite-person small{font-size:10px;color:#83aab1}.ct-invite-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}.ct-invite-section-head h2{margin:5px 0 0;color:#e5f5f3;font-size:21px}.ct-invite-count{padding:6px 10px;border-radius:30px;background:#123d3c;border:1px solid #286c61;color:#8de2ce;font-size:10px;font-weight:900}.ct-invite-actions{display:flex;gap:7px;flex-wrap:wrap}.ct-invite-accept{border:0;background:#39d5b2;color:#062b2b}.ct-invite-decline{border:1px solid #70454e;background:#321f29;color:#e7aeb5}.ct-invite-status{padding:7px 10px;border-radius:30px;background:#18343d;color:#a5c4c9;font-size:10px;text-transform:capitalize;font-weight:850}.ct-invite-status.accepted{background:#123d35;color:#8de2be}.ct-invite-status.declined,.ct-invite-status.cancelled{background:#38252c;color:#e9aeb6}.ct-invite-empty{margin:0;padding:14px 2px;color:#91b0b7;font-size:12px;line-height:1.6}.ct-invite-alert{margin-top:13px;padding:12px 14px;border-radius:11px;font-size:12px;line-height:1.5}.ct-invite-alert.success{border:1px solid #286c61;background:#123d3c;color:#8de2ce}.ct-invite-alert.error{border:1px solid #70454e;background:#321f29;color:#e7aeb5}.ct-invite-foot{margin-top:15px;padding:18px;border:1px solid #28535b;border-radius:16px;background:#0d2b36}.ct-invite-foot strong{color:#69d6cb;font-size:13px}.ct-invite-foot p{margin:7px 0 0;color:#91b0b7;font-size:11px;line-height:1.7}.ct-invite-refresh{margin-top:13px;border:1px solid #35636a;background:#123642;color:#b8f1e7}.ct-competition-invitations button:disabled{opacity:.55;cursor:wait}
      @media(max-width:900px){.ct-competition-invitations .ct-main-area{margin-left:0;padding:78px 18px 50px}}@media(max-width:600px){.ct-competition-invitations .ct-main-area{padding:75px 13px 40px}.ct-invite-hero{padding:22px 18px}.ct-invite-card{padding:16px}.ct-invite-search{flex-direction:column}.ct-invite-search button{min-height:44px}.ct-invite-row{align-items:flex-start;flex-direction:column}.ct-invite-actions{width:100%}.ct-invite-actions button{flex:1}.ct-invite-section-head h2{font-size:18px}}
    `}</style>
  </main>;
}
