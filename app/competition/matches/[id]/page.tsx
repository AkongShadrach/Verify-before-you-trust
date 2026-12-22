"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock3, ShieldCheck, Trophy, UserRound, Zap } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import CompetitionAudio from "@/components/CompetitionAudio";
import { playGameSound } from "@/app/missions/experience/game-audio";

type MatchRow = {
  id: string;
  invitation_id: string;
  player_one_id: string;
  player_two_id: string;
  starts_at: string;
  ends_at: string;
  status: "preparing" | "countdown" | "active" | "completed" | "cancelled";
  challenge_path_id: string | null;
  duration_seconds: number | null;
  player_one_ready: boolean;
  player_two_ready: boolean;
  countdown_started_at: string | null;
  launched_at: string | null;
};
type PathRow = { id: string; title: string; description: string; active: boolean };
type CompetitionChallenge = {
  id: string; title: string; description: string | null; challenge_type: string;
  difficulty: string; scenario_text: string | null; options: Array<string | { label?: string; text?: string }> | null;
  base_xp: number; bonus_xp: number; mission_order: number | null; time_limit_seconds: number | null;
  mission_id: string; mission_title: string; mission_number: number; path_order: number;
};
type CompetitionScore = { points: number; correct: number; answered: number };
type CompetitionGameData = {
  match: { id: string; ends_at: string; server_time: string };
  challenges: CompetitionChallenge[];
  scores: Record<string, CompetitionScore>;
  answered_challenge_ids: string[];
  answered_challenge_ids_by_player: Record<string, string[]>;
  status: string;
  player_ids: string[];
};

const durations = [5, 10, 15, 20, 30, 45, 60];

export default function CompetitionMatchRoomPage() {
  const params = useParams<{ id: string }>();
  const matchId = params.id;
  const [userId, setUserId] = useState<string | null>(null);
  const [match, setMatch] = useState<MatchRow | null>(null);
  const [paths, setPaths] = useState<PathRow[]>([]);
  const [selectedPath, setSelectedPath] = useState("");
  const [duration, setDuration] = useState(15);
  const [opponentName, setOpponentName] = useState("Your opponent");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [now, setNow] = useState(Date.now());
  const [gameData, setGameData] = useState<CompetitionGameData | null>(null);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [submittingAnswer, setSubmittingAnswer] = useState(false);
  const [answerFeedback, setAnswerFeedback] = useState<{ correct: boolean; points: number; explanation: string | null } | null>(null);
  const [gameLoading, setGameLoading] = useState(false);
  const [finalResult, setFinalResult] = useState<{ scores: Record<string, CompetitionScore>; winner_id: string | null; is_draw: boolean; reason: string; challenge_count: number } | null>(null);
  const finishAttempted = useRef(false);
  const launchAttempted = useRef(false);
  const finalResultRef = useRef<HTMLElement | null>(null);

  const load = useCallback(async (showLoading = false) => {
    if (showLoading) setLoading(true);
    const supabase = createClient();
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) {
      setUserId(null);
      setError("Sign in to enter this competition room.");
      setLoading(false);
      return;
    }
    setUserId(auth.user.id);
    const [{ data: row, error: matchError }, { data: pathRows, error: pathError }] = await Promise.all([
      supabase.from("competition_matches").select("id,invitation_id,player_one_id,player_two_id,starts_at,ends_at,status,challenge_path_id,duration_seconds,player_one_ready,player_two_ready,countdown_started_at,launched_at").eq("id", matchId).maybeSingle(),
      supabase.from("competition_challenge_paths").select("id,title,description,active").eq("active", true).order("sort_order", { ascending: true }),
    ]);
    if (matchError || !row) {
      setError("This competition room is unavailable. It may not be ready yet, or the competition update has not been applied.");
      setMatch(null);
      setLoading(false);
      return;
    }
    if (pathError) setError("Challenge paths could not be loaded. Refresh the page to try again.");
    else setPaths((pathRows ?? []) as PathRow[]);
    const next = row as MatchRow;
    setMatch(next);
    if (next.challenge_path_id) setSelectedPath(next.challenge_path_id);
    if (next.duration_seconds) setDuration(next.duration_seconds / 60);
    // Use the participant-scoped RPC for the opponent's public display fields.
    // Direct profile reads are intentionally restricted to each user's own profile by RLS.
    const { data: myMatches } = await supabase.rpc("get_my_competition_matches");
    const currentMatch = (myMatches ?? []).find((item: { match_id: string }) => item.match_id === matchId);
    if (!currentMatch) { setError("This competition room is unavailable."); setMatch(null); setLoading(false); return; }
    setOpponentName(
      currentMatch?.opponent_display_name?.trim() ||
      (currentMatch?.opponent_username ? `@${currentMatch.opponent_username}` : "Your opponent")
    );
    setError("");
    setLoading(false);
  }, [matchId]);

  useEffect(() => { void load(true); }, [load]);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase.channel(`competition-match-${matchId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "competition_matches", filter: `id=eq.${matchId}` }, () => { void load(); })
      .subscribe();
    // Polling is a deliberate fallback if Realtime is not enabled for this table.
    const poll = window.setInterval(() => { void load(); }, 2500);
    return () => { window.clearInterval(poll); void supabase.removeChannel(channel); };
  }, [matchId, load]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, []); 
  const loadGame = useCallback(async () => {
    if (!match || match.status !== "active") return;
    setGameLoading((current) => current || !gameData);
    try {
      const response = await fetch(`/api/competition/matches/${match.id}`, { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Unable to load the live competition.");
      setGameData(payload as CompetitionGameData);
      setAnsweredIds(payload.answered_challenge_ids ?? []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load the live competition.");
    } finally {
      setGameLoading(false);
    }
  }, [match, gameData]);

  useEffect(() => {
    if (match?.status !== "active") return;
    void loadGame();
    const poll = window.setInterval(() => { void loadGame(); }, 3000);
    return () => window.clearInterval(poll);
  }, [match?.id, match?.status, loadGame]);

  const allChallengeIds = gameData?.challenges.map((challenge) => challenge.id) ?? [];
  const bothPlayersFinished = !!gameData && gameData.player_ids.every((playerId) => {
    const completed = new Set(gameData.answered_challenge_ids_by_player?.[playerId] ?? []);
    return allChallengeIds.length > 0 && allChallengeIds.every((challengeId) => completed.has(challengeId));
  });

  const currentChallenge = gameData?.challenges.find((challenge) => !answeredIds.includes(challenge.id)) ?? null;
  const myScore = userId && gameData?.scores ? gameData.scores[userId] : null;
  const opponentId = match && userId ? (userId === match.player_one_id ? match.player_two_id : match.player_one_id) : null;
  const opponentScore = opponentId && gameData?.scores ? gameData.scores[opponentId] : null;
  const matchSecondsLeft = match ? Math.max(0, Math.ceil((new Date(match.ends_at).getTime() - now) / 1000)) : 0;
  const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;

  useEffect(() => {
    if (match?.status !== "completed" && !finalResult) return;
    const frame = window.requestAnimationFrame(() => {
      finalResultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [match?.status, finalResult]);

  useEffect(() => {
    if (!match || match.status !== "active" || finishAttempted.current) return;
    if (matchSecondsLeft > 0 && !bothPlayersFinished) return;
    finishAttempted.current = true;
    const finalize = async () => {
      try {
        const response = await fetch(`/api/competition/matches/${match.id}/finish`, { method: "POST", cache: "no-store" });
        const payload = await response.json();
        if (response.status === 202) {
          finishAttempted.current = false;
          window.setTimeout(() => setNow(Date.now()), 900);
          return;
        }
        if (!response.ok) throw new Error(payload.error || "The competition could not be finalized.");
        setFinalResult(payload);
        await load();
      } catch (finishError) {
        finishAttempted.current = false;
        setError(finishError instanceof Error ? finishError.message : "The competition could not be finalized.");
      }
    };
    void finalize();
  }, [match?.id, match?.status, matchSecondsLeft, bothPlayersFinished, load]);

  async function submitCompetitionAnswer() {
    if (!match || !currentChallenge || selectedChoice === null || submittingAnswer) return;
    setSubmittingAnswer(true); setError("");
    try {
      const response = await fetch(`/api/competition/matches/${match.id}/challenges/${currentChallenge.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selected_choice_index: selectedChoice }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Your answer could not be submitted.");
      setAnsweredIds((ids) => [...ids, currentChallenge.id]);
      setGameData((previous) => previous ? {
        ...previous,
        scores: payload.scores,
        answered_challenge_ids: [...new Set([...previous.answered_challenge_ids, currentChallenge.id])],
        answered_challenge_ids_by_player: {
          ...previous.answered_challenge_ids_by_player,
          [userId!]: [...new Set([...(previous.answered_challenge_ids_by_player?.[userId!] ?? []), currentChallenge.id])],
        },
      } : previous);
      setAnswerFeedback({ correct: payload.correct, points: payload.points_earned, explanation: payload.explanation ?? null });
      playGameSound(payload.correct ? "correct" : "incorrect");
      setSelectedChoice(null);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Your answer could not be submitted.");
    } finally {
      setSubmittingAnswer(false);
    }
  }


  const isOrganiser = !!match && userId === match.player_one_id;
  const isPlayerOne = !!match && userId === match.player_one_id;
  const myReady = !!match && (isPlayerOne ? match.player_one_ready : match.player_two_ready);
  const otherReady = !!match && (isPlayerOne ? match.player_two_ready : match.player_one_ready);
  const countdownRemaining = useMemo(() => {
    if (!match?.countdown_started_at || match.status !== "countdown") return null;
    return Math.max(0, 5 - Math.floor((now - new Date(match.countdown_started_at).getTime()) / 1000));
  }, [match?.countdown_started_at, match?.status, now]);

  useEffect(() => {
    if (!match || match.status !== "countdown" || !match.countdown_started_at || countdownRemaining !== 0 || launchAttempted.current) return;
    launchAttempted.current = true;
    const launch = async () => {
      const response = await fetch(`/api/competition/matches/${match.id}/notifications`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "launch" }),
      });
      const payload = await response.json();
      if (!response.ok) {
        launchAttempted.current = false;
        setError(payload.error || "The start confirmation is taking longer than expected. Checking the room again…");
        await load();
      } else {
        setNotice("Both players confirmed. Your competition has started!");
        await load();
      }
    };
    void launch();
  }, [match, countdownRemaining, load]);

  async function configure() {
    if (!match || !selectedPath) return;
    setSaving(true); setError(""); setNotice("");
    const { error: rpcError } = await createClient().rpc("configure_competition_match", {
      p_match_id: match.id, p_challenge_path_id: selectedPath, p_duration_seconds: duration * 60,
    });
    if (rpcError) setError(rpcError.message || "We couldn't save the competition settings.");
    else { setNotice("Competition settings saved. Both players must confirm readiness again."); await load(); }
    setSaving(false);
  }

  async function setReady(value: boolean) {
    if (!match) return;
    setSaving(true); setError(""); setNotice("");
    const response = await fetch(`/api/competition/matches/${match.id}/notifications`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "ready", ready: value }),
    });
    const payload = await response.json();
    if (!response.ok) setError(payload.error || "Your readiness could not be updated.");
    else { setNotice(value ? "You're ready. Waiting for your opponent…" : "You're no longer ready. The countdown has been stopped."); await load(); }
    setSaving(false);
  }

  const selected = paths.find(p => p.id === match?.challenge_path_id);
  const countdownText = countdownRemaining === 0 ? "Launching…" : countdownRemaining !== null ? `Starting in ${countdownRemaining}` : "";

  return (
    <main className="room-page">
      <SecurityCommandNav active="competition" />
      <CompetitionAudio active={match?.status === "active"} completed={match?.status === "completed"} />
      <div className="room-shell">
        <Link href="/competition/matches" className="room-back"><ArrowLeft size={16}/> My Competitions</Link>
        <header className="room-hero">
          <div className="room-mark"><Trophy size={25}/></div>
          <span className="room-eyebrow">HEAD-TO-HEAD MATCH ROOM</span>
          <h1>Prepare to compete</h1>
          <p>Choose the challenge, confirm your readiness, and start together.</p>
          <span className={`room-state ${match?.status || ""}`}>{match?.status === "preparing" ? "Preparation" : match?.status === "countdown" ? "Ready check complete" : match?.status === "active" ? "Competition live" : match?.status || "Loading room"}</span>
        </header>

        {error && <div className="room-alert error" role="alert">{error}</div>}
        {notice && <div className="room-alert success" role="status">{notice}</div>}
        {match && isOrganiser && match.status === "preparing" && <a href="#challenge-settings" className="room-organiser-setup-callout"><strong>Action required: configure this match</strong><span>Choose the challenge path and duration before either player can become ready.</span><span className="room-organiser-setup-link">Go to match settings ↓</span></a>}
        {loading && !match ? <div className="room-panel room-loading">Loading your competition room…</div> : !match ? <div className="room-panel">This room could not be opened. <Link href="/competition/invitations">Return to invitations</Link>.</div> : (
          <>
            <section className="room-panel">
              <div className="room-panel-heading"><div><span className="room-label">THE MATCH</span><h2>Both players. One start.</h2></div><ShieldCheck size={22}/></div>
              <div className="room-players">
                <div className="room-player"><span className="room-avatar"><UserRound size={20}/></span><div><strong>You</strong><small>{isPlayerOne ? "Competition organiser" : "Challenger"}</small></div><span className={`room-ready ${myReady ? "yes" : ""}`}>{myReady ? "READY" : "NOT READY"}</span></div>
                <div className="room-player room-opponent-player"><span className="room-avatar"><UserRound size={20}/></span><div><strong>{opponentName}</strong><small>{isPlayerOne ? "Invited player" : "Competition organiser"}</small></div><span className={`room-ready ${otherReady ? "yes" : ""}`}>{otherReady ? "READY" : "WAITING"}</span></div>
              </div>
              <p className="room-hint">{otherReady ? "Your opponent is ready." : "Your opponent will see your confirmation as soon as it is received."}</p>
            </section>

            <section id="challenge-settings" className="room-panel">
              <div className="room-panel-heading"><div><span className="room-label">CHALLENGE SETTINGS</span><h2>Set the competition</h2></div><Zap size={21}/></div>
              {isOrganiser && match.status === "preparing" ? <>
                <label className="room-field-label" htmlFor="challenge-path">Challenge path</label>
                <select id="challenge-path" value={selectedPath} onChange={e => setSelectedPath(e.target.value)}>
                  <option value="">Choose a challenge path</option>
                  {paths.map(path => <option key={path.id} value={path.id}>{path.title}</option>)}
                </select>
                {paths.find(p => p.id === selectedPath)?.description && <p className="room-description">{paths.find(p => p.id === selectedPath)?.description}</p>}
                <label className="room-field-label" htmlFor="match-duration">Competition duration</label>
                <select id="match-duration" value={duration} onChange={e => setDuration(Number(e.target.value))}>
                  {durations.map(minutes => <option key={minutes} value={minutes}>{minutes} minutes</option>)}
                </select>
                <button className="room-primary" onClick={() => void configure()} disabled={saving || !selectedPath}>{saving ? "Saving…" : match.challenge_path_id ? "Update competition settings" : "Save competition settings"}</button>
                <p className="room-hint">Only the organiser can change these settings. Any change resets both players’ Ready confirmations.</p>
              </> : <>
                <div className="room-summary"><strong>{selected?.title || "Challenge path not selected yet"}</strong><span>{match.duration_seconds ? `${match.duration_seconds / 60} minutes` : "Duration pending"}</span></div>
                <p className="room-hint">{isOrganiser ? "Settings are locked once the countdown begins." : "The organiser selects the challenge path and duration. You can review them here."}</p>
              </>}
            </section>

            {match.status === "preparing" || match.status === "countdown" ? <section className="room-panel room-ready-panel">
              {match.status === "countdown" ? <div className="room-countdown"><span> BOTH PLAYERS ARE READY </span><strong>{countdownText}</strong><small>Stay on this page. The start is confirmed by the competition server.</small></div> : <>
                <div className="room-panel-heading"><div><span className="room-label">FINAL CHECK</span><h2>Are you ready?</h2></div><CheckCircle2 size={22}/></div>
                <p className="room-ready-copy">The competition will only begin after both players independently tap Ready.</p>
                <button className={`room-ready-button ${myReady ? "is-ready" : ""}`} onClick={() => void setReady(!myReady)} disabled={saving || !match.challenge_path_id || !match.duration_seconds}>
                  {saving ? "Updating…" : myReady ? "I'm not ready" : "READY — LET'S COMPETE"}
                </button>
                {(!match.challenge_path_id || !match.duration_seconds) && <small className="room-disabled-note">Waiting for the organiser to configure this competition.</small>}
              </>}
            </section> : match.status === "active" ? <section className="room-panel room-live">
              <div className="game-topline"><div><span className="room-label">LIVE HEAD-TO-HEAD</span><h2>{selected?.title || "Competition challenge"}</h2></div><div className="game-timer"><Clock3 size={17}/>{formatTime(matchSecondsLeft)}</div></div>
              <div className="game-scores">
                <div><small>YOUR SCORE</small><strong>{myScore?.points ?? 0}</strong><span>{myScore?.correct ?? 0} correct · {myScore?.answered ?? 0} answered</span></div>
                <div><small>OPPONENT</small><strong>{opponentScore?.points ?? 0}</strong><span>{opponentScore?.correct ?? 0} correct · {opponentScore?.answered ?? 0} answered</span></div>
              </div>
              {gameLoading && !gameData ? <p className="room-hint">Loading the challenge path…</p> : currentChallenge ? <>
                <div className="game-progress"><span>{currentChallenge.mission_title} · Mission {currentChallenge.mission_number}</span><span>{answeredIds.length + 1} / {gameData?.challenges.length ?? 0}</span></div>
                <div className="game-question"><small>{currentChallenge.difficulty} · {currentChallenge.challenge_type.replace(/_/g, " ")}</small><h3>{currentChallenge.title}</h3>{currentChallenge.scenario_text && <p>{currentChallenge.scenario_text}</p>}{currentChallenge.description && <p>{currentChallenge.description}</p>}</div>
                <div className="game-options">
                  {(currentChallenge.options ?? []).map((option, index) => {
                    const label = typeof option === "string" ? option : option.label ?? option.text ?? `Option ${index + 1}`;
                    return <button key={index} className={selectedChoice === index ? "selected" : ""} onClick={() => setSelectedChoice(index)} disabled={submittingAnswer}>{String.fromCharCode(65 + index)}. {label}</button>;
                  })}
                </div>
                {answerFeedback && <div className={`game-feedback ${answerFeedback.correct ? "correct" : "incorrect"}`}><strong>{answerFeedback.correct ? "Correct answer!" : "Not quite."} {answerFeedback.points ? `+${answerFeedback.points} points` : ""}</strong>{answerFeedback.explanation && <p>{answerFeedback.explanation}</p>}</div>}
                <button className="room-primary" onClick={() => void submitCompetitionAnswer()} disabled={selectedChoice === null || submittingAnswer}>{submittingAnswer ? "Submitting answer…" : "Lock in decision"}</button>
              </> : <div className="game-finished"><Trophy size={30}/><h3>{matchSecondsLeft > 0 ? "You've completed every challenge!" : "Competition time is up!"}</h3><p>Final scores are being synchronized. Keep this page open while the match is finalized.</p></div>}
              <p className="room-hint">Your answers are recorded independently. Both players follow the same ordered challenge path.</p>
            </section> : match.status === "completed" ? <section ref={finalResultRef} className="room-panel room-live room-final-result">
              <Trophy size={34}/>
              <span className="room-label">MATCH COMPLETE</span>
              <h2>{finalResult?.is_draw ? "It's a draw!" : finalResult?.winner_id === userId ? "Victory! You won!" : "Competition complete"}</h2>
              <p>{finalResult?.reason === "both_players_finished" ? "Both players completed the challenge path." : "The competition timer has expired."}</p>
              <div className="game-scores">
                <div><small>YOUR FINAL SCORE</small><strong>{(finalResult?.scores ?? gameData?.scores)?.[userId ?? ""]?.points ?? 0}</strong><span>{(finalResult?.scores ?? gameData?.scores)?.[userId ?? ""]?.correct ?? 0} correct answers</span></div>
                <div><small>OPPONENT FINAL SCORE</small><strong>{(finalResult?.scores ?? gameData?.scores)?.[opponentId ?? ""]?.points ?? 0}</strong><span>{(finalResult?.scores ?? gameData?.scores)?.[opponentId ?? ""]?.correct ?? 0} correct answers</span></div>
              </div>
              <p className="room-hint">{finalResult?.challenge_count ?? gameData?.challenges.length ?? 0} challenges in this competition.</p>
              <Link href="/competition/matches" className="room-primary room-result-link">Return to competitions</Link>
            </section> : <section className="room-panel">This competition is {match.status}.</section>}
          </>
        )}
      </div>
      <style jsx global>{`
        .room-page{min-height:100vh;padding:1rem 1rem 7rem;background:radial-gradient(ellipse at 50% -10%,rgba(28,158,197,.18),transparent 38rem),#06131f;color:#edf7fb}.room-shell{width:min(100%,800px);margin:0 auto}.room-back{display:inline-flex;align-items:center;gap:.4rem;color:#a8c3d0;text-decoration:none;font-size:.82rem;margin:.3rem 0 1rem}.room-hero,.room-panel{border:1px solid rgba(99,208,238,.2);border-radius:1.1rem;background:rgba(8,29,44,.9);padding:1.1rem;margin-bottom:.9rem}.room-hero{text-align:center;background:linear-gradient(145deg,rgba(9,50,72,.96),rgba(5,26,42,.97));padding:1.5rem 1rem}.room-mark{width:3rem;height:3rem;display:grid;place-items:center;margin:0 auto .7rem;border-radius:.9rem;color:#ffd76a;background:rgba(244,190,49,.13)}.room-eyebrow,.room-label{font-size:.66rem;letter-spacing:.13em;font-weight:850;color:#67d9ff}.room-hero h1{font-size:clamp(1.8rem,5vw,2.4rem);margin:.35rem 0;color:#f4fbff}.room-hero p{font-size:.86rem;color:#b5ced8;margin:.4rem 0 .8rem}.room-state{display:inline-block;padding:.38rem .65rem;border-radius:999px;background:rgba(83,226,174,.1);color:#84eac2;font-size:.7rem;text-transform:uppercase;font-weight:850}.room-state.countdown{color:#ffe18a;background:rgba(244,190,49,.12)}.room-panel-heading{display:flex;align-items:center;justify-content:space-between;color:#72dfff}.room-panel h2{font-size:1.15rem;color:#f3f9fc;margin:.25rem 0 .85rem}.room-players{display:grid;gap:.55rem;margin-top:.8rem}.room-player{display:flex;align-items:center;gap:.65rem;padding:.7rem;border:1px solid rgba(108,174,199,.14);border-radius:.8rem;background:rgba(255,255,255,.025)}.room-avatar{width:2.3rem;height:2.3rem;display:grid;place-items:center;border-radius:.7rem;background:rgba(83,194,225,.1);color:#79dfff}.room-player>div{flex:1;min-width:0}.room-player strong{display:block;color:#f2f9fc;font-size:.84rem}.room-opponent-player strong{color:#ffd76a!important;text-shadow:none!important;-webkit-text-fill-color:#ffd76a!important;font-weight:900}.room-final-result{scroll-margin-top:1rem}.room-player small{display:block;color:#94b2bf;font-size:.68rem;margin-top:.15rem}.room-ready{font-size:.62rem;font-weight:900;color:#a9c5cf;border-radius:999px;padding:.38rem .5rem;background:rgba(255,255,255,.06)}.room-ready.yes{color:#8ef0c8;background:rgba(83,226,174,.1)}.room-hint,.room-description{font-size:.74rem;color:#9bb9c5;line-height:1.5;margin:.7rem 0 0}.room-field-label{display:block;font-size:.75rem;font-weight:800;color:#cde4ec;margin:.9rem 0 .4rem}.room-panel select{width:100%;border:1px solid rgba(117,205,230,.25);border-radius:.7rem;padding:.78rem;background:#071c2b;color:#effaff;font:inherit;font-size:.84rem}.room-primary,.room-ready-button{width:100%;border:0;border-radius:.75rem;padding:.9rem 1rem;margin-top:1rem;background:#55d7f7;color:#032333;font:inherit;font-size:.83rem;font-weight:900;cursor:pointer}.room-primary:disabled,.room-ready-button:disabled{opacity:.55;cursor:not-allowed}.room-summary{display:flex;align-items:center;justify-content:space-between;gap:.6rem;padding:.8rem;border-radius:.75rem;background:rgba(255,255,255,.035);color:#f0f8fc}.room-summary strong,.game-topline h2{color:#f5fbff!important;-webkit-text-fill-color:#f5fbff!important;opacity:1;font-weight:900;text-shadow:0 1px 8px rgba(0,0,0,.35)}.room-summary span{color:#ffe18a;font-size:.75rem;white-space:nowrap}.room-ready-panel{text-align:center}.room-ready-copy{font-size:.8rem;color:#b5ced8;line-height:1.5}.room-ready-button{background:linear-gradient(90deg,#62e5b6,#8cf0c8);color:#03291e}.room-ready-button.is-ready{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#e8f3f7}.room-disabled-note{display:block;color:#91afbc;font-size:.7rem;margin-top:.6rem}.room-countdown{display:grid;gap:.5rem;padding:.5rem}.room-countdown span{font-size:.68rem;letter-spacing:.12em;color:#7fe9c0;font-weight:900}.room-countdown strong{font-size:clamp(2rem,9vw,3.2rem);color:#ffe18a;font-variant-numeric:tabular-nums}.room-countdown small{font-size:.73rem;color:#a8c5d0}.room-organiser-setup-callout{display:grid;gap:.35rem;margin:.8rem 0;padding:1rem;border:1px solid rgba(255,215,106,.48);border-radius:.9rem;background:linear-gradient(120deg,rgba(95,67,12,.3),rgba(8,37,53,.92));color:#f5fbff;text-decoration:none}.room-organiser-setup-callout strong{color:#ffe18a;font-size:.88rem}.room-organiser-setup-callout span{font-size:.76rem;line-height:1.45;color:#c3d9e2}.room-organiser-setup-callout .room-organiser-setup-link{color:#79e1ff;font-weight:900;margin-top:.15rem}.room-alert{padding:.8rem .9rem;border-radius:.75rem;margin:.7rem 0;font-size:.78rem;line-height:1.45}.room-alert.error{color:#ffb8b8;background:rgba(255,110,110,.08);border:1px solid rgba(255,110,110,.25)}.room-alert.success{color:#9af0c9;background:rgba(83,226,174,.08);border:1px solid rgba(83,226,174,.25)}.room-loading{text-align:center;color:#a9c5cf}.room-live{text-align:center;color:#78e5bc}.room-live h2{margin:.5rem 0}.room-live p{color:#b5ced8;font-size:.82rem;line-height:1.5}.room-live strong{font-size:.76rem;color:#ffe18a}.game-topline{display:flex;justify-content:space-between;align-items:center;gap:.7rem;text-align:left}.game-timer{display:flex;align-items:center;gap:.4rem;padding:.55rem .7rem;border-radius:.7rem;background:rgba(255,225,138,.12);color:#ffe18a;font-size:1.05rem;font-weight:900;font-variant-numeric:tabular-nums}.game-scores{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin:1rem 0}.game-scores>div{display:grid;gap:.25rem;padding:.8rem;border-radius:.8rem;background:rgba(255,255,255,.04);text-align:left}.game-scores small,.game-progress{font-size:.63rem;letter-spacing:.08em;color:#79dfff;font-weight:900}.game-scores strong{font-size:1.65rem;color:#f5fbff}.game-scores span{font-size:.66rem;color:#a8c5d0}.game-progress{display:flex;justify-content:space-between;gap:.5rem;margin:1rem 0 .6rem}.game-question{padding:1rem;border:1px solid rgba(108,174,199,.18);border-radius:.85rem;background:rgba(255,255,255,.025);text-align:left}.game-question small{font-size:.65rem;color:#80dff7;text-transform:uppercase}.game-question h3{font-size:1.15rem;color:#f4fbff;margin:.5rem 0}.game-question p{font-size:.82rem;line-height:1.6;color:#c0d7e0;white-space:pre-wrap}.game-options{display:grid;gap:.55rem;margin-top:.8rem}.game-options button{text-align:left;padding:.85rem;border-radius:.75rem;border:1px solid rgba(117,205,230,.22);background:rgba(255,255,255,.035);color:#e9f6fb;font:inherit;font-size:.8rem;line-height:1.5;cursor:pointer}.game-options button.selected{border-color:#65def8;background:rgba(85,215,247,.13)}.game-options button:disabled{opacity:.7}.game-feedback{margin-top:.8rem;padding:.8rem;border-radius:.75rem;text-align:left;font-size:.78rem}.game-feedback.correct{background:rgba(83,226,174,.1);color:#94f0c8}.game-feedback.incorrect{background:rgba(255,110,110,.1);color:#ffb8b8}.game-feedback p{margin:.4rem 0 0;line-height:1.5}.game-finished{padding:1.4rem;color:#ffe18a}.game-finished h3{color:#f5fbff}.game-finished p{font-size:.8rem;color:#b5ced8}.room-result-link{display:block;text-decoration:none;text-align:center;margin-top:1rem}@media(max-width:520px){.room-page{padding:.8rem .7rem 7rem}.room-panel{padding:.85rem}.room-player{gap:.45rem}.room-player strong{font-size:.78rem}.room-ready{font-size:.56rem;padding:.35rem}.room-summary{align-items:flex-start;flex-direction:column}}
      `}</style>
    </main>
  );
}
