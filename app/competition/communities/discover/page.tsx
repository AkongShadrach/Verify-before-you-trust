"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Search, Users, ShieldCheck, Send, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

type CommunityResult = { community_id: string; name: string; description: string; community_type: string; community_code: string; member_count: number; competition_requests_enabled: boolean };
type Introduction = { request_id: string; community_id: string; community_name: string; requester_user_id: string; requester_name: string; requester_username: string | null; requester_community_id: string | null; requester_community_name: string | null; message: string; status: string; created_at: string; received: boolean };

export default function CommunityDiscoveryPage() {
 const [query,setQuery]=useState("");
 const [results,setResults]=useState<CommunityResult[]>([]);
 const [requests,setRequests]=useState<Introduction[]>([]);
 const [message,setMessage]=useState("");
 const [notice,setNotice]=useState("");
 const [loading,setLoading]=useState(false);
 const [busy,setBusy]=useState(false);
 const [activeCommunity,setActiveCommunity]=useState<CommunityResult|null>(null);
 const [introMessage,setIntroMessage]=useState("");
 const [requesterCommunity,setRequesterCommunity]=useState("");
 const [myCommunities,setMyCommunities]=useState<Array<{community_id:string;name:string}>>([]);

 const loadRequests=useCallback(async()=>{
  const supabase=createClient();
  const {data:auth}=await supabase.auth.getUser();
  if(!auth.user){setRequests([]);setMyCommunities([]);return;}
  const [r,c]=await Promise.all([supabase.rpc("get_my_community_introduction_requests"),supabase.rpc("get_my_competition_communities")]);
  if(!r.error)setRequests((r.data??[]) as Introduction[]);
  if(!c.error)setMyCommunities((c.data??[]).map((x:{community_id:string;name:string})=>({community_id:x.community_id,name:x.name})));
 },[]);
 useEffect(()=>{void loadRequests()},[loadRequests]);

 async function search(e?:React.FormEvent){
  e?.preventDefault();setLoading(true);setMessage("");setNotice("");
  const supabase=createClient();
  const {data:auth}=await supabase.auth.getUser();
  if(!auth.user){setResults([]);setMessage("Sign in to view available communities.");setLoading(false);window.setTimeout(()=>document.getElementById("discovery-auth-alert")?.scrollIntoView({behavior:"smooth",block:"center"}),80);return;}
  const {data,error}=await supabase.rpc("search_competition_communities",{p_query:query.trim()});
  if(error){setMessage(/permission denied for function search_competition_communities/i.test(error.message||"")?"We couldn't search communities right now. Please try again shortly.":(error.message||"Could not search communities."));setResults([])}
  else {setResults((data??[]) as CommunityResult[]);if(!(data??[]).length)setNotice("No discoverable communities matched. Private communities won't appear in search.");}
  setLoading(false);
 }
 async function sendRequest(e:React.FormEvent){
  e.preventDefault();if(!activeCommunity)return;setBusy(true);setMessage("");setNotice("");
  const {error}=await createClient().rpc("request_community_introduction",{p_community_id:activeCommunity.community_id,p_message:introMessage.trim(),p_requester_community_id:requesterCommunity||null});
  if(error)setMessage(error.message||"Could not send introduction request.");
  else{setNotice("Introduction request sent. The community's owners or admins can review it; this does not create a competition.");setActiveCommunity(null);setIntroMessage("");await loadRequests();}
  setBusy(false);
 }
 async function respond(id:string,approve:boolean){
  setBusy(true);setMessage("");setNotice("");
  const {error}=await createClient().rpc("respond_community_introduction",{p_request_id:id,p_approve:approve});
  if(error)setMessage(error.message||"Could not update this request.");
  else{setNotice(approve?"Introduction approved. You can now coordinate with the requester before sending a formal competition invitation.":"Introduction declined.");await loadRequests();}
  setBusy(false);
 }
 const received=requests.filter(r=>r.received);
 const sent=requests.filter(r=>!r.received);
 return <main className="discovery-page"><SecurityCommandNav active="competition"/><SecurityHubAccountBar /><div className="discovery-shell">
  <Link href="/competition/communities" className="discovery-back"><ArrowLeft size={17}/> Back to communities</Link>
  <header className="discovery-hero"><div className="discovery-icon"><Users size={28}/></div><span className="discovery-eyebrow">DISCOVER • CONNECT • COMPETE</span><h1>Community Discovery</h1><p>Find schools, organizations, and groups. Express interest first; only authorized community administrators can approve introductions or send formal competition invitations.</p></header>
  {message&&(message.startsWith("Sign in to ") ? <Link id="discovery-auth-alert" href="/login?next=%2Fcompetition%2Fcommunities%2Fdiscover" className="discovery-alert error discovery-login-alert" role="link" aria-label={message} style={{display:"block",textDecoration:"none",cursor:"pointer",color:"#ffb8b8"}}>{message} Tap here to sign in. →</Link> : <div id="discovery-auth-alert" className="discovery-alert error" role="alert">{message}</div>)}{notice&&<div className="discovery-alert success" role="status">{notice}</div>}
  <section className="discovery-card"><h2>Find a community</h2><form className="discovery-search" onSubmit={search}><input value={query} onChange={e=>setQuery(e.target.value)} minLength={2} placeholder="Search by community name or code" aria-label="Search by community name or code" required/><button disabled={loading||query.trim().length<2}><Search size={17}/>{loading?"Searching…":"Search"}</button></form><p className="discovery-muted">Private communities are excluded. Searching never sends an invitation or commits either community to a competition.</p>
  {results.length>0&&<div className="discovery-results">{results.map(c=><article className="discovery-result" key={c.community_id}><div className="discovery-result-icon"><ShieldCheck size={22}/></div><div className="discovery-result-copy"><h3>{c.name}</h3><span className="discovery-type">{c.community_type} community · {Number(c.member_count)} members</span><p>{c.description||"No description provided."}</p><small>Community code: <strong>{c.community_code}</strong></small></div><button className="discovery-request" disabled={!c.competition_requests_enabled} onClick={()=>{setActiveCommunity(c);setIntroMessage("");setRequesterCommunity("");}}>{c.competition_requests_enabled?<><Send size={15}/> Express interest</>:"Requests closed"}</button></article>)}</div>}
  </section>
  <section className="discovery-card"><div className="discovery-section-head"><h2>Requests received</h2><button className="discovery-refresh" onClick={()=>void loadRequests()} disabled={busy}><RefreshCw size={15}/> Refresh</button></div>
  {received.length===0?<p className="discovery-muted">No introduction requests received by communities you administer.</p>:received.map(r=><article className="discovery-request-card" key={r.request_id}><div className="discovery-request-top"><strong>{r.requester_name}</strong><span className={"discovery-status "+r.status}>{r.status}</span></div><p>{r.requester_community_name? r.requester_community_name+" is interested in connecting with "+r.community_name+".":"Interested in connecting with "+r.community_name+"."}</p>{r.message&&<blockquote>{r.message}</blockquote>}{r.status==="pending"&&<div className="discovery-actions"><button disabled={busy} onClick={()=>void respond(r.request_id,true)}>Approve introduction</button><button className="secondary" disabled={busy} onClick={()=>void respond(r.request_id,false)}>Decline</button></div>}</article>)}
  </section>
  <section className="discovery-card"><h2>Requests you've sent</h2>{sent.length===0?<p className="discovery-muted">Your introduction requests will appear here.</p>:sent.map(r=><article className="discovery-request-card" key={r.request_id}><div className="discovery-request-top"><strong>{r.community_name}</strong><span className={"discovery-status "+r.status}>{r.status}</span></div>{r.message&&<p>{r.message}</p>}</article>)}</section>
  </div>
  {activeCommunity&&<div className="discovery-overlay" role="dialog" aria-modal="true" aria-label="Request a community introduction"><form className="discovery-modal" onSubmit={sendRequest}><button type="button" className="discovery-close" onClick={()=>setActiveCommunity(null)} aria-label="Close">×</button><span className="discovery-eyebrow">INTRODUCTION REQUEST</span><h2>Connect with {activeCommunity.name}</h2><p className="discovery-muted">This is a request to start a conversation, not a competition invitation.</p><label>Representing a community (optional)<select value={requesterCommunity} onChange={e=>setRequesterCommunity(e.target.value)}><option value="">I'm contacting as an individual</option>{myCommunities.map(c=><option key={c.community_id} value={c.community_id}>{c.name}</option>)}</select></label><label>Message (optional)<textarea rows={4} maxLength={1000} value={introMessage} onChange={e=>setIntroMessage(e.target.value)} placeholder="Briefly explain why you'd like to connect or discuss a future competition."/></label><button className="discovery-submit" disabled={busy}>{busy?"Sending…":"Send introduction request"}</button></form></div>}
  <style jsx>{`
      .discovery-page .security-hub-account-bar{position:absolute;top:0;left:0;right:0;width:100%;height:0;padding:0 38px;z-index:70;pointer-events:none}
      .discovery-page .security-hub-account-menu{position:absolute;top:86px;right:38px;pointer-events:auto}
      .discovery-page .security-hub-account-trigger{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(244,180,0,.62);background:rgba(255,255,255,.92);color:#0b3d5c;border-radius:999px;padding:4px 7px 4px 4px}
      .discovery-page .security-hub-account-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0b3d5c;color:#fff;font-size:.95rem;font-weight:900}
      .discovery-page .security-hub-account-avatar img,.discovery-page .security-hub-account-summary-avatar img{width:100%;height:100%;display:block;object-fit:cover}
      .discovery-page .security-hub-account-panel{position:absolute;right:0;top:calc(100% + 10px);width:285px;padding:8px;border:1px solid #d9e2e8;border-radius:18px;background:#fff;color:#17212b;box-shadow:0 18px 45px rgba(11,61,92,.16);z-index:80}
      @media(max-width:760px){.discovery-page .security-hub-account-bar{padding:0 18px}.discovery-page .security-hub-account-menu{top:100px;right:18px}}
      @media(max-width:560px){.discovery-page .security-hub-account-menu{top:185px;right:18px}.discovery-page .security-hub-account-avatar{width:50px;height:50px}}
{`
  .discovery-page{min-height:100vh;background:radial-gradient(ellipse at top,#0c3445 0%,#061c29 55%,#04131d 100%);color:#edf7fb;padding:1rem 1rem 4rem}.discovery-shell{max-width:900px;margin:0 auto;display:grid;gap:1rem}.discovery-back{display:inline-flex;align-items:center;gap:.45rem;color:#a8d8e8;text-decoration:none;font-weight:750;font-size:.9rem}.discovery-hero,.discovery-card{border:1px solid rgba(106,190,219,.22);border-radius:1.25rem;background:rgba(6,29,43,.82);padding:clamp(1rem,4vw,2rem)}.discovery-hero{text-align:center;padding-block:2rem}.discovery-icon{display:grid;place-items:center;margin:0 auto 1rem;width:4rem;height:4rem;border-radius:1rem;color:#ffdc79;background:rgba(255,220,121,.1);border:1px solid rgba(255,220,121,.3)}.discovery-eyebrow{color:#69d8f5;font-size:.72rem;font-weight:900;letter-spacing:.12em;text-transform:uppercase}.discovery-hero h1{font-size:clamp(1.8rem,6vw,2.7rem);line-height:1.1;color:#f5fbff;margin:.6rem 0}.discovery-hero p{color:#bdd3dd;line-height:1.65;max-width:680px;margin:0 auto}h2{color:#f2f9fc;font-size:1.2rem;margin:0 0 1rem}.discovery-muted{color:#b3cbd6;font-size:.88rem;line-height:1.6}.discovery-search{display:flex;gap:.6rem}.discovery-search input,.discovery-modal select,.discovery-modal textarea{flex:1;min-width:0;border:1px solid rgba(127,199,222,.28);border-radius:.7rem;padding:.8rem;background:#0a2534;color:#f5fbff;font:inherit}.discovery-search button,.discovery-request,.discovery-submit,.discovery-actions button{display:inline-flex;justify-content:center;align-items:center;gap:.4rem;border:0;border-radius:.7rem;padding:.75rem .9rem;background:#54d5f0;color:#062333;font-weight:900;cursor:pointer}.discovery-search button:disabled,.discovery-request:disabled,.discovery-submit:disabled,.discovery-actions button:disabled{opacity:.55;cursor:wait}.discovery-results{display:grid;gap:.7rem;margin-top:1rem}.discovery-result{display:grid;grid-template-columns:auto 1fr auto;align-items:start;gap:.8rem;border:1px solid rgba(106,190,219,.18);border-radius:.9rem;padding:1rem;background:rgba(255,255,255,.025)}.discovery-result-icon{color:#69d8f5}.discovery-result-copy h3{color:#f5fbff;margin:0 0 .25rem}.discovery-type,.discovery-result-copy small{color:#a9c5cf;font-size:.76rem}.discovery-result-copy p{color:#bdd3dd;font-size:.88rem;line-height:1.5;margin:.45rem 0}.discovery-result-copy small strong{color:#ffe17b}.discovery-request{white-space:nowrap;font-size:.8rem}.discovery-alert{margin-top:.8rem;border-radius:.75rem;padding:.8rem .9rem;font-size:.8rem;line-height:1.45;font-weight:700}.discovery-alert.error{color:#ffb8b8!important;border:1px solid rgba(255,110,110,.4);background:rgba(255,110,110,.08)}.discovery-login-alert,.discovery-login-alert:link,.discovery-login-alert:visited,.discovery-login-alert:hover,.discovery-login-alert:active{color:#ffb8b8!important}.discovery-login-alert{transition:background .18s ease,border-color .18s ease,transform .18s ease}.discovery-login-alert:hover,.discovery-login-alert:focus-visible{color:#ffb8b8!important;background:rgba(255,110,110,.15);border-color:rgba(255,145,145,.7);outline:2px solid rgba(255,145,145,.8);outline-offset:3px}.discovery-alert.success{color:#9bf1ce;border:1px solid rgba(83,226,174,.25);background:rgba(83,226,174,.08)}.discovery-section-head,.discovery-request-top{display:flex;justify-content:space-between;align-items:center;gap:.7rem}.discovery-refresh{display:inline-flex;gap:.4rem;align-items:center;padding:.55rem .7rem;background:#173b4b;border:1px solid #28566a;border-radius:.65rem;color:#d4edf5}.discovery-request-card{border:1px solid rgba(106,190,219,.18);border-radius:.8rem;padding:.9rem;margin-top:.7rem}.discovery-request-card p,.discovery-request-card blockquote{color:#bdd3dd;font-size:.88rem;line-height:1.55}.discovery-request-card blockquote{border-left:3px solid #54d5f0;margin:.5rem 0;padding-left:.7rem}.discovery-status{font-size:.7rem;text-transform:uppercase;font-weight:900;color:#ffe17b}.discovery-status.approved{color:#9bf1ce}.discovery-status.declined{color:#ffb7b7}.discovery-actions{display:flex;gap:.6rem;flex-wrap:wrap}.discovery-actions .secondary{background:#173746;color:#d6e9f0;border:1px solid #315b6b}.discovery-overlay{position:fixed;inset:0;z-index:1000;background:rgba(0,10,16,.78);display:grid;place-items:center;padding:1rem}.discovery-modal{position:relative;width:min(100%,520px);display:grid;gap:.9rem;background:#082334;border:1px solid #286078;border-radius:1rem;padding:1.3rem;box-sizing:border-box}.discovery-modal h2{margin:0;color:#f5fbff}.discovery-modal label{display:grid;gap:.4rem;color:#dcecf2;font-weight:750;font-size:.85rem}.discovery-close{position:absolute;right:.8rem;top:.6rem;background:transparent;border:0;color:#d7edf5;font-size:1.8rem}.discovery-submit{width:100%}@media(max-width:600px){.discovery-search{flex-direction:column}.discovery-result{grid-template-columns:auto 1fr}.discovery-result .discovery-request{grid-column:1/-1;width:100%}.discovery-section-head{align-items:flex-start}}`}</style>
 </main>;
}
