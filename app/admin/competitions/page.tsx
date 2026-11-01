"use client";
import {useCallback,useEffect,useMemo,useState} from "react";
import Link from "next/link";
import {createClient} from "@/lib/browser-client";
import {Swords,RefreshCw,EyeOff,Eye,ShieldCheck} from "lucide-react";
type Item={id:string;competition_type:string;title:string;status:string;workflow_status:string;starts_at:string;ends_at:string;community_a:string|null;community_b:string|null;hidden_announcement:boolean};
type AuditRow={audit_id:string;competition_id:string;competition_title:string|null;actor_user_id:string;actor_display_name:string;action_type:string;community_id:string|null;community_name:string|null;affected_user_id:string|null;affected_user_name:string|null;details:Record<string,unknown>;created_at:string};
type RosterDetail={match?:{id:string;status:string}|null;communities:Array<{community_id:string;community_name:string;roster_status:string;members:Array<{user_id:string;display_name:string;confirmation_status:string|null}>;eligible_candidates:Array<{user_id:string;display_name:string;username:string|null}>}>;replacement_requests:Array<{affected_community_id:string;responding_community_id:string;unavailable_user_id:string;decision_status:string;requested_at:string}>};
const date=(v:string)=>new Intl.DateTimeFormat("en-NG",{dateStyle:"medium",timeStyle:"short"}).format(new Date(v));
export default function CompetitionOperations(){
 const db=useMemo(()=>createClient(),[]);const [rows,setRows]=useState<Item[]>([]);const [allowed,setAllowed]=useState<boolean|null>(null);const [busy,setBusy]=useState<string|null>(null);const [message,setMessage]=useState("");const [filter,setFilter]=useState("all");const [visibilityFilter,setVisibilityFilter]=useState("visible");const [expanded,setExpanded]=useState<string|null>(null);const [details,setDetails]=useState<Record<string,RosterDetail>>({});const [detailBusy,setDetailBusy]=useState<string|null>(null);const [auditRows,setAuditRows]=useState<AuditRow[]>([]);const [auditOpen,setAuditOpen]=useState(false);const [auditBusy,setAuditBusy]=useState(false);
 const load=useCallback(async()=>{setMessage("");const {data:{user}}=await db.auth.getUser();if(!user){setAllowed(false);return}const {data:root,error:rootError}=await db.rpc("is_root_admin");if(rootError||root!==true){setAllowed(false);return}setAllowed(true);const {data,error}=await db.rpc("root_list_competition_operations");if(error){setMessage(error.message);return}setRows((data||[]) as Item[])},[db]);
 useEffect(()=>{void load()},[load]);
 async function hide(item:Item){if(!window.confirm("Hide this competition from all player-facing website pages? Match status, scores, history and all database records will remain unchanged."))return;setBusy(item.id);const {error}=await db.rpc("root_hide_competition_announcement",{p_competition_id:item.id,p_competition_type:item.competition_type,p_reason:"Hidden by Root Admin"});setBusy(null);if(error){setMessage(error.message);return}setMessage("Competition hidden from the website. All competition records were preserved.");await load()}
 async function restore(item:Item){setBusy(item.id);const {error}=await db.rpc("root_restore_competition_announcement",{p_competition_id:item.id,p_competition_type:item.competition_type});setBusy(null);if(error){setMessage(error.message);return}setMessage("Competition visibility restored.");await load()}
 async function toggleRoster(item:Item){if(expanded===item.id){setExpanded(null);return}setExpanded(item.id);if(details[item.id])return;setDetailBusy(item.id);const {data,error}=await db.rpc("root_get_intercommunity_roster_details",{p_competition_id:item.id});setDetailBusy(null);if(error){setMessage(error.message);return}setDetails(current=>({...current,[item.id]:data as RosterDetail}))}
 async function decideReplacement(item:Item,request:RosterDetail["replacement_requests"][number],accept:boolean){
  const label=accept?"accept and open an optional replacement window for the opposing community":"decline the optional replacement window and preserve its submitted lineup";
  if(!window.confirm(`Root Admin: ${label}?`))return;
  const key=item.id+request.affected_community_id;
  setBusy(key);
  const {error}=await db.rpc("root_respond_intercommunity_replacement_request",{p_competition_id:item.id,p_affected_community_id:request.affected_community_id,p_accept:accept});
  setBusy(null);
  if(error){setMessage(error.message);return}
  setMessage(accept?"Optional replacement window opened for the responding community.":"Optional replacement window declined; the responding community's lineup remains unchanged.");
  setDetailBusy(item.id);
  const {data,error:detailError}=await db.rpc("root_get_intercommunity_roster_details",{p_competition_id:item.id});
  setDetailBusy(null);
  if(detailError){setMessage(detailError.message);return}
  setDetails(current=>({...current,[item.id]:data as RosterDetail}));
 }
 async function markUnavailable(item:Item,team:RosterDetail["communities"][number],member:RosterDetail["communities"][number]["members"][number]){
  if(!window.confirm(`Mark ${member.display_name} unavailable and reopen only ${team.community_name}'s roster? The opposing community's lineup and confirmations will be preserved.`))return;
  const reason=window.prompt("Optional reason for the audit record:")||"";
  setBusy(member.user_id);
  const {error}=await db.rpc("root_mark_intercommunity_participant_unavailable",{p_competition_id:item.id,p_user_id:member.user_id,p_reason:reason.trim()||null});
  setBusy(null);
  if(error){setMessage(error.message);return}
  setMessage(`${member.display_name} marked unavailable. The affected roster was reopened and the opposing community was notified.`);
  setDetails(current=>{const next={...current};delete next[item.id];return next});
  setExpanded(item.id);
  setDetailBusy(item.id);
  const {data,error:detailError}=await db.rpc("root_get_intercommunity_roster_details",{p_competition_id:item.id});
  setDetailBusy(null);
  if(detailError){setMessage(detailError.message);return}
  setDetails(current=>({...current,[item.id]:data as RosterDetail}));
  await load();
 }

 async function selectReplacement(item:Item,team:RosterDetail["communities"][number],candidate:RosterDetail["communities"][number]["eligible_candidates"][number]){
  if(!window.confirm(`Select ${candidate.display_name} as a replacement for ${team.community_name}? The new participant will need to confirm.`))return;
  const key=item.id+candidate.user_id;setBusy(key);
  const {error}=await db.rpc("root_select_intercommunity_replacement",{p_competition_id:item.id,p_community_id:team.community_id,p_user_id:candidate.user_id});
  setBusy(null);if(error){setMessage(error.message);return}
  setMessage(`${candidate.display_name} selected. Their participation confirmation is pending.`);
  const {data,error:detailError}=await db.rpc("root_get_intercommunity_roster_details",{p_competition_id:item.id});
  if(detailError){setMessage(detailError.message);return}
  setDetails(current=>({...current,[item.id]:data as RosterDetail}));
 }
 async function submitRoster(item:Item,team:RosterDetail["communities"][number]){
  if(!window.confirm(`Submit ${team.community_name}'s current roster? The roster must match the agreed team size.`))return;
  const key=item.id+team.community_id;setBusy(key);
  const {error}=await db.rpc("root_submit_intercommunity_roster",{p_competition_id:item.id,p_community_id:team.community_id});
  setBusy(null);if(error){setMessage(error.message);return}
  setMessage(`${team.community_name}'s roster was submitted. Existing participant confirmations are preserved.`);
  const {data,error:detailError}=await db.rpc("root_get_intercommunity_roster_details",{p_competition_id:item.id});
  if(detailError){setMessage(detailError.message);return}
  setDetails(current=>({...current,[item.id]:data as RosterDetail}));
  await load();
 }

 async function loadAudit(){
  setAuditBusy(true);
  const {data,error}=await db.rpc("root_list_competition_operations_audit",{p_limit:100,p_competition_id:null});
  setAuditBusy(false);
  if(error){setMessage(error.message);return}
  setAuditRows((data||[]) as AuditRow[]);
 }
 async function toggleAudit(){
  if(auditOpen){setAuditOpen(false);return}
  setAuditOpen(true);await loadAudit();
 }
 if(allowed===null)return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Checking protected administration access…</div></section></main>;
 if(!allowed)return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><h1>Access restricted</h1><p>Root Admin access is required.</p><Link href="/admin">Return to dashboard</Link></div></section></main>;
 const visible=rows.filter(r=>(filter==="all"||r.competition_type===filter)&&(visibilityFilter==="all"||(visibilityFilter==="hidden"?r.hidden_announcement:!r.hidden_announcement)));
 return <main className="admin-statistics-page"><section className="admin-statistics-shell">
 <header className="admin-statistics-hero"><div className="admin-eyebrow">ROOT ADMIN · OPERATIONS</div><h1><Swords size={28} style={{verticalAlign:"middle",marginRight:10}}/>Competition Operations</h1><p>Manage website-wide competition visibility while preserving match records, scores and history.</p></header>
 <div className="admin-statistics-notice"><ShieldCheck size={18}/><span>Protected controls. Administrative actions are recorded in an access-restricted audit log. Hiding a competition removes it from player-facing pages and direct routes. It never deletes records, changes match status or erases scores, questions or history.</span></div>
 <div style={{display:"flex",justifyContent:"flex-end",marginTop:"1rem"}}><button className="button secondary" onClick={()=>void toggleAudit()}><ShieldCheck size={15}/>{auditOpen?"Close operations audit":"View operations audit"}</button></div>
 {auditOpen&&<section className="admin-overview-card" style={{margin:"1rem 0",padding:"1rem"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:".7rem",flexWrap:"wrap"}}><div><strong>Competition Operations Audit</strong><p><small>Latest 100 recorded Root Admin actions. Only Root Admins can retrieve this history.</small></p></div><button className="button secondary" disabled={auditBusy} onClick={()=>void loadAudit()}><RefreshCw size={14}/> Refresh audit</button></div>
 {auditBusy?<p><small>Loading audit history…</small></p>:auditRows.length===0?<p><small>No administrative actions have been recorded yet.</small></p>:<div style={{display:"grid",gap:".65rem",marginTop:".8rem"}}>{auditRows.map(entry=><article key={entry.audit_id} style={{padding:".75rem",border:"1px solid rgba(130,160,190,.2)",borderRadius:10,background:"rgba(5,15,30,.28)"}}><div style={{display:"flex",justifyContent:"space-between",gap:".6rem",flexWrap:"wrap"}}><strong style={{fontSize:".86rem"}}>{entry.action_type.replaceAll("_"," ").toUpperCase()}</strong><small>{date(entry.created_at)}</small></div><p style={{fontSize:".82rem",margin:".35rem 0"}}>{entry.competition_title||"Competition"}{entry.community_name?" · "+entry.community_name:""}{entry.affected_user_name?" · Participant: "+entry.affected_user_name:""}</p><small>Performed by {entry.actor_display_name}</small>{Object.keys(entry.details||{}).length>0&&<details style={{marginTop:".4rem"}}><summary style={{fontSize:".78rem",cursor:"pointer"}}>Action details</summary><pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontSize:".72rem",color:"#a9bfd5",marginTop:".4rem"}}>{JSON.stringify(entry.details,null,2)}</pre></details>}</article>)}</div>}</section>}
 {message&&<div className="admin-overview-card" role="status" style={{margin:"1rem 0"}}>{message}</div>}
 <div style={{display:"flex",gap:".7rem",flexWrap:"wrap",alignItems:"center",margin:"1.2rem 0"}}>{[["all","All types"],["individual","Individual"],["inter-community","Inter-community"],["community","Community events"]].map(([v,l])=><button key={v} className={filter===v?"button primary":"button secondary"} onClick={()=>setFilter(v)}>{l}</button>)}<button className={visibilityFilter==="visible"?"button primary":"button secondary"} onClick={()=>setVisibilityFilter("visible")}>Visible</button><button className={visibilityFilter==="hidden"?"button primary":"button secondary"} onClick={()=>setVisibilityFilter("hidden")}>Hidden</button><button className={visibilityFilter==="all"?"button primary":"button secondary"} onClick={()=>setVisibilityFilter("all")}>All visibility</button><button className="button secondary" onClick={()=>void load()}><RefreshCw size={15}/> Refresh</button></div>
 <div className="admin-overview-grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))"}}>{visible.map(item=><article className="admin-overview-card" key={item.competition_type+item.id} style={{display:"grid",gap:".55rem"}}>
 <div style={{display:"flex",justifyContent:"space-between",gap:".5rem",alignItems:"center"}}><small>{item.competition_type.replaceAll("-"," ").toUpperCase()}</small>{item.hidden_announcement&&<span style={{color:"#f0bd69",fontSize:".72rem",fontWeight:800}}>HIDDEN FROM WEBSITE</span>}</div>
 <strong>{item.title}</strong><small>{item.community_a||"Player 1"}{item.community_b?" vs "+item.community_b:""}</small><small>Status: {item.status} · {item.workflow_status}</small><small>Start: {date(item.starts_at)}</small><small>End: {date(item.ends_at)}</small>
 {item.hidden_announcement?<button className="button secondary" disabled={busy===item.id} onClick={()=>void restore(item)}><Eye size={15}/> Restore visibility</button>:<button className="button secondary" disabled={busy===item.id} onClick={()=>void hide(item)}><EyeOff size={15}/> Hide from website</button>}
 {item.competition_type==="inter-community"&&<button className="button secondary" onClick={()=>void toggleRoster(item)}>{expanded===item.id?"Close roster details":"View roster & participants"}</button>}
 {expanded===item.id&&item.competition_type==="inter-community"&&<div style={{gridColumn:"1/-1",padding:"1rem",border:"1px solid rgba(93,170,230,.25)",borderRadius:12,background:"rgba(5,15,30,.35)"}}>
 {detailBusy===item.id?<small>Loading roster details…</small>:details[item.id]?<>
 <strong>Roster and participant overview</strong><p><small>Protected Root Admin controls. Actions are audited; unchanged participant confirmations are preserved.</small></p>
 {details[item.id].match?.status&&<p><small>Match status: {details[item.id].match?.status}</small></p>}
 {details[item.id].communities.map(team=><section key={team.community_id} style={{marginTop:".8rem",paddingTop:".7rem",borderTop:"1px solid rgba(130,160,190,.2)"}}>
 <strong>{team.community_name}</strong><p><small>Roster: {team.roster_status} · {team.members.length} selected · {team.eligible_candidates.length} eligible alternatives</small></p>
 {team.roster_status==="draft"&&<button className="button primary" style={{fontSize:".75rem",padding:".4rem .65rem",margin:".35rem 0"}} disabled={busy===item.id+team.community_id||Boolean(details[item.id]?.match)} onClick={()=>void submitRoster(item,team)}>{busy===item.id+team.community_id?"Submitting…":"Submit this roster"}</button>}{team.members.map(member=><div key={member.user_id} style={{display:"flex",justifyContent:"space-between",gap:".5rem",alignItems:"center",padding:".35rem 0",fontSize:".82rem"}}><span>{member.display_name}<br/><small>Confirmation: {member.confirmation_status||"pending"}</small></span>{member.confirmation_status!=="unavailable"&&<button className="button secondary" style={{fontSize:".72rem",padding:".35rem .55rem"}} disabled={busy===member.user_id||Boolean(details[item.id]?.match)} onClick={()=>void markUnavailable(item,team,member)}>{busy===member.user_id?"Saving…":"Mark unavailable"}</button>}</div>)}
 {team.eligible_candidates.length>0&&<details><summary>Eligible replacement candidates</summary>{team.eligible_candidates.map(candidate=><div key={candidate.user_id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:".5rem",padding:".35rem 0"}}><span style={{fontSize:".82rem"}}>{candidate.display_name}{candidate.username?" · @"+candidate.username:""}</span><button className="button secondary" style={{fontSize:".7rem",padding:".3rem .5rem"}} disabled={busy===item.id+candidate.user_id||team.roster_status!=="draft"||Boolean(details[item.id]?.match)} onClick={()=>void selectReplacement(item,team,candidate)}>{busy===item.id+candidate.user_id?"Selecting…":"Select replacement"}</button></div>)}</details>}
 </section>)}
 {details[item.id].replacement_requests.length>0&&<section><strong>Replacement requests</strong>{details[item.id].replacement_requests.map((request,index)=><div key={request.affected_community_id+index} style={{padding:".55rem 0",borderTop:"1px solid rgba(130,160,190,.2)"}}><p style={{fontSize:".82rem"}}>Affected community: {details[item.id].communities.find(team=>team.community_id===request.affected_community_id)?.community_name||"Community"} · Decision: {request.decision_status} · {date(request.requested_at)}</p>{request.decision_status==="pending"&&!details[item.id].match&&<div style={{display:"flex",gap:".5rem",flexWrap:"wrap"}}><button className="button primary" disabled={busy===item.id+request.affected_community_id} onClick={()=>void decideReplacement(item,request,true)}>Yes · Open optional replacement</button><button className="button secondary" disabled={busy===item.id+request.affected_community_id} onClick={()=>void decideReplacement(item,request,false)}>No · Preserve lineup</button></div>}</div>)}</section>}
 </>:<small>No roster details returned.</small>}</div>}
 </article>)}</div>
 {!visible.length&&<div className="admin-overview-card">No competition records in this category.</div>}
 <footer className="admin-statistics-footer"><Link href="/admin">Back to Root Admin Dashboard</Link></footer>
 </section></main>
}