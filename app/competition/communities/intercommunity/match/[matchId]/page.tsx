"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import CompetitionAudio from "@/components/CompetitionAudio";
import { playGameSound } from "@/app/missions/experience/game-audio";
import { ShieldCheck, UserRoundSearch, Trophy, TrendingUp, Eye } from "lucide-react";

type Question = {
  match_id: string; match_status: string; current_round: number; current_question: number;
  round_name: string; question_id: string; question_number: number; question_text: string;
  options: Array<string | {label?: string; text?: string}>; difficulty: string;
  security_category: string; opens_at: string; closes_at: string; server_time: string;
  is_participant: boolean; has_submitted_answer: boolean;
};
type PublicMatchScore = { match_id:string; match_status:string; current_round:number; current_question:number; teams:Array<{team_number:number;community_id:string;community_name:string;total_points:number;current_round_points:number;correct_answers:number}> };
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
  const [liveScore,setLiveScore]=useState<PublicMatchScore|null>(null);
  const [watcherCount,setWatcherCount]=useState(0);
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
  useEffect(()=>{let mounted=true;const refresh=async()=>{const {data,error}=await db.rpc("get_public_intercommunity_match_score_by_match",{p_match_id:matchId});if(mounted&&!error&&data)setLiveScore(data as PublicMatchScore)};void refresh();const timer=window.setInterval(()=>void refresh(),2000);return()=>{mounted=false;window.clearInterval(timer)}},[db,matchId]);

  const isSpectator = question ? !question.is_participant : Boolean(scoreboard);
  useEffect(()=>{
    if(!isSpectator){setWatcherCount(0);return}
    let mounted=true;
    const watcherKey=`viewer-${Math.random().toString(36).slice(2)}-${Date.now()}`;
    const channel=db.channel(`intercommunity-watch-${matchId}`,{config:{presence:{key:watcherKey}}});
    const refreshCount=()=>{
      const state=channel.presenceState();
      const count=Object.values(state).reduce((total,presences)=>total+presences.length,0);
      if(mounted)setWatcherCount(count);
    };
    channel.on("presence",{event:"sync"},refreshCount);
    channel.subscribe(async(status)=>{
      if(status==="SUBSCRIBED"){
        await channel.track({watcher_key:watcherKey,joined_at:new Date().toISOString()});
        refreshCount();
      }
    });
    const timer=window.setInterval(refreshCount,2000);
    return()=>{mounted=false;window.clearInterval(timer);void channel.untrack();void db.removeChannel(channel)};
  },[db,matchId,isSpectator]);
  const secondsLeft=question?Math.max(0,Math.ceil((new Date(question.closes_at).getTime()-(now+serverOffset))/1000)):0;

  async function submitAnswer(){
    if(selected===null||busy||!question||submitted)return;
    setBusy(true);setError("");setNotice("");
    const {data,error:submitError}=await db.rpc("submit_intercommunity_match_answer",{
      p_match_id:matchId,p_selected_choice_index:selected
    });
    if(submitError){setError(submitError.message)}
    else{setSubmitted(true);setNotice(data?.message||"Your answer has been recorded.");setSelected(null);if(typeof data?.correct === "boolean")playGameSound(data.correct?"correct":"incorrect");else if(typeof data?.is_correct === "boolean")playGameSound(data.is_correct?"correct":"incorrect");}
    setBusy(false);await load();
  }

  const optionLabel=(option:string|{label?:string;text?:string},index:number)=>
    typeof option==="string"?option:option.label||option.text||`Option ${index+1}`;

  const questionParts=(question?.question_text||"").split(/\n+/);
  const topicTitle=questionParts[0]?.trim()||"Current challenge";
  const questionBody=questionParts.slice(1).join("\n").trim()||question?.question_text||"";

  return <main className="ic-match-page">
    <SecurityCommandNav active="competition"/>
    <CompetitionAudio active={Boolean(question) || scoreboard?.match_status === "round_break"} completed={scoreboard?.match_status === "completed"}/>
    <div className="ic-match-shell">
      <Link className="ic-back" href="/competition/communities/intercommunity">← Inter-community competitions</Link>
      <header className="ic-hero"><span>VERIFY BEFORE YOU TRUST · COMMUNITY SHOWDOWN</span><h1>Inter-community match</h1><p>Three rounds. Shared questions. One community victory.</p></header>
      {loading&&!question&&!scoreboard&&<section className="ic-panel ic-center">Connecting to the live match…</section>}
      {error&&<div className="ic-error" role="alert">{error}</div>}
      {notice&&<div className="ic-notice" role="status">{notice}</div>}
      {isSpectator && <div className="ic-watcher-count" aria-live="polite"><Eye size={17}/><strong>{watcherCount.toLocaleString("en-NG")}</strong><span>{watcherCount===1?"person watching":"people watching"} live</span><i/></div>}
      {liveScore?.teams?.length===2 && <section className="ic-live-leaderboard" aria-live="polite">
        <div className="ic-live-board-head"><span><Trophy size={18}/> LIVE LEADERBOARD</span><small>UPDATING EVERY 2 SECONDS</small></div>
        <div className="ic-live-board-teams">{liveScore.teams.map(team=>{const other=liveScore.teams.find(t=>t.community_id!==team.community_id);const leader=team.total_points>(other?.total_points||0);const tied=team.total_points===(other?.total_points||0);return <div key={team.community_id} className={team.team_number===1?"ic-live-team ic-live-blue":"ic-live-team ic-live-purple"}>
          <strong>{team.community_name}</strong><b>{Number(team.total_points||0).toLocaleString("en-NG")} <small>POINTS</small></b>
          <span className={tied?"ic-status-tied":leader?"ic-status-leading":"ic-status-trailing"}>{tied?"LEVEL":leader?"LEADING":"TRAILING"}</span>
          <small className="ic-round-points">Round {liveScore.current_round}: {Number(team.current_round_points||0).toLocaleString("en-NG")} points</small>
        </div>})}</div>
        <div className="ic-progress-wrap"><div className="ic-progress-title"><b>COMBINED MATCH PROGRESS</b><span>{liveScore.match_status==="completed"?"FINAL":liveScore.match_status==="round_break"?"ROUND BREAK":`ROUND ${liveScore.current_round} · QUESTION ${liveScore.current_question}/10`}</span></div>
          <div className="ic-progress-track"><div className="ic-progress-blue" style={{width:`${Math.max(0,Math.min(100,(liveScore.teams[0].total_points/Math.max(1,liveScore.teams[0].total_points+liveScore.teams[1].total_points))*100))}%`}}/><div className="ic-progress-purple"/></div>
          <p>Accumulated points include every completed round and the current round.</p>
        </div>
      </section>}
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
        {scoreboard.teams.map(team=>{const liveTeam=liveScore?.teams.find(item=>item.community_id===team.community_id);return <div className="ic-score" key={team.community_id}><div><b>{liveTeam?.community_name||(team.team_number===1?"Community 1":"Community 2")}</b><small>{team.correct_answers} correct answers</small></div><strong>{team.total_score.toLocaleString("en-NG")} POINTS</strong></div>})}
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
      .ic-live-leaderboard{border:1px solid rgba(78,208,239,.38);border-radius:1.15rem;padding:1rem;margin:0 0 1rem;background:radial-gradient(ellipse at 8% 0%,rgba(0,181,255,.13),transparent 45%),radial-gradient(ellipse at 100% 100%,rgba(190,55,255,.12),transparent 45%),rgba(8,29,44,.94);box-shadow:0 12px 30px rgba(0,0,0,.16)}
      .ic-live-board-head{display:flex;justify-content:space-between;align-items:center;gap:.5rem;margin-bottom:.85rem;color:#73e4f4;font-weight:950;font-size:.78rem;letter-spacing:.07em}.ic-live-board-head span{display:flex;align-items:center;gap:.45rem}.ic-live-board-head small{font-size:.56rem;color:#9ab8c7;letter-spacing:.04em;text-align:right}
      .ic-live-board-teams{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.6rem}.ic-live-team{display:grid;gap:.35rem;min-width:0;padding:.8rem;border-radius:.9rem}.ic-live-team strong{font-size:.78rem;line-height:1.35;overflow-wrap:anywhere;color:#f4fbff!important;text-shadow:0 1px 8px rgba(0,0,0,.28)}.ic-live-team b{font-size:clamp(1.25rem,5vw,1.7rem);color:#fff;white-space:nowrap}.ic-live-team b small{font-size:.58rem;letter-spacing:.06em}.ic-live-blue{background:linear-gradient(145deg,rgba(0,145,240,.25),rgba(8,54,111,.65));border:1px solid rgba(35,215,255,.55);color:#d5f5ff}.ic-live-purple{background:linear-gradient(145deg,rgba(173,52,255,.25),rgba(82,22,120,.65));border:1px solid rgba(225,75,255,.5);color:#f6ddff}
      .ic-live-team>span{font-size:.63rem;font-weight:950;letter-spacing:.08em}.ic-status-leading{color:#83f0bd}.ic-status-trailing{color:#ffb1c3}.ic-status-tied{color:#ffe18a}.ic-live-team .ic-round-points{font-size:.64rem;color:#b2cbd7}
      .ic-progress-wrap{margin-top:.9rem;padding:.8rem;border-radius:.8rem;background:rgba(12,48,65,.8)}.ic-progress-title{display:flex;justify-content:space-between;align-items:center;gap:.5rem;color:#a9eaff!important;font-size:.72rem;font-weight:950;letter-spacing:.045em;text-shadow:0 1px 8px rgba(0,0,0,.35)}.ic-progress-title b{color:#a9eaff!important}.ic-progress-title span{color:#ffe18a!important;text-align:right;font-weight:950}.ic-progress-track{display:flex;height:9px;overflow:hidden;border-radius:99px;background:#63318a;margin:.65rem 0}.ic-progress-blue{height:100%;background:#20c9f4}.ic-progress-purple{display:none}.ic-progress-wrap p{margin:0;color:#9fbac7;font-size:.65rem;line-height:1.45}
      .ic-watcher-count{display:flex;align-items:center;justify-content:center;gap:.55rem;padding:.7rem 1rem;margin:0 0 1rem;border:1px solid rgba(89,221,190,.35);border-radius:999px;background:linear-gradient(100deg,rgba(22,121,108,.2),rgba(14,71,91,.32));color:#a9f3dc;font-size:.82rem}.ic-watcher-count strong{color:#fff;font-size:1.05rem;font-variant-numeric:tabular-nums}
      .ic-watcher-count i{position:relative;display:block;flex:0 0 8px;width:8px;height:8px;border-radius:50%;background:#45e4a5;box-shadow:0 0 10px rgba(69,228,165,.8);animation:ic-live-dot-pulse 1.6s ease-in-out infinite}
      .ic-watcher-count i::after{content:"";position:absolute;inset:-4px;border:1px solid rgba(69,228,165,.75);border-radius:50%;animation:ic-live-dot-ring 1.6s ease-out infinite}
      @keyframes ic-live-dot-pulse{0%,100%{opacity:1;transform:scale(1);box-shadow:0 0 6px rgba(69,228,165,.55)}50%{opacity:.58;transform:scale(.78);box-shadow:0 0 15px rgba(69,228,165,1)}}
      @keyframes ic-live-dot-ring{0%{opacity:.8;transform:scale(.65)}100%{opacity:0;transform:scale(2.1)}}
      @media(prefers-reduced-motion:reduce){.ic-watcher-count i,.ic-watcher-count i::after{animation:none!important}}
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
      .ic-score{display:flex;justify-content:space-between;align-items:center;gap:.8rem;padding:.9rem;border-radius:.75rem;background:rgba(255,255,255,.04);margin:.6rem 0}.ic-panel>.ic-kicker+h2{color:#f4fbff!important;font-size:clamp(1.35rem,4.5vw,1.8rem);font-weight:950;line-height:1.25;text-shadow:0 1px 10px rgba(0,0,0,.35)}.ic-score b,.ic-score strong{color:#f4fbff}.ic-score small{display:block;color:#9bb9c5;margin-top:.25rem}.ic-score strong{color:#ffe18a}
    `}</style>
  </main>;
}
