"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Community = { community_id: string; name: string; role: "owner" | "admin" | "member"; member_count: number };
type Connection = { connection_id:string; community_a_id:string; community_a_name:string; community_b_id:string; community_b_name:string; status:string; };
type InterCommunityMatch = {
  competition_id: string; my_community_id: string; my_community_name: string;
  opponent_community_id: string; opponent_community_name: string; title: string;
  description: string; starts_at: string; ends_at: string;
  status: "pending" | "accepted" | "active" | "completed" | "declined" | "cancelled";
  created_by_me: boolean; my_community_xp: number; opponent_xp: number;
};

export default function InterCommunityCompetitionsPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [matches, setMatches] = useState<InterCommunityMatch[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [myCommunity, setMyCommunity] = useState("");
  const [opponent, setOpponent] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [start, setStart] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [respondingTo, setRespondingTo] = useState<string | null>(null);
  const [highlightedCompetitionId, setHighlightedCompetitionId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<"received" | "sent" | "ongoing" | "history">("received");
  const challengeCardRef = useRef<HTMLElement>(null);
  const trackingCardRef = useRef<HTMLElement>(null);
  const [feedbackSection, setFeedbackSection] = useState<"challenge" | "tracking">("challenge");
  const showFeedbackAt = (section: "challenge" | "tracking") => {
    setFeedbackSection(section);
    window.setTimeout(() => {
      const target = section === "challenge" ? challengeCardRef.current : trackingCardRef.current;
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    const supabase = createClient();
    try {
      const { data: auth, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!auth.user) {
        setCommunities([]);
        setMatches([]);
        setConnections([]);
        setError("Sign in to organize or view community-versus-community competitions.");
        return;
      }

      const [communityResult, matchResult, connectionResult] = await Promise.all([
        supabase.rpc("get_my_competition_communities"),
        supabase.rpc("get_my_intercommunity_competitions"),
        supabase.rpc("get_my_competition_community_connections"),
      ]);

      const errors = [communityResult.error, matchResult.error, connectionResult.error].filter(Boolean);
      if (errors.length) {
        const details = errors.map(item => item?.message).filter(Boolean).join(" ");
        setError(/permission denied for function|get_my_competition_communities|get_my_intercommunity_competitions|get_my_competition_community_connections/i.test(details) ? "We couldn\u0027t load community competition data. Please refresh and try again." : details);
      }

      if (!communityResult.error) {
        const list = (communityResult.data ?? []) as Community[];
        setCommunities(list);
        const manageable = list.filter(community => community.role === "owner" || community.role === "admin");
        if (!manageable.some(community => community.community_id === myCommunity)) {
          setMyCommunity(manageable[0]?.community_id ?? "");
        }
      }
      if (!matchResult.error) setMatches((matchResult.data ?? []) as InterCommunityMatch[]);
      if (!connectionResult.error) {
        setConnections(((connectionResult.data ?? []) as Connection[]).filter(c => c.status === "approved"));
      }
    } catch {
      // Treat missing/expired sessions as an authentication prompt, not a database error.
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (!sessionData.session?.user) {
          setCommunities([]);
          setMatches([]);
          setConnections([]);
          setError("Sign in to organize or view community-versus-community competitions.");
        } else {
          setError("We couldn't refresh your community competitions. Check your connection and try again.");
        }
      } catch {
        setError("Sign in to organize or view community-versus-community competitions.");
      }
    } finally {
      setLoading(false);
    }
  }, [myCommunity]);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    let mounted = true;
    let inFlight = false;
    const refreshCompetitions = async () => {
      if (inFlight || document.visibilityState !== "visible") return;
      inFlight = true;
      try {
        const { data, error } = await createClient().rpc("get_my_intercommunity_competitions");
        if (error || !mounted || !Array.isArray(data)) return;
        // Replace the complete snapshot so newly sent and received invitations
        // appear as well as status and score changes to existing competitions.
        setMatches(data as InterCommunityMatch[]);
      } catch {
        // Keep the last successful snapshot visible during transient network errors.
      } finally {
        inFlight = false;
      }
    };
    void refreshCompetitions();
    const timer = window.setInterval(() => void refreshCompetitions(), 5000);
    const onVisibilityChange = () => { if (document.visibilityState === "visible") void refreshCompetitions(); };
    window.addEventListener("focus", refreshCompetitions);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      mounted = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshCompetitions);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || matches.length === 0) return;
    const targetId = new URLSearchParams(window.location.search).get("competition");
    if (!targetId || !matches.some(match => match.competition_id === targetId)) return;
    setHighlightedCompetitionId(targetId);
    const timer = window.setTimeout(() => {
      document.getElementById(`intercommunity-match-${targetId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [matches]);

  function localDateTimeMinimum(date: Date) {
    const adjusted = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
    return adjusted.toISOString().slice(0, 16);
  }

  const nowMinimum = localDateTimeMinimum(new Date());
  const matchWindowMs = 50 * 60 * 1000;
  const calculatedEnd = start ? new Date(new Date(start).getTime() + matchWindowMs) : null;

  async function createInvitation(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(""); setMessage(""); setFeedbackSection("challenge");
    const startDate = new Date(start);
    const endDate = new Date(startDate.getTime() + matchWindowMs);
    if (startDate <= new Date()) {
      setError("Choose a start time in the future.");
      setBusy(false);
      showFeedbackAt("challenge");
      return;
    }
    const { error: rpcError } = await createClient().rpc("create_intercommunity_competition", {
      p_my_community_id: myCommunity, p_opponent_community_id: opponent,
      p_title: title.trim(), p_description: description.trim(),
      p_starts_at: startDate.toISOString(), p_ends_at: endDate.toISOString(),
    });
    if (rpcError) setError(rpcError.message || "Could not send the competition invitation.");
    else { setMessage("Competition invitation sent to the other community's owner and admins."); setTitle(""); setDescription(""); setStart(""); await load(); }
    setBusy(false);
    showFeedbackAt("challenge");
  }

  async function respond(id: string, accept: boolean) {
    setBusy(true); setRespondingTo(id); setError(""); setMessage(""); setFeedbackSection("tracking");
    try {
      const { error: rpcError } = await createClient().rpc("respond_intercommunity_competition", { p_competition_id: id, p_accept: accept });
      if (rpcError) setError(rpcError.message || "Could not respond to this invitation.");
      else {
        setMessage(accept ? "Community competition accepted." : "Invitation declined.");
        await load();
      }
    } catch {
      setError("We couldn't process your response. Check your connection and try again.");
    } finally {
      setBusy(false);
      setRespondingTo(null);
      showFeedbackAt("tracking");
    }
  }

  const eligible = communities.filter(c => c.role === "owner" || c.role === "admin");
  const connectedOpponents = connections.flatMap(c => c.community_a_id === myCommunity ? [{ id:c.community_b_id, name:c.community_b_name }] : c.community_b_id === myCommunity ? [{ id:c.community_a_id, name:c.community_a_name }] : []);
  const receivedInvitations = matches.filter(match => match.status === "pending" && !match.created_by_me);
  const sentInvitations = matches.filter(match => match.status === "pending" && match.created_by_me);
  const ongoingCompetitions = matches.filter(match => match.status === "accepted" || match.status === "active");
  const competitionHistory = matches.filter(match => match.status === "completed" || match.status === "declined" || match.status === "cancelled");
  const visibleMatches = activeView === "received" ? receivedInvitations
    : activeView === "sent" ? sentInvitations
    : activeView === "ongoing" ? ongoingCompetitions : competitionHistory;
  const viewTitles = { received: "Received invitations", sent: "Sent invitations", ongoing: "Ongoing competitions", history: "Competition history" };
  const fmt = (date: string) => new Date(date).toLocaleString();
  const statusLabel = (match: InterCommunityMatch) => {
    switch (match.status) {
      case "pending": return match.created_by_me ? "Awaiting response" : "Invitation received";
      case "accepted": return new Date(match.starts_at).getTime() > Date.now() ? "Scheduled" : "Accepted";
      case "active": return "Live now";
      case "completed": return "Completed";
      case "declined": return "Declined";
      case "cancelled": return "Cancelled";
      default: return "Competition";
    }
  };
  const statusDescription = (match: InterCommunityMatch) => {
    switch (match.status) {
      case "pending": return match.created_by_me
        ? "Your invitation is waiting for an owner or admin of the other community to respond."
        : "Review this challenge and accept or decline it on behalf of your community.";
      case "accepted": return new Date(match.starts_at).getTime() > Date.now()
        ? "Both communities are in. The competition begins at the scheduled start time."
        : "The invitation has been accepted. Competition activity and XP totals are shown below.";
      case "active": return "The competition is underway. Live match points show each community’s accumulated score.";
      case "completed": return "The competition period has ended. Final match points determine the result.";
      case "declined": return "The other community declined this invitation.";
      case "cancelled": return "This competition is no longer active.";
      default: return "";
    }
  };

  return <main className="intercommunity-page">
    
    <div className="intercommunity-shell">
      <Link className="intercommunity-back" href="/cybakong/dashboard"><ArrowLeft size={17}/> Back to communities</Link>
      <header className="intercommunity-hero" style={{position:"relative"}}>
        <div className="intercommunity-icon" aria-hidden="true"><span className="intercommunity-swords-emoji">⚔️</span></div>
        <span className="intercommunity-eyebrow">COMMUNITY VS COMMUNITY</span>
        <h1>Inter-Community Competitions</h1>
        <p>Community members can view accepted team competitions here and follow their community's progress. Owners and admins manage invitations; all eligible members participate.</p>
      </header>
      {(error || message) && feedbackSection === "challenge" && <div className="intercommunity-feedback" role={error ? "alert" : "status"} aria-live="polite">{error === "Sign in to organize or view community-versus-community competitions." ? <Link href="/login?app=cybakong&next=%2Fcybakong%2Fcompetition%2Fintercommunity" className="intercommunity-login-alert"><span className="intercommunity-login-copy">Sign in to organize or view community-versus-community competitions.</span><span className="intercommunity-login-cta">Sign in <span aria-hidden="true">→</span></span></Link> : error ? <div className="intercommunity-alert error">{error}</div> : <div className="intercommunity-alert success">{message}</div>}</div>}
      <section ref={challengeCardRef} className="intercommunity-card">
        <h2>Challenge another community</h2>
        {eligible.length === 0 ? <p className="intercommunity-muted">You need to be an owner or admin of a community to send a competition invitation. Create a community or ask its owner to grant you an admin role.</p> : <form onSubmit={createInvitation} className="intercommunity-form">
          <label>Your community<select value={myCommunity} onChange={e=>{setMyCommunity(e.target.value);setOpponent("");}} required><option value="">Choose a community</option>{eligible.map(c=><option key={c.community_id} value={c.community_id}>{c.name}</option>)}</select></label>
          <label>Connected opponent community<select value={opponent} onChange={e=>setOpponent(e.target.value)} required><option value="">Choose an approved connection</option>{connectedOpponents.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
          {connectedOpponents.length===0&&<p className="intercommunity-muted">No approved community connections for this community yet. <Link href="/cybakong/dashboard" className="intercommunity-link">Manage community connections</Link> before sending an official challenge.</p>}
          <label>Competition title<input value={title} onChange={e=>setTitle(e.target.value)} minLength={3} maxLength={100} required placeholder="e.g. Inter-School Cyber Safety Challenge"/></label>
          <label>Description and rules<textarea value={description} onChange={e=>setDescription(e.target.value)} maxLength={1000} rows={3} placeholder="Describe the competition goals and rules"/></label>
          <label>Match start date and time<input type="datetime-local" min={nowMinimum} value={start} onChange={e=>setStart(e.target.value)} required/></label>
          {calculatedEnd && <div className="intercommunity-auto-end"><span>Automatically calculated end time</span><strong>{calculatedEnd.toLocaleString([], {dateStyle:"medium",timeStyle:"short"})}</strong><small>50-minute match window · Calculated automatically from the start time.</small></div>}
          <p className="intercommunity-muted">The invited community's owner or admin must accept. Registration and lineup preparation retain their existing one-hour cutoff. The match window is automatically set to 50 minutes from the selected start time.</p>
          <button className="intercommunity-primary" disabled={busy || !myCommunity || !opponent || !connectedOpponents.some(c=>c.id===opponent) || opponent===myCommunity || !start || new Date(start)<=new Date()}>{busy ? "Please wait…" : "Send competition invitation"}</button>
        </form>}
      </section>
      <section ref={trackingCardRef} className="intercommunity-card">
        {(error || message) && feedbackSection === "tracking" && <div className="intercommunity-feedback"><div className={error ? "intercommunity-alert error" : "intercommunity-alert success"} role={error ? "alert" : "status"}>{error || message}</div></div>}
        <div className="intercommunity-card-head"><div><span className="intercommunity-eyebrow">TRACK YOUR COMMUNITY CHALLENGES</span><h2>Your competition invitations</h2></div><button onClick={()=>void load()} disabled={loading || busy}><RefreshCw size={15}/> Refresh</button></div>
        <p className="intercommunity-muted">All members of either participating community can view accepted competitions here. Only community owners and admins can send or respond to invitations; team participation is open to eligible members.</p>
        <div className="intercommunity-tabs" role="tablist" aria-label="Community competition views">
          <button role="tab" aria-selected={activeView==="received"} className={activeView==="received"?"active":""} onClick={()=>setActiveView("received")}>Received <span>{receivedInvitations.length}</span></button>
          <button role="tab" aria-selected={activeView==="sent"} className={activeView==="sent"?"active":""} onClick={()=>setActiveView("sent")}>Sent <span>{sentInvitations.length}</span></button>
          <button role="tab" aria-selected={activeView==="ongoing"} className={activeView==="ongoing"?"active":""} onClick={()=>setActiveView("ongoing")}>Ongoing <span>{ongoingCompetitions.length}</span></button>
          <button role="tab" aria-selected={activeView==="history"} className={activeView==="history"?"active":""} onClick={()=>setActiveView("history")}>History <span>{competitionHistory.length}</span></button>
        </div>
        <div className="intercommunity-card-head intercommunity-view-heading"><h2>{viewTitles[activeView]}</h2></div>
        {loading ? <p className="intercommunity-muted">Loading competitions…</p> : visibleMatches.length === 0 ? <p className="intercommunity-muted">{activeView==="received" ? "No pending invitations have been received by your communities." : activeView==="sent" ? "Your communities have no pending invitations sent to other communities." : activeView==="ongoing" ? "No accepted or active community competitions yet." : "Completed, declined and cancelled competitions will appear here."}</p> : <div className="intercommunity-list">{visibleMatches.map(m=><article id={`intercommunity-match-${m.competition_id}`} className={`intercommunity-match${highlightedCompetitionId === m.competition_id ? " intercommunity-match-highlighted" : ""}`} key={m.competition_id}>
          <div className="intercommunity-match-head"><div><span className="intercommunity-eyebrow">{m.my_community_name} vs {m.opponent_community_name}</span><h3>{m.title}</h3></div><span className={"intercommunity-status status-"+m.status}>{statusLabel(m)}</span></div>
          {m.description && <p>{m.description}</p>}
          <p className="intercommunity-muted">{fmt(m.starts_at)} – {fmt(m.ends_at)}</p>
          {m.status !== "pending" && m.status !== "declined" && m.status !== "cancelled" && <div className="intercommunity-score"><div><small>{m.my_community_name}</small><strong>{Number(m.my_community_xp).toLocaleString()} XP</strong><em className={m.my_community_xp>m.opponent_xp?"score-leading":""}>{m.my_community_xp>m.opponent_xp?"Currently leading":m.my_community_xp===m.opponent_xp?"Level on XP":"Behind"}</em></div><b>VS</b><div><small>{m.opponent_community_name}</small><strong>{Number(m.opponent_xp).toLocaleString()} XP</strong><em className={m.opponent_xp>m.my_community_xp?"score-leading":""}>{m.opponent_xp>m.my_community_xp?"Currently leading":m.opponent_xp===m.my_community_xp?"Level on XP":"Behind"}</em></div></div>}
          {(m.status === "accepted" || m.status === "active") && <Link className="intercommunity-room-link" href={"/cybakong/competition/intercommunity/room/"+m.competition_id} style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:".5rem",marginTop:"1rem",padding:"1rem 1.4rem",minHeight:"3.5rem",border:"1px solid #2c647a",borderRadius:"1rem",background:"#123e52",color:"#8fe4f8",textDecoration:"none",fontSize:"1rem",fontWeight:900,lineHeight:1.35,boxShadow:"inset 0 1px 0 rgba(255,255,255,.06),0 5px 14px rgba(0,0,0,.16)"}}>Enter Preparation Room →</Link>}
          {m.status === "pending" && !m.created_by_me && <div className="intercommunity-actions"><button disabled={busy} onClick={()=>void respond(m.competition_id,true)}>{respondingTo===m.competition_id ? "Processing…" : "Accept invitation"}</button><button className="secondary" disabled={busy} onClick={()=>void respond(m.competition_id,false)}>{respondingTo===m.competition_id ? "Processing…" : "Decline"}</button></div>}
          {m.status === "pending" && m.created_by_me && <p className="intercommunity-muted">Awaiting the other community's response.</p>}
          {m.status === "completed" && <strong className="intercommunity-result">{m.my_community_xp===m.opponent_xp ? "Draw" : m.my_community_xp>m.opponent_xp ? m.my_community_name+" wins!" : m.opponent_community_name+" wins!"} <span>· {Math.abs(Number(m.my_community_xp)-Number(m.opponent_xp)).toLocaleString()} XP margin</span></strong>}
        </article>)}</div>}
      </section>
    </div>
    <style jsx>{`
      .intercommunity-page{min-height:100vh;background:radial-gradient(ellipse at top,#0c3445 0%,#061c29 55%,#04131d 100%);color:#edf7fb;padding:1rem 1rem 4rem}
      .intercommunity-shell{max-width:900px;margin:0 auto;display:grid;gap:1rem}
      .intercommunity-back{display:inline-flex;align-items:center;gap:.45rem;color:#a8d8e8;text-decoration:none;font-weight:700;font-size:.9rem}
      .intercommunity-hero,.intercommunity-card{border:1px solid rgba(106,190,219,.22);border-radius:1.25rem;background:rgba(6,29,43,.82);padding:clamp(1rem,4vw,2rem)}
      .intercommunity-hero{text-align:center;padding-block:2rem}.intercommunity-swords-emoji{font-size:2.65rem;line-height:1;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}.intercommunity-icon{display:grid;place-items:center;margin:0 auto 1rem;width:4rem;height:4rem;border-radius:1rem;color:#ffdc79;background:rgba(255,220,121,.1);border:1px solid rgba(255,220,121,.3)}
      .intercommunity-eyebrow{color:#69d8f5;font-size:.72rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase}
      h1{font-size:clamp(1.8rem,6vw,2.8rem);line-height:1.1;color:#f5fbff;margin:.6rem 0}h2{font-size:1.2rem;color:#f2f9fc;margin:0 0 1rem}h3{color:#f4faff;margin:.45rem 0}
      .intercommunity-hero p,.intercommunity-match p{color:#bdd3dd;line-height:1.65}.intercommunity-muted{color:#b3cbd6;font-size:.88rem;line-height:1.6}
      .intercommunity-link{color:#69d8f5;font-weight:800}.intercommunity-form{display:grid;gap:.85rem}.intercommunity-form label{display:grid;gap:.4rem;color:#dcecf2;font-weight:750;font-size:.85rem}
      .intercommunity-form input,.intercommunity-form select,.intercommunity-form textarea{width:100%;box-sizing:border-box;border:1px solid rgba(127,199,222,.28);border-radius:.7rem;padding:.8rem;background:#0a2534;color:#f5fbff;font:inherit;min-width:0}
      .intercommunity-auto-end{display:grid;gap:.3rem;padding:.85rem 1rem;border:1px solid rgba(93,214,239,.28);border-radius:.85rem;background:rgba(28,145,174,.09)}.intercommunity-auto-end span{font-size:.72rem;color:#7de3f2;font-weight:850;letter-spacing:.04em}.intercommunity-auto-end strong{font-size:1rem;color:#f2fbff}.intercommunity-auto-end small{font-size:.72rem;color:#a7c5d0}
      .intercommunity-primary,.intercommunity-card-head button,.intercommunity-actions button{display:inline-flex;justify-content:center;align-items:center;gap:.45rem;border:0;border-radius:.7rem;padding:.8rem 1rem;background:#54d5f0;color:#062333;font-weight:900;font:inherit;cursor:pointer}
      .intercommunity-room-link{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;margin-top:1rem;padding:1rem 1.4rem;min-height:3.5rem;border:1px solid #2c647a;border-radius:1rem;background:linear-gradient(145deg,#123e52,#0d3042);color:#8fe4f8;text-decoration:none;font-size:1rem;font-weight:900;line-height:1.35;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 5px 14px rgba(0,0,0,.16);transition:background .2s ease,border-color .2s ease,transform .2s ease}
      .intercommunity-room-link:hover,.intercommunity-room-link:focus-visible{background:linear-gradient(145deg,#19536a,#123d52);border-color:#55cce8;color:#c5f5ff;outline:2px solid rgba(85,204,232,.28);outline-offset:2px}
      .intercommunity-room-link:active{transform:translateY(1px)}
      button:disabled{opacity:.55;cursor:wait}.intercommunity-feedback{margin:0 0 .9rem}.intercommunity-alert{padding:.8rem 1rem;border-radius:.8rem;font-weight:700}.intercommunity-alert.error{color:#ffc4c4!important;background:#4b2026}.intercommunity-login-alert,.intercommunity-login-alert:link,.intercommunity-login-alert:visited,.intercommunity-login-alert:hover,.intercommunity-login-alert:active{color:#ffc4c4!important}.intercommunity-login-alert{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.85rem 1rem;border:1px solid rgba(255,155,155,.38);border-radius:.85rem;background:rgba(211,65,83,.09);color:#ffc4c4!important;text-decoration:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.025);transition:background .18s ease,border-color .18s ease,transform .18s ease}.intercommunity-login-copy{font-size:.9rem;font-weight:700;line-height:1.5}.intercommunity-login-cta{display:inline-flex;align-items:center;gap:.35rem;flex:none;padding:.55rem .8rem;border:1px solid rgba(255,170,170,.42);border-radius:.65rem;background:rgba(255,110,125,.12);font-size:.82rem;font-weight:900;white-space:nowrap}.intercommunity-login-alert:hover,.intercommunity-login-alert:focus-visible{background:rgba(211,65,83,.16);border-color:rgba(255,155,155,.72);outline:2px solid rgba(255,196,196,.45);outline-offset:3px}.intercommunity-login-alert:active{transform:translateY(1px)}@media(max-width:430px){.intercommunity-login-alert{align-items:flex-start;flex-direction:column}.intercommunity-login-cta{align-self:flex-end}}.intercommunity-alert.success{color:#9bf1ce;background:#123d39}
      .intercommunity-card-head,.intercommunity-match-head{display:flex;justify-content:space-between;align-items:center;gap:.8rem}.intercommunity-card-head button{font-size:.8rem;background:#173b4b;color:#d4edf5;border:1px solid #28566a}
      .intercommunity-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.5rem;margin:1rem 0}.intercommunity-tabs button{display:flex;align-items:center;justify-content:center;gap:.4rem;flex-wrap:wrap;border:1px solid rgba(127,199,222,.25);border-radius:.75rem;padding:.7rem .45rem;background:#0a2534;color:#c8e3ed;font:inherit;font-size:.82rem;font-weight:850;cursor:pointer}.intercommunity-tabs button span{display:inline-grid;place-items:center;min-width:1.35rem;height:1.35rem;padding:0 .25rem;border-radius:2rem;background:#173746;color:#8fe7fa;font-size:.7rem}.intercommunity-tabs button.active{background:#16475a;border-color:#54d5f0;color:#fff;box-shadow:0 0 0 1px rgba(84,213,240,.2)}.intercommunity-view-heading{margin-top:.4rem}.intercommunity-list{display:grid;gap:.8rem}.intercommunity-match{border:1px solid rgba(106,190,219,.18);border-radius:.9rem;padding:1rem;background:rgba(255,255,255,.025)}.intercommunity-match-highlighted{scroll-margin-top:1.5rem;border-color:#67dfff;box-shadow:0 0 0 2px rgba(103,223,255,.28),0 0 28px rgba(85,215,247,.2);animation:intercommunity-match-pulse 1.8s ease-out}@keyframes intercommunity-match-pulse{0%,35%{background:rgba(25,93,119,.55)}100%{background:rgba(255,255,255,.025)}}
      .intercommunity-status{font-size:.7rem;font-weight:900;text-transform:uppercase;border-radius:2rem;padding:.35rem .6rem;background:#173746;color:#c8e3ed;white-space:nowrap}.status-active{color:#9bf1ce}.status-completed{color:#ffdf80}.status-pending{color:#ffdf80}.status-declined,.status-cancelled{color:#ffb7b7}
      .intercommunity-score{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.6rem;margin-top:1rem;padding:.8rem;border-radius:.8rem;background:rgba(50,126,153,.1);text-align:center}.intercommunity-score div{display:grid;gap:.3rem}.intercommunity-score em{font-style:normal;color:#b3cbd6;font-size:.68rem}.intercommunity-score em.score-leading{color:#9bf1ce;font-weight:850}.intercommunity-result span{font-size:.78rem;color:#d6e8ee;font-weight:650}.intercommunity-score small{color:#b5d1dc;font-size:.75rem}.intercommunity-score strong{color:#ffe17b}.intercommunity-score>b{color:#6dd9f3;font-size:.75rem}
      .intercommunity-actions{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.8rem}.intercommunity-actions .secondary{background:#173746;color:#d6e9f0;border:1px solid #315b6b}.intercommunity-result{display:block;color:#ffdf80;margin-top:.8rem}
      @media(max-width:520px){.intercommunity-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.intercommunity-match-head{align-items:flex-start;flex-direction:column}.intercommunity-score{gap:.3rem;padding:.6rem}.intercommunity-score strong{font-size:.8rem}}
    `}</style>
  </main>;
}
