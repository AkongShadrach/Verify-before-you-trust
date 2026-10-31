"use client";
import {useCallback,useEffect,useState} from "react";
import {useParams} from "next/navigation";
import Link from "next/link";
import {createClient} from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";
type Member={user_id:string;display_name:string;is_ready:boolean};
type Team={community_id:string;name:string;members:Member[];participant_count:number;ready_count:number;ready_required:number;threshold_met:boolean};
type Room={competition:{id:string;title:string;description:string;starts_at:string;ends_at:string;status:string};teams:Team[];my_community_id:string;my_ready:boolean;both_teams_ready:boolean};
export default function InterCommunityPreparationRoom(){
 const params=useParams<{competitionId:string}>();const id=params.competitionId;
 const [room,setRoom]=useState<Room|null>(null);const [error,setError]=useState("");const [busy,setBusy]=useState(false);const [now,setNow]=useState(Date.now());
 const load=useCallback(async()=>{const {data,error}=await createClient().rpc("get_intercommunity_preparation_room",{p_competition_id:id});if(error){setError(error.message);return;}setRoom(data as Room);setError("");},[id]);
 useEffect(()=>{void load();const clock=window.setInterval(()=>setNow(Date.now()),1000);const refresh=window.setInterval(()=>void load(),10000);return()=>{window.clearInterval(clock);window.clearInterval(refresh);};},[load]);
 async function toggleReady(){if(!room)return;setBusy(true);const {error}=await createClient().rpc("set_intercommunity_competition_ready",{p_competition_id:id,p_is_ready:!room.my_ready});if(error)setError(error.message);else await load();setBusy(false);}
 const starts=room?new Date(room.competition.starts_at).getTime():0;const remaining=Math.max(0,starts-now);const countdown=Math.floor(remaining/86400000)+"d "+Math.floor(remaining%86400000/3600000)+"h "+Math.floor(remaining%3600000/60000)+"m "+Math.floor(remaining%60000/1000)+"s";
 const mine=room?.teams.find(t=>t.community_id===room.my_community_id);const other=room?.teams.find(t=>t.community_id!==room.my_community_id);
 return <main className="intercommunity-preparation-room" style={{minHeight:"100vh",background:"radial-gradient(ellipse at top,#0c3445,#04131d 75%)",color:"#eef8fc",padding:"1rem 1rem 4rem"}}><SecurityCommandNav active="competition"/><SecurityHubAccountBar variant="intercommunity"/><div style={{maxWidth:900,margin:"0 auto",display:"grid",gap:"1rem"}}><Link href="/competition/communities/intercommunity" style={{color:"#9bdff1",textDecoration:"none",fontWeight:800}}>← Back to inter-community competitions</Link>
 {!room&&!error&&<p>Loading preparation room…</p>}{error&&<div role="alert" style={{background:"#51252b",padding:"1rem",borderRadius:12}}>{error}</div>}
 {room&&<><header style={{textAlign:"center",background:"#082535",border:"1px solid #235064",borderRadius:20,padding:"clamp(1rem,4vw,2rem)"}}><span style={{color:"#67d8f2",fontWeight:900,letterSpacing:".12em"}}>TEAM COMPETITION PREPARATION</span><h1>{room.competition.title}</h1><p>{room.competition.description||"Prepare with your community team before the competition begins."}</p><strong>{room.competition.status==="active"?"COMPETITION LIVE":room.both_teams_ready?(remaining>0?"BOTH TEAMS READY · STARTS SOON":"READY TO START"):"WAITING FOR TEAM READINESS"}</strong><div style={{fontSize:"clamp(1.8rem,7vw,3rem)",fontWeight:900,color:"#ffdc79",margin:"1rem"}}>{countdown}</div><p>{new Date(room.competition.starts_at).toLocaleString()} – {new Date(room.competition.ends_at).toLocaleString()}</p></header>
 <section style={{background:"#082535",border:"1px solid #235064",borderRadius:20,padding:"1.3rem"}}><h2>Competition briefing</h2><p style={{color:"#bdd3dd",lineHeight:1.6}}>Represent your community, participate during the scheduled competition period and earn XP for your team. Your contribution is measured from your recorded starting XP baseline.</p><button disabled={busy||room.competition.status==="completed"} onClick={()=>void toggleReady()} style={{background:"#55d5ef",color:"#062333",border:0,borderRadius:12,padding:".9rem 1.2rem",fontWeight:900}}>{busy?"Saving…":room.my_ready?"✓ You're ready — undo":"I'm ready"}</button><p>{mine?.ready_count||0} of {mine?.ready_required||2} required members ready in your community ({mine?.participant_count||0} enrolled).</p><p>{room.both_teams_ready?"Both communities have reached the minimum team readiness. The competition will activate at its scheduled start time.":"Both communities must reach their readiness target before the competition can begin. You do not need every member to be online."}</p></section>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:"1rem"}}>{[mine,other].map((team,i)=>team&&<section key={team.community_id} style={{background:"#082535",border:"1px solid #235064",borderRadius:20,padding:"1.2rem"}}><h2>{i===0?"Your community":"Opposing community"}</h2><h3 style={{color:"#ffdc79"}}>{team.name}</h3><p>{team.ready_count} / {team.ready_required} required members ready · {team.participant_count} enrolled</p><div style={{height:8,background:"#173746",borderRadius:99,overflow:"hidden",margin:"0 0 1rem"}}><div style={{height:"100%",width:Math.min(100,team.ready_count/Math.max(1,team.ready_required)*100)+"%",background:team.threshold_met?"#66e0b2":"#55d5ef",borderRadius:99}}/></div><p style={{color:team.threshold_met?"#9bf1ce":"#bdd3dd"}}>{team.threshold_met?"Minimum team ready count reached":"Waiting for more members to confirm"}</p>{team.members.map(m=><div key={m.user_id} style={{display:"flex",justifyContent:"space-between",gap:8,padding:".7rem 0",borderTop:"1px solid #214556"}}><span>{m.display_name}</span><b style={{color:m.is_ready?"#9bf1ce":"#b6cbd4"}}>{m.is_ready?"Ready":"Preparing"}</b></div>)}</section>)}</div></>}
 </div>
 <style jsx global>{`
 .intercommunity-preparation-room h1,.intercommunity-preparation-room h2,.intercommunity-preparation-room h3{color:#f3faff!important;opacity:1!important}
 .intercommunity-preparation-room header h1{font-size:clamp(1.8rem,5vw,2.5rem);font-weight:900;line-height:1.2;margin:1rem 0}
 .intercommunity-preparation-room header p,.intercommunity-preparation-room section p{color:#c5dce6!important;opacity:1!important;line-height:1.65}
 .intercommunity-preparation-room header strong{display:inline-block;background:#174455;color:#9be8fa!important;padding:.5rem 1rem;border-radius:30px}
 .intercommunity-preparation-room section h2{font-size:1.25rem;font-weight:850;margin:0 0 .8rem}
 .intercommunity-preparation-room section h3{color:#ffdc79!important;font-size:1.15rem;font-weight:850}
 .intercommunity-preparation-room section span{color:#e4f1f6!important}
 .intercommunity-preparation-room section b{font-weight:800}
 .intercommunity-preparation-room button:disabled{opacity:.65}
 `}</style>
 </main>;
}