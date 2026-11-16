"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, Flag, Lightbulb, MessageCircle, Send, ShieldCheck, ThumbsUp } from "lucide-react";

type Topic = { id:string; pi_uid:string; pi_username:string; category:string; title:string; content:string; status:string; is_pinned:boolean; view_count:number; created_at:string; author:{pi_uid:string;username:string}; is_owner:boolean };
type Reply = { id:string; topic_id:string; pi_uid:string; pi_username:string; content:string; status:string; created_at:string; author:{pi_uid:string;username:string}; is_owner:boolean };\ntype ReactionState = { counts:{helpful:number;insightful:number}; mine:string[] };\ntype ReportTarget = { type:"topic"|"reply"; id:string };
function dateLabel(value:string) { return new Intl.DateTimeFormat("en-NG",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value)); }

export default function PioneerDiscussionPage() {
  const params = useParams<{topicId:string}>();
  const [topic,setTopic] = useState<Topic|null>(null);
  const [replies,setReplies] = useState<Reply[]>([]);
  const [replyText,setReplyText] = useState("");
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");\n  const [reactionStates,setReactionStates] = useState<Record<string,ReactionState>>({});\n  const [reactionBusy,setReactionBusy] = useState<string>("");\n  const [reportTarget,setReportTarget] = useState<ReportTarget|null>(null);\n  const [reportReason,setReportReason] = useState("scam");\n  const [reportDetails,setReportDetails] = useState("");\n  const [reportBusy,setReportBusy] = useState(false);\n  const [editingTopic,setEditingTopic] = useState(false);\n  const [editTitle,setEditTitle] = useState("");\n  const [editContent,setEditContent] = useState("");\n  const [editingReplyId,setEditingReplyId] = useState("");\n  const [editReplyContent,setEditReplyContent] = useState("");\n  const [editBusy,setEditBusy] = useState(false);\n  const [deleteBusy,setDeleteBusy] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [topicResponse,repliesResponse] = await Promise.all([
        fetch("/api/pi/community/topics/"+params.topicId,{credentials:"same-origin",cache:"no-store"}),
        fetch("/api/pi/community/topics/"+params.topicId+"/replies",{credentials:"same-origin",cache:"no-store"}),
      ]);
      const topicData = await topicResponse.json().catch(()=>({}));
      const replyData = await repliesResponse.json().catch(()=>({}));
      if (!topicResponse.ok) throw new Error(topicData.error || "This discussion could not be loaded.");
      if (!repliesResponse.ok) throw new Error(replyData.error || "Replies could not be loaded.");
      const nextTopic=topicData.topic as Topic; const nextReplies=(replyData.replies || []) as Reply[];\n      setTopic(nextTopic); setReplies(nextReplies);\n      const targets=[{type:"topic",id:nextTopic.id},...nextReplies.map(reply=>({type:"reply",id:reply.id}))];\n      const states=await Promise.all(targets.map(async target=>{\n        const response=await fetch("/api/pi/community/reactions?"+new URLSearchParams({targetType:target.type,targetId:target.id}),{credentials:"same-origin",cache:"no-store"});\n        const data=await response.json().catch(()=>({}));\n        if(!response.ok) return [target.id,{counts:{helpful:0,insightful:0},mine:[]} as ReactionState] as const;\n        return [target.id,{counts:data.counts||{helpful:0,insightful:0},mine:data.mine||[]} as ReactionState] as const;\n      }));\n      setReactionStates(Object.fromEntries(states));
    } catch(err) { setError(err instanceof Error ? err.message : "This discussion could not be loaded."); }
    finally { setLoading(false); }
  },[params.topicId]);

  useEffect(()=>{ void load(); },[load]);

  async function submitReply(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); const content=replyText.trim();
    if(!content) return;
    setSaving(true); setNotice(""); setError("");
    try {
      const response=await fetch("/api/pi/community/topics/"+params.topicId+"/replies",{
        method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({content}),
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok) throw new Error(data.error || "Your reply could not be published.");
      setReplyText(""); setNotice("Your reply has been published."); await load();
    } catch(err) { setError(err instanceof Error ? err.message : "Your reply could not be published."); }
    finally { setSaving(false); }
  }



  function beginTopicEdit() {
    if(!topic||!topic.is_owner||topic.status!=="published"||topic.is_pinned)return;
    setEditTitle(topic.title);setEditContent(topic.content);setEditingTopic(true);setError("");setNotice("");
  }
  async function saveTopicEdit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();if(!topic||editBusy)return;
    const title=editTitle.trim(),content=editContent.trim();
    if(title.length<5||title.length>180||content.length<10||content.length>10000){setError("Use a title of 5–180 characters and discussion content of 10–10,000 characters.");return;}
    setEditBusy(true);setError("");
    try{
      const response=await fetch("/api/pi/community/topics/"+topic.id,{method:"PATCH",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({title,content})});
      const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"Your discussion could not be updated.");
      setEditingTopic(false);setNotice("Your discussion has been updated.");await load();
    }catch(err){setError(err instanceof Error?err.message:"Your discussion could not be updated.");}
    finally{setEditBusy(false);}
  }
  async function removeTopic() {
    if(!topic||!topic.is_owner||topic.status!=="published"||topic.is_pinned||deleteBusy)return;
    if(!window.confirm("Remove this discussion from the Pioneer Community? It will no longer appear in the public feed."))return;
    setDeleteBusy("topic");setError("");
    try{
      const response=await fetch("/api/pi/community/topics/"+topic.id,{method:"DELETE",credentials:"same-origin"});
      const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"Your discussion could not be removed.");
      window.location.assign("/pi/dashboard/community");
    }catch(err){setError(err instanceof Error?err.message:"Your discussion could not be removed.");setDeleteBusy("");}
  }
  function beginReplyEdit(reply:Reply) { if(!reply.is_owner||reply.status!=="published")return;setEditingReplyId(reply.id);setEditReplyContent(reply.content);setError(""); }
  async function saveReplyEdit(event:FormEvent<HTMLFormElement>,reply:Reply) {
    event.preventDefault();const content=editReplyContent.trim();
    if(!content||content.length>5000){setError("Reply content must contain between 1 and 5,000 characters.");return;}
    setEditBusy(true);setError("");
    try{
      const response=await fetch("/api/pi/community/topics/"+params.topicId+"/replies",{method:"PATCH",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({replyId:reply.id,content})});
      const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"Your reply could not be updated.");
      setEditingReplyId("");setNotice("Your reply has been updated.");await load();
    }catch(err){setError(err instanceof Error?err.message:"Your reply could not be updated.");}
    finally{setEditBusy(false);}
  }
  async function removeReply(reply:Reply) {
    if(!reply.is_owner||reply.status!=="published"||deleteBusy)return;
    if(!window.confirm("Remove your reply from this discussion?"))return;
    setDeleteBusy(reply.id);setError("");
    try{
      const response=await fetch("/api/pi/community/topics/"+params.topicId+"/replies?replyId="+encodeURIComponent(reply.id),{method:"DELETE",credentials:"same-origin"});
      const data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||"Your reply could not be removed.");
      setNotice("Your reply has been removed.");await load();
    }catch(err){setError(err instanceof Error?err.message:"Your reply could not be removed.");}
    finally{setDeleteBusy("");}
  }

  async function toggleReaction(type:"topic"|"reply",id:string,reaction:"helpful"|"insightful") {
    const key=id+":"+reaction; if(reactionBusy) return;
    setReactionBusy(key); setError("");
    try {
      const current=reactionStates[id]||{counts:{helpful:0,insightful:0},mine:[]};
      const removing=current.mine.includes(reaction);
      const response=await fetch("/api/pi/community/reactions"+(removing?"?"+new URLSearchParams({targetType:type,targetId:id,reaction}):""),{
        method:removing?"DELETE":"POST",credentials:"same-origin",
        headers:removing?{}:{"Content-Type":"application/json"},
        ...(removing?{}:{body:JSON.stringify({targetType:type,targetId:id,reaction})})
      });
      const data=await response.json().catch(()=>({}));
      if(!response.ok) throw new Error(data.error||"Your reaction could not be saved.");
      setReactionStates(previous=>{
        const old=previous[id]||{counts:{helpful:0,insightful:0},mine:[]};
        const mine=removing?old.mine.filter(item=>item!==reaction):[...old.mine,reaction];
        return {...previous,[id]:{counts:{...old.counts,[reaction]:Math.max(0,old.counts[reaction]+(removing?-1:1))},mine}};
      });
    } catch(err) { setError(err instanceof Error?err.message:"Your reaction could not be saved."); }
    finally { setReactionBusy(""); }
  }

  async function submitReport(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); if(!reportTarget||reportBusy)return;
    setReportBusy(true); setError("");
    try {
      const response=await fetch("/api/pi/community/reports",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({[reportTarget.type==="topic"?"topicId":"replyId"]:reportTarget.id,reason:reportReason,details:reportDetails})});
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||"Your report could not be submitted.");
      setNotice(data.message||"Your report has been submitted.");setReportTarget(null);setReportDetails("");
    }catch(err){setError(err instanceof Error?err.message:"Your report could not be submitted.");}
    finally{setReportBusy(false);}
  }

  function contentActions(type:"topic"|"reply",id:string) {
    const state=reactionStates[id]||{counts:{helpful:0,insightful:0},mine:[]};
    return <div className="ct-content-actions">
      <button type="button" className={state.mine.includes("helpful")?"active":""} disabled={!!reactionBusy} onClick={()=>void toggleReaction(type,id,"helpful")}><ThumbsUp size={15}/> Helpful <span>{state.counts.helpful}</span></button>
      <button type="button" className={state.mine.includes("insightful")?"active":""} disabled={!!reactionBusy} onClick={()=>void toggleReaction(type,id,"insightful")}><Lightbulb size={15}/> Insightful <span>{state.counts.insightful}</span></button>
      <button type="button" className="ct-report-trigger" onClick={()=>{setReportTarget({type,id});setReportReason("scam");setReportDetails("");}}><Flag size={15}/> Report</button>
    </div>;
  }

\n  return <main className="ct-pioneer-community">
    <CyberTrustNavigation/>
    <div className="ct-discussion-shell">
      <Link className="ct-discussion-back" href="/pi/dashboard/community"><ArrowLeft size={17}/> Back to Pioneer Community</Link>
      {loading ? <div className="ct-discussion-state">Loading discussion...</div> : error && !topic ? <div className="ct-discussion-state" role="alert"><h2>Discussion unavailable</h2><p>{error}</p><button onClick={()=>void load()}>Try again</button></div> : topic && <>
        <article className="ct-discussion-card">
          <div className="ct-discussion-meta"><span>{topic.category}</span>{topic.is_pinned && <b>PINNED</b>}{topic.status==="locked" && <i>LOCKED</i>}</div>
          {editingTopic ? <form className="ct-owner-edit-form" onSubmit={saveTopicEdit}><label>Discussion title<input value={editTitle} onChange={e=>setEditTitle(e.target.value)} maxLength={180}/></label><label>Discussion content<textarea value={editContent} onChange={e=>setEditContent(e.target.value)} maxLength={10000} rows={8}/></label><div><button className="ct-primary-button" disabled={editBusy}>{editBusy?"Saving...":"Save changes"}</button><button type="button" className="ct-secondary-button" onClick={()=>setEditingTopic(false)}>Cancel</button></div></form> : <h1>{topic.title}</h1>}
          <div className="ct-discussion-author"><span className="ct-topic-avatar">{(topic.pi_username||"P").slice(0,1).toUpperCase()}</span><strong>{topic.pi_username||"Pioneer"}</strong><span>·</span><span>{dateLabel(topic.created_at)}</span><span>·</span><span>{topic.view_count.toLocaleString()} views</span></div>
          <div className="ct-discussion-content">{topic.content}</div>
          <div className="ct-discussion-safety"><ShieldCheck size={18}/> Verify important claims independently. Never share wallet passphrases, private keys, OTPs or passwords.</div>\n          {contentActions("topic",topic.id)}\n          {topic.is_owner && topic.status==="published" && !topic.is_pinned && !editingTopic && <div className="ct-owner-actions"><button type="button" onClick={beginTopicEdit}>Edit discussion</button><button type="button" className="danger" disabled={deleteBusy==="topic"} onClick={()=>void removeTopic()}>{deleteBusy==="topic"?"Removing...":"Remove discussion"}</button></div>}
        </article>
        <section className="ct-discussion-replies">
          <div className="ct-discussion-replies-heading"><div><div className="ct-section-kicker">PIONEER CONVERSATION</div><h2>Replies</h2></div><span>{replies.length} {replies.length===1?"REPLY":"REPLIES"}</span></div>
          {replies.length ? <div className="ct-discussion-reply-list">{replies.map(reply=><article className="ct-discussion-reply" key={reply.id}><div className="ct-discussion-author"><span className="ct-topic-avatar">{(reply.pi_username||"P").slice(0,1).toUpperCase()}</span><strong>{reply.pi_username||"Pioneer"}</strong><span>·</span><span>{dateLabel(reply.created_at)}</span></div>{editingReplyId===reply.id ? <form className="ct-owner-edit-form" onSubmit={event=>void saveReplyEdit(event,reply)}><label>Edit your reply<textarea value={editReplyContent} onChange={e=>setEditReplyContent(e.target.value)} maxLength={5000} rows={5}/></label><div><button className="ct-primary-button" disabled={editBusy}>{editBusy?"Saving...":"Save changes"}</button><button type="button" className="ct-secondary-button" onClick={()=>setEditingReplyId("")}>Cancel</button></div></form> : <p>{reply.content}</p>}{contentActions("reply",reply.id)}{reply.is_owner && reply.status==="published" && <div className="ct-owner-actions"><button type="button" onClick={()=>beginReplyEdit(reply)} disabled={editingReplyId===reply.id}>Edit reply</button><button type="button" className="danger" disabled={deleteBusy===reply.id} onClick={()=>void removeReply(reply)}>{deleteBusy===reply.id?"Removing...":"Remove reply"}</button></div>}</article>)}</div> : <div className="ct-discussion-state"><MessageCircle size={25}/><strong>No replies yet</strong><p>Start a constructive conversation with this pioneer.</p></div>}
          {topic.status==="published" ? <form className="ct-discussion-reply-form" onSubmit={submitReply}><label htmlFor="pioneer-reply">Add your reply</label><textarea id="pioneer-reply" value={replyText} onChange={e=>setReplyText(e.target.value)} maxLength={5000} rows={5} placeholder="Write a helpful response..."/><button className="ct-primary-button" disabled={saving||!replyText.trim()}><Send size={17}/>{saving?"Publishing...":"Publish reply"}</button></form> : <p className="ct-discussion-locked">This discussion is locked and no longer accepts replies.</p>}
          {error && <p className="ct-discussion-error" role="alert">{error}</p>}{notice && <p className="ct-discussion-notice" role="status">{notice}</p>}\n          {reportTarget && <form className="ct-report-form" onSubmit={submitReport}><div><strong>Report {reportTarget.type==="topic"?"discussion":"reply"}</strong><button type="button" onClick={()=>setReportTarget(null)} aria-label="Close report form">×</button></div><label>Reason<select value={reportReason} onChange={e=>setReportReason(e.target.value)}><option value="spam">Spam</option><option value="harassment">Harassment</option><option value="misinformation">Misinformation</option><option value="scam">Scam or fraud</option><option value="impersonation">Impersonation</option><option value="other">Other</option></select></label><label>Additional details (optional)<textarea value={reportDetails} onChange={e=>setReportDetails(e.target.value)} maxLength={1000} rows={3} placeholder="Share relevant context for the moderation team..."/></label><button className="ct-primary-button" disabled={reportBusy}>{reportBusy?"Submitting...":"Submit report"}</button></form>}
        </section>
      </>}
    </div>
    <style jsx global>{`
      .ct-owner-actions{display:flex;gap:.55rem;flex-wrap:wrap;margin-top:.75rem}\n      .ct-owner-actions button,.ct-owner-edit-form .ct-secondary-button{padding:.5rem .75rem;border:1px solid rgba(117,181,195,.25);border-radius:.65rem;background:rgba(255,255,255,.04);color:#bfe0e1;font:inherit;font-size:.8rem;font-weight:800;cursor:pointer}\n      .ct-owner-actions button.danger{color:#ffb5a9;border-color:rgba(255,181,169,.3)}.ct-owner-actions button:disabled{opacity:.5}\n      .ct-owner-edit-form{display:grid;gap:.8rem;margin:1rem 0}.ct-owner-edit-form label{display:grid;gap:.4rem;color:#d9eeee;font-weight:800}.ct-owner-edit-form input,.ct-owner-edit-form textarea{width:100%;padding:.8rem;border:1px solid rgba(125,185,194,.28);border-radius:.7rem;background:#0a2634;color:#f2fbfb;font:inherit}.ct-owner-edit-form>div{display:flex;gap:.6rem;flex-wrap:wrap}\n      .ct-content-actions{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1rem}\n      .ct-content-actions button{display:inline-flex;align-items:center;gap:.4rem;padding:.5rem .7rem;border:1px solid rgba(117,181,195,.23);border-radius:.65rem;background:rgba(255,255,255,.035);color:#b9d2d7;font:inherit;font-size:.78rem;font-weight:800;cursor:pointer}\n      .ct-content-actions button.active{border-color:#55cfc0;background:rgba(77,215,193,.14);color:#8ce8dc}\n      .ct-content-actions button:disabled{opacity:.5;cursor:wait}.ct-content-actions button span{color:#77ddcf}\n      .ct-content-actions .ct-report-trigger{margin-left:auto;color:#eab3a8}\n      .ct-report-form{display:grid;gap:.75rem;margin-top:1rem;padding:1rem;border:1px solid rgba(234,179,168,.25);border-radius:.85rem;background:rgba(70,31,34,.2)}\n      .ct-report-form>div{display:flex;justify-content:space-between;color:#f2d8d3}.ct-report-form>div button{border:0;background:transparent;color:#f2d8d3;font-size:1.4rem;cursor:pointer}\n      .ct-report-form label{display:grid;gap:.4rem;color:#d6e7e8;font-size:.85rem;font-weight:750}.ct-report-form select,.ct-report-form textarea{width:100%;padding:.7rem;border:1px solid rgba(125,185,194,.28);border-radius:.65rem;background:#0a2634;color:#f2fbfb;font:inherit}\n      .ct-report-form .ct-primary-button{justify-self:start}\n      .ct-discussion-shell{max-width:920px;margin:0 auto;padding:2rem clamp(1rem,3vw,2rem) 4rem}
      .ct-discussion-back{display:inline-flex;align-items:center;gap:.5rem;margin-bottom:1.1rem;color:#8ce8dc;text-decoration:none;font-weight:850}
      .ct-discussion-card,.ct-discussion-replies{padding:clamp(1.1rem,3vw,1.8rem);border:1px solid rgba(117,181,195,.2);border-radius:1.15rem;background:linear-gradient(145deg,rgba(12,43,57,.97),rgba(7,29,42,.98));box-shadow:0 16px 40px rgba(0,0,0,.15)}
      .ct-discussion-meta{display:flex;gap:.7rem;flex-wrap:wrap;color:#7ddace;font-size:.72rem;font-weight:900;letter-spacing:.09em}.ct-discussion-meta b{color:#f3cb62}.ct-discussion-meta i{color:#ffb5a9;font-style:normal}
      .ct-discussion-card h1{margin:1rem 0;color:#f3fbfc;font-size:clamp(1.8rem,5vw,2.7rem);line-height:1.15}
      .ct-discussion-author{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap;color:#9db8c1;font-size:.82rem}.ct-discussion-author strong{color:#d8f1ee}
      .ct-discussion-content{margin-top:1.4rem;color:#d1e2e5;line-height:1.9;white-space:pre-wrap;overflow-wrap:anywhere}
      .ct-discussion-safety{display:flex;align-items:flex-start;gap:.55rem;margin-top:1.5rem;padding:.85rem;border-radius:.75rem;background:rgba(15,75,70,.28);color:#a9e7dc;font-size:.82rem;line-height:1.6}.ct-discussion-safety svg{flex:none}
      .ct-discussion-replies{margin-top:1.2rem}.ct-discussion-replies-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;margin-bottom:1rem}.ct-discussion-replies-heading h2{margin:.35rem 0 0;color:#f3fbfc}.ct-discussion-replies-heading>span{color:#79dace;font-size:.72rem;font-weight:900;letter-spacing:.1em}
      .ct-discussion-reply-list{display:grid;gap:.7rem}.ct-discussion-reply{padding:1rem;border:1px solid rgba(117,181,195,.18);border-radius:.85rem;background:rgba(255,255,255,.025)}.ct-discussion-reply p{margin:.8rem 0 0;color:#c5dadd;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere}
      .ct-discussion-reply-form{display:grid;gap:.65rem;margin-top:1.3rem}.ct-discussion-reply-form label{color:#e1f2f1;font-weight:850}.ct-discussion-reply-form textarea{width:100%;padding:.85rem;border:1px solid rgba(125,185,194,.28);border-radius:.7rem;background:#0a2634;color:#f2fbfb;font:inherit;resize:vertical}.ct-discussion-reply-form textarea:focus{outline:2px solid #64d9cb;outline-offset:2px}.ct-discussion-reply-form .ct-primary-button{justify-self:start}
      .ct-discussion-state{display:grid;justify-items:center;gap:.55rem;padding:2rem 1rem;text-align:center;border:1px dashed rgba(117,181,195,.25);border-radius:1rem;color:#b8cfd4}.ct-discussion-state h2,.ct-discussion-state strong{color:#effafa}.ct-discussion-state p{margin:0}.ct-discussion-state button{padding:.6rem .9rem;border:1px solid rgba(117,181,195,.25);border-radius:.6rem;background:rgba(255,255,255,.05);color:#8ce8dc;font-weight:800}
      .ct-discussion-locked,.ct-discussion-error{color:#ffb5a9}.ct-discussion-notice{color:#8ce8dc}
      @media(max-width:560px){.ct-discussion-shell{padding-top:1rem}.ct-discussion-replies-heading{align-items:flex-start;flex-direction:column}}
    `}</style>
  </main>;
}
