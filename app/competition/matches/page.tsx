"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Clock3, RefreshCw, Trophy, UserRound } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

type Match = {
  match_id: string;
  invitation_id: string;
  opponent_id: string;
  opponent_display_name: string | null;
  opponent_username: string | null;
  starts_at: string;
  ends_at: string;
  status: "preparing" | "countdown" | "active" | "completed" | "cancelled";
  my_xp_earned: number;
  opponent_xp_earned: number;
  completed_at: string | null;
  competition_my_points?: number | null;
  competition_opponent_points?: number | null;
};

function playerName(m: Match) {
  return m.opponent_display_name?.trim() || (m.opponent_username ? `@${m.opponent_username}` : "Security Player");
}
function timeLeft(endsAt: string) {
  const ms = new Date(endsAt).getTime() - Date.now();
  if (ms <= 0) return "Finishing";
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms % 86400000) / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  return days ? `${days}d ${hours}h remaining` : hours ? `${hours}h ${minutes}m remaining` : `${minutes}m remaining`;
}

export default function CompetitionMatchesPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [highlightedMatchId, setHighlightedMatchId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setMatches([]);
      setError("Sign in to view your competitions.");
      setLoading(false);
      return;
    }
    const { data, error: rpcError } = await supabase.rpc("get_my_competition_matches");
    if (rpcError) {
      setError("Your competitions could not be loaded. Please try again.");
      setMatches([]);
    } else {
      const rows = (data ?? []) as Match[];
      const completedRows = rows.filter((match) => match.status === "completed");
      const scoreResults = await Promise.all(completedRows.map(async (match) => {
        const { data: scoreRows, error: scoreError } = await supabase.rpc(
          "get_competition_match_scores",
          { p_match_id: match.match_id },
        );
        if (scoreError || !scoreRows) return { matchId: match.match_id, scores: null };
        const typedScoreRows = scoreRows as Array<{
          user_id: string;
          total_points: number | null;
          correct_answers: number | null;
          answered_challenges: number | null;
        }>;
        const mine = typedScoreRows.find((score) => score.user_id === auth.user!.id);
        const opponent = typedScoreRows.find((score) => score.user_id === match.opponent_id);
        return {
          matchId: match.match_id,
          scores: {
            mine: Number(mine?.total_points ?? 0),
            opponent: Number(opponent?.total_points ?? 0),
          },
        };
      }));
      const scoresByMatch = new Map(scoreResults.map((result) => [result.matchId, result.scores]));
      setMatches(rows.map((match) => {
        const scores = scoresByMatch.get(match.match_id);
        return scores
          ? { ...match, competition_my_points: scores.mine, competition_opponent_points: scores.opponent }
          : match;
      }));
    }
    setLoading(false);
  }, []);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    if (!matches.length || typeof window === "undefined") return;
    const targetId = new URLSearchParams(window.location.search).get("match");
    if (!targetId || !matches.some((match) => match.match_id === targetId)) return;
    setHighlightedMatchId(targetId);
    const timer = window.setTimeout(() => {
      document.getElementById(`match-${targetId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [matches]);
  const preparing = matches.filter(m => m.status === "preparing" || m.status === "countdown");
  const active = matches.filter(m => m.status === "active");
  const completed = matches.filter(m => m.status === "completed");

  return (
    <main className="matches-page">
            <SecurityCommandNav active="competition"/>
      
      <div className="matches-shell">
        <header className="matches-hero" style={{position:"relative"}}><SecurityHubAccountBar anchored />
          <div className="matches-mark"><Trophy size={25}/></div>
          <p>HEAD-TO-HEAD COMPETITIONS</p>
          <h1 className="matches-title">My Competitions</h1>
          <span>Track the XP you and your opponents earn during each seven-day challenge.</span>
        </header>
        <div className="matches-toolbar"><div><strong>{preparing.length} preparing</strong><span>{active.length} active</span><span>{completed.length} completed</span></div><button onClick={() => void load()} disabled={loading}><RefreshCw size={15}/> Refresh</button></div>
        {error && <div className="matches-alert">{error}</div>}
        {loading ? <div className="matches-empty">Loading your competitions…</div> : !matches.length && !error ? <div className="matches-empty"><Trophy size={25}/><strong>No accepted competitions yet</strong><span>When you accept a challenge or a friend accepts yours, it will appear here.</span><Link href="/competition/invitations">Find a friend to challenge</Link></div> : null}
        {!loading && preparing.length > 0 && <section className="matches-section"><p className="matches-label">READY ROOM</p>{preparing.map(m => <article className="matches-card" key={m.match_id}><div className="matches-card-top"><div className="matches-opponent"><div className="matches-avatar"><UserRound size={18}/></div><div><strong>{playerName(m)}</strong><small>{m.status === "countdown" ? "Both players are ready" : "Waiting for both players to confirm"}</small></div></div><span className="matches-status active">{m.status === "countdown" ? "Starting soon" : "Preparing"}</span></div><Link className="matches-room-link" href={`/competition/matches/${m.match_id}`}>Open preparation room →</Link></article>)}</section>}
        {!loading && active.length > 0 && <section className="matches-section"><p className="matches-label">IN PROGRESS</p>{active.map(m => {
          const mine = Number(m.my_xp_earned || 0);
          const theirs = Number(m.opponent_xp_earned || 0);
          const leader = mine === theirs ? "Currently tied" : mine > theirs ? "You're leading" : `${playerName(m)} is leading`;
          const total = mine + theirs;
          const mineWidth = total ? Math.max(5, Math.min(95, mine / total * 100)) : 50;
          return <article className="matches-card" key={m.match_id}>
            <div className="matches-card-top"><div className="matches-opponent"><div className="matches-avatar"><UserRound size={18}/></div><div><strong>{playerName(m)}</strong><small>Started {new Date(m.starts_at).toLocaleDateString()}</small></div></div><span className="matches-status active"><Clock3 size={13}/>{timeLeft(m.ends_at)}</span></div>
            <div className="matches-score"><div><small>YOUR XP EARNED</small><strong>{mine.toLocaleString()}</strong></div><span className="matches-vs">VS</span><div className="matches-opponent-score"><small>OPPONENT XP</small><strong>{theirs.toLocaleString()}</strong></div></div>
            <div className="matches-bar" role="img" aria-label={`Your share ${mine} XP, opponent share ${theirs} XP`}><span style={{width:`${mineWidth}%`}}/></div>
            <p className="matches-leader">{leader} · {Math.abs(mine-theirs).toLocaleString()} XP difference</p>
          </article>;
        })}</section>}
        {!loading && completed.length > 0 && <section className="matches-section"><p className="matches-label">COMPLETED</p>{completed.map(m => {
          const mine = Number(m.competition_my_points ?? m.my_xp_earned ?? 0);
          const theirs = Number(m.competition_opponent_points ?? m.opponent_xp_earned ?? 0);
          return <article id={`match-${m.match_id}`} className={`matches-card completed${highlightedMatchId === m.match_id ? " matches-card-highlighted" : ""}`} key={m.match_id}><div className="matches-card-top"><div className="matches-opponent"><div className="matches-avatar"><Trophy size={17}/></div><div><strong>{playerName(m)}</strong><small>Ended {new Date(m.completed_at || m.ends_at).toLocaleDateString()}</small></div></div><span className="matches-status completed">Completed</span></div><div className="matches-final"><span>You: <strong>{mine.toLocaleString()} XP</strong></span><span>Opponent: <strong>{theirs.toLocaleString()} XP</strong></span><b>{mine === theirs ? "Draw" : mine > theirs ? "You won" : "Opponent won"}</b></div></article>;
        })}</section>}
        <div className="matches-foot">Final competition scores are calculated from each player's answers in this match. Competition points are separate from regular XP and do not change your level progression.</div>
      </div>
      <style jsx global>{`

        .matches-page{position:relative}
        .matches-page .security-hub-account-bar{position:absolute;top:0;left:0;right:0;width:100%;height:0;padding:0 38px;z-index:70;pointer-events:none}
        .matches-page .security-hub-account-menu{position:absolute;top:86px;right:38px;pointer-events:auto}
        .matches-page .security-hub-account-trigger{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(244,180,0,.62);background:rgba(255,255,255,.92);color:#0b3d5c;border-radius:999px;padding:4px 7px 4px 4px;box-shadow:0 8px 22px rgba(11,61,92,.08),0 0 0 4px rgba(244,180,0,.05)}
        .matches-page .security-hub-account-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0b3d5c;color:#fff;font-size:.95rem;font-weight:900}
        .matches-page .security-hub-account-avatar img,.matches-page .security-hub-account-summary-avatar img{width:100%;height:100%;display:block;object-fit:cover}
        .matches-page .security-hub-account-chevron{transition:transform .18s ease}
        .matches-page .security-hub-account-chevron.open{transform:rotate(180deg)}
        .matches-page .security-hub-account-panel{position:absolute;right:0;top:calc(100% + 10px);width:285px;padding:8px;border:1px solid #d9e2e8;border-radius:18px;background:#fff;color:#17212b;box-shadow:0 18px 45px rgba(11,61,92,.16);z-index:80}
        .matches-page .security-hub-account-summary{display:flex;align-items:center;gap:11px;padding:9px 9px 12px;border-bottom:1px solid #d9e2e8;margin-bottom:5px;min-width:0}
        .matches-page .security-hub-account-summary-avatar{width:46px;height:46px;flex:0 0 auto;overflow:hidden;display:grid;place-items:center;border-radius:50%;background:#0b3d5c;color:#fff;font-weight:900}
        .matches-page .security-hub-account-summary div{min-width:0}
        .matches-page .security-hub-account-summary strong,.matches-page .security-hub-account-summary span,.matches-page .security-hub-account-summary small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .matches-page .security-hub-account-summary strong{font-size:.88rem}
        .matches-page .security-hub-account-summary span{margin-top:2px;color:#64727d;font-size:.72rem}
        .matches-page .security-hub-account-summary small{margin-top:4px;color:#64727d;font-size:.7rem;font-weight:750}
        .matches-page .security-hub-account-summary small i{display:inline-block;width:7px;height:7px;margin-right:5px;border-radius:50%;background:#32b879}
        .matches-page .security-hub-account-link{width:100%;min-height:45px;display:flex;align-items:center;gap:11px;padding:10px 11px;border:0;border-radius:11px;background:transparent;color:inherit;font-size:.82rem;font-weight:750;text-decoration:none;text-align:left;cursor:pointer}
        .matches-page .security-hub-account-link:hover{background:rgba(18,97,141,.08);color:#12618d}
        @media(max-width:760px){.matches-page .security-hub-account-bar{padding:0 18px}.matches-page .security-hub-account-menu{top:100px;right:18px}}
        @media(max-width:560px){.matches-page .security-hub-account-menu{top:175px;right:18px}.matches-page .security-hub-account-avatar{width:50px;height:50px}}
        .matches-page{min-height:100vh;padding:1rem 1rem 7rem;background:radial-gradient(ellipse at 50% -10%,rgba(28,158,197,.18),transparent 38rem),#06131f;color:#edf7fb}.matches-shell{width:min(100%,850px);margin:0 auto}.matches-back{display:inline-flex;align-items:center;gap:.45rem;margin:.25rem 0 1.1rem;color:#a8c3d0;text-decoration:none;font-size:.88rem}.matches-hero{text-align:center;padding:1.5rem 1rem;border:1px solid rgba(99,208,238,.22);border-radius:1.2rem;background:linear-gradient(145deg,rgba(9,50,72,.95),rgba(5,26,42,.96))}.matches-mark{display:grid;place-items:center;width:3.2rem;height:3.2rem;margin:0 auto .8rem;border-radius:1rem;color:#ffd76a;background:rgba(244,190,49,.13);border:1px solid rgba(244,190,49,.36)}.matches-hero>p,.matches-label{font-size:.68rem;letter-spacing:.13em;font-weight:850;color:#67d9ff}.matches-hero>p{margin:0 0 .45rem}.matches-hero h1{font-size:clamp(1.8rem,5vw,2.5rem);margin:0}.matches-title{color:#f4fbff!important;text-shadow:none!important;-webkit-text-fill-color:#f4fbff!important}.matches-hero>span{display:block;color:#b5ced8;font-size:.88rem;margin:.7rem auto 0;max-width:34rem}.matches-toolbar{display:flex;align-items:center;justify-content:space-between;gap:.7rem;margin:1rem 0}.matches-toolbar>div{display:flex;gap:.7rem;align-items:center;font-size:.8rem}.matches-toolbar strong{color:#7de7bd}.matches-toolbar span{color:#9bb8c4}.matches-toolbar button{display:flex;align-items:center;gap:.4rem;border:1px solid rgba(105,207,237,.25);border-radius:.7rem;padding:.55rem .7rem;background:rgba(65,172,207,.08);color:#cdeaf4;font:inherit;font-size:.78rem}.matches-section{margin-top:1rem}.matches-label{margin:.2rem 0 .6rem}.matches-card{padding:1rem;margin:.55rem 0;border:1px solid rgba(111,191,217,.18);border-radius:1rem;background:rgba(8,29,44,.88)}.matches-card-highlighted{scroll-margin-top:1.5rem;border-color:#67dfff;box-shadow:0 0 0 2px rgba(103,223,255,.28),0 0 28px rgba(85,215,247,.2);animation:matches-result-highlight 1.8s ease-out}@keyframes matches-result-highlight{0%,35%{background:rgba(25,93,119,.55)}100%{background:rgba(8,29,44,.88)}}.matches-card-top,.matches-opponent,.matches-score,.matches-final{display:flex;align-items:center;justify-content:space-between;gap:.7rem}.matches-opponent{justify-content:flex-start;min-width:0}.matches-avatar{display:grid;place-items:center;flex:0 0 2.3rem;width:2.3rem;height:2.3rem;border-radius:.7rem;color:#79dfff;background:rgba(83,194,225,.1);border:1px solid rgba(83,194,225,.18)}.matches-opponent>div:last-child{min-width:0}.matches-opponent strong{display:block;font-size:.86rem;overflow-wrap:anywhere;color:#ffd76a!important;text-shadow:none!important;-webkit-text-fill-color:#ffd76a!important;font-weight:850}.matches-opponent small{display:block;color:#91afbc;font-size:.7rem;margin-top:.2rem}.matches-room-link{display:inline-flex;margin-top:.8rem;padding:.6rem .75rem;border-radius:.65rem;background:rgba(85,215,247,.12);border:1px solid rgba(85,215,247,.25);color:#8fe7ff;text-decoration:none;font-size:.74rem;font-weight:850}.matches-status{display:inline-flex;align-items:center;gap:.3rem;padding:.4rem .55rem;border-radius:999px;font-size:.68rem;white-space:nowrap}.matches-status.active{color:#81eac1;background:rgba(83,226,174,.09)}.matches-status.completed{color:#c5d6de;background:rgba(255,255,255,.07)}.matches-score{margin:1.2rem 0 .8rem}.matches-score>div{display:grid;gap:.25rem}.matches-score small{font-size:.62rem;letter-spacing:.06em;color:#91afbc}.matches-score strong{font-size:1.65rem;color:#f5d66f}.matches-opponent-score{text-align:right}.matches-vs{font-size:.68rem;font-weight:900;color:#7396a5}.matches-bar{height:.5rem;border-radius:999px;background:rgba(255,255,255,.09);overflow:hidden}.matches-bar span{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#55d7f7,#61e4b4)}.matches-leader{font-size:.76rem;color:#b4cbd4;margin:.65rem 0 0}.matches-final{flex-wrap:wrap;margin-top:1rem;font-size:.76rem;color:#a9c5cf}.matches-final strong{color:#f5d66f}.matches-final b{color:#80e9bf}.matches-empty{display:grid;justify-items:center;gap:.65rem;text-align:center;padding:2.2rem 1rem;color:#9ab7c3;border:1px solid rgba(111,191,217,.18);border-radius:1rem;background:rgba(8,29,44,.7)}.matches-empty strong{color:#f1f9fc}.matches-empty span{font-size:.82rem;line-height:1.5;max-width:28rem}.matches-empty a{color:#68d9ff;font-weight:850;font-size:.82rem}.matches-alert,.matches-foot{padding:.85rem 1rem;margin-top:1rem;border-radius:.8rem;border:1px solid rgba(111,191,217,.18);background:rgba(8,29,44,.75);color:#a9c5cf;font-size:.78rem;line-height:1.5}.matches-foot{color:#86a7b5}@media(max-width:520px){.matches-page{padding:.8rem .7rem 7rem}.matches-card{padding:.8rem}.matches-card-top{align-items:flex-start;flex-direction:column}.matches-score strong{font-size:1.4rem}.matches-final{align-items:flex-start;flex-direction:column}}
      `}</style>
    </main>
  );
}
