"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Crown, ShieldCheck, Users, Trophy, RefreshCw, UserMinus, UserCog, Copy, KeyRound, LogOut } from "lucide-react";

type Member = { pi_uid: string; username: string; role: "owner" | "admin" | "member"; joined_at: string; total_xp: number; current_level: number; current_streak: number; lessons_completed: number; challenges_completed: number; is_current_user: boolean; rank: number };
type Data = { community: { id: string; name: string; community_type: string; join_code: string; created_by_pi_uid: string; discovery_visibility: "private" | "discoverable"; competition_requests_enabled: boolean }; actor_role: "owner" | "admin" | "member"; members: Member[] };

export default function CyberTrustCommunityMembersPage() {
  const params = useParams<{ communityId: string }>();
  const router = useRouter();
  const communityId = params.communityId;
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyUid, setBusyUid] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [visibility, setVisibility] = useState<"private" | "discoverable">("discoverable");
  const [requestsEnabled, setRequestsEnabled] = useState(true);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch(`/api/pi/competition/communities/${encodeURIComponent(communityId)}/members`, { credentials: "same-origin", cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Community members could not be loaded.");
      setData(result as Data);
      setVisibility(result.community.discovery_visibility);
      setRequestsEnabled(result.community.competition_requests_enabled);
    } catch (e) { setError(e instanceof Error ? e.message : "Community members could not be loaded."); }
    finally { setLoading(false); }
  }, [communityId]);

  useEffect(() => { if (communityId) void load(); }, [communityId, load]);

  async function savePreferences() {
    setBusyUid("preferences"); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/competition/communities", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "update_preferences", community_id: communityId, discovery_visibility: visibility, competition_requests_enabled: requestsEnabled }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Preferences could not be saved.");
      setNotice("Community discovery preferences saved."); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Preferences could not be saved."); }
    finally { setBusyUid(""); }
  }

  async function updateRole(member: Member, role: "admin" | "member") {
    if (!data || member.is_current_user) return;
    const label = member.username || "this pioneer";
    if (!window.confirm(`${role === "admin" ? "Make" : "Change"} ${label} ${role === "admin" ? "a community admin" : "a regular member"}?`)) return;
    setBusyUid(member.pi_uid); setError(""); setNotice("");
    try {
      const response = await fetch(`/api/pi/competition/communities/${encodeURIComponent(communityId)}/members`, {
        method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pi_uid: member.pi_uid, role }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Role could not be updated.");
      setNotice(`${label}'s role has been updated.`); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Role could not be updated."); }
    finally { setBusyUid(""); }
  }

  async function removeMember(member: Member) {
    if (!window.confirm(`Remove @${member.username} from ${data?.community.name}?`)) return;
    setBusyUid(member.pi_uid); setError(""); setNotice("");
    try {
      const response = await fetch(`/api/pi/competition/communities/${encodeURIComponent(communityId)}/members?pi_uid=${encodeURIComponent(member.pi_uid)}`, {
        method: "DELETE", credentials: "same-origin",
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Member could not be removed.");
      setNotice(`@${member.username} has been removed from the community.`); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Member could not be removed."); }
    finally { setBusyUid(""); }
  }

  async function communityAction(action: "rotate_code" | "leave") {
    if (!data) return;
    if (action === "rotate_code" && !window.confirm("Reset the community join code? The old code will immediately stop working.")) return;
    if (action === "leave" && !window.confirm(`Leave ${data.community.name}? You will lose access to its member-only pages.`)) return;
    setBusyUid(action); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/competition/communities", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, community_id: communityId }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Community action failed.");
      if (action === "leave") { router.push("/pi/dashboard/competition/communities"); return; }
      setNotice("Community join code reset. Share the new code with invited pioneers only.");
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Community action failed."); }
    finally { setBusyUid(""); }
  }

  async function copyJoinCode() {
    const code = data?.community.join_code;
    if (!code) return;
    try { await navigator.clipboard.writeText(code); setNotice("Join code copied."); }
    catch { setNotice(`Join code: ${code}`); }
  }

  const canManage = data?.actor_role === "owner" || data?.actor_role === "admin";
  return <div className="ct-team-page"><CyberTrustNavigation/><main className="ct-team-main"><div className="ct-team-wrap">
    <div className="ct-team-toplinks"><Link href="/pi/dashboard/competition/communities" className="ct-team-back"><ArrowLeft size={16}/> Community competitions</Link><Link href={`/pi/dashboard/competition/communities/${communityId}/events`} className="ct-team-events-link"><Trophy size={15}/> Community events</Link></div>
    <header className="ct-team-hero"><div className="ct-team-kicker"><Users size={16}/> CYBERTRUST · TEAM NETWORK</div>
      <h1>{data?.community.name || "Community team"}</h1>
      <p>Manage your pioneer roster and follow the learning progress that shapes your community standings.</p>
      {data && <div className="ct-team-pills"><span>{data.community.community_type}</span><span>{data.members.length} members</span><span>Your role: {data.actor_role}</span></div>}
    </header>

    {notice && <div className="ct-team-notice" role="status">{notice}</div>}
    {error && <div className="ct-team-error" role="alert">{error}<button onClick={() => void load()}>Retry</button></div>}

    {canManage && data && <section className="ct-team-panel ct-team-preferences">
      <div className="ct-team-heading"><div><span>COMMUNITY PREFERENCES</span><h2>Discovery & invitations</h2><p>Control public search visibility and whether other communities may request an ongoing connection.</p></div></div>
      <label className="ct-team-setting"><span><strong>Public community discovery</strong><small>Discoverable communities appear in public search. Private communities remain hidden.</small></span><select value={visibility} onChange={e => setVisibility(e.target.value as "private" | "discoverable")} disabled={!!busyUid}><option value="discoverable">Discoverable</option><option value="private">Private / hidden</option></select></label>
      <label className="ct-team-setting"><span><strong>Accept connection requests</strong><small>This controls ongoing community connections only. It does not prevent a community from accepting a direct competition invitation.</small></span><input type="checkbox" checked={requestsEnabled} onChange={e => setRequestsEnabled(e.target.checked)} disabled={!!busyUid}/></label>
      <button className="ct-team-save" onClick={() => void savePreferences()} disabled={!!busyUid}>{busyUid === "preferences" ? "Saving…" : "Save preferences"}</button>
    </section>}

    {data && <section className="ct-team-panel ct-team-access">
      <div className="ct-team-heading"><div><span>MEMBERSHIP & ACCESS</span><h2>Community access</h2><p>Control how pioneers join your team and manage your own membership.</p></div></div>
      {canManage && <div className="ct-team-access-code"><div><strong>Private join code</strong><small>Share only with people you want to invite. Resetting invalidates the previous code.</small><code>{data.community.join_code || "Unavailable"}</code></div><div className="ct-team-access-buttons"><button disabled={!!busyUid || !data.community.join_code} onClick={() => void copyJoinCode()}><Copy size={15}/> Copy code</button><button disabled={!!busyUid} onClick={() => void communityAction("rotate_code")}><KeyRound size={15}/>{busyUid === "rotate_code" ? "Resetting…" : "Reset code"}</button></div></div>}
      {data.actor_role !== "owner" && <div className="ct-team-access-leave"><div><strong>Leave this community</strong><small>Your personal CyberTrust account and XP will remain unchanged.</small></div><button disabled={!!busyUid} onClick={() => void communityAction("leave")}><LogOut size={15}/>{busyUid === "leave" ? "Leaving…" : "Leave community"}</button></div>}
      {data.actor_role === "owner" && <p className="ct-team-owner-note">Community owners cannot leave while retaining ownership. Ownership transfer or deletion requires a separate authorised process.</p>}
    </section>}

    <section className="ct-team-panel">
      <div className="ct-team-heading"><div><span>COMMUNITY ROSTER</span><h2>Members & administration</h2><p>Roles control who can administer this community.</p></div><button onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> Refresh</button></div>
      {loading ? <div className="ct-team-empty">Loading community roster…</div> : !data ? <div className="ct-team-empty">Community information is unavailable.</div> : data.members.map(member => <article className={member.is_current_user ? "ct-team-member is-you" : "ct-team-member"} key={member.pi_uid}>
        <span className="ct-team-rank">#{member.rank}</span><span className="ct-team-avatar">{member.username.slice(0,1).toUpperCase()}</span>
        <div className="ct-team-person"><strong>@{member.username}{member.is_current_user ? " · You" : ""}</strong><small>{member.role === "owner" ? "Community owner" : member.role === "admin" ? "Community administrator" : "Member"} · Level {member.current_level} · {member.current_streak} day streak</small><small>{member.lessons_completed} lessons · {member.challenges_completed} challenges</small></div>
        <div className="ct-team-xp"><strong>{member.total_xp.toLocaleString()}</strong><small>XP</small></div>
        {canManage && !member.is_current_user && member.role !== "owner" && <div className="ct-team-actions">
          {data.actor_role === "owner" && <button disabled={!!busyUid} title={member.role === "admin" ? "Change to member" : "Make administrator"} onClick={() => void updateRole(member, member.role === "admin" ? "member" : "admin")}><UserCog size={15}/>{member.role === "admin" ? "Demote" : "Make admin"}</button>}
          {(data.actor_role === "owner" || (data.actor_role === "admin" && member.role === "member")) && <button className="remove" disabled={!!busyUid} onClick={() => void removeMember(member)}><UserMinus size={15}/> Remove</button>}
        </div>}
        {busyUid === member.pi_uid && <small className="ct-team-working">Updating…</small>}
      </article>)}
      <p className="ct-team-footnote"><ShieldCheck size={14}/> Standings use each member's CyberTrust XP and progress. Personal credentials and private account information are never displayed.</p>
    </section>
    <section className="ct-team-panel ct-team-rules"><div className="ct-team-kicker"><Crown size={15}/> ROLE PERMISSIONS</div><div className="ct-team-rule-grid"><article><strong>Owner</strong><p>Full community control, including appointing or demoting administrators and removing members.</p></article><article><strong>Admin</strong><p>Can remove regular members. Administrator roles remain under the owner's control.</p></article><article><strong>Member</strong><p>Can participate in community activities and appear in the team standings.</p></article></div></section>
  </div></main>
  <style jsx global>{`
    .ct-team-access-code,.ct-team-access-leave{display:flex;align-items:center;justify-content:space-between;gap:14px;border-top:1px solid #204954;padding:15px 0}.ct-team-access-code>div:first-child,.ct-team-access-leave>div:first-child{display:grid;gap:7px;min-width:0}.ct-team-access-code strong,.ct-team-access-leave strong{font-size:13px;color:#e6f6f2}.ct-team-access-code small,.ct-team-access-leave small,.ct-team-owner-note{font-size:11px;color:#9dbbc2;line-height:1.6}.ct-team-access-code code{width:fit-content;padding:8px 11px;background:#071d28;border:1px solid #32636a;border-radius:8px;color:#9bf1e4;font-weight:850;letter-spacing:.1em}.ct-team-access-buttons{display:flex;gap:8px;flex-wrap:wrap}.ct-team-access-buttons button,.ct-team-access-leave button{display:inline-flex;align-items:center;gap:7px;border:1px solid #32636a;border-radius:9px;background:#123944;color:#b9eee5;padding:10px 12px;font-size:11px;font-weight:850;white-space:nowrap}.ct-team-access-leave button{border-color:#75464d;background:#38232c;color:#f2b9bd}.ct-team-access-buttons button:disabled,.ct-team-access-leave button:disabled{opacity:.5}.ct-team-owner-note{margin:8px 0 0}@media(max-width:600px){.ct-team-access-code,.ct-team-access-leave{align-items:stretch;flex-direction:column}.ct-team-access-buttons button,.ct-team-access-leave button{justify-content:center;flex:1}}
    .ct-team-setting{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 0;border-top:1px solid #204954;color:#d8eeee}.ct-team-setting span{display:grid;gap:5px}.ct-team-setting strong{font-size:13px}.ct-team-setting small{color:#8eafb6;font-size:10px;line-height:1.5}.ct-team-setting select{background:#09232f;color:#effafa;border:1px solid #2b5862;border-radius:9px;padding:9px}.ct-team-setting input{width:20px;height:20px;accent-color:#69d6cb}.ct-team-save{margin-top:14px;padding:10px 16px;border-radius:9px;border:1px solid #3c958b;background:#17665f;color:#eafffa;font-weight:850}.ct-team-page{min-height:100vh;background:#061722;color:#e8f5f5}.ct-team-main{margin-left:260px;min-height:100vh;padding:40px 32px 70px}.ct-team-wrap{max-width:1050px;margin:0 auto}.ct-team-toplinks{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.ct-team-events-link{display:inline-flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #32636a;border-radius:9px;background:#123944;color:#b9eee5;text-decoration:none;font-size:11px;font-weight:850}.ct-team-back{display:inline-flex;align-items:center;gap:8px;color:#8edfd5;text-decoration:none;font-size:12px;font-weight:850;margin-bottom:17px}
    .ct-team-hero,.ct-team-panel{border:1px solid #24515a;border-radius:20px;background:linear-gradient(145deg,#103440,#09232f);padding:clamp(18px,3vw,28px)}.ct-team-kicker,.ct-team-heading>div>span{display:flex;align-items:center;gap:8px;color:#69d6cb;font-size:10px;font-weight:950;letter-spacing:.14em}.ct-team-hero h1{font-size:clamp(30px,5vw,48px);letter-spacing:-.045em;color:#effafa;margin:14px 0 8px}.ct-team-hero p,.ct-team-heading p{color:#9dbbc2;font-size:13px;line-height:1.7;margin:0}.ct-team-pills{display:flex;gap:8px;flex-wrap:wrap;margin-top:17px}.ct-team-pills span{border:1px solid #32636a;border-radius:30px;padding:7px 10px;color:#aee8df;font-size:10px;text-transform:capitalize}
    .ct-team-panel{margin-top:16px;background:linear-gradient(145deg,#0d2b37,#091f2b)}.ct-team-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:16px}.ct-team-heading h2{color:#eaf8f6;font-size:22px;margin:6px 0}.ct-team-heading button,.ct-team-actions button{display:inline-flex;align-items:center;gap:6px;border:1px solid #32616a;border-radius:9px;padding:8px 10px;background:#123944;color:#b9eee5;font-size:10px;font-weight:850;cursor:pointer}.ct-team-member{display:grid;grid-template-columns:28px 38px minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px 10px;border:1px solid #1d4651;border-radius:13px;background:#0b2632;margin-top:8px;min-width:0}.ct-team-member.is-you{border-color:#4acdb5;background:#103a3c}.ct-team-rank{color:#79dacc;font-size:11px;font-weight:900;text-align:center}.ct-team-avatar{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#17464d;color:#8ce8dc;font-weight:950}.ct-team-person{display:grid;gap:4px;min-width:0}.ct-team-person strong{font-size:12px;color:#e4f7f3;overflow-wrap:anywhere}.ct-team-person small{font-size:10px;color:#91b4bb}.ct-team-xp{display:grid;justify-items:end;gap:2px}.ct-team-xp strong{font-size:15px;color:#e8d28a}.ct-team-xp small{font-size:9px;color:#a6c3c4}.ct-team-actions{grid-column:3/-1;display:flex;gap:7px;flex-wrap:wrap}.ct-team-actions button.remove{color:#f2b9bd;border-color:#70464d;background:#38232c}.ct-team-actions button:disabled,.ct-team-heading button:disabled{opacity:.45;cursor:wait}.ct-team-working{grid-column:3/-1;color:#79dacc;font-size:10px}.ct-team-notice,.ct-team-error{margin-top:14px;padding:12px 14px;border-radius:10px;font-size:12px}.ct-team-notice{border:1px solid #28665d;background:#103b38;color:#a9f0df}.ct-team-error{border:1px solid #754c55;background:#38242c;color:#f0c4c9}.ct-team-error button{margin-left:12px;color:#a8e9df;background:transparent;border:0;text-decoration:underline}.ct-team-empty{padding:28px;text-align:center;color:#9cb8bf}.ct-team-footnote{display:flex;gap:7px;align-items:flex-start;color:#7fa9ae;font-size:10px;line-height:1.6;margin:15px 0 0}.ct-team-rules .ct-team-kicker{margin-bottom:14px}.ct-team-rule-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.ct-team-rule-grid article{padding:13px;border:1px solid #204954;border-radius:12px;background:#0b2632}.ct-team-rule-grid strong{color:#b8eee5;font-size:12px}.ct-team-rule-grid p{color:#8eafb6;font-size:10px;line-height:1.6;margin:7px 0 0}
    @media(max-width:900px){.ct-team-main{margin-left:0;padding:80px 16px 50px}}@media(max-width:600px){.ct-team-main{padding:76px 12px 40px}.ct-team-member{grid-template-columns:22px 32px minmax(0,1fr) auto;gap:7px;padding:10px 7px}.ct-team-avatar{width:30px;height:30px}.ct-team-person strong{font-size:11px}.ct-team-person small{font-size:9px}.ct-team-actions{grid-column:1/-1;padding-left:28px}.ct-team-rule-grid{grid-template-columns:1fr}.ct-team-heading{align-items:flex-start}.ct-team-heading h2{font-size:19px}}
  `}</style>
  </div>;
}
