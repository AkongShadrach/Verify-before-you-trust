"use client";
import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import {useParams} from "next/navigation";
import Link from "next/link";
import {createClient} from "@/lib/browser-client";

type Interest={community_id:string;user_id:string;display_name:string;username:string|null;lifetime_xp:number;game_level:number};
type Rep={user_id:string;display_name:string;confirmation_status:string;is_ready:boolean};
type Team={community_id:string;name:string;participant_count:number;ready_count:number;ready_required:number;roster_status:string;members:Rep[]};
type Room={competition:{id:string;title:string;description:string|null;starts_at:string;ends_at:string;status:string;workflow_status:string};teams:Team[];my_community_id:string;my_confirmation_status:string;agreed_team_size:number|null};
type Roster={teams:Array<{community_id:string;roster_status:string;representatives:Rep[]}>};
type Proposal={proposal_id:string;team_size:number};
type ReplacementRequest={affected_community_id:string;responding_community_id:string;unavailable_user_id:string;decision_status:string;requested_at:string};

export default function InterCommunityPreparationRoom(){
 const {competitionId:id}=useParams<{competitionId:string}>(),db=useMemo(()=>createClient(),[]);
 const [room,setRoom]=useState<Room|null>(null),[roster,setRoster]=useState<Roster|null>(null),[interested,setInterested]=useState<Interest[]>([]);
 const [admin,setAdmin]=useState(false),[replacementRequests,setReplacementRequests]=useState<ReplacementRequest[]>([]),[proposal,setProposal]=useState<Proposal|null>(null),[size,setSize]=useState("5"),[interestError,setInterestError]=useState(""),[rosterError,setRosterError]=useState(""),[interestState,setInterestState]=useState<"unknown"|"interested"|"withdrawn">("unknown");
 const [error,setError]=useState(""),[notice,setNotice]=useState(""),[busy,setBusy]=useState(false),[now,setNow]=useState(Date.now()),[roomLoading,setRoomLoading]=useState(true);
 const loadingRef=useRef(false),hasLoadedRef=useRef(false);
 const noticeRef=useRef<HTMLParagraphElement|null>(null);
 const scrollToNotice=()=>{requestAnimationFrame(()=>requestAnimationFrame(()=>noticeRef.current?.scrollIntoView({behavior:"smooth",block:"center"})))};
 const load=useCallback(async()=>{
  if(loadingRef.current)return;
  loadingRef.current=true;
  if(!hasLoadedRef.current)setRoomLoading(true);
  try{
   const {data:existingMatch,error:matchRouteError}=await db.rpc("get_intercommunity_match_route",{p_competition_id:id});
   if(matchRouteError)throw matchRouteError;
   const activeMatch=Array.isArray(existingMatch)?existingMatch[0]:null;
   if(activeMatch?.match_id&&["starting","live","round_break","completed"].includes(activeMatch.match_status)){
    window.location.replace("/cybakong/competition/intercommunity/match/"+activeMatch.match_id);
    return;
   }
   const {data,error:e}=await db.rpc("get_intercommunity_preparation_room",{p_competition_id:id});
   if(e)throw e;
   if(!data||typeof data!=="object"||!(data as Room).competition||!Array.isArray((data as Room).teams)){
    throw new Error("The preparation room returned incomplete data. Please try again.");
   }
   const roomData=data as Room;setRoom(roomData);setError("");
   const {data:a,error:authError}=await db.auth.getUser();
   if(authError)throw authError;
   const uid=a.user?.id;if(!uid)throw new Error("Your CybaKong session has expired. Sign in again to enter this room.");
   const {data:myInterest,error:myInterestErr}=await db.rpc("get_my_intercommunity_interest_status",{p_competition_id:id});
   if(myInterestErr){setInterestError(myInterestErr.message)}else{setInterestState(myInterest==="interested"?"interested":myInterest==="withdrawn"?"withdrawn":"unknown");}
   const {data:isAdminResult,error:adminCheckError}=await db.rpc("is_intercommunity_competition_admin",{p_competition_id:id});
   if(adminCheckError){setAdmin(false);throw new Error("Could not verify community admin access: "+adminCheckError.message);}
   const isAdmin=Boolean(isAdminResult);setAdmin(isAdmin);
   if(isAdmin){
    const [i,rs,n,repl]=await Promise.all([
     db.rpc("get_intercommunity_interested_members",{p_competition_id:id}),
     db.rpc("get_intercommunity_roster",{p_competition_id:id}),
     db.from("user_notifications").select("data").eq("user_id",uid).eq("type","intercommunity_team_size_proposed").order("created_at",{ascending:false}).limit(30),
     db.rpc("get_intercommunity_replacement_requests",{p_competition_id:id})
    ]);
    if(i.error){setInterested([]);setInterestError(i.error.message)}else{setInterested((i.data||[]) as Interest[]);setInterestError("")}
    if(rs.error){setRoster(null);setRosterError(rs.error.message)}else{setRoster(rs.data as Roster);setRosterError("")}
    if(repl.error){setReplacementRequests([]);setRosterError(repl.error.message)}else{setReplacementRequests((repl.data||[]) as ReplacementRequest[])}
    const p=(n.data||[]).map((x:any)=>x.data).find((x:any)=>x?.competition_id===id&&typeof x.proposal_id==="string");
    setProposal(p?{proposal_id:String(p.proposal_id),team_size:Number(p.team_size)}:null);
   }else{setInterested([]);setInterestError("");setRoster(null);setRosterError("");setProposal(null);setReplacementRequests([])}
  }catch(cause){
   const message=cause instanceof Error?cause.message:"An unexpected error interrupted the preparation room.";
   setError(message||"The preparation room could not be loaded. Please try again.");
  }finally{
   loadingRef.current=false;
   hasLoadedRef.current=true;
   setRoomLoading(false);
  }
 },[db,id]);
 useEffect(()=>{void load();const t=window.setInterval(()=>setNow(Date.now()),1000),r=window.setInterval(()=>void load(),15000);return()=>{window.clearInterval(t);window.clearInterval(r)}},[load]);
 useEffect(()=>{if(typeof window!=="undefined"&&window.location.hash==="#team-size-proposal"&&proposal){requestAnimationFrame(()=>document.getElementById("team-size-proposal")?.scrollIntoView({behavior:"smooth",block:"center"}))}},[proposal]);
 async function action(fn:()=>PromiseLike<{error:{message:string}|null}>,msg:string){setBusy(true);setError("");setNotice("");const x=await fn();if(x.error)setError(x.error.message);else{if(msg==="Your interest has been recorded.")setInterestState("interested");if(msg==="Your interest has been withdrawn.")setInterestState("withdrawn");setNotice(msg);scrollToNotice();await load()}setBusy(false)}
 async function propose(){const n=Number(size);if(!Number.isInteger(n)||n<1||n>10){setError("Team size must be between 1 and 10.");return}setBusy(true);const {error:e}=await db.rpc("propose_intercommunity_team_size",{p_competition_id:id,p_team_size:n});if(e)setError(e.message);else{setNotice("Proposal sent to the opposing community admins.");scrollToNotice()}await load();setBusy(false)}
 async function respond(accept:boolean){if(!proposal)return;await action(()=>db.rpc("respond_intercommunity_team_size",{p_proposal_id:proposal.proposal_id,p_accept:accept}),accept?"Team size agreed.":"Proposal declined.");if(!accept)setProposal(null)}
 async function respondReplacement(affectedCommunityId:string,accept:boolean){await action(()=>db.rpc("respond_intercommunity_replacement_request",{p_competition_id:id,p_affected_community_id:affectedCommunityId,p_accept:accept}),accept?"Replacement window opened for your community.":"Your original lineup remains unchanged.");}
 async function cancelReplacement(){await action(()=>db.rpc("cancel_intercommunity_replacement",{p_competition_id:id}),"Replacement window cancelled. Your original submitted lineup is restored.");}
 async function initialize(){setBusy(true);setError("");const {data:matchId,error:e}=await db.rpc("initialize_intercommunity_match",{p_competition_id:id});if(e||!matchId){setError(e?.message||"Could not initialize match.");setBusy(false);return}const {error:q}=await db.rpc("generate_intercommunity_match_questions",{p_match_id:matchId});if(q){setError("Match initialized, but question generation failed: "+q.message);setBusy(false);return}const {error:s}=await db.rpc("start_intercommunity_match",{p_match_id:matchId});if(s){setError(s.message);setNotice("Match and questions created. Start it when the scheduled time is reached.");scrollToNotice();setBusy(false);return}window.location.href="/cybakong/competition/intercommunity/match/"+matchId}
 const mine=room?.teams.find(t=>t.community_id===room.my_community_id),other=room?.teams.find(t=>t.community_id!==room.my_community_id),myRoster=roster?.teams.find(t=>t.community_id===room?.my_community_id);
 const selected=new Set(myRoster?.representatives.map(x=>x.user_id)||[]),workflow=room?.competition.workflow_status,start=room?new Date(room.competition.starts_at).getTime():0,remaining=Math.max(0,start-now),before=Boolean(room&&start>now),rosterWindowOpen=Boolean(room&&start-now>24*60*60*1000);
 const countdown=Math.floor(remaining/86400000)+"d "+Math.floor(remaining%86400000/3600000)+"h "+Math.floor(remaining%3600000/60000)+"m "+Math.floor(remaining%60000/1000)+"s";
 const preparationClosesAt=start-24*60*60*1000,preparationRemaining=Math.max(0,preparationClosesAt-now);
 const formatCountdown=(ms:number)=>Math.floor(ms/86400000)+"d "+Math.floor(ms%86400000/3600000)+"h "+Math.floor(ms%3600000/60000)+"m "+Math.floor(ms%60000/1000)+"s";
 const preparationCountdown=formatCountdown(preparationRemaining),preparationClosed=preparationRemaining<=0;
 const canPropose=admin&&!room?.agreed_team_size&&rosterWindowOpen&&["interest_open","team_size_negotiation"].includes(workflow||"");
 const canSelect=admin&&rosterWindowOpen&&Boolean(room?.agreed_team_size)&&["team_size_agreed","roster_selection","rosters_submitted","player_confirmation"].includes(workflow||"")&&!["submitted","locked"].includes(myRoster?.roster_status||"");
 const canRemove=admin&&rosterWindowOpen&&!["locked"].includes(myRoster?.roster_status||"")&&!["lineup_locked","scheduled","completed","cancelled"].includes(workflow||"");
 return <main className="preparation-room-page" style={{minHeight:"100vh",background:"radial-gradient(ellipse at top,#0c3445,#04131d 75%)",color:"#eef8fc",padding:"1rem 1rem 4rem"}}><header style={{maxWidth:1000,margin:"0 auto 1rem",display:"flex",justifyContent:"space-between",alignItems:"center"}}><Link href="/cybakong/dashboard" style={{color:"#9bdff1",fontWeight:900,textDecoration:"none"}}>CybaKong</Link><span style={{color:"#82b9c8",fontSize:12}}>INTER-COMMUNITY COMPETITION</span></header><div style={{maxWidth:1000,margin:"0 auto",display:"grid",gap:"1rem"}}>
 <Link href="/cybakong/dashboard" style={{color:"#9bdff1"}}>← Back to inter-community competitions</Link>
 {!room&&roomLoading&&!error&&<p role="status">Loading preparation room…</p>}{error&&<div role="alert" style={{background:"#51252b",padding:"1rem",borderRadius:12}}><p>{error}</p><button type="button" onClick={()=>void load()} disabled={roomLoading}>Try again</button></div>}{notice&&<div className="room-notice-slot"><p ref={noticeRef} role="status" aria-live="polite" className="community-alert success room-success-notice">{notice}</p></div>}
 {room&&<>
 <header className="room-hero" style={{position:"relative",textAlign:"center",background:"#082535",border:"1px solid #235064",borderRadius:20,padding:"2rem"}}><span style={{color:"#67d8f2",fontWeight:900}}>INTER-COMMUNITY COMPETITION</span><h1>{room.competition.title}</h1><p>{room.competition.description||"Prepare your community representatives."}</p><strong>{workflow?.replaceAll("_"," ").toUpperCase()}</strong><div style={{fontSize:"2.5rem",fontWeight:900,color:"#ffdc79",margin:"1rem"}}>{before?countdown:"Scheduled start time reached"}</div><p>{new Date(room.competition.starts_at).toLocaleString()} – {new Date(room.competition.ends_at).toLocaleString()}</p>
 <div className="preparation-deadline" role="timer" aria-live="off"><span>REGISTRATION &amp; LINEUP CONFIRMATION CLOSE</span><strong>{preparationClosed?"CLOSED":preparationCountdown}</strong><small>{preparationClosed?"The 24-hour preparation deadline has passed.":"Interest registration, participant selection, replacements, roster submission and player confirmations close 24 hours before the match."}</small><small>Deadline: {new Date(preparationClosesAt).toLocaleString()}</small></div></header>
 {room.my_confirmation_status==="pending"&&<section className="room-panel"><h2>You have been selected!</h2><p>Confirm whether you can represent your community.</p><button disabled={busy} onClick={()=>void action(()=>db.rpc("respond_intercommunity_player_confirmation",{p_competition_id:id,p_confirmed:true}),"Participation confirmed.")}>Confirm Participation</button> <button disabled={busy} onClick={()=>void action(()=>db.rpc("respond_intercommunity_player_confirmation",{p_competition_id:id,p_confirmed:false}),"You have marked yourself unavailable.")}>I am Unavailable</button></section>}
 {room.my_confirmation_status==="confirmed"&&<section className="room-panel"><h2>Participation confirmed</h2><p>Your place on the roster is confirmed.</p></section>}
 {room.my_confirmation_status==="unavailable"&&<section className="room-panel"><h2>Marked unavailable</h2><p>If your availability changes before the final lineups are locked, you can confirm that you are now able to participate. Your community admin can also replace you from the interested-members list.</p><button disabled={busy} onClick={()=>void action(()=>db.rpc("respond_intercommunity_player_confirmation",{p_competition_id:id,p_confirmed:true}),"Your availability has been updated. You are available to represent your community.")}>I’m Available Now</button></section>}
 {!admin&&room.my_confirmation_status==="not_selected"&&<section className="room-panel"><h2>Join your community’s selection pool</h2><p>Expressing interest does not automatically select you. Your community admins will choose representatives from the interested members.</p>{rosterWindowOpen?<><button disabled={busy||interestState==="interested"} onClick={()=>void action(()=>db.rpc("register_intercommunity_interest",{p_competition_id:id}),"Your interest has been recorded.")} className="preparation-action-button">{interestState==="interested"?"Interest Registered":"I’m Interested"}</button>{interestState==="interested"&&<button disabled={busy} onClick={()=>void action(()=>db.rpc("withdraw_intercommunity_interest",{p_competition_id:id}),"Your interest has been withdrawn.")} className="preparation-action-button">Withdraw Interest</button>}</>:<p className="registration-closed" role="status">The preparation window closes 24 hours before the scheduled start. Interest registration and roster changes are now closed.</p>}</section>}
 {admin&&<section className="room-panel"><h2>Community admin workspace</h2><p>Agree on team size, select interested members, submit your roster and approve the final lineup.</p>
 {replacementRequests.filter(q=>q.decision_status==="pending"&&q.responding_community_id===room.my_community_id).map(q=><div className="sub" key={q.affected_community_id}><h3>Opposing community replacement request</h3><p>A selected participant from the opposing community is unavailable. Would your community also like to open its roster for optional replacements?</p><button disabled={busy||!rosterWindowOpen} onClick={()=>void respondReplacement(q.affected_community_id,true)}>Yes — open replacement window</button><button disabled={busy} onClick={()=>void respondReplacement(q.affected_community_id,false)}>No — keep our lineup</button></div>)}
 {replacementRequests.filter(q=>q.decision_status==="accepted"&&q.responding_community_id===room.my_community_id&&myRoster?.roster_status==="draft").map(q=><div className="sub" key={q.affected_community_id}><h3>Your optional replacement window is open</h3><p>Your original confirmations are preserved unless you change the roster. If you have not changed any members, you can cancel and restore the submitted lineup.</p><button disabled={busy} onClick={()=>void cancelReplacement()}>Cancel replacement</button></div>)}
 {canPropose&&<div className="sub"><h3>Agree on team size</h3><p>Both communities must agree to the same number of representatives.</p><label>Representatives per community </label><select value={size} onChange={e=>setSize(e.target.value)}>{Array.from({length:10},(_,i)=>i+1).map(n=><option key={n}>{n}</option>)}</select> <button disabled={busy} onClick={()=>void propose()}>Send proposal</button></div>}
 {proposal&&!room.agreed_team_size&&<div id="team-size-proposal" className="sub"><h3>Team-size proposal received</h3><p>Opposing community proposed {proposal.team_size} representatives.</p><button disabled={busy} onClick={()=>void respond(true)}>Accept</button> <button disabled={busy} onClick={()=>void respond(false)}>Decline</button></div>}
 {admin&&["interest_open","team_size_negotiation","team_size_agreed","roster_selection","player_confirmation","lineup_approval"].includes(workflow||"")&&<div className="sub" id="interested-participants"><h3>Interested participants</h3>{rosterError&&<p role="alert" style={{color:"#ffb7b7"}}>Could not load roster details: {rosterError}</p>}<p>Review the interest list from both communities. Select your representatives below before submitting your roster. Members who are not selected will remain outside your submitted lineup.</p>{interestError&&<p role="alert" style={{color:"#ffb7b7"}}>Could not load interest registrations: {interestError}</p>}<div className="interest-counts"><div><b>{interested.filter(x=>x.community_id===room.my_community_id).length}</b><span>Your community</span></div><div><b>{interested.filter(x=>x.community_id!==room.my_community_id).length}</b><span>Opposing community</span></div></div><h4>Interested members from your community</h4>{interested.filter(x=>x.community_id===room.my_community_id).map(x=><div className="member" key={x.user_id}><span><b>{x.display_name}</b><small>Level {x.game_level} · {x.lifetime_xp.toLocaleString()} XP</small></span>{selected.has(x.user_id)?<b>Selected</b>:canSelect?<button disabled={busy||(myRoster?.representatives.length||0)>=room.agreed_team_size!} onClick={()=>void action(()=>db.rpc("select_intercommunity_representative",{p_competition_id:id,p_user_id:x.user_id}),"Representative added.")}>Select</button>:<span>{selected.has(x.user_id)?"Selected":myRoster?.roster_status==="submitted"||myRoster?.roster_status==="locked"?"Selection closed":"Not selected"}</span>}</div>)}{interested.filter(x=>x.community_id===room.my_community_id).length===0&&!interestError&&<p>No members from your community have registered interest yet.</p>}<h4>Opposing community interest</h4>{interested.filter(x=>x.community_id!==room.my_community_id).map(x=><div className="member" key={x.user_id}><span><b>{x.display_name}</b><small>Level {x.game_level} · {x.lifetime_xp.toLocaleString()} XP</small></span><span>Registered</span></div>)}{interested.filter(x=>x.community_id!==room.my_community_id).length===0&&!interestError&&<p>No opposing-community registrations yet.</p>}</div>}
 {room.agreed_team_size&&<div className="sub"><h3>Agreed team size: {room.agreed_team_size}</h3>
 <h4>Your roster</h4>{myRoster?.roster_status==="draft"&&<p>Your roster is open for changes. Remove the unavailable participant if needed, select a replacement, then submit again.</p>}{(myRoster?.representatives||[]).map(x=><div className="member" key={x.user_id}><b>{x.display_name}</b>{canRemove&&(myRoster?.roster_status==="draft"||x.confirmation_status==="unavailable")?<button disabled={busy} onClick={()=>void action(()=>db.rpc("remove_intercommunity_representative",{p_competition_id:id,p_user_id:x.user_id}),"Representative removed. Your roster is open for replacement.")}>Remove</button>:<span>{x.confirmation_status}</span>}</div>)}
 <p>{myRoster?.representatives.length||0} / {room.agreed_team_size} selected</p>{canSelect&&<button disabled={busy||(myRoster?.representatives.length||0)!==room.agreed_team_size} onClick={()=>void action(()=>db.rpc("submit_intercommunity_roster",{p_competition_id:id}),"Roster submitted. Selected members will be asked to confirm.")}>Submit roster</button>}
 {myRoster?.roster_status==="submitted"&&<p>Roster submitted. Waiting for selected members to confirm.</p>}{myRoster?.roster_status==="locked"&&<p>Final lineup locked.</p>}</div>}
 {workflow==="player_confirmation"&&myRoster?.roster_status==="submitted"&&<div className="sub"><h3>Approve final lineup</h3><p>Every selected representative must confirm first.</p>{myRoster.representatives.map(x=><div className="member" key={x.user_id}><b>{x.display_name}</b><span>{x.confirmation_status}</span></div>)}<button disabled={busy||myRoster.representatives.length!==room.agreed_team_size||myRoster.representatives.some(x=>x.confirmation_status!=="confirmed")} onClick={()=>void action(()=>db.rpc("approve_intercommunity_final_lineup",{p_competition_id:id}),"Your lineup approval has been recorded. Both communities must approve.")}>Approve final lineup</button></div>}
 {workflow==="scheduled"&&before&&<div className="sub"><h3>Lineups locked</h3><p>Both communities approved their lineups. The match can be initialized at the scheduled time.</p></div>}
 {["scheduled","lineup_locked"].includes(workflow||"")&&!before&&<div className="sub"><h3>Ready to start</h3><p>The scheduled start time has arrived.</p><button disabled={busy} onClick={()=>void initialize()}>Initialize and start match</button></div>}
 </section>}
 <div className="teams">{[mine,other].map((t,i)=>t&&<section className="room-panel" key={t.community_id}><h2>{i===0?"Your community":"Opposing community"}</h2><h3>{t.name}</h3><p>{t.participant_count} selected · {t.ready_count} confirmed · team size {t.ready_required||room.agreed_team_size||"—"}</p>{t.members.map(m=><div className="member" key={m.user_id}><span>{m.display_name}</span><b>{m.confirmation_status}</b></div>)}{!t.members.length&&<p>Representatives have not been selected yet.</p>}</section>)}</div>
 </>}
 </div><style jsx global>{`
.preparation-room-page .room-notice-slot{position:relative!important;z-index:100!important;display:block!important;width:100%!important;isolation:isolate!important;margin:.35rem 0 1rem!important;padding-top:0!important;clear:both!important}.preparation-room-page .room-success-notice{position:relative!important;z-index:101!important;display:block!important;width:100%!important;box-sizing:border-box!important;margin:0!important;scroll-margin-top:6rem!important;border-radius:.75rem!important;padding:.8rem .9rem!important;font-size:.95rem!important;line-height:1.45!important;font-weight:600!important;text-align:left!important;color:#9af0c9!important;border:1px solid rgba(83,226,174,.25)!important;background:rgba(83,226,174,.08)!important;box-shadow:none!important}
.preparation-room-page .room-hero,.preparation-room-page .room-panel{background:rgba(6,29,43,.82)!important;border:1px solid rgba(106,190,219,.22)!important;border-radius:1.25rem!important;padding:clamp(1rem,4vw,2rem)!important;color:#edf7fb!important;box-shadow:0 8px 24px rgba(0,0,0,.14)!important}
.preparation-room-page .room-hero{text-align:center}
.preparation-room-page .room-hero h1{color:#f5fbff!important;font-size:clamp(1.8rem,6vw,2.8rem)!important;line-height:1.12!important;margin:.7rem 0!important;font-weight:800!important}
.preparation-room-page .room-hero>span{color:#69d8f5!important;font-size:.75rem!important;font-weight:900!important;letter-spacing:.12em!important}
.preparation-room-page .room-hero p{color:#bdd3dd!important;line-height:1.65!important}
.preparation-room-page .room-hero strong{display:inline-block;background:#173746!important;color:#9bf1ce!important;padding:.4rem .8rem!important;border-radius:2rem!important;font-size:.85rem!important}
.preparation-room-page .room-hero div{color:#ffdc79!important}
.preparation-room-page .preparation-deadline{display:grid;gap:.45rem;max-width:620px;margin:1.25rem auto 0;padding:1rem;border:1px solid rgba(83,226,174,.32);border-radius:1rem;background:rgba(43,145,116,.10);text-align:center}
.preparation-room-page .preparation-deadline span{color:#83e8c1;font-size:.72rem;font-weight:900;letter-spacing:.09em}
.preparation-room-page .preparation-deadline strong{color:#a4f4d3;font-size:clamp(1.35rem,5vw,2rem);font-variant-numeric:tabular-nums;line-height:1.2}
.preparation-room-page .preparation-deadline small{color:#c2d9df;font-size:.8rem;line-height:1.5}
.preparation-room-page .room-panel h2,.preparation-room-page .room-panel h3,.preparation-room-page .room-panel h4{color:#f2f9fc!important;margin:.4rem 0 1rem!important;line-height:1.3!important}
.preparation-room-page .room-panel p{color:#bdd3dd!important;line-height:1.65!important}.preparation-room-page .registration-closed{margin-top:1rem;padding:1rem;border:1px solid rgba(255,190,110,.35);border-radius:.75rem;background:rgba(100,61,24,.22);color:#ffdda9!important}
.preparation-room-page .interest-counts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.75rem;margin:1rem 0}.preparation-room-page .interest-counts>div{display:flex;flex-direction:column;gap:.25rem;background:#102f40;border:1px solid rgba(127,199,222,.25);border-radius:.75rem;padding:1rem}.preparation-room-page .interest-counts b{font-size:1.7rem;color:#70def4}.preparation-room-page .interest-counts span{font-size:.85rem;color:#c3d8e1}.preparation-room-page .room-panel .sub{background:#0a2534!important;border:1px solid rgba(127,199,222,.24)!important;border-radius:.9rem!important;padding:1rem!important;margin-top:1rem!important}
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
