"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import { ShieldCheck, UserRoundSearch } from "lucide-react";

type Question = {
  match_id: string; match_status: string; current_round: number; current_question: number;
  round_name: string; question_id: string; question_number: number; question_text: string;
  options: Array<string | {label?: string; text?: string}>; difficulty: string;
  security_category: string; opens_at: string; closes_at: string; server_time: string;
  is_participant: boolean; has_submitted_answer: boolean;
};
type Scoreboard = {
  match_id: string; match_status: string; current_round: number;
  winning_community_id: string | null; sudden_death_required: boolean;
  rounds: Array<{round_number:number;round_name:string;round_status:string;teams:Array<{team_number:number;community_id:string;score:number;correct_answers:number;response_time_ms:number}>}>;
  teams: Array<{team_number:number;community_id:string;total_score:number;correct_answers:number;total_response_time_ms:number;representatives:Array<{user_id:string;score:number;correct_answers:number;response_time_ms:number}>}>;
};

export default function InterCommunityMatchPage() {
  const {matchId} = useParams<{matchId:string}>();
  const db=useMemo(()=>createClient(),[]);
  const [question,setQuestion]=useState<Question|null>(null);
  const [scoreboard,setScoreboard]=useState<Scoreboard|null>(null);
  const [selected,setSelected]=useState<number|null>(null);
  const [submitted,setSubmitted]=useState(false);
  const [loading,setLoading]=useState(true);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");
  const [serverOffset,setServerOffset]=useState(0);
  const [now,setNow]=useState(Date.now());

  const load=useCallback(async()=>{
    const {data,error:questionError}=await db.rpc("get_intercommunity_match_question",{p_match_id:matchId});
    if(!questionError&&data){
      const q=data as Question;
      setQuestion(q);setScoreboard(null);setSubmitted(Boolean(q.has_submitted_answer));setServerOffset(new Date(q.server_time).getTime()-Date.now());setError("");setLoading(false);
      return;
    }
    // The question RPC intentionally returns no question during a round break,
    // after a question expires, or after the match completes. Ask the match
    // engine to advance its own clock; it is safe to call repeatedly.
    const {data:advanceData,error:advanceError}=await db.rpc("advance_intercommunity_match",{p_match_id:matchId});
    if(advanceError && !/cannot advance from its current status|Match not found/i.test(advanceError.message)){
      setError(advanceError.message);
    }
    const {data:boardData,error:boardError}=await db.rpc("get_intercommunity_match_scoreboard",{p_match_id:matchId});
    if(!boardError&&boardData){
      setScoreboard(boardData as Scoreboard);setQuestion(null);setError("");setLoading(false);
      return;
    }
    if(advanceError && !/current question is still active|two-minute round break is still in progress/i.test(advanceError.message)){
      setError(questionError?.message||advanceError.message);
    } else if(boardError && !/Scoreboard is unavailable during active gameplay/i.test(boardError.message)){
      setError(questionError?.message||boardError.message);
    }
    setQuestion(null);setLoading(false);
  },[db,matchId]);

  useEffect(()=>{void load();const poll=window.setInterval(()=>void load(),2500);const clock=window.setInterval(()=>setNow(Date.now()),250);return()=>{window.clearInterval(poll);window.clearInterval(clock)}},[load]);

  const secondsLeft=question?Math.max(0,Math.ceil((new Date(question.closes_at).getTime()-(now+serverOffset))/1000)):0;

  async function submitAnswer(){
    if(selected===null||busy||!question||submitted)return;
    setBusy(true);setError("");setNotice("");
    const {data,error:submitError}=await db.rpc("submit_intercommunity_match_answer",{
      p_match_id:matchId,p_selected_choice_index:selected
    });
    if(submitError){setError(submitError.message)}
    else{setSubmitted(true);setNotice(data?.message||"Your answer has been recorded.");setSelected(null)}
    setBusy(false);await load();
  }

  const optionLabel=(option:string|{label?:string;text?:string},index:number)=>
    typeof option==="string"?option:option.label||option.text||`Option ${index+1}`;

  const questionParts=(question?.question_text||"").split(/\\n+/);
  const topicTitle=questionParts[0]?.trim()||"Current challenge";
  const questionBody=questionParts.slice(1).join("\\n").trim()||question?.question_text||"";

  return <main className="ic-match-page">
    <SecurityCommandNav active="competition"/>
    <div className="ic-match-shell">
      <Link className="ic-back" href="/competition/communities/intercommunity">← Inter-community competitions</Link>
      <header className="ic-hero"><span>VERIFY BEFORE YOU TRUST · COMMUNITY SHOWDOWN</span><h1>Inter-community match</h1><p>Three rounds. Shared questions. One community victory.</p></header>
      {loading&&!question&&!scoreboard&&<section className="ic-panel ic-center">Connecting to the live match…</section>}
      {error&&<div className="ic-error" role="alert">{error}</div>}
      {notice&&<div className="ic-notice" role="status">{notice}</div>}
      {question&&<section className="ic-panel">
        <div className="ic-round-label">ROUND {question.current_round} OF 3 · QUESTION {question.current_question} OF 10</div>
        <div className="ic-heading-row">
          <div className="ic-category-heading"><ShieldCheck size={27} strokeWidth={2.2}/><span>{question.round_name||"Cybersecurity Awareness"}</span></div>
          <div className="ic-timer">{secondsLeft}s</div>
        </div>
        <div className="ic-topic-heading"><UserRoundSearch size={27} strokeWidth={2.2}/><span>{topicTitle}</span></div>
        <div className="ic-meta"><span>{question.difficulty}</span><span>{(question.security_category||"").replaceAll("_"," ")}</span></div>
        <h3 className="ic-question">{questionBody}</h3>
        {question.is_participant? <>{question.options?.map((option,index)=><button key={index} className={selected===index?"ic-option selected":"ic-option"} disabled={submitted||busy||secondsLeft<=0} onClick={()=>setSelected(index)}><span className="ic-option-letter">{String.fromCharCode(65+index)}.</span><span className="ic-option-text">{optionLabel(option,index)}</span></button>)}
          {submitted?<p className="ic-waiting">Answer received. Wait for the next question or round update. You cannot change a submitted answer.</p>:<button className="ic-submit" disabled={selected===null||busy||secondsLeft<=0} onClick={()=>void submitAnswer()}>{busy?"Submitting…":"Submit answer"}</button>}
        </>:<p className="ic-waiting">You can follow the live match, but only confirmed representatives can submit answers.</p>}
        <p className="ic-footnote">The same question and countdown are shared by all confirmed representatives. Answers are scored by the match engine.</p>
      </section>}
      {scoreboard&&<section className="ic-panel">
        <span className="ic-kicker">{scoreboard.match_status==="completed"?"MATCH COMPLETE":"ROUND BREAK"}</span>
        <h2>{scoreboard.match_status==="completed"?"Final community standings":`Round ${scoreboard.current_round} standings`}</h2>
        {scoreboard.teams.map(team=><div className="ic-score" key={team.community_id}><div><b>{team.team_number===1?"Community 1":"Community 2"}</b><small>{team.correct_answers} correct answers</small></div><strong>{team.total_score} XP</strong></div>)}
        {scoreboard.match_status==="round_break"?<p className="ic-waiting">The two-minute break is in progress. The next round will open automatically when the break ends.</p>:<p className="ic-waiting">This match has been completed. Final results are shown above.</p>}
      </section>}
    </div>
    <style jsx global>{`
      .ic-match-page{min-height:100vh;padding:1rem 1rem 6rem;background:radial-gradient(ellipse at 50% -10%,rgba(28,158,197,.2),transparent 38rem),#06131f;color:#edf7fb}
      .ic-match-shell{width:min(100%,780px);margin:0 auto}.ic-back{display:inline-block;color:#9bdff1;text-decoration:none;margin:.5rem 0 1rem;font-size:.85rem}
      .ic-hero,.ic-panel{border:1px solid rgba(99,208,238,.22);border-radius:1.1rem;background:rgba(8,29,44,.92);padding:clamp(1rem,4vw,1.5rem);margin-bottom:1rem}
      .ic-hero{text-align:center;background:linear-gradient(145deg,rgba(9,50,72,.96),rgba(5,26,42,.97));padding:2rem 1rem}
      .ic-hero span,.ic-kicker{font-size:.68rem;letter-spacing:.12em;font-weight:900;color:#67d9ff}.ic-hero h1{font-size:clamp(1.8rem,6vw,2.5rem);margin:.6rem 0;color:#f4fbff}.ic-hero p,.ic-footnote{color:#abc5d0;font-size:.82rem;line-height:1.6}
      .ic-center{text-align:center;color:#abc5d0}.ic-error,.ic-notice{padding:.85rem;border-radius:.75rem;margin:.8rem 0;line-height:1.5}.ic-error{color:#ffb8b8;background:rgba(255,110,110,.09);border:1px solid rgba(255,110,110,.25)}.ic-notice{color:#9af0c9;background:rgba(83,226,174,.08);border:1px solid rgba(83,226,174,.25)}
      .ic-round-label{font-size:.78rem;letter-spacing:.1em;font-weight:900;color:#67d9ff;margin:.15rem 0 1.1rem}
      .ic-heading-row{display:flex;align-items:center;gap:.8rem;margin-bottom:.8rem}
      .ic-category-heading{display:flex;align-items:center;gap:.75rem;flex:1;min-width:0;width:fit-content;max-width:calc(100% - 4.5rem);padding:.8rem 1rem;border-radius:1rem;background:linear-gradient(100deg,rgba(0,191,190,.2),rgba(0,111,133,.18));color:#69e4e8;font-size:clamp(1.05rem,4vw,1.45rem);font-weight:900;line-height:1.25}
      .ic-category-heading svg{flex:none;color:#68e9e4}
      .ic-category-heading span,.ic-topic-heading span{overflow-wrap:anywhere}
      .ic-timer{flex:none;min-width:4rem;text-align:center;border-radius:1rem;padding:.85rem .65rem;background:rgba(255,225,138,.12);color:#ffe18a;font-size:1.5rem;font-weight:900;font-variant-numeric:tabular-nums}
      .ic-topic-heading{display:flex;align-items:center;gap:.75rem;width:fit-content;max-width:100%;padding:.8rem 1rem;margin:.8rem 0 1rem;border-radius:1rem;background:linear-gradient(100deg,rgba(224,169,26,.18),rgba(138,103,16,.2));color:#ffc43d;font-size:clamp(1.05rem,4vw,1.45rem);font-weight:900;line-height:1.25}
      .ic-topic-heading svg{flex:none;color:#ffc43d}
      .ic-meta{display:flex;gap:.5rem;flex-wrap:wrap;margin:.5rem 0 1rem}.ic-meta span{background:#123447;color:#9bdff1;border-radius:99px;padding:.35rem .6rem;font-size:.65rem;text-transform:uppercase;font-weight:800}
      .ic-question{font-size:clamp(1.05rem,3.5vw,1.35rem);line-height:1.55;color:#f2f9fc;white-space:pre-wrap;margin:1rem 0 1.2rem}
      .ic-option{display:flex;align-items:flex-start;gap:.85rem;width:100%;text-align:left;padding:.9rem;margin:.55rem 0;border-radius:1rem;border:1px solid rgba(28,180,198,.35);background:linear-gradient(110deg,rgba(12,57,72,.6),rgba(255,255,255,.025));color:#e9f6fb;font:inherit;line-height:1.5;cursor:pointer}
      .ic-option-letter{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:2.8rem;height:2.8rem;padding:0 .35rem;border-radius:.75rem;background:rgba(0,196,206,.16);color:#00e0e9;font-weight:950;font-size:1.25rem;line-height:1}
      .ic-option-text{flex:1;min-width:0;padding-top:.25rem}
      .ic-option.selected{border-color:#65def8;background:rgba(85,215,247,.14)}.ic-option:disabled{opacity:.78;cursor:not-allowed}
      .ic-submit{width:100%;padding:.95rem;border:0;border-radius:.8rem;margin-top:.7rem;background:linear-gradient(90deg,#62e5b6,#8cf0c8);color:#03291e;font:inherit;font-weight:900}.ic-submit:disabled{opacity:.5}
      .ic-waiting{padding:.8rem;border-radius:.75rem;background:rgba(83,226,174,.08);color:#a6e9d0;line-height:1.55;font-size:.82rem}.ic-footnote{margin-top:1rem}
      .ic-score{display:flex;justify-content:space-between;align-items:center;gap:.8rem;padding:.9rem;border-radius:.75rem;background:rgba(255,255,255,.04);margin:.6rem 0}.ic-score b,.ic-score strong{color:#f4fbff}.ic-score small{display:block;color:#9bb9c5;margin-top:.25rem}.ic-score strong{color:#ffe18a}
    `}</style>
  </main>;
}
