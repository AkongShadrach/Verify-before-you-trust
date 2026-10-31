"use client";
import {useCallback,useEffect,useMemo,useState} from "react";
import {useParams} from "next/navigation";
import Link from "next/link";
import {createClient} from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

type Interest={community_id:string;user_id:string;display_name:string;username:string|null;lifetime_xp:number;game_level:number};
type Rep={user_id:string;display_name:string;confirmation_status:string;is_ready:boolean};
type Team={community_id:string;name:string;participant_count:number;ready_count:number;ready_required:number;roster_status:string;members:Rep[]};
type Room={competition:{id:string;title:string;description:string|null;starts_at:string;ends_at:string;status:string;workflow_status:string};teams:Team[];my_community_id:string;my_confirmation_status:string;agreed_team_size:number|null};
type Roster={teams:Array<{community_id:string;roster_status:string;representatives:Rep[]}>};
type Proposal={proposal_id:string;team_size:number};

export default function InterCommunityPreparationRoom(){
 const {competitionId:id}=useParams<{competitionId:string}>(),db=useMemo(()=>createClient(),[]);
 const [room,setRoom]=useState<Room|null>(null),[roster,setRoster]=useState<Roster|null>(null),[interested,setInterested]=useState<Interest[]>([]);
 const [admin,setAdmin]=useState(false),[proposal,setProposal]=useState<Proposal|null>(null),[size,setSize]=useState("5");
 const [error,setError]=useState(""),[notice,setNotice]=useState(""),[busy,setBusy]=useState(false),[now,setNow]=useState(Date.now());
 const load=useCallback(async()=>{
  const {data,error:e}=await db.rpc("get_intercommunity_preparation_room",{p_competition_id:id});if(e){setError(e.message);return}
  const r=data as Room;setRoom(r);setError("");const {data:a}=await db.auth.getUser();const uid=a.user?.id;if(!uid)return;
  const {data:m}=await db.from("competition_community_members").select("role").eq("community_id",r.my_community_id).eq("user_id",uid).maybeSingle();
  const isAdmin=m?.role==="owner"||m?.role==="admin";setAdmin(Boolean(isAdmin));
  if(isAdmin){
   const [i,rs,n]=await Promise.all([db.rpc("get_intercommunity_interested_members",{p_competition_id:id}),db.rpc("get_intercommunity_roster",{p_competition_id:id}),db.from("user_notifications").select("data").eq("user_id",uid).eq("type","intercommunity_team_size_proposed").order("created_at",{ascending:false}).limit(30)]);
   if(!i.error)setInterested((i.data||[]) as Interest[]);if(!rs.error)setRoster(rs.data as Roster);
   const p=(n.data||[]).map((x:any)=>x.data).find((x:any)=>x?.competition_id===id&&typeof x.proposal_id==="string");
   setProposal(p?{proposal_id:String(p.proposal_id),team_size:Number(p.team_size)}:null);
  }else{setInterested([]);setRoster(null);setProposal(null)}
 },[db,id]);
 useEffect(()=>{void load();const t=window.setInterval(()=>setNow(Date.now()),1000),r=window.setInterval(()=>void load(),15000);return()=>{window.clearInterval(t);window.clearInterval(r)}},[load]);
 async function action(fn:()=>PromiseLike<{error:{message:string}|null}>,msg:string){setBusy(true);setError("");setNotice("");const x=await fn();if(x.error)setError(x.error.message);else{setNotice(msg);await load()}setBusy(false)}
 async function propose(){const n=Number(size);if(!Number.isInteger(n)||n<1||n>10){setError("Team size must be between 1 and 10.");return}setBusy(true);const {error:e}=await db.rpc("propose_intercommunity_team_size",{p_competition_id:id,p_team_size:n});if(e)setError(e.message);else setNotice("Proposal sent to the opposing community admins.");await load();setBusy(false)}
 async function respond(accept:boolean){if(!proposal)return;await action(()=>db.rpc("respond_intercommunity_team_size",{p_proposal_id:proposal.proposal_id,p_accept:accept}),accept?"Team size agreed.":"Proposal declined.");if(!accept)setProposal(null)}
 async function initialize(){setBusy(true);setError("");const {data:matchId,error:e}=await db.rpc("initialize_intercommunity_match",{p_competition_id:id});if(e||!matchId){setError(e?.message||"Could not initialize match.");setBusy(false);return}const {error:q}=await db.rpc("generate_intercommunity_match_questions",{p_match_id:matchId});if(q){setError("Match initialized, but question generation failed: "+q.message);setBusy(false);return}const {error:s}=await db.rpc("start_intercommunity_match",{p_match_id:matchId});if(s){setError(s.message);setNotice("Match and questions created. Start it when the scheduled time is reached.");setBusy(false);return}window.location.href="/competition/matches/"+matchId}
 const mine=room?.teams.find(t=>t.community_id===room.my_community_id),other=room?.teams.find(t=>t.community_id!==room.my_community_id),myRoster=roster?.teams.find(t=>t.community_id===room?.my_community_id);
 const selected=new Set(myRoster?.representatives.map(x=>x.user_id)||[]),workflow=room?.competition.workflow_status,start=room?new Date(room.competition.starts_at).getTime():0,remaining=Math.max(0,start-now),before=Boolean(room&&start>now);
 const countdown=Math.floor(remaining/86400000)+"d "+Math.floor(remaining%86400000/3600000)+"h "+Math.floor(remaining%3600000/60000)+"m "+Math.floor(remaining%60000/1000)+"s";
 const canPropose=admin&&!room?.agreed_team_size&&before&&["interest_open","team_size_negotiation"].includes(workflow||"");
 const canSelect=admin&&Boolean(room?.agreed_team_size)&&["team_size_agreed","roster_selection"].includes(workflow||"")&&!["submitted","locked"].includes(myRoster?.roster_status||"");
 return <main className="preparation-room-page" style={{minHeight:"100vh",background:"radial-gradient(ellipse at top,#0c3445,#04131d 75%)",color:"#eef8fc",padding:"1rem 1rem 4rem"}}><SecurityCommandNav active="competition"/><SecurityHubAccountBar variant="intercommunity"/><div style={{maxWidth:1000,margin:"0 auto",display:"grid",gap:"1rem"}}>
 <Link href="/competition/communities/intercommunity" style={{color:"#9bdff1"}}>← Back to inter-community competitions</Link>
 {!room&&!error&&<p>Loading preparation room…</p>}{error&&<p role="alert" style={{background:"#51252b",padding:"1rem",borderRadius:12}}>{error}</p>}{notice&&<p role="status" style={{background:"#123e35",padding:"1rem",borderRadius:12}}>{notice}</p>}
 {room&&<>
 <header className="room-hero" style={{textAlign:"center",background:"#082535",border:"1px solid #235064",borderRadius:20,padding:"2rem"}}><span style={{color:"#67d8f2",fontWeight:900}}>INTER-COMMUNITY COMPETITION</span><h1>{room.competition.title}</h1><p>{room.competition.description||"Prepare your community representatives."}</p><strong>{workflow?.replaceAll("_"," ").toUpperCase()}</strong><div style={{fontSize:"2.5rem",fontWeight:900,color:"#ffdc79",margin:"1rem"}}>{before?countdown:"Scheduled start time reached"}</div><p>{new Date(room.competition.starts_at).toLocaleString()} – {new Date(room.competition.ends_at).toLocaleString()}</p></header>
 {room.my_confirmation_status==="pending"&&<section className="room-panel"><h2>You have been selected!</h2><p>Confirm whether you can represent your community.</p><button disabled={busy} onClick={()=>void action(()=>db.rpc("respond_intercommunity_player_confirmation",{p_competition_id:id,p_confirmed:true}),"Participation confirmed.")}>Confirm Participation</button> <button disabled={busy} onClick={()=>void action(()=>db.rpc("respond_intercommunity_player_confirmation",{p_competition_id:id,p_confirmed:false}),"You have marked yourself unavailable.")}>I am Unavailable</button></section>}
 {room.my_confirmation_status==="confirmed"&&<section className="room-panel"><h2>Participation confirmed</h2><p>Your place on the roster is confirmed.</p></section>}
 {room.my_confirmation_status==="unavailable"&&<section className="room-panel"><h2>Marked unavailable</h2><p>Your community admins have been notified.</p></section>}
 {!admin&&room.my_confirmation_status==="not_selected"&&<section className="room-panel"><h2>Join your community’s selection pool</h2><p>Express interest. This does not automatically select you.</p><button disabled={busy||!before} onClick={()=>void action(()=>db.rpc("register_intercommunity_interest",{p_competition_id:id}),"Your interest has been recorded.")} className="preparation-action-button">I’m Interested</button> <button disabled={busy} onClick={()=>void action(()=>db.rpc("withdraw_intercommunity_interest",{p_competition_id:id}),"Your interest has been withdrawn.")} className="preparation-action-button">Withdraw Interest</button></section>}
 {admin&&<section className="room-panel"><h2>Community admin workspace</h2><p>Agree on team size, select interested members, submit your roster and approve the final lineup.</p>
 {canPropose&&<div className="sub"><h3>Agree on team size</h3><p>Both communities must agree to the same number of representatives.</p><label>Representatives per community </label><select value={size} onChange={e=>setSize(e.target.value)}>{Array.from({length:10},(_,i)=>i+1).map(n=><option key={n}>{n}</option>)}</select> <button disabled={busy} onClick={()=>void propose()}>Send proposal</button></div>}
 {proposal&&!room.agreed_team_size&&<div className="sub"><h3>Team-size proposal received</h3><p>Opposing community proposed {proposal.team_size} representatives.</p><button disabled={busy} onClick={()=>void respond(true)}>Accept</button> <button disabled={busy} onClick={()=>void respond(false)}>Decline</button></div>}
 {room.agreed_team_size&&<div className="sub"><h3>Agreed team size: {room.agreed_team_size}</h3>
 {canSelect&&<><h4>Interested members from your community</h4>{interested.filter(x=>x.community_id===room.my_community_id).map(x=><div className="member" key={x.user_id}><span><b>{x.display_name}</b><small>Level {x.game_level} · {x.lifetime_xp.toLocaleString()} XP</small></span>{selected.has(x.user_id)?<b>Selected</b>:<button disabled={busy||(myRoster?.representatives.length||0)>=room.agreed_team_size!} onClick={()=>void action(()=>db.rpc("select_intercommunity_representative",{p_competition_id:id,p_user_id:x.user_id}),"Representative added.")}>Select</button>}</div>)}{interested.filter(x=>x.community_id===room.my_community_id).length===0&&<p>No interested members yet.</p>}</>}
 <h4>Your roster</h4>{(myRoster?.representatives||[]).map(x=><div className="member" key={x.user_id}><b>{x.display_name}</b>{myRoster?.roster_status==="draft"?<button disabled={busy} onClick={()=>void action(()=>db.rpc("remove_intercommunity_representative",{p_competition_id:id,p_user_id:x.user_id}),"Representative removed.")}>Remove</button>:<span>{x.confirmation_status}</span>}</div>)}
 <p>{myRoster?.representatives.length||0} / {room.agreed_team_size} selected</p>{canSelect&&<button disabled={busy||(myRoster?.representatives.length||0)!==room.agreed_team_size} onClick={()=>void action(()=>db.rpc("submit_intercommunity_roster",{p_competition_id:id}),"Roster submitted. Selected members will be asked to confirm.")}>Submit roster</button>}
 {myRoster?.roster_status==="submitted"&&<p>Roster submitted. Waiting for selected members to confirm.</p>}{myRoster?.roster_status==="locked"&&<p>Final lineup locked.</p>}</div>}
 {workflow==="player_confirmation"&&myRoster?.roster_status==="submitted"&&<div className="sub"><h3>Approve final lineup</h3><p>Every selected representative must confirm first.</p>{myRoster.representatives.map(x=><div className="member" key={x.user_id}><b>{x.display_name}</b><span>{x.confirmation_status}</span></div>)}<button disabled={busy||myRoster.representatives.length!==room.agreed_team_size||myRoster.representatives.some(x=>x.confirmation_status!=="confirmed")} onClick={()=>void action(()=>db.rpc("approve_intercommunity_final_lineup",{p_competition_id:id}),"Your lineup approval has been recorded. Both communities must approve.")}>Approve final lineup</button></div>}
 {workflow==="scheduled"&&before&&<div className="sub"><h3>Lineups locked</h3><p>Both communities approved their lineups. The match can be initialized at the scheduled time.</p></div>}
 {workflow==="scheduled"&&!before&&<div className="sub"><h3>Ready to start</h3><p>The scheduled start time has arrived.</p><button disabled={busy} onClick={()=>void initialize()}>Initialize and start match</button></div>}
 </section>}
 <div className="teams">{[mine,other].map((t,i)=>t&&<section className="room-panel" key={t.community_id}><h2>{i===0?"Your community":"Opposing community"}</h2><h3>{t.name}</h3><p>{t.participant_count} selected · {t.ready_count} confirmed · team size {t.ready_required||room.agreed_team_size||"—"}</p>{t.members.map(m=><div className="member" key={m.user_id}><span>{m.display_name}</span><b>{m.confirmation_status}</b></div>)}{!t.members.length&&<p>Representatives have not been selected yet.</p>}</section>)}</div>
 </>}
 </div><style jsx global>{`
.preparation-room-page .room-hero,.preparation-room-page .room-panel{background:rgba(6,29,43,.82)!important;border:1px solid rgba(106,190,219,.22)!important;border-radius:1.25rem!important;padding:clamp(1rem,4vw,2rem)!important;color:#edf7fb!important;box-shadow:0 8px 24px rgba(0,0,0,.14)!important}
.preparation-room-page .room-hero{text-align:center}
.preparation-room-page .room-hero h1{color:#f5fbff!important;font-size:clamp(1.8rem,6vw,2.8rem)!important;line-height:1.12!important;margin:.7rem 0!important;font-weight:800!important}
.preparation-room-page .room-hero>span{color:#69d8f5!important;font-size:.75rem!important;font-weight:900!important;letter-spacing:.12em!important}
.preparation-room-page .room-hero p{color:#bdd3dd!important;line-height:1.65!important}
.preparation-room-page .room-hero strong{display:inline-block;background:#173746!important;color:#9bf1ce!important;padding:.4rem .8rem!important;border-radius:2rem!important;font-size:.85rem!important}
.preparation-room-page .room-hero div{color:#ffdc79!important}
.preparation-room-page .room-panel h2,.preparation-room-page .room-panel h3,.preparation-room-page .room-panel h4{color:#f2f9fc!important;margin:.4rem 0 1rem!important;line-height:1.3!important}
.preparation-room-page .room-panel p{color:#bdd3dd!important;line-height:1.65!important}
.preparation-room-page .room-panel .sub{background:#0a2534!important;border:1px solid rgba(127,199,222,.24)!important;border-radius:.9rem!important;padding:1rem!important;margin-top:1rem!important}
.preparation-room-page .teams{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))!important;gap:1rem!important}
.preparation-room-page .teams>.room-panel{background:rgba(6,29,43,.82)!important;border:1px solid rgba(106,190,219,.22)!important;border-radius:1.25rem!important;padding:1.25rem!important}
.preparation-room-page .member{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.7rem 0;border-top:1px solid rgba(106,190,219,.2)!important;color:#e8f4f8!important}
.preparation-room-page .member b,.preparation-room-page .member span{color:#e8f4f8!important}
.preparation-room-page .member small{display:block;color:#b3cbd6!important}
.preparation-room-page .room-panel button{display:inline-flex;justify-content:center;align-items:center;max-width:100%;margin:.25rem .35rem .25rem 0;padding:.8rem 1rem!important;background:#54d5f0!important;color:#062333!important;border:1px solid #2c647a!important;border-radius:.7rem!important;font:inherit;font-weight:900!important;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 5px 14px rgba(0,0,0,.16)!important}
.preparation-room-page .room-panel button:hover{background:#19536a!important;color:#eafaff!important;border-color:#55cce8!important}
.preparation-room-page .room-panel button:disabled{opacity:.55;cursor:not-allowed}
.preparation-room-page .room-panel select{background:#0a2534!important;color:#f5fbff!important;border:1px solid rgba(127,199,222,.28)!important;border-radius:.7rem!important;padding:.7rem!important;max-width:100%}
.preparation-room-page .preparation-action-link{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;margin-top:1rem;padding:1rem 1.4rem;min-height:3.5rem;border:1px solid #2c647a;border-radius:1rem;background:linear-gradient(145deg,#123e52,#0d3042);color:#8fe4f8;text-decoration:none;font-size:1rem;font-weight:900;line-height:1.35;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 5px 14px rgba(0,0,0,.16);transition:background .2s ease,border-color .2s ease,transform .2s ease}
.preparation-room-page .preparation-action-link:hover,.preparation-room-page .preparation-action-link:focus-visible{background:linear-gradient(145deg,#19536a,#123d52);border-color:#55cce8;color:#c5f5ff;outline:2px solid rgba(85,204,232,.28);outline-offset:2px}
@media(max-width:520px){.preparation-room-page .teams{grid-template-columns:1fr!important}}
`}</style>
 </main>
}
