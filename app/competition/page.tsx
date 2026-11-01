"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Crown, Medal, RefreshCw, ShieldCheck, Trophy, UserRound } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import SecurityHubAccountBar from "@/components/SecurityHubAccountBar";

type Player = {
  user_id: string;
  total_xp: number | null;
  level: number | null;
  current_streak: number | null;
  display_name?: string | null;
  username?: string | null;
  avatar_url?: string | null;
};

function playerName(player: Player) {
  return player.display_name?.trim() || (player.username ? `@${player.username}` : "Security Player");
}

export default function CompetitionPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  async function loadLeaderboard() {
    setLoading(true);
    setError(false);
    const supabase = createClient();
    const [{ data: auth }, result] = await Promise.all([
      supabase.auth.getUser(),
      supabase.rpc("get_competition_leaderboard_with_avatars", { p_limit: 50 }),
    ]);
    setUserId(auth.user?.id ?? null);
    if (result.error) {
      setError(true);
      setPlayers([]);
    } else {
      setPlayers((result.data ?? []) as unknown as Player[]);
      setUpdatedAt(new Date());
    }
    setLoading(false);
  }

  useEffect(() => { void loadLeaderboard(); }, []);

  const currentPlayer = userId ? players.find((player) => player.user_id === userId) : undefined;
  const currentRank = currentPlayer ? players.findIndex((player) => player.user_id === userId) + 1 : null;
  const leaders = players.slice(0, 3);

  return (
    <main className="competition-page">
      <SecurityCommandNav active="competition" />
      <div className="competition-shell">
        <header className="competition-hero">
          <SecurityHubAccountBar anchored />
          <div className="competition-mark"><Trophy size={26} /></div>
          <p className="competition-eyebrow">VERIFY BEFORE YOU TRUST</p>
          <h1>Competition Arena</h1>
          <p className="competition-subtitle">Your security skills. Your progress. Your place on the board.</p>
          <div className="competition-pills"><span><ShieldCheck size={15}/> Earn XP by playing</span><span><Trophy size={15}/> Climb the rankings</span></div>
        </header>

        {currentRank && <section className="competition-your-rank" aria-label="Your current ranking and XP">
          <div className="competition-stat-card competition-rank-card">
            <span className="competition-label">YOUR LEADERBOARD RANK</span>
            <strong className="competition-stat-value">#{currentRank}</strong>
            <span className="competition-stat-badge"><Crown size={14} /> {currentRank === 1 ? "1st Place" : currentRank === 2 ? "2nd Place" : currentRank === 3 ? "3rd Place" : `Rank ${currentRank}`}</span>
            <small>Based on the players currently listed</small>
          </div>
          <div className="competition-stat-card competition-xp-card">
            <span className="competition-label">TOTAL XP EARNED</span>
            <strong className="competition-stat-value">{(currentPlayer?.total_xp ?? 0).toLocaleString()}</strong>
            <span className="competition-level-badge">LEVEL {currentPlayer?.level ?? 1}</span>
            <small>Your current cybersecurity level</small>
          </div>
        </section>}

        <section className="competition-panel">
          <div className="competition-panel-head">
            <div><span className="competition-label">LIVE STANDINGS</span><h2 className="competition-top-players">Top Players</h2></div>
            <button className="competition-refresh" onClick={() => void loadLeaderboard()} disabled={loading} aria-label="Refresh leaderboard"><RefreshCw size={16} className={loading ? "competition-spin" : ""}/><span>Refresh</span></button>
          </div>
          {loading ? <div className="competition-state">Loading player standings…</div> :
            error ? <div className="competition-state"><strong>Standings are temporarily unavailable.</strong><span>Please refresh in a moment. Your game progress is not affected.</span></div> :
            players.length === 0 ? <div className="competition-state"><strong>The competition is ready for its first players.</strong><span>Complete game challenges to earn XP and appear here.</span><Link href="/missions">Explore missions</Link></div> :
            <>
              <div className="competition-podium">
                {leaders.map((player, index) => <div className={`competition-podium-card place-${index + 1}`} key={player.user_id}>
                  <span className="competition-podium-avatar">{player.avatar_url ? <img src={player.avatar_url} alt={`${playerName(player)} profile`} loading="lazy" /> : <UserRound size={22}/>}</span><div className="competition-podium-medal">{index === 0 ? <Crown size={19}/> : <Medal size={19}/>}</div>
                  <span className="competition-podium-place">{["1ST PLACE", "2ND PLACE", "3RD PLACE"][index]}</span>
                  <strong>{playerName(player)}</strong>
                  <span className="competition-podium-xp">{(player.total_xp ?? 0).toLocaleString()} XP</span>
                  <small>Level {player.level ?? 1}</small>
                </div>)}
              </div>
              <div className="competition-table">
                {players.map((player, index) => <div className={`competition-row ${player.user_id === userId ? "is-you" : ""}`} key={player.user_id}>
                  <span className={`competition-rank ${index < 3 ? "top-rank" : ""}`}>{index + 1}</span>
                  <span className="competition-avatar">{player.avatar_url ? <img src={player.avatar_url} alt="" loading="lazy" /> : <UserRound size={18}/>}</span>
                  <span className="competition-player"><strong>{playerName(player)}{player.user_id === userId ? " (You)" : ""}</strong><small>Level {player.level ?? 1} · {(player.current_streak ?? 0)} day streak</small></span>
                  <strong className="competition-xp">{(player.total_xp ?? 0).toLocaleString()} <small>XP</small></strong>
                </div>)}
              </div>
              {currentPlayer && <p className="competition-note">You’re highlighted in the standings. Keep completing challenges to improve your rank.</p>}
              {!currentPlayer && userId && <p className="competition-note">Complete your first challenge to enter the standings.</p>}
            </>}
          {updatedAt && <p className="competition-updated">Updated {updatedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>}
        </section>
        <section className="competition-cta"><div><h2 className="competition-cta-title">Challenge your friends</h2><p>Send a competition invitation, respond to challenges, and manage your matches.</p></div><Link href="/competition/invitations">Open invitations <ArrowLeft size={16}/></Link></section>
        <section className="competition-cta"><div><h2 className="competition-cta-title">My Competitions</h2><p>See active head-to-head matches, XP earned during each challenge, and completed results.</p></div><Link href="/competition/matches">View matches <ArrowLeft size={16}/></Link></section>
        <section className="competition-cta"><div><h2 className="competition-cta-title">Community Competitions</h2><p>Create a school, organization, or group community and compare member XP standings.</p></div><Link href="/competition/communities">Explore communities <ArrowLeft size={16}/></Link></section>
        <section className="competition-cta"><div><h2 className="competition-cta-title">Ready to move up?</h2><p>Play missions, make smart decisions, and build your security record.</p></div><Link href="/missions">Play missions <ArrowLeft size={16}/></Link></section>
      </div>
      <style jsx global>{`
        .competition-page{position:relative}
        .competition-page .competition-hero{position:relative}
        .competition-page .security-hub-account-bar{
          position:absolute;
          top:1rem;
          right:1rem;
          left:auto;
          width:auto;
          height:auto;
          padding:0;
          z-index:70;
          pointer-events:auto;
        }
        .competition-page .security-hub-account-menu{position:relative;top:auto;right:auto}
        .competition-page .security-hub-account-trigger{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(244,180,0,.62);background:rgba(255,255,255,.92);color:#0b3d5c;border-radius:999px;padding:4px 7px 4px 4px;box-shadow:0 8px 22px rgba(11,61,92,.08),0 0 0 4px rgba(244,180,0,.05)}
        .competition-page .security-hub-account-avatar{width:48px;height:48px;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#0b3d5c;color:#fff;font-size:.95rem;font-weight:900}
        .competition-page .security-hub-account-avatar img,.competition-page .security-hub-account-summary-avatar img{width:100%;height:100%;display:block;object-fit:cover}
        .competition-page .security-hub-account-chevron{transition:transform .18s ease}
        .competition-page .security-hub-account-chevron.open{transform:rotate(180deg)}
        .competition-page .security-hub-account-panel{position:absolute;right:0;top:calc(100% + 10px);width:285px;padding:8px;border:1px solid #d9e2e8;border-radius:18px;background:#fff;color:#17212b;box-shadow:0 18px 45px rgba(11,61,92,.16);z-index:80}
        .competition-page .security-hub-account-summary{display:flex;align-items:center;gap:11px;padding:9px 9px 12px;border-bottom:1px solid #d9e2e8;margin-bottom:5px;min-width:0}
        .competition-page .security-hub-account-summary-avatar{width:46px;height:46px;flex:0 0 auto;overflow:hidden;display:grid;place-items:center;border-radius:50%;background:#0b3d5c;color:#fff;font-weight:900}
        .competition-page .security-hub-account-summary div{min-width:0}
        .competition-page .security-hub-account-summary strong,.competition-page .security-hub-account-summary span,.competition-page .security-hub-account-summary small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .competition-page .security-hub-account-summary strong{font-size:.88rem}
        .competition-page .security-hub-account-summary span{margin-top:2px;color:#64727d;font-size:.72rem}
        .competition-page .security-hub-account-summary small{margin-top:4px;color:#64727d;font-size:.7rem;font-weight:750}
        .competition-page .security-hub-account-summary small i{display:inline-block;width:7px;height:7px;margin-right:5px;border-radius:50%;background:#32b879}
        .competition-page .security-hub-account-link{width:100%;min-height:45px;display:flex;align-items:center;gap:11px;padding:10px 11px;border:0;border-radius:11px;background:transparent;color:inherit;font-size:.82rem;font-weight:750;text-decoration:none;text-align:left;cursor:pointer}
        .competition-page .security-hub-account-link:hover{background:rgba(18,97,141,.08);color:#12618d}
        @media(max-width:760px){
          .competition-page .competition-hero{padding-top:5.6rem}
          .competition-page .security-hub-account-bar{top:.85rem;right:.85rem}
          .competition-page .security-hub-account-avatar{width:50px;height:50px}
        }
        .competition-page{min-height:100vh;padding:1.25rem 1rem 7rem;background:radial-gradient(ellipse at 50% -10%,rgba(28,158,197,.18),transparent 38rem),#06131f;color:#edf7fb}
        .competition-shell{width:min(100%,920px);margin:0 auto}.competition-back{display:inline-flex;gap:.45rem;align-items:center;color:#a8c3d0;text-decoration:none;font-size:.88rem;margin:.25rem 0 1.2rem}
        .competition-hero{position:relative;overflow:hidden;text-align:center;padding:1.6rem 1.1rem 1.5rem;border:1px solid rgba(99,208,238,.22);border-radius:1.25rem;background:linear-gradient(145deg,rgba(9,50,72,.95),rgba(5,26,42,.96));box-shadow:0 22px 60px rgba(0,0,0,.22)}
        .competition-mark{width:3.5rem;height:3.5rem;display:grid;place-items:center;margin:0 auto .8rem;border-radius:1rem;background:rgba(244,190,49,.13);border:1px solid rgba(244,190,49,.36);color:#ffd76a}.competition-eyebrow,.competition-label{font-size:.69rem;letter-spacing:.13em;font-weight:800;color:#67d9ff}.competition-eyebrow{margin:0 0 .45rem}.competition-hero h1{font-size:clamp(1.8rem,5vw,2.6rem);line-height:1.1;margin:0;color:#f7fcff}.competition-subtitle{color:#b5ced8;margin:.7rem 0 1rem;font-size:.95rem}.competition-pills{display:flex;justify-content:center;gap:.55rem;flex-wrap:wrap}.competition-pills span{display:inline-flex;align-items:center;gap:.35rem;padding:.45rem .65rem;border:1px solid rgba(117,205,230,.18);border-radius:999px;background:rgba(255,255,255,.04);color:#cce0e8;font-size:.75rem}
        .competition-your-rank{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin:1rem 0}.competition-stat-card{display:flex;flex-direction:column;align-items:flex-start;gap:.45rem;min-width:0;padding:1.05rem;border-radius:1rem;background:linear-gradient(145deg,rgba(9,52,73,.9),rgba(4,30,46,.95));border:1px solid rgba(102,206,234,.22)}.competition-rank-card{border-color:rgba(244,190,49,.32);background:linear-gradient(145deg,rgba(91,69,20,.2),rgba(4,30,46,.96) 78%)}.competition-stat-value{display:block;font-size:clamp(1.8rem,6vw,2.5rem);line-height:1.15;letter-spacing:-.035em;color:#ffd76a;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.competition-stat-badge,.competition-level-badge{display:inline-flex;align-items:center;gap:.3rem;border-radius:999px;padding:.32rem .55rem;font-size:.68rem;letter-spacing:.04em;font-weight:850}.competition-stat-badge{background:rgba(244,190,49,.13);border:1px solid rgba(244,190,49,.28);color:#ffe28a}.competition-level-badge{background:rgba(103,217,255,.09);border:1px solid rgba(103,217,255,.22);color:#8de3ff}.competition-stat-card small{color:#a8c5d0;font-size:.74rem;line-height:1.45}.competition-panel{margin-top:1rem;padding:1rem;border:1px solid rgba(111,191,217,.18);border-radius:1.2rem;background:rgba(8,29,44,.86)}.competition-panel-head{display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-bottom:1rem}.competition-panel-head h2{font-size:1.35rem;margin:.2rem 0 0}.competition-top-players{color:#f2f9fc!important;text-shadow:none!important;-webkit-text-fill-color:#f2f9fc!important}.competition-refresh{display:flex;align-items:center;gap:.4rem;border:1px solid rgba(105,207,237,.25);border-radius:.7rem;padding:.55rem .7rem;background:rgba(65,172,207,.08);color:#cdeaf4;font:inherit;font-size:.78rem;cursor:pointer}.competition-refresh:disabled{opacity:.65}.competition-spin{animation:competition-rotate 1s linear infinite}@keyframes competition-rotate{to{transform:rotate(360deg)}}
        .competition-podium{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.55rem;margin-bottom:1.1rem}.competition-podium-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:.35rem;min-width:0;padding:.8rem .35rem;border-radius:.85rem;border:1px solid rgba(112,188,212,.17);background:rgba(255,255,255,.035)}.competition-podium-card.place-1{background:linear-gradient(160deg,rgba(244,190,49,.14),rgba(255,255,255,.025));border-color:rgba(244,190,49,.4)}.competition-podium-avatar{width:2.65rem;height:2.65rem;flex:0 0 2.65rem;display:grid;place-items:center;overflow:hidden;border-radius:50%;border:2px solid rgba(105,207,237,.32);background:rgba(83,194,225,.1);color:#79dfff}.competition-podium-avatar img{width:100%;height:100%;display:block;object-fit:cover}.place-1 .competition-podium-avatar{border-color:rgba(244,190,49,.75)}.competition-podium-medal{color:#f6ce5f}.place-2 .competition-podium-medal{color:#c7d6df}.place-3 .competition-podium-medal{color:#d99b69}.competition-podium-place{font-size:.56rem;letter-spacing:.08em;font-weight:850;color:#9dbac6}.competition-podium-card strong{font-size:.76rem;line-height:1.2;overflow-wrap:anywhere;color:#f4fbff}.competition-podium-xp{font-size:.78rem;color:#ffe17c;font-weight:800}.competition-podium-card small{font-size:.68rem;color:#a8c5d0}
        .competition-table{display:grid;gap:.45rem}.competition-row{display:grid;grid-template-columns:2rem 2.25rem minmax(0,1fr) auto;align-items:center;gap:.6rem;padding:.72rem .55rem;border:1px solid rgba(108,174,199,.11);border-radius:.8rem;background:rgba(255,255,255,.025);min-width:0}.competition-row.is-you{border-color:rgba(72,217,180,.55);background:rgba(34,177,142,.09)}.competition-rank{text-align:center;font-weight:850;color:#8eabb8;font-size:.9rem}.competition-rank.top-rank{color:#ffd76a}.competition-avatar{width:2.1rem;height:2.1rem;display:grid;place-items:center;overflow:hidden;border-radius:50%;background:rgba(83,194,225,.1);border:1px solid rgba(83,194,225,.18);color:#79dfff}.competition-avatar img{width:100%;height:100%;display:block;object-fit:cover}.competition-player{display:grid;gap:.2rem;min-width:0}.competition-player strong{font-size:.82rem;overflow-wrap:anywhere;color:#edf8fc}.competition-player small{font-size:.68rem;color:#94b2bf}.competition-xp{font-size:.85rem;color:#f5d66f;white-space:nowrap}.competition-xp small{font-size:.62rem;color:#a8bdc7}.competition-state{display:grid;justify-items:center;text-align:center;gap:.55rem;padding:2.3rem 1rem;color:#abc4ce;font-size:.88rem}.competition-state strong{color:#f1f9fc;font-size:1rem}.competition-state a{color:#68d9ff;font-weight:800}.competition-note,.competition-updated{font-size:.72rem;color:#89aab7;text-align:center;margin:.9rem 0 0}.competition-cta{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin:1rem 0;padding:1rem;border-radius:1rem;border:1px solid rgba(104,208,236,.18);background:linear-gradient(120deg,rgba(10,49,68,.88),rgba(6,28,43,.9))}.competition-cta h2{font-size:1.1rem;margin:0 0 .35rem}.competition-cta-title{color:#f3f9fc!important;text-shadow:none!important}.competition-cta p{color:#bdd2dc!important}.competition-cta p{font-size:.8rem;color:#a9c5cf;margin:0}.competition-cta a{flex-shrink:0;display:flex;align-items:center;gap:.35rem;padding:.7rem .85rem;border-radius:.75rem;background:#55d7f7;color:#032333;text-decoration:none;font-weight:850;font-size:.8rem}.competition-cta a svg{transform:rotate(180deg)}
        @media(max-width:520px){.competition-page{padding:.8rem .7rem 7rem}.competition-hero{padding:1.25rem .7rem}.competition-panel{padding:.75rem}.competition-podium{gap:.35rem}.competition-podium-card{padding:.7rem .25rem}.competition-podium-card strong{font-size:.69rem}.competition-row{grid-template-columns:1.55rem 1.9rem minmax(0,1fr) auto;gap:.4rem;padding:.65rem .35rem}.competition-avatar{width:1.8rem;height:1.8rem}.competition-player strong{font-size:.74rem}.competition-player small{font-size:.62rem}.competition-xp{font-size:.74rem}.competition-cta{align-items:flex-start;flex-direction:column}.competition-cta a{width:100%;justify-content:center}}
      `}</style>
    </main>
  );
}
