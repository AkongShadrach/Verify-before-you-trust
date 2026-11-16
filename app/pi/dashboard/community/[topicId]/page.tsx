"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowLeft, MessageCircle, Send, ShieldCheck } from "lucide-react";

type Topic = { id:string; pi_uid:string; pi_username:string; category:string; title:string; content:string; status:string; is_pinned:boolean; view_count:number; created_at:string; author:{pi_uid:string;username:string}; is_owner:boolean };
type Reply = { id:string; topic_id:string; pi_uid:string; pi_username:string; content:string; status:string; created_at:string; author:{pi_uid:string;username:string} };
function dateLabel(value:string) { return new Intl.DateTimeFormat("en-NG",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value)); }

export default function PioneerDiscussionPage() {
  const params = useParams<{topicId:string}>();
  const [topic,setTopic] = useState<Topic|null>(null);
  const [replies,setReplies] = useState<Reply[]>([]);
  const [replyText,setReplyText] = useState("");
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");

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
      setTopic(topicData.topic as Topic); setReplies((replyData.replies || []) as Reply[]);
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

  return <main className="ct-pioneer-community">
    <CyberTrustNavigation/>
    <div className="ct-discussion-shell">
      <Link className="ct-discussion-back" href="/pi/dashboard/community"><ArrowLeft size={17}/> Back to Pioneer Community</Link>
      {loading ? <div className="ct-discussion-state">Loading discussion...</div> : error && !topic ? <div className="ct-discussion-state" role="alert"><h2>Discussion unavailable</h2><p>{error}</p><button onClick={()=>void load()}>Try again</button></div> : topic && <>
        <article className="ct-discussion-card">
          <div className="ct-discussion-meta"><span>{topic.category}</span>{topic.is_pinned && <b>PINNED</b>}{topic.status==="locked" && <i>LOCKED</i>}</div>
          <h1>{topic.title}</h1>
          <div className="ct-discussion-author"><span className="ct-topic-avatar">{(topic.pi_username||"P").slice(0,1).toUpperCase()}</span><strong>{topic.pi_username||"Pioneer"}</strong><span>·</span><span>{dateLabel(topic.created_at)}</span><span>·</span><span>{topic.view_count.toLocaleString()} views</span></div>
          <div className="ct-discussion-content">{topic.content}</div>
          <div className="ct-discussion-safety"><ShieldCheck size={18}/> Verify important claims independently. Never share wallet passphrases, private keys, OTPs or passwords.</div>
        </article>
        <section className="ct-discussion-replies">
          <div className="ct-discussion-replies-heading"><div><div className="ct-section-kicker">PIONEER CONVERSATION</div><h2>Replies</h2></div><span>{replies.length} {replies.length===1?"REPLY":"REPLIES"}</span></div>
          {replies.length ? <div className="ct-discussion-reply-list">{replies.map(reply=><article className="ct-discussion-reply" key={reply.id}><div className="ct-discussion-author"><span className="ct-topic-avatar">{(reply.pi_username||"P").slice(0,1).toUpperCase()}</span><strong>{reply.pi_username||"Pioneer"}</strong><span>·</span><span>{dateLabel(reply.created_at)}</span></div><p>{reply.content}</p></article>)}</div> : <div className="ct-discussion-state"><MessageCircle size={25}/><strong>No replies yet</strong><p>Start a constructive conversation with this pioneer.</p></div>}
          {topic.status==="published" ? <form className="ct-discussion-reply-form" onSubmit={submitReply}><label htmlFor="pioneer-reply">Add your reply</label><textarea id="pioneer-reply" value={replyText} onChange={e=>setReplyText(e.target.value)} maxLength={5000} rows={5} placeholder="Write a helpful response..."/><button className="ct-primary-button" disabled={saving||!replyText.trim()}><Send size={17}/>{saving?"Publishing...":"Publish reply"}</button></form> : <p className="ct-discussion-locked">This discussion is locked and no longer accepts replies.</p>}
          {error && <p className="ct-discussion-error" role="alert">{error}</p>}{notice && <p className="ct-discussion-notice" role="status">{notice}</p>}
        </section>
      </>}
    </div>
    <style jsx global>{`
      .ct-discussion-shell{max-width:920px;margin:0 auto;padding:2rem clamp(1rem,3vw,2rem) 4rem}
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
