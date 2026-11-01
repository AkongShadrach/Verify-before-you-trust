"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Building2, Copy, GraduationCap, Users, Trophy } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

type Community = {
  community_id: string;
  name: string;
  description: string;
  community_type: "school" | "organization" | "group";
  join_code: string;
  role: "owner" | "admin" | "member";
  member_count: number;
  created_at: string;
};
type Member = { user_id: string; display_name: string | null; username: string | null; total_xp: number; level: number; current_streak: number };
type CommunityMember = { user_id: string; display_name: string | null; username: string | null; role: "owner" | "admin" | "member"; joined_at: string };
type CommunityEvent = { event_id: string; title: string; description: string; starts_at: string; ends_at: string; status: "scheduled" | "active" | "completed" | "cancelled"; created_by: string; participant_count: number };
type EventLeader = { user_id: string; display_name: string | null; username: string | null; xp_earned: number; total_xp: number; level: number; rank_position: number; is_final: boolean };
type EventResult = { event_id: string; title: string; starts_at: string; ends_at: string; status: string; participant_count: number; ranked_participants: number; winner_user_id: string | null; winner_display_name: string | null; winner_username: string | null; winner_xp: number | null };

export default function CommunityCompetitionsPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"school" | "organization" | "group">("group");
  const [joinCode, setJoinCode] = useState("");
  const [selected, setSelected] = useState<Community | null>(null);
  const [leaders, setLeaders] = useState<Member[]>([]);
  const [managed, setManaged] = useState<Community | null>(null);
  const [members, setMembers] = useState<CommunityMember[]>([]);
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [eventTitle, setEventTitle] = useState("");
  const [eventDescription, setEventDescription] = useState("");
  const [eventStart, setEventStart] = useState("");
  const [eventEnd, setEventEnd] = useState("");
  const [eventLeaders, setEventLeaders] = useState<EventLeader[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<CommunityEvent | null>(null);
  const [eventResult, setEventResult] = useState<EventResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [discoveryVisibility, setDiscoveryVisibility] = useState<"private" | "discoverable">("discoverable");
  const [requestsEnabled, setRequestsEnabled] = useState(true);
  const [communityCode, setCommunityCode] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setCommunities([]);
      setError("Sign in to create or join a community.");
      setLoading(false);
      return;
    }
    const { data, error: e } = await supabase.rpc("get_my_competition_communities");
    if (e) setError("Communities could not be loaded. Please refresh and try again.");
    else setCommunities((data ?? []) as Community[]);
    setLoading(false);
  }, []);

  useEffect(() => { void load(); }, [load]);

  async function createCommunity(e: React.FormEvent) {
    e.preventDefault(); setError(""); setMessage("");
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setError("Sign in to create or join a community.");
      setBusy(false);
      window.setTimeout(() => document.getElementById("community-action-alert")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
      return;
    }
    setBusy(true);
    const { data, error: e1 } = await supabase.rpc("create_competition_community", {
      p_name: name.trim(), p_description: description.trim(), p_community_type: type,
    });
    if (e1) setError(/permission denied.*create_competition_community|not authenticated|auth required/i.test(e1.message || "") ? "Sign in to create or join a community." : /already taken|duplicate key|competition_communities_name_normalized_unique|23505/i.test(e1.message || "") ? "This community name is already taken. Please choose another name." : (e1.message || "Could not create the community."));
    else {
      const row = Array.isArray(data) ? data[0] : data;
      setMessage(`Community created. Share this join code with members: ${row?.community_join_code ?? ""}`);
      window.setTimeout(() => document.getElementById("community-action-alert")?.scrollIntoView({ behavior: "smooth", block: "center" }), 100);
      setName(""); setDescription("");
      await load();
    }
    setBusy(false);
  }

  async function joinCommunity(e: React.FormEvent) {
    e.preventDefault(); setError(""); setMessage(""); setBusy(true);
    const { data, error: e1 } = await createClient().rpc("join_competition_community", { p_join_code: joinCode.trim() });
    if (e1) {
      const detail = e1.message || "";
      if (/already a member/i.test(detail)) setError("You are already a member of this community.");
      else if (/code was not found|not found/i.test(detail)) setError("That community code was not found.");
      else setError(detail || "Could not join that community.");
    }
    else {
      const row = Array.isArray(data) ? data[0] : data;
      setMessage(`You have successfully joined ${row?.community_name ?? "the community"}.`);
      setJoinCode(""); await load();
    }
    setBusy(false);
  }

  async function showLeaderboard(community: Community) {
    setSelected(community); setError(""); setLeaders([]); window.setTimeout(() => document.getElementById("community-leaderboard-panel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    const { data, error: e } = await createClient().rpc("get_competition_community_leaderboard", { p_community_id: community.community_id });
    if (e) setError("Community standings could not be loaded.");
    else setLeaders((data ?? []) as Member[]);
  }

  async function manageCommunity(community: Community) {
    setManaged(community); setMembers([]); setEvents([]); setSelectedEvent(null); setEventLeaders([]); setError(""); setMessage("");
    window.setTimeout(() => document.getElementById("community-management-panel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    const { data: settings, error: settingsError } = await createClient().rpc("get_competition_community_discovery_settings", { p_community_id: community.community_id });
    const setting = Array.isArray(settings) ? settings[0] : settings;
    if (settingsError) setError(settingsError.message || "Could not load discovery settings.");
    else if (setting) { setDiscoveryVisibility(setting.discovery_visibility); setRequestsEnabled(setting.competition_requests_enabled); setCommunityCode(setting.community_code); }
    const { data, error: e } = await createClient().rpc("get_competition_community_members", { p_community_id: community.community_id });
    if (e) setError(e.message || "Could not load community members.");
    else setMembers((data ?? []) as CommunityMember[]);
    const eventResult = await createClient().rpc("get_competition_community_events", { p_community_id: community.community_id });
    if (eventResult.error) setError(eventResult.error.message || "Could not load community competitions.");
    else setEvents((eventResult.data ?? []) as CommunityEvent[]);
  }

  async function saveDiscoverySettings() {
    if (!managed) return;
    setBusy(true); setError(""); setMessage("");
    const { error: saveError } = await createClient().rpc("update_competition_community_discovery", {
      p_community_id: managed.community_id,
      p_visibility: discoveryVisibility,
      p_requests_enabled: requestsEnabled,
    });
    if (saveError) setError(saveError.message || "Could not save discovery settings.");
    else setMessage("Community discovery preferences saved.");
    setBusy(false);
  }

  async function adminAction(action: "rotate" | "leave" | "delete", memberId?: string) {
    if (!managed) return;
    if (action === "delete" && !window.confirm(`Delete ${managed.name} and remove all its memberships? This cannot be undone.`)) return;
    if (action === "leave" && !window.confirm(`Leave ${managed.name}?`)) return;
    setError(""); setMessage(""); setBusy(true);
    const supabase = createClient();
    let result: { data: any; error: any };
    if (action === "rotate") result = await supabase.rpc("rotate_competition_community_join_code", { p_community_id: managed.community_id });
    else if (action === "leave") result = await supabase.rpc("leave_competition_community", { p_community_id: managed.community_id });
    else result = await supabase.rpc("delete_competition_community", { p_community_id: managed.community_id });
    if (result.error) setError(result.error.message || "That action could not be completed.");
    else if (action === "rotate") {
      const code = result.data as string;
      setManaged({ ...managed, join_code: code });
      setCommunities(prev => prev.map(c => c.community_id === managed.community_id ? { ...c, join_code: code } : c));
      setMessage("Join code reset. Share the new code with members; the previous code no longer works.");
    } else {
      setManaged(null); setMessage(action === "leave" ? "You left the community." : "Community deleted.");
      await load();
    }
    setBusy(false);
  }

  async function removeMember(member: CommunityMember) {
    if (!managed || !window.confirm(`Remove ${member.display_name || member.username || "this member"} from ${managed.name}?`)) return;
    setBusy(true); setError(""); setMessage("");
    const { error: e } = await createClient().rpc("remove_competition_community_member", { p_community_id: managed.community_id, p_member_id: member.user_id });
    if (e) setError(e.message || "Could not remove this member.");
    else { setMessage("Member removed."); await manageCommunity(managed); await load(); }
    setBusy(false);
  }

  async function createEvent(e: React.FormEvent) {
    e.preventDefault();
    if (!managed) return;
    setBusy(true); setError(""); setMessage("");
    const { data, error: e1 } = await createClient().rpc("create_competition_community_event", {
      p_community_id: managed.community_id,
      p_title: eventTitle.trim(),
      p_description: eventDescription.trim(),
      p_starts_at: new Date(eventStart).toISOString(),
      p_ends_at: new Date(eventEnd).toISOString(),
    });
    if (e1) setError(e1.message || "Could not create the competition.");
    else {
      setMessage("Community competition created.");
      setEventTitle(""); setEventDescription(""); setEventStart(""); setEventEnd("");
      await manageCommunity(managed);
    }
    setBusy(false);
  }

  async function showEventLeaderboard(event: CommunityEvent) {
    setSelectedEvent(event); setEventLeaders([]); setEventResult(null); setError("");
    const { data, error: e } = await createClient().rpc("get_competition_community_event_leaderboard", { p_event_id: event.event_id });
    if (e) setError(e.message || "Competition standings could not be loaded.");
    else setEventLeaders((data ?? []) as EventLeader[]);
    const resultResponse = await createClient().rpc("get_competition_community_event_results", { p_event_id: event.event_id });
    if (!resultResponse.error) {
      const row = Array.isArray(resultResponse.data) ? resultResponse.data[0] : resultResponse.data;
      if (row) setEventResult(row as EventResult);
    }
  }

  async function cancelEvent(event: CommunityEvent) {
    if (!window.confirm(`Cancel the scheduled competition “${event.title}”?`)) return;
    setBusy(true); setError(""); setMessage("");
    const { error: e } = await createClient().rpc("cancel_competition_community_event", { p_event_id: event.event_id });
    if (e) setError(e.message || "Could not cancel this competition.");
    else { setMessage("Competition cancelled."); if (managed) await manageCommunity(managed); }
    setBusy(false);
  }

  async function copyCode(code: string) {
    try { await navigator.clipboard.writeText(code); setMessage("Join code copied."); }
    catch { setMessage(`Share this join code: ${code}`); }
  }

  return (
    <main className="community-page">
          <SecurityCommandNav active="competition"/><div className="community-shell">
      <header className="community-hero" style={{position:"relative"}}><SecurityHubAccountBar anchored />
        <div className="community-mark"><Users size={25}/></div>
        <p className="community-eyebrow">TEAM UP • LEARN • COMPETE</p>
        <h1>Community Competitions</h1>
        <p>Create a community for your school, organization, or group and compare cybersecurity progress with members.</p>
      </header>

      <section className="community-card"><span className="community-label">COMMUNITY DISCUSSIONS</span><h2>Connect beyond competitions</h2><p className="community-help">Share cybersecurity experiences, ask questions and learn with the wider Verify Before You Trust community. Team competitions and community standings stay managed here.</p><Link href="/community" className="community-standings">Open the main community hub →</Link></section>
      <section className="community-card"><span className="community-label">DISCOVER AND CONNECT</span><h2>Find other communities</h2><p className="community-help">Search schools, organizations, and groups, then request an introduction before discussing a competition.</p><Link href="/competition/communities/discover" className="community-standings">Discover communities →</Link><Link href="/competition/communities/connections" className="community-standings">Manage approved connections →</Link></section>
      <section className="community-card"><span className="community-label">COMMUNITY VS COMMUNITY</span><h2>Challenge another school or organization</h2><p className="community-help">Send competition invitations to other communities and compare team XP.</p><Link href="/competition/communities/intercommunity" className="community-standings">Open inter-community competitions →</Link></section>

      <section className="community-card">
        <span className="community-label">START A COMMUNITY</span><h2>Create a community</h2>
        <form onSubmit={createCommunity} className="community-form">
          <label>Community name<input value={name} onChange={e=>setName(e.target.value)} minLength={3} maxLength={80} required placeholder="e.g. Yakurr Cyber Safety Club"/></label>
          <label>Community type<select value={type} onChange={e=>setType(e.target.value as typeof type)}><option value="school">School</option><option value="organization">Organization</option><option value="group">Friends or community group</option></select></label>
          <label>Description (optional)<textarea value={description} onChange={e=>setDescription(e.target.value)} maxLength={500} rows={3} placeholder="What brings your members together?"/></label>
          <button disabled={busy} type="submit">{busy ? "Please wait…" : "Create community"}</button>
        </form>
      </section>

      {message && <div id="community-action-alert" className="community-alert success" role="status" aria-live="polite">{message}</div>}
      {error && (error === "Sign in to create or join a community." ? <Link id="community-action-alert" href="/login?next=%2Fcompetition%2Fcommunities" className="community-alert failure community-login-alert" role="link" aria-label="Sign in to create or join a community" style={{ display: "block", textDecoration: "none", cursor: "pointer" }}>Sign in to create or join a community. Tap here to sign in. →</Link> : <div id="community-action-alert" className="community-alert failure" role="alert" aria-live="assertive">{error}</div>)}

      <section className="community-card">
        <span className="community-label">JOIN A COMMUNITY</span><h2>Have a join code?</h2>
        <form onSubmit={joinCommunity} className="community-join"><input aria-label="Community join code" value={joinCode} onChange={e=>setJoinCode(e.target.value.toUpperCase())} maxLength={10} required placeholder="Enter community code"/><button disabled={busy} type="submit">{busy ? "Joining…" : "Join"}</button></form>
        <p className="community-help">Community owners can share their join code with students, colleagues, or group members.</p>
      </section>

      <section id="my-communities-panel" className="community-card">
        <div className="community-heading"><div><span className="community-label">YOUR TEAMS</span><h2>My communities</h2></div><span className="community-count">{communities.length} joined</span></div>
        {loading ? <p className="community-empty">Loading your communities…</p> : communities.length === 0 ? <p className="community-empty">Your communities will appear here after you create one or join with a code.</p> :
          <div className="community-list">{communities.map(c=><article className="community-item" id={`community-card-${c.community_id}`} key={c.community_id}>
            <div className="community-type-icon">{c.community_type === "school" ? <GraduationCap size={20}/> : c.community_type === "organization" ? <Building2 size={20}/> : <Users size={20}/>}</div>
            <div className="community-info"><strong>{c.name}</strong><small>{c.community_type} · {c.member_count} {c.member_count === 1 ? "Member" : "Members"} · {c.role}</small>{c.description && <p>{c.description}</p>}<div className="community-code">Join code: <b>{c.join_code}</b><button type="button" onClick={()=>void copyCode(c.join_code)} aria-label="Copy join code"><Copy size={14}/></button></div></div>
            <button type="button" className="community-standings" onClick={()=>void showLeaderboard(c)}><Trophy size={15}/> Standings</button>
            <button type="button" className="community-standings" onClick={()=>void manageCommunity(c)}>Manage</button>
          </article>)}</div>}
      </section>

      {managed && <section id="community-management-panel" className="community-card">
        <div className="community-heading"><div><span className="community-label">COMMUNITY ADMINISTRATION</span><h2>{managed.name}</h2></div><button className="community-close" onClick={()=>{setManaged(null); window.setTimeout(()=>document.getElementById("my-communities-panel")?.scrollIntoView({behavior:"smooth",block:"start"}),80)}}>Close</button></div>
        <p className="community-help">Owner: edit and delete the community. Owners and admins can rotate the join code and remove eligible members. Members can leave at any time.</p>
        <div className="community-admin-actions">
          <button type="button" onClick={()=>void adminAction("rotate")} disabled={busy}>Reset join code</button>
          {managed.role !== "owner" && <button type="button" onClick={()=>void adminAction("leave")} disabled={busy}>Leave community</button>}
          {managed.role === "owner" && <button type="button" className="community-danger" onClick={()=>void adminAction("delete")} disabled={busy}>Delete community</button>}
        </div>
        {(managed.role === "owner" || managed.role === "admin") && <><h3 className="community-members-title">Discovery and introduction settings</h3>
          <p className="community-help">Control whether people can find this community and request an introduction. These settings do not affect the private join code.</p>
          <div className="community-form">
            <label>Community visibility<select value={discoveryVisibility} onChange={e=>setDiscoveryVisibility(e.target.value as "private" | "discoverable")}><option value="discoverable">Discoverable (appears in search)</option><option value="private">Private (hidden from search)</option></select></label>
            <label className="community-setting-toggle"><input type="checkbox" checked={requestsEnabled} onChange={e=>setRequestsEnabled(e.target.checked)} /> Accept introduction requests</label>
            {communityCode && <p className="community-help">Discovery code: <strong>{communityCode}</strong></p>}
            <button type="button" onClick={()=>void saveDiscoverySettings()} disabled={busy}>{busy ? "Saving…" : "Save discovery settings"}</button>
          </div></>}
        <h3 className="community-members-title">Organize a competition</h3>
        {(managed.role === "owner" || managed.role === "admin") ? <form className="community-form" onSubmit={createEvent}>
          <label>Competition title<input value={eventTitle} onChange={e=>setEventTitle(e.target.value)} minLength={3} maxLength={100} required placeholder="e.g. October Cyber Safety Challenge"/></label>
          <label>Competition details<textarea value={eventDescription} onChange={e=>setEventDescription(e.target.value)} maxLength={1000} rows={2} placeholder="Explain the goal or rules (optional)"/></label>
          <label>Starts at<input type="datetime-local" value={eventStart} onChange={e=>setEventStart(e.target.value)} required/></label>
          <label>Ends at<input type="datetime-local" value={eventEnd} onChange={e=>setEventEnd(e.target.value)} required/></label>
          <p className="community-help">Members of this community are enrolled automatically. Duration is limited to 30 days. Rankings use XP earned after the competition starts.</p>
          <button type="submit" disabled={busy || !eventStart || !eventEnd || new Date(eventEnd) <= new Date(eventStart)}>{busy ? "Please wait…" : "Create competition"}</button>
        </form> : <p className="community-empty">Only community owners and admins can organize competitions.</p>}
        <h3 className="community-members-title">Community competitions ({events.length})</h3>
        {events.length === 0 ? <p className="community-empty">No competitions have been organized yet.</p> : <div className="community-list">{events.map(ev=><article className="community-event" key={ev.event_id}>
          <div className="community-event-top"><strong>{ev.title}</strong><span className={`community-event-status status-${ev.status}`}>{ev.status}</span></div>
          {ev.description && <p>{ev.description}</p>}
          <small>{new Date(ev.starts_at).toLocaleString()} – {new Date(ev.ends_at).toLocaleString()} · {ev.participant_count} enrolled</small>
          <div className="community-admin-actions"><button type="button" onClick={()=>void showEventLeaderboard(ev)}>{ev.status === "completed" ? "View final results" : "View live standings"}</button>{ev.status === "scheduled" && (managed.role === "owner" || managed.role === "admin") && <button type="button" className="community-danger" disabled={busy} onClick={()=>void cancelEvent(ev)}>Cancel</button>}</div>
        </article>)}</div>}
        {selectedEvent && <div className="community-event-board"><div className="community-heading"><h3>{selectedEvent.title} {eventResult?.status === "completed" ? "final results" : "standings"}</h3><button className="community-close" onClick={()=>{setSelectedEvent(null);setEventResult(null)}}>Close</button></div>
          {eventResult?.status === "completed" && <div className="community-final-result"><span className="community-label">COMPETITION COMPLETE</span><strong>{eventResult.winner_display_name?.trim() || (eventResult.winner_username ? "@"+eventResult.winner_username : eventResult.winner_user_id ? "Top-ranked player" : "No winner recorded")}</strong><p>{eventResult.winner_user_id ? `Winner with ${Number(eventResult.winner_xp ?? 0).toLocaleString()} competition XP` : "No eligible participant standings were recorded."}</p><small>{eventResult.ranked_participants} ranked participants · {eventResult.participant_count} enrolled</small></div>}
          {eventLeaders.length === 0 ? <p className="community-empty">No standings to display yet. Participants are enrolled automatically when the competition is created.</p> : eventLeaders.map((p)=><div className="community-leader" key={p.user_id}><b className="community-rank">{p.rank_position}</b><div><strong>{p.display_name?.trim() || (p.username ? "@"+p.username : "Security Player")}</strong><small>Level {p.level} · {p.total_xp.toLocaleString()} total XP</small></div><strong className="community-xp">+{p.xp_earned.toLocaleString()} XP</strong></div>)}
          <p className="community-help">Competition ranking is based on XP gained since the competition was created, not lifetime XP.</p>
        </div>}
        <h3 className="community-members-title">Members ({members.length})</h3>
        {members.length === 0 ? <p className="community-empty">No member list to show yet.</p> : <div className="community-list">{members.map(m=><div className="community-leader community-member-row" key={m.user_id}>
          <div><strong>{m.display_name?.trim() || (m.username ? "@"+m.username : "Security Player")}</strong><small>{m.role} · Joined {new Date(m.joined_at).toLocaleDateString()}</small></div>
          {(managed.role === "owner" || managed.role === "admin") && m.role !== "owner" && !(managed.role === "admin" && m.role === "admin") && <button className="community-danger" type="button" onClick={()=>void removeMember(m)} disabled={busy}>Remove</button>}
        </div>)}</div>}
      </section>}

      {selected && <section id="community-leaderboard-panel" className="community-card">
        <div className="community-heading"><div><span className="community-label">COMMUNITY LEADERBOARD</span><h2>{selected.name}</h2></div><button className="community-close" onClick={()=>{const communityId=selected.community_id;setSelected(null);window.setTimeout(()=>document.getElementById(`community-card-${communityId}`)?.scrollIntoView({behavior:"smooth",block:"center"}),100)}}>Close</button></div>
        {leaders.length === 0 ? <p className="community-empty">No member standings yet, or the leaderboard could not be loaded.</p> : <div className="community-list">{leaders.map((p,i)=><div className="community-leader" key={p.user_id}><b className="community-rank">{i+1}</b><div><strong>{p.display_name?.trim() || (p.username ? "@"+p.username : "Security Player")}</strong><small>Level {p.level} · {p.current_streak} day streak</small></div><strong className="community-xp">{p.total_xp.toLocaleString()} XP</strong></div>)}</div>}
        <p className="community-help">Rankings use each member’s existing XP. They do not change regular XP or level progression.</p>
      </section>}
    </div>
    <style jsx global>{`
      .community-page .security-hub-account-bar{position:absolute;top:0;left:0;right:0;width:100%;height:0;padding:0 38px;z-index:70;pointer-events:none}
      .community-page .security-hub-account-menu{position:absolute;top:86px;right:38px;pointer-events:auto}
      .community-page .security-hub-account-trigger{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(244,180,0,.62);background:rgba(255,255,255,.92);color:#0b3d5c;border-radius:999px;padding:4px 7px 4px 4px;box-shadow:0 8px 22px rgba(11,61,92,.08),0 0 0 4px rgba(244,180,0,.05)}
      .community-page .security-hub-account-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0b3d5c;color:#fff;font-size:.95rem;font-weight:900}
      .community-page .security-hub-account-avatar img,.community-page .security-hub-account-summary-avatar img{width:100%;height:100%;display:block;object-fit:cover}
      .community-page .security-hub-account-chevron{transition:transform .18s ease}
      .community-page .security-hub-account-chevron.open{transform:rotate(180deg)}
      .community-page .security-hub-account-panel{position:absolute;right:0;top:calc(100% + 10px);width:285px;padding:8px;border:1px solid #d9e2e8;border-radius:18px;background:#fff;color:#17212b;box-shadow:0 18px 45px rgba(11,61,92,.16);z-index:80}
      .community-page .security-hub-account-summary{display:flex;align-items:center;gap:11px;padding:9px 9px 12px;border-bottom:1px solid #d9e2e8;margin-bottom:5px;min-width:0}
      .community-page .security-hub-account-summary-avatar{width:46px;height:46px;flex:0 0 auto;overflow:hidden;display:grid;place-items:center;border-radius:50%;background:#0b3d5c;color:#fff;font-weight:900}
      .community-page .security-hub-account-summary div{min-width:0}
      .community-page .security-hub-account-summary strong,.community-page .security-hub-account-summary span,.community-page .security-hub-account-summary small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .community-page .security-hub-account-summary strong{font-size:.88rem}
      .community-page .security-hub-account-summary span{margin-top:2px;color:#64727d;font-size:.72rem}
      .community-page .security-hub-account-summary small{margin-top:4px;color:#64727d;font-size:.7rem;font-weight:750}
      .community-page .security-hub-account-summary small i{display:inline-block;width:7px;height:7px;margin-right:5px;border-radius:50%;background:#32b879}
      .community-page .security-hub-account-link{width:100%;min-height:45px;display:flex;align-items:center;gap:11px;padding:10px 11px;border:0;border-radius:11px;background:transparent;color:inherit;font-size:.82rem;font-weight:750;text-decoration:none;text-align:left;cursor:pointer}
      .community-page .security-hub-account-link:hover{background:rgba(18,97,141,.08);color:#12618d}
      @media(max-width:760px){.community-page .security-hub-account-bar{padding:0 18px}.community-page .security-hub-account-menu{top:100px;right:18px}}
      @media(max-width:560px){.community-page .security-hub-account-menu{top:175px;right:18px}.community-page .security-hub-account-avatar{width:50px;height:50px}}
 
      .community-page{min-height:100vh;padding:1rem 1rem 7rem;background:radial-gradient(ellipse at 50% -10%,rgba(28,158,197,.18),transparent 38rem),#06131f;color:#edf7fb}.community-shell{width:min(100%,850px);margin:0 auto}.community-back{display:inline-flex;align-items:center;gap:.45rem;margin:.25rem 0 1.1rem;color:#b9d0da;text-decoration:none;font-size:.88rem}.community-hero{text-align:center;padding:1.5rem 1rem;border:1px solid rgba(99,208,238,.22);border-radius:1.2rem;background:linear-gradient(145deg,rgba(9,50,72,.95),rgba(5,26,42,.96))}.community-mark{display:grid;place-items:center;width:3.2rem;height:3.2rem;margin:0 auto .8rem;border-radius:1rem;color:#ffd76a;background:rgba(244,190,49,.13);border:1px solid rgba(244,190,49,.36)}.community-eyebrow,.community-label{font-size:.68rem;letter-spacing:.13em;font-weight:850;color:#67d9ff}.community-eyebrow{margin:0 0 .45rem}.community-hero h1{margin:0;color:#f4fbff;font-size:clamp(1.8rem,5vw,2.5rem)}.community-hero>p:last-child{max-width:38rem;margin:.7rem auto 0;color:#c1d5de;line-height:1.6}.community-card{scroll-margin-top:1rem;margin-top:1rem;padding:1rem;border:1px solid rgba(111,191,217,.18);border-radius:1.1rem;background:rgba(8,29,44,.88)}.community-card h2{margin:.25rem 0 .85rem;color:#f3f9fc;font-size:1.25rem}.community-form{display:grid;gap:.8rem}.community-form label{display:grid;gap:.4rem;color:#d5e5eb;font-size:.8rem;font-weight:750}.community-form input,.community-form select,.community-form textarea,.community-join input{width:100%;box-sizing:border-box;border:1px solid rgba(117,205,230,.25);border-radius:.75rem;padding:.8rem .85rem;background:#071c2b;color:#effaff;font:inherit;font-size:.86rem;outline:none}.community-form input:focus,.community-form select:focus,.community-form textarea:focus,.community-join input:focus{border-color:#55d7f7}.community-form button,.community-join button{border:0;border-radius:.75rem;padding:.8rem 1rem;background:#55d7f7;color:#032333;font:inherit;font-weight:850;cursor:pointer}.community-join{display:flex;gap:.55rem}.community-join input{flex:1;min-width:0}.community-help{color:#bdd2dc;font-size:.78rem;line-height:1.5}.community-heading{display:flex;align-items:center;justify-content:space-between;gap:.7rem}.community-heading h2{margin:.2rem 0 0}.community-count{font-size:.72rem;color:#88e9c6}.community-empty{color:#bdd2dc;font-size:.84rem;line-height:1.55}.community-list{display:grid;gap:.65rem;margin-top:.8rem}.community-item{display:flex;align-items:flex-start;gap:.7rem;padding:.8rem;border:1px solid rgba(108,174,199,.16);border-radius:.85rem;background:rgba(255,255,255,.025)}.community-type-icon{display:grid;place-items:center;flex:0 0 2.5rem;height:2.5rem;border-radius:.75rem;background:rgba(83,194,225,.1);color:#7cdef8}.community-info{flex:1;min-width:0}.community-info>strong,.community-leader strong{display:block;color:#f0f8fc;font-size:.88rem;overflow-wrap:anywhere}.community-info small,.community-leader small{display:block;color:#aac4cf;font-size:.7rem;margin-top:.25rem;text-transform:capitalize}.community-info p{color:#bdd2dc;font-size:.78rem;line-height:1.5}.community-code{display:flex;align-items:center;gap:.35rem;flex-wrap:wrap;margin-top:.5rem;color:#b7d1db;font-size:.72rem}.community-code b{color:#ffe17c;letter-spacing:.08em}.community-code button,.community-close{display:inline-flex;align-items:center;gap:.25rem;border:1px solid rgba(117,205,230,.25);border-radius:.55rem;padding:.35rem .45rem;background:rgba(65,172,207,.08);color:#cdeaf4}.community-standings{display:inline-flex;align-items:center;gap:.3rem;border:1px solid rgba(117,205,230,.25);border-radius:.65rem;padding:.55rem;background:rgba(65,172,207,.08);color:#aeeeff;font:inherit;font-size:.72rem;font-weight:800;white-space:nowrap}.community-leader{display:grid;grid-template-columns:1.7rem minmax(0,1fr) auto;align-items:center;gap:.6rem;padding:.7rem;border:1px solid rgba(108,174,199,.14);border-radius:.75rem}.community-member-row{grid-template-columns:minmax(0,1fr) auto}.community-member-row>div{min-width:0}.community-member-row>div>strong{overflow-wrap:break-word;word-break:normal}.community-rank{color:#ffd76a;text-align:center}.community-xp{color:#ffe17c;font-size:.8rem;white-space:nowrap}.community-alert{margin-top:.8rem;border-radius:.75rem;padding:.8rem .9rem;font-size:.8rem;line-height:1.45}.community-alert.success{color:#9af0c9;border:1px solid rgba(83,226,174,.25);background:rgba(83,226,174,.08)}.community-alert.failure{color:#ffb8b8;border:1px solid rgba(255,110,110,.25);background:rgba(255,110,110,.08)}.community-login-alert{transition:background .18s ease,border-color .18s ease,transform .18s ease}.community-login-alert:hover,.community-login-alert:focus-visible{background:rgba(255,110,110,.15);border-color:rgba(255,145,145,.7);outline:2px solid rgba(255,145,145,.8);outline-offset:3px}.community-login-alert:focus-visible{color:#fff}.community-event{padding:.8rem;border:1px solid rgba(108,174,199,.16);border-radius:.85rem;background:rgba(255,255,255,.025)}.community-event-top{display:flex;justify-content:space-between;align-items:center;gap:.5rem}.community-event-top strong{color:#f0f8fc;font-size:.88rem}.community-event p{color:#bdd2dc;font-size:.8rem;line-height:1.5}.community-event small{color:#aac4cf;font-size:.72rem;line-height:1.5}.community-event-status{border-radius:1rem;padding:.25rem .5rem;font-size:.68rem;font-weight:800;text-transform:capitalize}.status-scheduled{color:#ffe17c;background:rgba(255,225,124,.1)}.status-active{color:#8ce9c0;background:rgba(140,233,192,.1)}.status-completed{color:#b7cbd5;background:rgba(183,203,213,.1)}.status-cancelled{color:#ffb8b8;background:rgba(255,184,184,.1)}.community-final-result{display:grid;gap:.35rem;margin:.7rem 0;padding:.85rem;border:1px solid rgba(255,215,106,.25);border-radius:.8rem;background:rgba(255,215,106,.06)}.community-final-result strong{color:#ffe17c;font-size:1rem}.community-final-result p{margin:0;color:#d4e4ea;font-size:.8rem}.community-final-result small{color:#a9c5cf;font-size:.72rem}.community-event-board{margin-top:.8rem;padding:.8rem;border:1px solid rgba(117,205,230,.2);border-radius:.8rem}.community-event-board h3{color:#f3f9fc;font-size:.95rem}.community-admin-actions{display:flex;flex-wrap:wrap;gap:.5rem;margin:.75rem 0}.community-admin-actions button{border:1px solid rgba(117,205,230,.25);border-radius:.65rem;padding:.6rem .75rem;background:rgba(65,172,207,.08);color:#cdeaf4;font:inherit;font-size:.78rem;font-weight:800}.community-members-title{color:#f3f9fc;font-size:1rem;margin:1rem 0 .5rem}.community-danger{border:1px solid rgba(255,110,110,.35)!important;border-radius:.6rem;padding:.45rem .6rem;background:rgba(255,90,90,.09)!important;color:#ffb8b8!important;font:inherit;font-size:.72rem;font-weight:800}.community-setting-toggle{display:flex!important;grid-template-columns:auto 1fr!important;align-items:center;gap:.6rem!important}.community-setting-toggle input{width:1.1rem;height:1.1rem;accent-color:#55d7f7}.community-page button:disabled{opacity:.55;cursor:wait}@media(max-width:520px){.community-page{padding:.8rem .7rem 7rem}.community-card{padding:.8rem}.community-join{flex-direction:column}.community-item{display:grid;grid-template-columns:2.5rem minmax(0,1fr);gap:.7rem;align-items:start}.community-type-icon{grid-column:1;grid-row:1}.community-info{grid-column:2;grid-row:1;width:100%;min-width:0}.community-item>.community-standings{grid-row:2;width:100%;box-sizing:border-box;justify-content:center;margin:0;white-space:normal}.community-item>.community-standings:nth-of-type(1){grid-column:1 / -1;grid-row:2}.community-item>.community-standings:nth-of-type(2){grid-column:1 / -1;grid-row:3}.community-info>strong{overflow-wrap:anywhere;word-break:normal}.community-leader{grid-template-columns:1.4rem minmax(0,1fr) auto}.community-member-row{grid-template-columns:minmax(0,1fr) auto}.community-xp{font-size:.72rem}}
    `}</style>
  </main>
  );
}
