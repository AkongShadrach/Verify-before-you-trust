"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { Trophy, Users, Swords, Medal, ArrowRight, ShieldCheck, Crown, Activity, RefreshCw, ChartNoAxesCombined, UserRound } from "lucide-react";

type PiUser = { uid: string; username: string };
type PiProgress = { total_xp: number; current_level: number; current_streak?: number };
type Leader = { rank: number | null; id: string; username: string; avatar_url?: string | null; total_xp: number; current_level: number; current_streak: number; is_current_user: boolean };

const competitionAreas = [
  { title: "Challenge a Friend", description: "Find another CybaKong member, send a competition invitation and compete head-to-head.", href: "/pi/dashboard/competition/invitations", label: "Find a competitor", Icon: Swords, tag: "INDIVIDUAL" },
  { title: "My Competitions", description: "Open your preparation rooms, check match readiness, follow active matches and review final results.", href: "/pi/dashboard/competition/matches", label: "View my matches", Icon: Trophy, tag: "MATCH CENTRE" },
  { title: "Competition Record", description: "Review your wins, losses, draws, competition XP, answer accuracy and completed match history.", href: "/pi/dashboard/competition/history", label: "View performance", Icon: ChartNoAxesCombined, tag: "PERFORMANCE" },
  { title: "Community Competitions", description: "Create or join a school, organisation or group, organise events and follow community standings.", href: "/pi/dashboard/competition/communities", label: "Explore communities", Icon: Users, tag: "TEAM COMPETITION" },
  { title: "Inter-Community", description: "Connect communities, challenge other teams, manage rosters and compete in organised team matches.", href: "/pi/dashboard/competition/intercommunity", label: "Open team challenges", Icon: Medal, tag: "COMMUNITY VS COMMUNITY" },
];

export default function CyberTrustCompetitionPage() {
  const [user, setUser] = useState<PiUser | null>(null);
  const [progress, setProgress] = useState<PiProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [myRank, setMyRank] = useState<Leader | null>(null);
  const [leaderboardLoading, setLeaderboardLoading] = useState(true);
  const [leaderboardError, setLeaderboardError] = useState("");
  const [isPublicHost, setIsPublicHost] = useState(false);

  async function load() {
    setLoading(true);
    setError("");
    try {
      if (isPublicHost) { setLoading(false); return; }
      const response = await fetch("/api/pi/auth", { method: "GET", credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.authenticated || !data.user?.uid) throw new Error(data.error || "Your CybaKong session could not be verified.");
      setUser(data.user);
      setProgress(data.progress ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Competition information could not be loaded.");
    } finally {
      setLoading(false);
    }
  }

  async function loadLeaderboard(publicMode = isPublicHost) {
    setLeaderboardLoading(true);
    setLeaderboardError("");
    try {
      const endpoint = publicMode ? "/api/cybakong/competition/leaderboard" : "/api/pi/competition/leaderboard";
      const response = await fetch(endpoint, { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The leaderboard could not be loaded.");
      const normalized = (data.leaders ?? []).map((leader: any) => ({ ...leader, id: publicMode ? leader.user_id : leader.pi_uid })) as Leader[];
      setLeaders(normalized);
      const current = data.currentPlayer ?? normalized.find((leader: Leader) => leader.is_current_user) ?? (normalized.length === 1 ? normalized[0] : null);
      setMyRank(current ? { ...current, id: current.id || (publicMode ? current.user_id : current.pi_uid) } : null);
      if (publicMode) setProgress(data.progress ?? null);
    } catch (err) {
      setLeaderboardError(err instanceof Error ? err.message : "The leaderboard could not be loaded.");
    } finally {
      setLeaderboardLoading(false);
    }
  }
  useEffect(() => {
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = (process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST || "").trim().toLowerCase().split(":")[0];
    const publicMode = hostname !== "pi.verifybeforeyoutrust.com" &&
      hostname !== (process.env.NEXT_PUBLIC_PI_APP_HOST || "").trim().toLowerCase() &&
      (hostname === "cybakong.verifybeforeyoutrust.com" || hostname.endsWith(".vercel.app") || Boolean(configuredPublicHost && hostname === configuredPublicHost));
    setIsPublicHost(publicMode);
    if (publicMode) setLoading(false); else void load();
    void loadLeaderboard(publicMode);
  }, []);

  return <div className="ct-competition-app">
    <CyberTrustNavigation />
    <main className="ct-competition-main">
      <div className="ct-competition-wrap">
        <header className="ct-competition-hero">
          <div className="ct-competition-kicker"><Trophy size={16}/> CYBAKONG · COMPETITIONS</div>
          <div className="ct-competition-hero-grid">
            <div>
              <h1>Competition <span>Centre</span></h1>
              <p>Put your cybersecurity knowledge to the test. Challenge other members, represent your community and earn your place among the strongest defenders.</p>
            </div>
            <div className="ct-competition-emblem"><Trophy size={66}/><span>COMPETE · LEARN · RISE</span></div>
          </div>
          <div className="ct-competition-pills"><span><ShieldCheck size={15}/> Skill-based competition</span><span><Crown size={15}/> Earn recognition</span><span><Activity size={15}/> Track your progress</span></div>
        </header>
          <div className="ct-pi-rank-summary">
            <article className="ct-pi-rank-card">
              <span>YOUR LEADERBOARD RANK</span>
              <strong className="ct-pi-rank-number">{myRank?.rank ? `#${myRank.rank}` : "—"}</strong>
              {myRank && myRank.rank === 1 && <b className="ct-pi-first-place"><Crown size={17}/> 1st Place</b>}
              <p>Based on the players currently listed</p>
            </article>
            <article className="ct-pi-xp-card">
              <span>TOTAL XP EARNED</span>
              <strong className="ct-pi-total-xp">{myRank ? myRank.total_xp.toLocaleString() : (progress?.total_xp ?? 0).toLocaleString()}</strong>
              <b className="ct-pi-level-pill">LEVEL {myRank?.current_level ?? progress?.current_level ?? 1}</b>
              <p>Your current cybersecurity level</p>
            </article>
          </div>


        {error && <div className="ct-competition-error" role="alert"><span>{error}</span><button onClick={() => void load()}><RefreshCw size={15}/> Retry</button></div>}

        <div className="ct-competition-section-head"><div><span>COMPETE YOUR WAY</span><h2>Competition pathways</h2><p>Choose how you want to compete in the CybaKong network.</p></div></div>
        <section className="ct-competition-grid">
          {competitionAreas.map(({title,description,href,label,Icon,tag})=><article className="ct-competition-card" key={title}>
            <div className="ct-competition-card-top"><span className="ct-competition-card-icon"><Icon size={23}/></span><span className="ct-competition-tag">{tag}</span></div>
            <h3>{title}</h3><p>{description}</p>
            <Link href={isPublicHost && title === "Inter-Community" ? "/cybakong/competition/intercommunity" : href}>{label}<ArrowRight size={16}/></Link>
          </article>)}
        </section>

        <section className="ct-pi-leaderboard">
          <div className="ct-pi-live-standings">
            <div className="ct-pi-live-head">
              <div><span>LIVE STANDINGS</span><h2>Top Players</h2></div>
              <button type="button" onClick={() => void loadLeaderboard()} disabled={leaderboardLoading}><RefreshCw size={17} className={leaderboardLoading ? "ct-pi-spin" : ""}/> Refresh</button>
            </div>
            {leaderboardLoading ? <div className="ct-pi-leader-state">Loading competition rankings…</div> :
              leaderboardError ? <div className="ct-pi-leader-state"><strong>Rankings are temporarily unavailable.</strong><span>{leaderboardError}</span><button type="button" onClick={() => void loadLeaderboard()}>Try again</button></div> :
              leaders.length === 0 ? <div className="ct-pi-leader-state"><strong>The leaderboard is ready for its first members.</strong><span>Complete CybaKong learning and security activities to earn XP and appear here.</span></div> : <>
                <div className={`ct-pi-podium ${leaders.length === 1 ? "single-player" : leaders.length === 2 ? "two-players" : ""}`}>
                  {leaders.slice(0,3).map((leader,index)=><article className={`ct-pi-podium-card place-${index+1}`} key={leader.id}>
                    <div className="ct-pi-podium-avatar">{leader.avatar_url ? <img src={leader.avatar_url} alt={leader.username}/> : <UserRound size={34}/>}</div>
                    <span className="ct-pi-podium-medal">{index===0?<Crown size={31}/>:<Medal size={29}/>}</span>
                    <b className="ct-pi-place-label">{["1ST PLACE","2ND PLACE","3RD PLACE"][index]}</b>
                    <strong className="ct-pi-podium-name">{leader.username}</strong>
                    <b className="ct-pi-podium-xp">{leader.total_xp.toLocaleString()} XP</b>
                    <span className="ct-pi-podium-level">Level {leader.current_level}</span>
                  </article>)}
                </div>
                <div className="ct-pi-leader-list">{leaders.map((leader)=><article className={leader.is_current_user?"is-you":""} key={leader.id}>
                  <span className="ct-pi-leader-rank">{leader.rank}</span>
                  <span className="ct-pi-leader-avatar">{leader.avatar_url?<img src={leader.avatar_url} alt={leader.username}/>:<UserRound size={24}/>}</span>
                  <span className="ct-pi-leader-person"><strong>{leader.username}{leader.is_current_user?" (You)":""}</strong><small>Level {leader.current_level} · {leader.current_streak} day streak</small></span>
                  <strong className="ct-pi-leader-xp">{leader.total_xp.toLocaleString()} <small>XP</small></strong>
                </article>)}</div>
              </>}
            <p className="ct-pi-leader-foot">{leaders.length ? `Showing top ${leaders.length} members · ${myRank ? "Your position is highlighted." : "Your rank will appear after your first XP activity."}` : "XP rankings refresh from CybaKong progress records."}</p>
          </div>
        </section>
      </div>
    </main>
    <style jsx global>{`
      .ct-competition-app{min-height:100vh;background:#061722;color:#e8f5f5}.ct-competition-main{margin-left:260px;min-height:100vh;padding:42px 34px 72px}.ct-competition-wrap{max-width:1120px;margin:0 auto}
      .ct-competition-hero{padding:clamp(22px,4vw,42px);border:1px solid #20505a;border-radius:26px;background:radial-gradient(ellipse at 85% 15%,rgba(54,190,171,.2),transparent 45%),linear-gradient(135deg,#103441,#09212d 72%);box-shadow:0 22px 60px rgba(0,0,0,.2)}
      .ct-competition-kicker{display:flex;align-items:center;gap:9px;color:#69d6cb;font-size:12px;font-weight:850;letter-spacing:.14em}.ct-competition-hero-grid{display:grid;grid-template-columns:minmax(0,1fr) 220px;align-items:center;gap:22px;margin-top:22px}
      .ct-competition-hero h1{font-size:clamp(38px,6vw,66px);line-height:1.02;letter-spacing:-.055em;margin:0;color:#effafa}.ct-competition-hero h1 span{color:#69d6cb}.ct-competition-hero p{max-width:690px;color:#a9c6cc;font-size:clamp(15px,1.8vw,18px);line-height:1.75;margin:18px 0 24px}
      .ct-competition-actions{display:flex;gap:11px;flex-wrap:wrap}.ct-competition-primary,.ct-competition-secondary{min-height:48px;padding:0 17px;display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:13px;text-decoration:none;font-size:13px;font-weight:850}
      .ct-competition-primary{background:linear-gradient(110deg,#39d5b2,#72e2ce);color:#062b2b}.ct-competition-secondary{border:1px solid #35636a;background:#123642;color:#b8f1e7}
      .ct-competition-emblem{width:190px;height:190px;border:1px solid rgba(105,214,203,.28);border-radius:34px;background:linear-gradient(145deg,rgba(105,214,203,.13),rgba(4,22,31,.4));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:17px;color:#69d6cb;transform:rotate(3deg)}.ct-competition-emblem span{font-size:9px;letter-spacing:.16em;font-weight:900}
      .ct-competition-pills{display:flex;gap:9px;flex-wrap:wrap;margin-top:28px}.ct-competition-pills span{display:inline-flex;align-items:center;gap:7px;padding:9px 12px;border:1px solid #28535c;border-radius:30px;background:rgba(4,25,34,.45);color:#a9d8d3;font-size:11px;font-weight:700}
      .ct-competition-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:18px 0 35px}.ct-competition-stats article{min-width:0;padding:17px 19px;border:1px solid #204650;border-radius:16px;background:linear-gradient(145deg,#102e3a,#0a202c);display:grid;gap:7px}
      .ct-competition-stat-label{color:#69d6cb;font-size:10px;letter-spacing:.13em;font-weight:900}.ct-competition-stats strong{font-size:clamp(20px,3vw,27px);color:#e2f6f3;overflow-wrap:anywhere}.ct-competition-stats small{color:#83aab1;font-size:11px}
      .ct-competition-section-head{margin-bottom:16px}.ct-competition-section-head>div>span{font-size:10px;letter-spacing:.15em;color:#69d6cb;font-weight:900}.ct-competition-section-head h2{font-size:27px;letter-spacing:-.035em;color:#e9f7f5;margin:6px 0}.ct-competition-section-head p{margin:0;color:#91b0b7;font-size:13px}
      .ct-competition-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.ct-competition-card{padding:22px;border:1px solid #204650;border-radius:19px;background:linear-gradient(145deg,#102c38,#091f2b);min-width:0;display:flex;flex-direction:column;align-items:flex-start}
      .ct-competition-card-top{width:100%;display:flex;justify-content:space-between;align-items:center;gap:10px}.ct-competition-card-icon{width:48px;height:48px;border-radius:14px;background:#153f48;border:1px solid #28616a;color:#69d6cb;display:grid;place-items:center}.ct-competition-tag{font-size:9px;letter-spacing:.1em;color:#79b8b5;font-weight:900;text-align:right}
      .ct-competition-card h3{font-size:21px;color:#e5f5f3;margin:19px 0 8px}.ct-competition-card p{font-size:13px;line-height:1.7;color:#91b0b7;margin:0 0 20px;flex:1}.ct-competition-card>a{display:inline-flex;align-items:center;gap:9px;text-decoration:none;color:#69d6cb;font-size:12px;font-weight:900}
      .ct-competition-leaderboard{display:flex;align-items:flex-start;gap:16px;margin-top:16px;padding:22px;border:1px solid #28535b;border-radius:18px;background:linear-gradient(120deg,#103440,#0b2632)}.ct-competition-leaderboard-icon{width:46px;height:46px;flex:0 0 46px;border-radius:14px;background:#19484b;color:#e7cb76;display:grid;place-items:center}.ct-competition-leaderboard h2{font-size:20px;color:#e6f5f3;margin:5px 0}.ct-competition-leaderboard p{font-size:12px;line-height:1.7;color:#91b0b7;margin:0;max-width:800px}
      .ct-pi-leaderboard{margin-top:16px;border:1px solid #1d4652;border-radius:22px;background:#081f2b;padding:18px}
      .ct-pi-rank-summary{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px}
      .ct-pi-rank-card,.ct-pi-xp-card{min-width:0;min-height:230px;padding:22px;border:1px solid #28545f;border-radius:20px;background:linear-gradient(145deg,#102e3b,#092331);display:flex;flex-direction:column;align-items:flex-start}
      .ct-pi-rank-card>span,.ct-pi-xp-card>span{color:#65cbd0;font-size:12px;line-height:1.8;letter-spacing:.14em;font-weight:900;max-width:190px}
      .ct-pi-rank-number,.ct-pi-total-xp{font-size:clamp(34px,6vw,54px);line-height:1.1;color:#f0ce72;font-weight:950;margin:18px 0 10px;letter-spacing:-.04em}
      .ct-pi-first-place{display:inline-flex;align-items:center;gap:8px;border:1px solid #796d3b;border-radius:30px;padding:10px 14px;background:#263b38;color:#f1d47e;font-size:13px}
      .ct-pi-level-pill{border:1px solid #286274;border-radius:30px;background:#103e4d;color:#91d8e8;padding:9px 14px;font-size:12px;letter-spacing:.04em}
      .ct-pi-rank-card p,.ct-pi-xp-card p{margin:auto 0 0;padding-top:14px;color:#9bb8c1;font-size:14px;line-height:1.55}
      .ct-pi-live-standings{padding:20px;border:1px solid #1c4551;border-radius:22px;background:#071d29}
      .ct-pi-live-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}
      .ct-pi-live-head>div>span{color:#65cbd0;font-size:11px;letter-spacing:.15em;font-weight:900}
      .ct-pi-live-head h2{font-size:28px;letter-spacing:-.04em;color:#edf8f8;margin:8px 0 0}
      .ct-pi-live-head button{display:flex;align-items:center;gap:8px;border:1px solid #2b6170;background:#0c2b39;color:#c0e1e7;border-radius:14px;padding:13px 16px;font-size:13px}
      .ct-pi-podium{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 18px}.ct-pi-podium.single-player{grid-template-columns:minmax(0,1fr);justify-items:center}.ct-pi-podium.single-player .ct-pi-podium-card{width:100%;max-width:260px}.ct-pi-podium.two-players{grid-template-columns:repeat(2,minmax(0,1fr))}
      .ct-pi-podium-card{min-width:0;min-height:270px;padding:17px 10px;border:1px solid #234b58;border-radius:19px;background:#0d2937;display:flex;flex-direction:column;align-items:center;text-align:center}
      .ct-pi-podium-card.place-1{border-color:#887a43;background:linear-gradient(155deg,#293b39,#102d37)}
      .ct-pi-podium-avatar{width:76px;height:76px;overflow:hidden;display:grid;place-items:center;border-radius:50%;border:4px solid #3c7382;background:#123b4a;color:#85d7e7}
      .ct-pi-podium-card.place-1 .ct-pi-podium-avatar{border-color:#d2b65c}
      .ct-pi-podium-avatar img,.ct-pi-leader-avatar img{width:100%;height:100%;object-fit:cover}
      .ct-pi-podium-medal{height:43px;display:grid;place-items:center;color:#d9c16c;margin:7px 0}
      .ct-pi-podium-card.place-2 .ct-pi-podium-medal{color:#c3d6df}.ct-pi-podium-card.place-3 .ct-pi-podium-medal{color:#d9a77b}
      .ct-pi-place-label{color:#9dbbc6;font-size:10px;letter-spacing:.08em;margin-bottom:12px}
      .ct-pi-podium-name{color:#eff8f8;font-size:13px;line-height:1.35;overflow-wrap:anywhere;min-height:35px}
      .ct-pi-podium-xp{color:#f0ce72;font-size:16px;margin-top:10px;white-space:nowrap}
      .ct-pi-podium-level{color:#9dbbc6;font-size:12px;margin-top:12px}
      .ct-pi-leader-list{display:grid;gap:8px}
      .ct-pi-leader-list article{display:grid;grid-template-columns:28px 42px minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px;border:1px solid #1c4551;border-radius:17px;background:#0b2633;min-width:0}
      .ct-pi-leader-list article.is-you{border-color:#3aa997;background:#0c353b}
      .ct-pi-leader-rank{color:#f0ce72;font-size:17px;font-weight:900;text-align:center}
      .ct-pi-leader-avatar{width:40px;height:40px;overflow:hidden;border-radius:50%;border:2px solid #356878;background:#123d4b;color:#86d7e6;display:grid;place-items:center}
      .ct-pi-leader-person{display:grid;gap:5px;min-width:0}.ct-pi-leader-person strong{color:#edf7f7;font-size:13px;overflow-wrap:anywhere}.ct-pi-leader-person small{color:#94b4bf;font-size:11px}
      .ct-pi-leader-xp{color:#f0ce72;font-size:14px;white-space:nowrap}.ct-pi-leader-xp small{color:#a8c1c8;font-size:10px}
      .ct-pi-leader-foot{margin:16px 0 0;color:#86aab4;font-size:10px;text-align:center}
      @media(max-width:620px){.ct-pi-rank-summary{gap:9px}.ct-pi-rank-card,.ct-pi-xp-card{min-height:220px;padding:16px}.ct-pi-rank-card>span,.ct-pi-xp-card>span{font-size:10px}.ct-pi-live-standings{padding:14px}.ct-pi-live-head h2{font-size:24px}.ct-pi-live-head button{padding:11px 12px}.ct-pi-podium{gap:7px}.ct-pi-podium-card{min-height:245px;padding:12px 6px}.ct-pi-podium-avatar{width:62px;height:62px}.ct-pi-podium-name{font-size:11px}.ct-pi-podium-xp{font-size:13px}.ct-pi-leader-list article{grid-template-columns:22px 36px minmax(0,1fr) auto;gap:7px;padding:10px 7px}.ct-pi-leader-avatar{width:34px;height:34px}.ct-pi-leader-person strong{font-size:11px}.ct-pi-leader-person small{font-size:9px}.ct-pi-leader-xp{font-size:11px}}
.ct-pi-leaderboard-head{display:flex;align-items:center;justify-content:space-between;gap:14px}.ct-pi-leaderboard-head h2{font-size:23px;color:#e6f5f3;margin:6px 0}.ct-pi-leaderboard-head p{font-size:12px;color:#91b0b7;margin:0}.ct-pi-leaderboard-head button,.ct-pi-leader-state button{display:flex;align-items:center;gap:7px;border:1px solid #35636a;background:#123642;color:#b8f1e7;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:800}.ct-pi-spin{animation:ct-pi-rotate 1s linear infinite}@keyframes ct-pi-rotate{to{transform:rotate(360deg)}}.ct-pi-my-rank{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:17px 0}.ct-pi-my-rank>div{padding:12px;border-radius:12px;background:#123440;border:1px solid #28545c;display:grid;gap:5px}.ct-pi-my-rank span{font-size:9px;letter-spacing:.1em;color:#69d6cb;font-weight:900}.ct-pi-my-rank strong{font-size:22px;color:#e5f7f3}.ct-pi-leader-list{display:grid;gap:7px;margin-top:17px}.ct-pi-leader-list article{display:grid;grid-template-columns:32px 38px minmax(0,1fr) auto;align-items:center;gap:10px;padding:11px;border:1px solid #204650;border-radius:12px;background:#0c2632;min-width:0}.ct-pi-leader-list article.is-you{border-color:#4acdb5;background:#103b3d}.ct-pi-leader-rank{display:grid;place-items:center;color:#9bb8bd;font-weight:900}.ct-pi-leader-rank.top{color:#e7cb76}.ct-pi-leader-avatar{width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:#17464d;border:1px solid #32746f;color:#8be4d5;font-weight:900}.ct-pi-leader-person{display:grid;gap:4px;min-width:0}.ct-pi-leader-person strong{color:#e5f5f3;font-size:13px;overflow-wrap:anywhere}.ct-pi-leader-person small{color:#8eafb5;font-size:10px}.ct-pi-leader-xp{color:#e7cb76;font-size:13px;white-space:nowrap}.ct-pi-leader-xp small{font-size:9px;color:#a9bfc0}.ct-pi-leader-state{display:grid;justify-items:center;gap:8px;padding:35px 12px;text-align:center;color:#9bb8bd;font-size:12px}.ct-pi-leader-state strong{color:#dff4ef;font-size:14px}.ct-pi-leader-foot{margin:14px 0 0;color:#7fa4aa;font-size:10px;text-align:center}
      .ct-competition-error{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;border:1px solid #704a4d;background:#351f29;color:#f0bec4;border-radius:12px;margin:-18px 0 25px;font-size:12px}.ct-competition-error button{display:inline-flex;align-items:center;gap:7px;border:1px solid #a46b73;background:#4a2b36;color:#f5cbd0;border-radius:8px;padding:8px 10px;font-weight:800}
      @media(max-width:900px){.ct-competition-main{margin-left:0;padding:82px 18px 48px}}@media(max-width:620px){.ct-competition-main{padding:76px 14px 42px}.ct-pi-leaderboard{padding:16px}.ct-pi-leaderboard-head{align-items:flex-start}.ct-pi-my-rank{gap:6px}.ct-pi-my-rank>div{padding:9px}.ct-pi-my-rank strong{font-size:18px}.ct-pi-leader-list article{grid-template-columns:25px 32px minmax(0,1fr) auto;gap:7px;padding:9px 7px}.ct-pi-leader-avatar{width:31px;height:31px}.ct-pi-leader-person strong{font-size:11px}.ct-pi-leader-xp{font-size:11px}.ct-competition-hero{border-radius:20px;padding:22px 18px}.ct-competition-hero-grid{grid-template-columns:1fr}.ct-competition-emblem{display:none}.ct-competition-stats{gap:8px}.ct-competition-stats article{padding:13px 10px}.ct-competition-stats small{font-size:9px}.ct-competition-grid{grid-template-columns:1fr}.ct-competition-card{padding:19px}.ct-competition-section-head h2{font-size:23px}.ct-competition-leaderboard{padding:17px}.ct-competition-error{align-items:flex-start;flex-direction:column}}
    `}</style>
  </div>;
}
