"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Eye, Flag, LockKeyhole, ShieldCheck, Sparkles, Volume2, VolumeX, Zap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import styles from "./episode.module.css";
import generalStyles from "./general-experience.module.css";
import { playGameAmbience, playGameSound, setGameAudioEnabled, stopGameAmbience, unlockGameAudio } from "./general-game-audio";


const PRE_DECISION_EVIDENCE = [
  { key: "source-check", number: "01", title: "Verify the source", prompt: "Who is behind this request?", detail: "A familiar name, profile, logo, phone number or account handle can be copied. Treat the identity as unverified until you confirm it through a separate channel you already trust." },
  { key: "request-check", number: "02", title: "Examine the request", prompt: "What are they asking you to do?", detail: "Identify the exact action being requested: payment, transfer, login, approval, link visit, personal information, OTP, PIN, password or wallet secret. Never provide a secret or approve access just because someone asks." },
  { key: "pressure-check", number: "03", title: "Look for pressure and warning signs", prompt: "Are urgency, secrecy or fear being used?", detail: "Threats, rushed deadlines, emotional pressure and instructions to keep the request secret can interfere with careful judgement. Pause and verify the claim independently before acting." },
] as const;

type Choice = string | { label: string };
type Challenge = {
  id: string; slug: string; title: string; description: string | null;
  challenge_type: string; difficulty: string; scenario_text: string;
  options: Choice[]; explanation?: string | null; warning_signs?: string[] | null;
  mission_order: number; time_limit_seconds: number | null;
};
type Mission = {
  id: string; slug: string; title: string; briefing: string | null;
  objective: string | null; challenge_count: number; completion_xp: number;
};
type SavedEvent = { event_key: string; event_type: string; option_id: string | null; payload: Record<string, unknown> | null };
type BranchDetail = { id: "controlled" | "exposed"; title: string; scene: string; consequence: string; followUpEvidence: { key: string; title: string; detail: string }[] };
type AnswerFeedback = { isCorrect: boolean; explanation: string; warningSigns: string[]; selectedIndex: number | null; riskScore: number; riskDelta: number; consequence: string; path: "controlled" | "exposed"; branch?: BranchDetail | null };
type PioneerProgress = { total_xp: number; current_level: number };

async function readJson(response: Response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

export default function CyberTrustAdventureEpisodePage() {
  const params = useParams<{ missionSlug: string }>();
  const missionSlug = params.missionSlug;
  const [mission, setMission] = useState<Mission | null>(null);
  const [campaignTitle, setCampaignTitle] = useState("");
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [attemptId, setAttemptId] = useState("");
  const [attemptStatus, setAttemptStatus] = useState<"in_progress" | "completed" | "unknown">("unknown");
  const [answers, setAnswers] = useState<Record<string, AnswerFeedback>>({});
  const [evidence, setEvidence] = useState<Record<string, boolean>>({});
  const [current, setCurrent] = useState(0);
  const [riskScore, setRiskScore] = useState(30);
  const [selected, setSelected] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState<Record<string, unknown> | null>(null);
  const [investigationScore, setInvestigationScore] = useState<Record<string, unknown> | null>(null);
  const [incidentReview, setIncidentReview] = useState<Record<string, unknown> | null>(null);
  const [restored, setRestored] = useState(false);
  const [pioneerProgress, setPioneerProgress] = useState<PioneerProgress | null>(null);
  const [showOpening, setShowOpening] = useState(true);
  const [openingStage, setOpeningStage] = useState<"identity" | "story">("identity");
  const [avatarId, setAvatarId] = useState("akong");
  const [storyStep, setStoryStep] = useState(0);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    setGameAudioEnabled(soundOn);
    if (!soundOn) { stopGameAmbience(); return; }
    playGameAmbience(showOpening ? "cinematic" : "gameplay");
  }, [soundOn, showOpening]);

  useEffect(() => () => stopGameAmbience(), []);

  useEffect(() => {
    try {
      const savedAvatar = window.localStorage.getItem("vbyt-game-avatar-v1");
      if (savedAvatar === "akong" || savedAvatar === "alex" || savedAvatar === "julia") setAvatarId(savedAvatar);
    } catch {
      // Character selection remains available when local storage is disabled.
    }
  }, []);

  const refreshPioneerProgress = useCallback(async () => {
    try {
      const response = await fetch("/api/pi/auth", { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) return;
      const data = await response.json();
      if (data.authenticated && data.progress && Number.isFinite(data.progress.total_xp) && Number.isFinite(data.progress.current_level)) {
        setPioneerProgress({ total_xp: data.progress.total_xp, current_level: data.progress.current_level });
      }
    } catch {
      // The completed episode remains valid even if the optional progress refresh is unavailable.
    }
  }, []);

  const answeredCount = Object.keys(answers).length;
  const challenge = challenges[current];
  const progress = challenges.length ? Math.round((answeredCount / challenges.length) * 100) : 0;

  const restoreEvents = useCallback((events: SavedEvent[], rows: Challenge[]) => {
    const restoredAnswers: Record<string, AnswerFeedback> = {};
    const restoredEvidence: Record<string, boolean> = {};
    for (const event of events) {
      const payload = event.payload || {};
      const challengeId = typeof payload.challenge_id === "string" ? payload.challenge_id : "";
      if (!challengeId) continue;
      if (event.event_type === "decision" && payload.source === "cybertrust_adventure") {
        const index = Number(payload.selected_index ?? event.option_id);
        const row = rows.find((item) => item.id === challengeId);
        if (row) restoredAnswers[challengeId] = {
          isCorrect: payload.is_correct === true,
          explanation: typeof payload.explanation_snapshot === "string"
            ? payload.explanation_snapshot : row.explanation || "Your previously saved decision is restored.",
          warningSigns: Array.isArray(payload.warning_signs_snapshot)
            ? payload.warning_signs_snapshot.filter((item): item is string => typeof item === "string")
            : Array.isArray(row.warning_signs) ? row.warning_signs : [],
          selectedIndex: Number.isInteger(index) ? index : null,
          riskScore: Number.isInteger(payload.risk_after) ? Number(payload.risk_after) : 30,
          riskDelta: Number.isInteger(payload.risk_delta) ? Number(payload.risk_delta) : 0,
          consequence: typeof payload.consequence === "string" ? payload.consequence : "Your saved decision has been restored.",
          path: payload.is_correct === true ? "controlled" : "exposed",
          branch: payload.branch && typeof payload.branch === "object" ? payload.branch as BranchDetail : null,
        };
      }
      if (event.event_type === "evidence_step" && payload.source === "cybertrust_adventure" &&
        typeof payload.step_key === "string") {
        restoredEvidence[`${challengeId}:${payload.step_key}`] = true;
      }
    }
    setAnswers(restoredAnswers);
    const savedDecisions = events.filter((event) => event.event_type === "decision" && event.payload?.source === "cybertrust_adventure");
    const lastSavedDecision = savedDecisions[savedDecisions.length - 1];
    const savedRisk = Number(lastSavedDecision?.payload?.risk_after);
    setRiskScore(Number.isInteger(savedRisk) ? Math.max(0, Math.min(100, savedRisk)) : 30);
    setEvidence(restoredEvidence);
    const firstUnanswered = rows.findIndex((row) => !restoredAnswers[row.id]);
    setCurrent(firstUnanswered === -1 ? Math.max(0, rows.length - 1) : firstUnanswered);
    setRestored(true);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch(`/api/pi/adventure/episodes/${encodeURIComponent(missionSlug)}`, { credentials: "same-origin", cache: "no-store" });
        const episode = await readJson(response);
        if (!active) return;
        let episodeChallenges = episode.challenges || [];
        setMission(episode.mission);
        setCampaignTitle(episode.campaign?.title || "CyberTrust Adventure");
        setChallenges(episodeChallenges);
        // Historical completed episodes bypass the start RPC and remain strictly read-only.
        let attempt: { id: string; status: string };
        if (episode.completedAttempt?.id && episode.completedAttempt?.status === "completed") {
          attempt = episode.completedAttempt;
        } else {
          const startResponse = await fetch("/api/pi/adventure/attempts", {
            method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ missionSlug }),
          });
          const started = await readJson(startResponse);
          if (!active) return;
          attempt = started.attempt;
          episodeChallenges = started.challenges || episodeChallenges;
          setMission(started.mission || episode.mission);
          setCampaignTitle(started.campaign?.title || episode.campaign?.title || "CyberTrust Adventure");
          setChallenges(episodeChallenges);
        }
        setAttemptId(attempt.id);
        const eventResponse = await fetch(`/api/pi/adventure/attempts/${attempt.id}/events`, { credentials: "same-origin", cache: "no-store" });
        const saved = await readJson(eventResponse);
        if (!active) return;
        restoreEvents(saved.events || [], episodeChallenges);
        const authoritativeStatus = saved.attempt?.status === "completed" || attempt.status === "completed"
          ? "completed" : "in_progress";
        setAttemptStatus(authoritativeStatus);
        if (authoritativeStatus === "completed") {
          // Completed attempts are locked; retrieve their report without reopening the investigation.
          const reportResponse = await fetch(`/api/pi/adventure/attempts/${attempt.id}/complete`, {
            method: "POST", credentials: "same-origin",
          });
          const report = await readJson(reportResponse);
          if (!active) return;
          setComplete(report);
          setShowOpening(false);
          setInvestigationScore(report.investigationScore || null);
          setIncidentReview(report.incidentReview || null);
          await refreshPioneerProgress();
        }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "The episode could not be loaded.");
      }
    }
    if (missionSlug) load();
    return () => { active = false; };
  }, [missionSlug, restoreEvents, refreshPioneerProgress]);

  const submitAnswer = async () => {
    if (!challenge || selected === null || !attemptId || attemptStatus !== "in_progress" || complete || answers[challenge.id]) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/answers`, {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: challenge.id, selectedIndex: selected }),
      });
      const result = await readJson(response);
      setAnswers((old) => ({ ...old, [challenge.id]: result.answer }));
      playGameSound(result.answer?.isCorrect ? "correct" : "incorrect");
      if (Number.isInteger(result.answer?.riskScore)) setRiskScore(result.answer.riskScore);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Your answer could not be saved.");
    } finally { setBusy(false); }
  };

  const inspectEvidence = async (stepKey: string) => {
    if (!attemptId || !challenge || attemptStatus !== "in_progress" || complete || evidence[`${challenge.id}:${stepKey}`]) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/events`, {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId: challenge.id, action: "opened", stepKey }),
      });
      await readJson(response);
      setEvidence((old) => ({ ...old, [`${challenge.id}:${stepKey}`]: true }));
      playGameSound("unlock");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The evidence step could not be saved.");
    } finally { setBusy(false); }
  };

  const finishEpisode = async () => {
    if (!attemptId || attemptStatus !== "in_progress" || complete) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`/api/pi/adventure/attempts/${attemptId}/complete`, {
        method: "POST", credentials: "same-origin",
      });
      const result = await readJson(response);
      setComplete(result);
      playGameSound("complete");
      setInvestigationScore(result.investigationScore || null);
      setIncidentReview(result.incidentReview || null);
      await refreshPioneerProgress();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The episode could not be completed.");
    } finally { setBusy(false); }
  };

  const savedAnswer = challenge ? answers[challenge.id] : undefined;
  const inspectedClueCount = challenge ? PRE_DECISION_EVIDENCE.filter((item) => evidence[`${challenge.id}:${item.key}`]).length : 0;
  const preDecisionComplete = inspectedClueCount === PRE_DECISION_EVIDENCE.length;
  const isLast = current === challenges.length - 1;
  const avatars = [
    { id: "akong", name: "Akong", role: "The Scam Defender", motto: "Spot the deception. Protect what matters.", image: "/character/akong.jpg", fullBodyImage: "/character/akong-fullbody.png" },
    { id: "alex", name: "Alex", role: "The Scam Spotter", motto: "Every red flag tells a story.", image: "/character/alex.jpg", fullBodyImage: "/character/alex-fullbody.png" },
    { id: "julia", name: "Julia", role: "The Cyber Guardian", motto: "Stay alert. Stay secure. Stay one step ahead.", image: "/character/julia.jpg", fullBodyImage: "/character/julia-fullbody.png" },
  ];
  const selectedAvatar = avatars.find((avatar) => avatar.id === avatarId) || avatars[0];
  const openingLines = [
    mission?.briefing || "A new situation needs your attention. Slow down and establish what is really happening.",
    challenge?.scenario_text || mission?.objective || "Examine the available details before deciding what to do.",
    "The details matter. Inspect the scene, identify warning signs and separate evidence from assumptions.",
    mission?.objective || "Your objective: investigate carefully, make safe decisions and protect what matters.",
  ];

  if (error && !mission) return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area"><div className={styles.loadError}><h1>Adventure unavailable</h1><p>{error}</p><Link href="/pi/dashboard/adventure">Return to story library</Link></div></section></main>;
  if (!mission || !challenges.length || !restored) return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area"><div className={styles.loading}><Sparkles/><h2>Preparing your story…</h2><p>Loading your episode and restoring saved progress.</p></div></section></main>;

  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation/>
      <section className="ct-main-area">
        <header className={styles.topbar}>
          <Link href="/pi/dashboard/adventure"><ArrowLeft size={16}/> Story library</Link>
          <span><ShieldCheck size={15}/> PIONEER ADVENTURE</span>
          <button type="button" className={styles.soundToggle} onClick={() => { if (!soundOn) unlockGameAudio(); else setGameAudioEnabled(false); setSoundOn((value) => !value); }} aria-pressed={soundOn} aria-label={soundOn ? "Turn sound off" : "Turn sound on"}>{soundOn ? <Volume2 size={17}/> : <VolumeX size={17}/>} {soundOn ? "Sound on" : "Sound off"}</button>
        </header>
        <div className={styles.wrap}>
          <section className={styles.briefing}>
            <div className={styles.briefingCopy}>
              <span className={styles.kicker}>{campaignTitle.toUpperCase()} · FIELD EPISODE</span>
              <h1>{mission.title}</h1>
              <p>{mission.briefing || mission.objective}</p>
              <div className={styles.objective}><Flag size={17}/><div><b>YOUR OBJECTIVE</b><span>{mission.objective || "Investigate carefully, make safe decisions and protect what matters."}</span></div></div>
            </div>
            <div className={styles.briefingMark}><div><ShieldCheck size={48}/></div><span>STOP · VERIFY · STAY SAFE</span></div>
          </section>

          <section className={styles.riskPanel}>
            <div><span>LIVE SITUATION RISK</span><strong>{riskScore} / 100</strong></div>
            <div className={styles.riskTrack}><span style={{ width: `${riskScore}%` }} /></div>
            <small>{riskScore < 30 ? "Risk is being contained. Keep verifying." : riskScore < 60 ? "Some exposure remains. Choose carefully." : "Elevated exposure. Prioritise containment and trusted recovery."}</small>
          </section>
          <section className={styles.progressPanel}>
            <div><span>EPISODE PROGRESS</span><strong>{answeredCount} / {challenges.length} decisions</strong></div>
            <div className={styles.progressTrack}><span style={{ width: `${progress}%` }}/></div>
            <small>{progress}% complete · Your decisions are saved to your Pi Pioneer profile</small>
          </section>

          {complete ? (
            <section className={styles.completion}>
              <div className={styles.completeIcon}><CheckCircle2 size={42}/></div>
              <span className={styles.kicker}>MISSION ACCOMPLISHED</span>
              <h2>You completed this episode.</h2>
              <p>Your decisions have been recorded. Your reward is part of your unified Pioneer progression.</p>
              <div className={styles.xpAward}><Zap size={20}/><strong>{String((complete.completion as Record<string, unknown> | undefined)?.xpAwarded ?? 0)}</strong><span>XP AWARDED</span></div>
              {pioneerProgress && <div className={styles.pioneerBalance}><span>UPDATED PIONEER PROGRESSION</span><strong>Level {pioneerProgress.current_level}</strong><b>{pioneerProgress.total_xp.toLocaleString()} total XP</b></div>}
              {incidentReview && <section className={styles.incidentReview}>
                <span className={styles.kicker}>INCIDENT RECONSTRUCTION</span>
                <p>{String(incidentReview.summary || "")}</p>
                <div className={styles.incidentStats}><span>{String(incidentReview.evidenceCount ?? 0)} evidence items recorded</span><span>{String(incidentReview.inspectedScenes ?? 0)} scenes inspected</span><span>Final risk: {String(incidentReview.finalRisk ?? 0)}/100</span></div>
                <div className={styles.incidentTimeline}>
                  {((incidentReview.timeline || []) as Record<string, unknown>[]).map((item, index) => <article key={String(item.order ?? index)}>
                    <span className={styles.timelineNumber}>{String(index + 1).padStart(2, "0")}</span>
                    <div><b>{String(item.title || "Investigation step")}</b>
                      <small className={item.isCorrect ? styles.timelineGood : styles.timelineWarn}>{item.isCorrect ? "SAFER DECISION" : "EXPOSURE INCREASED"}</small>
                      <p><strong>Your action:</strong> {String(item.selectedAnswer || "")}</p>
                      {typeof item.consequence === "string" && <p><strong>Consequence:</strong> {item.consequence}</p>}
                      {typeof item.explanation === "string" && <p><strong>Lesson:</strong> {item.explanation}</p>}
                      {Array.isArray(item.evidence) && item.evidence.length > 0 && <ul>{(item.evidence as {title:string;detail:string}[]).map((e) => <li key={e.title}><b>{e.title}:</b> {e.detail}</li>)}</ul>}
                      {Number.isInteger(item.riskBefore) && <small>Risk movement: {String(item.riskBefore)} → {String(item.riskAfter)}</small>}
                    </div>
                  </article>)}
                </div>
                {Array.isArray(incidentReview.missedWarningSigns) && incidentReview.missedWarningSigns.length > 0 && <div className={styles.missedWarnings}>
                  <b>WARNING SIGNS TO REVISIT</b>
                  <ul>{(incidentReview.missedWarningSigns as {stage:string;warning:string}[]).map((item,index)=><li key={index}><strong>{item.stage}:</strong> {item.warning}</li>)}</ul>
                </div>}
              </section>}
              {investigationScore && <section className={styles.debriefScore}>
                <span className={styles.kicker}>INVESTIGATION PERFORMANCE</span>
                <div className={styles.scoreHeadline}><strong>{String(investigationScore.total ?? 0)}<small>/100</small></strong><span>{String(investigationScore.grade ?? "Completed")}</span></div>
                <p>Your score reflects decision quality, evidence collection, investigation discipline and risk containment.</p>
                <div className={styles.scoreRows}>
                  {Object.entries((investigationScore.breakdown || {}) as Record<string, Record<string, unknown>>).map(([key, item]) => <div key={key}><span>{key === "decisionQuality" ? "Decision quality" : key === "evidenceCollection" ? "Evidence collection" : key === "investigationDiscipline" ? "Investigation discipline" : "Risk containment"}</span><b>{String(item.score ?? 0)} / {String(item.max ?? 0)}</b></div>)}
                </div>
              </section>}
              <Link href="/pi/dashboard/adventure">Return to Adventure library <ArrowRight size={16}/></Link>
            </section>
          ) : showOpening ? (
            <section className={generalStyles.stage}>
              <div className={generalStyles.sceneGlow} aria-hidden="true" />
              <div className={generalStyles.sceneGrid} aria-hidden="true" />
              {openingStage === "identity" ? (
                <div className={generalStyles.avatarPicker}>
                  <p className={generalStyles.kicker}>YOUR IN-GAME IDENTITY</p>
                  <h1>Choose the face that represents you.</h1>
                  <p className={generalStyles.avatarIntro}>Choose your cyber identity before entering this episode. Your Pi identity and saved progress remain unchanged.</p>
                  <div className={generalStyles.avatarGrid}>
                    {avatars.map((avatar) => (
                      <button key={avatar.id} type="button" className={`${generalStyles.avatarOption} ${avatarId === avatar.id ? generalStyles.avatarOptionSelected : ""}`} onClick={() => { setAvatarId(avatar.id); try { window.localStorage.setItem("vbyt-game-avatar-v1", avatar.id); } catch {} }} aria-pressed={avatarId === avatar.id}>
                        <span className={generalStyles.avatarPortrait} style={{ backgroundImage: `url("${avatar.image}")` }} />
                        <span className={generalStyles.avatarName}>{avatar.name}</span><span className={generalStyles.avatarStyle}>{avatar.role}</span>
                        <span className={generalStyles.avatarMotto}>“{avatar.motto}”</span>
                        {avatarId === avatar.id && <span className={generalStyles.avatarChosen}>SELECTED</span>}
                      </button>
                    ))}
                  </div>
                  <button type="button" className={generalStyles.primaryButton} onClick={() => { unlockGameAudio(); playGameSound("startEpisode"); setOpeningStage("story"); setStoryStep(0); }}>Use this character <ArrowRight size={18}/></button>
                  <p className={generalStyles.avatarNote}>You can change your game identity later.</p>
                </div>
              ) : (
                <div className={generalStyles.introScene}>
                  <div className={generalStyles.characters}>
                    <div className={generalStyles.sceneDivider} aria-hidden="true" />
                    <div className={generalStyles.photoPanel + " " + generalStyles.scammerPanel}>
                      <div className={generalStyles.personPhoto + " " + generalStyles.scammerPhoto} style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049405160-9b800f5645f5?auto=format&fit=crop&fm=jpg&q=85&w=1200)" }} role="img" aria-label="Hooded anonymous figure representing an unverified contact" />
                      <span className={generalStyles.maskHood} aria-hidden="true" /><span className={generalStyles.hackerLaptop} aria-hidden="true"><span /></span>
                      <span className={generalStyles.characterLabel}>UNKNOWN CONTACT</span><span className={generalStyles.scammerFlag}>UNVERIFIED</span>
                    </div>
                    <div className={generalStyles.photoDivider} aria-hidden="true" />
                    <div className={generalStyles.photoPanel + " " + generalStyles.playerCharacterPanel}>
                      <div className={generalStyles.personPhoto + " " + generalStyles.fullBodyPersonPhoto} style={{ backgroundImage: `url("${selectedAvatar.fullBodyImage}")` }} role="img" aria-label={`Full-body character: ${selectedAvatar.name}`} />
                      <span className={generalStyles.characterLabel}>YOU · {selectedAvatar.name.toUpperCase()}</span><span className={generalStyles.playerIdentity}>{selectedAvatar.role}</span>
                    </div>
                  </div>
                  <div className={generalStyles.storyText} aria-live="polite">
                    <p className={generalStyles.kicker}>{campaignTitle.toUpperCase()} · FIELD BRIEFING</p>
                    <p className={generalStyles.fictionalStoryLabel}>FICTIONAL ADVENTURE <span aria-hidden="true">·</span> REAL-WORLD SECURITY LESSONS</p>
                    <h1>{storyStep === 0 ? mission?.title : storyStep === 1 ? "The situation develops." : storyStep === 2 ? "Look beyond the first impression." : "Your mission begins now."}</h1>
                    <p className={generalStyles.storyLine}>{openingLines[storyStep]}</p>
                    <div className={generalStyles.introNavigator} aria-label="Introduction navigation">
                      <button type="button" className={generalStyles.introNavArrow} onClick={() => setStoryStep((value) => Math.max(0, value - 1))} disabled={storyStep === 0} aria-label="Previous introduction section"><ArrowLeft size={21}/><span>BACK</span></button>
                      <div className={generalStyles.lineProgress} role="group" aria-label={`Introduction section ${storyStep + 1} of ${openingLines.length}`}>{openingLines.map((_, index) => <button key={index} type="button" className={`${generalStyles.lineSegment} ${index <= storyStep ? generalStyles.lineActive : ""}`} aria-label={`Go to introduction section ${index + 1}`} onClick={() => setStoryStep(index)} />)}</div>
                      <button type="button" className={generalStyles.introNavArrow} onClick={() => setStoryStep((value) => Math.min(openingLines.length - 1, value + 1))} disabled={storyStep >= openingLines.length - 1} aria-label="Next introduction section"><span>NEXT</span><ArrowRight size={21}/></button>
                    </div>
                    <p className={generalStyles.introNavHint}>Use BACK and NEXT to move through the story, or tap a segment to jump to it.</p>
                  </div>
                  <div className={generalStyles.introActions}>
                    <button className={generalStyles.skipButton} onClick={() => setOpeningStage("identity")}>Change identity</button>
                    {storyStep === openingLines.length - 1 && <button className={generalStyles.primaryButton} onClick={() => { unlockGameAudio(); playGameSound("enterChallenge"); setShowOpening(false); }}>Enter episode <ArrowRight size={18}/></button>}
                  </div>
                </div>
              )}
            </section>
          ) : (
            <section className={styles.playArea}>
              <aside className={styles.stageRail}>
                <span className={styles.kicker}>MISSION PATH</span>
                {challenges.map((item, index) => (
                  <button key={item.id} className={index === current ? styles.stageActive : answers[item.id] ? styles.stageDone : styles.stage} onClick={() => { setCurrent(index); setSelected(null); }}>
                    <span>{answers[item.id] ? <CheckCircle2 size={16}/> : String(index + 1).padStart(2, "0")}</span><b>{item.title}</b>
                  </button>
                ))}
                <div className={styles.railHint}><LockKeyhole size={14}/> Your progress is linked to your Pi identity.</div>
              </aside>
              <article className={styles.challengePanel}>
                <div className={styles.challengeHeader}>
                  <div><span className={styles.kicker}>DECISION {String(current + 1).padStart(2, "0")} / {String(challenges.length).padStart(2, "0")}</span><h2>{challenge.title}</h2></div>
                  <span className={styles.difficulty}>{challenge.difficulty}</span>
                </div>
                {challenge.description && <p className={styles.challengeDescription}>{challenge.description}</p>}
                {current > 0 && answers[challenges[current - 1]?.id]?.branch && <div className={styles.branchCarry}><span className={styles.kicker}>YOUR PREVIOUS DECISION SHAPED THIS SCENE</span><p>{answers[challenges[current - 1].id].branch?.scene}</p></div>}
                <div className={styles.scene}><span>THE SITUATION</span><p>{challenge.scenario_text}</p></div>

                <div className={styles.evidenceBlock}>
                  <div className={styles.evidenceTitle}><Eye size={17}/><b>INVESTIGATE BEFORE YOU DECIDE</b></div>
                  <p>Inspect all three clues. Each inspection is saved to your Pi-linked episode so you can return without losing progress.</p>
                  <div className={styles.investigationProgress}>
                    <span>{inspectedClueCount} OF {PRE_DECISION_EVIDENCE.length} CLUES INSPECTED</span>
                    <div><i style={{ width: `${(inspectedClueCount / PRE_DECISION_EVIDENCE.length) * 100}%` }}/></div>
                  </div>
                  <div className={styles.preDecisionClues}>
                    {PRE_DECISION_EVIDENCE.map((item) => {
                      const isInspected = !!evidence[`${challenge.id}:${item.key}`];
                      return <article key={item.key} className={isInspected ? styles.clueInspected : styles.clueCard}>
                        <div><span>{item.number}</span><section><strong>{item.title}</strong><small>{item.prompt}</small></section></div>
                        {isInspected && <p>{item.detail}</p>}
                        <button type="button" disabled={attemptStatus !== "in_progress" || busy || isInspected} onClick={() => inspectEvidence(item.key)}>
                          {isInspected ? <><CheckCircle2 size={14}/> Inspected and saved</> : busy ? "Saving…" : "Inspect clue"}
                        </button>
                      </article>;
                    })}
                  </div>
                  {!preDecisionComplete && <p className={styles.investigationLock}><LockKeyhole size={14}/> Inspect all three clues to unlock your decision.</p>}
                  {preDecisionComplete && <p className={styles.investigationReady}><CheckCircle2 size={14}/> Investigation complete. Your decision is now unlocked.</p>}
                </div>
                <div className={styles.choiceHeading}><span>WHAT WOULD YOU DO?</span><small>Choose the safest response</small></div>
                <div className={styles.choices}>
                  {challenge.options.map((option, index) => (
                    <button key={index} disabled={attemptStatus !== "in_progress" || !!savedAnswer || busy || !preDecisionComplete} onClick={() => setSelected(index)} className={savedAnswer?.selectedIndex === index ? styles.choiceSaved : selected === index ? styles.choiceSelected : styles.choice}>
                      <span>{String.fromCharCode(65 + index)}</span><b>{typeof option === "string" ? option : option.label}</b>{savedAnswer?.selectedIndex === index && <CheckCircle2 size={17}/>}
                    </button>
                  ))}
                </div>
                {savedAnswer ? (
                  <div className={savedAnswer.isCorrect ? styles.feedbackGood : styles.feedbackWarn}>
                    <div className={styles.branchOutcome}>
                      <span>{savedAnswer.isCorrect ? "CONTROLLED PATH" : "EXPOSURE PATH"}</span>
                      <b>{savedAnswer.consequence}</b>
                      <small>Risk {savedAnswer.riskDelta > 0 ? "+" : ""}{savedAnswer.riskDelta} · Current risk {savedAnswer.riskScore}/100</small>
                    </div>
                    <div><b>{savedAnswer.isCorrect ? "A strong decision." : "There was a safer option."}</b><span>{savedAnswer.explanation}</span></div>
                    {savedAnswer.warningSigns.length > 0 && <ul>{savedAnswer.warningSigns.map((sign) => <li key={sign}>{sign}</li>)}</ul>}
                    {savedAnswer.branch && <div className={styles.branchEvidence}>
                      <span className={styles.kicker}>BRANCH: {savedAnswer.branch.title}</span>
                      <p>{savedAnswer.branch.scene}</p>
                      <b>FOLLOW-UP EVIDENCE</b>
                      <div className={styles.branchEvidenceList}>{savedAnswer.branch.followUpEvidence.map((item) => <div key={item.key}><strong>{item.title}</strong><span>{item.detail}</span><button type="button" disabled={attemptStatus !== "in_progress" || busy || !!evidence[`${challenge.id}:${item.key}`]} onClick={() => inspectEvidence(item.key)}>{evidence[`${challenge.id}:${item.key}`] ? "Evidence recorded" : "Record evidence"}</button></div>)}</div>
                    </div>}
                    <button onClick={() => { if (isLast) finishEpisode(); else { setCurrent((value) => value + 1); setSelected(null); } }} disabled={attemptStatus !== "in_progress" || busy}>
                      {isLast ? "Complete episode" : "Continue to next decision"} <ArrowRight size={16}/>
                    </button>
                  </div>
                ) : (
                  <button className={styles.submit} disabled={attemptStatus !== "in_progress" || selected === null || busy || !preDecisionComplete} onClick={submitAnswer}>
                    {busy ? "Saving your decision…" : "Confirm decision"} <ChevronRight size={17}/>
                  </button>
                )}
                {error && <p className={styles.inlineError} role="alert">{error}</p>}
                <div className={styles.challengeFoot}><Volume2 size={14}/> Take your time. Verify before you trust.</div>
              </article>
            </section>
          )}
          <footer className={styles.footer}>CYBERTRUST ADVENTURE <span>STOP. VERIFY. STAY SAFE.</span></footer>
        </div>
      </section>
    </main>
  );
}
