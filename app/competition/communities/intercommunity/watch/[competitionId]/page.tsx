"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";

export default function PublicIntercommunityWatchRedirect() {
  const {competitionId}=useParams<{competitionId:string}>();
  const [message,setMessage]=useState("Connecting you to the live community match…");

  useEffect(()=>{
    let cancelled=false;
    const db=createClient();
    async function openMatch(){
      const {data,error}=await db.rpc("get_public_intercommunity_match_route",{p_competition_id:competitionId});
      if(cancelled)return;
      const match=Array.isArray(data)?data[0]:null;
      if(error||!match?.match_id){
        setMessage(error?.message||"This competition does not have an active match available to watch yet.");
        return;
      }
      window.location.replace("/competition/communities/intercommunity/match/"+match.match_id);
    }
    void openMatch();
    return()=>{cancelled=true};
  },[competitionId]);

  return <main className="ic-watch-redirect">
    <div className="ic-watch-card"><span className="ic-watch-live">● LIVE MATCH</span><h1>Opening the competition</h1><p>{message}</p><a href="/competition/communities">Back to community competitions</a></div>
    <style jsx>{`
      .ic-watch-redirect{min-height:70vh;display:grid;place-items:center;padding:1.5rem;background:#06131f;color:#eef8fc}
      .ic-watch-card{width:min(100%,520px);padding:2rem 1.3rem;text-align:center;border:1px solid rgba(77,213,244,.3);border-radius:1.2rem;background:linear-gradient(145deg,#0a2b42,#111d3b 65%,#281340);box-shadow:0 18px 45px rgba(0,0,0,.25)}
      .ic-watch-live{display:inline-block;padding:.45rem .8rem;border-radius:99px;background:rgba(239,40,83,.16);border:1px solid rgba(255,102,133,.45);color:#ff9db1;font-weight:900;font-size:.75rem}
      .ic-watch-card h1{font-size:1.5rem;margin:1rem 0 .5rem}.ic-watch-card p{color:#b5ccd6;line-height:1.6}.ic-watch-card a{display:inline-block;margin-top:1rem;color:#6fe2ef;font-weight:800;text-decoration:none}
    `}</style>
  </main>;
}
