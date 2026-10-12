"use client";

import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Volume2, VolumeX, ShieldCheck, RotateCcw, CheckCircle2, XCircle, Trophy, Zap, LockKeyhole } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import styles from "./experience.module.css";

const GAME_AVATAR_KEY = "vbyt-game-avatar-v1";
const gameAvatars = [
  { id: "alex", name: "Alex", style: "The Scam Defender", motto: "Spot the deception. Protect what matters.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&h=650&q=85" },
  { id: "jordan", name: "Jordan", style: "The Scam Spotter", motto: "Every red flag tells a story.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&h=650&q=85" },
  { id: "sam", name: "Sam", style: "The Cyber Guardian", motto: "Stay alert. Stay secure. Stay one step ahead.", image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=500&h=650&q=85" },
];


type Option = string | { label?: string; text?: string };
type Challenge = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  challenge_type: string;
  scenario_text: string | null;
  options: Option[] | null;
  base_xp: number;
  bonus_xp: number;
  mission_order: number;
  time_limit_seconds: number | null;
};
type Mission = {
  id: string;
  title: string;
  briefing: string | null;
  mission_number: number;
  campaign_id: string;
  challenge_count: number;
  completion_xp: number;
};
type Outcome = {
  correct: boolean;
  timed_out: boolean;
  xp_earned: number;
  mission_completion_xp?: number;
  explanation: string | null;
  current_level: number;
  current_streak: number;
  mission_completed: boolean;
  mission_score?: number;
  mission_total?: number;
  badges_awarded?: string[];
};

function optionText(option: Option) {
  if (typeof option === "string") return option;
  return option.label ?? option.text ?? "Answer";
}

export default function InteractiveExperiencePage() {
  const supabase = useMemo(() => createClient(), []);
  const [stage, setStage] = useState<"avatar" | "intro" | "decision" | "outcome" | "complete" | "signin">("avatar");
  const [avatarId, setAvatarId] = useState("alex");
  const [missionSlug, setMissionSlug] = useState("the-friendly-stranger");
  const [lineIndex, setLineIndex] = useState(0);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [mission, setMission] = useState<Mission | null>(null);
  const [seasonNumber, setSeasonNumber] = useState(1);
  const [seasonTitle, setSeasonTitle] = useState("The Art of Deception");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [challengeStartedAt, setChallengeStartedAt] = useState<string | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sessionXp, setSessionXp] = useState(0);
  const [correctIds, setCorrectIds] = useState<Set<string>>(new Set());
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
  const [lastResult, setLastResult] = useState<Outcome | null>(null);
  const [retryMode, setRetryMode] = useState(false);

  // Always show the submitted answer from the top of its full, scrollable result screen.
  useLayoutEffect(() => {
    if (stage !== "outcome" && stage !== "complete") return;
    // Both answer feedback and episode completion should start at their headline.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [stage, outcome]);

  useEffect(() => {
    let active = true;
    async function loadMission() {
      try {
        const requestedMissionSlug = new URLSearchParams(window.location.search).get("mission") || "the-friendly-stranger";
        const isUrgencyMission = requestedMissionSlug === "the-urgency-game";
        setMissionSlug(requestedMissionSlug);
        const [{ data: authData }, { data: missionData, error: missionError }, { data: seasonData }] = await Promise.all([
          supabase.auth.getUser(),
          supabase.from("challenge_missions")
            .select("id,title,briefing,mission_number,campaign_id,challenge_count,completion_xp")
            .eq("slug", requestedMissionSlug).eq("active", true).maybeSingle(),
          supabase.from("challenge_campaigns").select("id,title").eq("active", true).order("sort_order", { ascending: true }).order("title", { ascending: true }),
        ]);
        if (!active) return;
        const user = authData.user ?? null;
        setSignedIn(Boolean(user));
        if (missionError) throw new Error(missionError.message);
        if (!missionData) throw new Error("This mission is not available right now.");
        const missionRow = missionData as Mission;
        setMission(missionRow);
        const seasonIndex = (seasonData ?? []).findIndex((item) => item.id === missionRow.campaign_id);
        setSeasonNumber(seasonIndex >= 0 ? seasonIndex + 1 : 1);
        setSeasonTitle(seasonIndex >= 0 ? (seasonData?.[seasonIndex]?.title ?? "The Art of Deception") : "The Art of Deception");

        const { data: challengeData, error: challengeError } = await supabase.from("challenge_definitions")
          .select("id,slug,title,description,challenge_type,scenario_text,options,base_xp,bonus_xp,mission_order,time_limit_seconds")
          .eq("mission_id", missionRow.id).eq("active", true).order("mission_order", { ascending: true });
        if (challengeError) throw new Error(challengeError.message);
        const normalized = ((challengeData ?? []) as Challenge[]).filter(
          (item) => Array.isArray(item.options) && item.options.length > 0,
        );
        if (!normalized.length) throw new Error("This episode has no active challenges.");
        if (!active) return;
        setChallenges(normalized);

        let savedAvatar: string | null = null;
        try {
          savedAvatar = window.localStorage.getItem(GAME_AVATAR_KEY);
          if (savedAvatar && gameAvatars.some((avatar) => avatar.id === savedAvatar)) {
            setAvatarId(savedAvatar);
            setStage("intro");
          }
        } catch { /* local identity is optional */ }

        if (user) {
          const { data: attempts } = await supabase.from("challenge_attempts")
            .select("challenge_id,is_correct,status")
            .eq("user_id", user.id).eq("status", "completed")
            .in("challenge_id", normalized.map((item) => item.id));
          if (!active) return;
          const answered = new Set((attempts ?? []).map((item) => item.challenge_id as string));
          const correct = new Set((attempts ?? []).filter((item) => item.is_correct === true).map((item) => item.challenge_id as string));
          setAnsweredIds(answered);
          setCorrectIds(correct);
          const firstUnanswered = normalized.findIndex((item) => !answered.has(item.id));
          if (correct.size === normalized.length) {
            setCurrentIndex(normalized.length - 1);
            setStage((savedAvatar && gameAvatars.some((avatar) => avatar.id === savedAvatar)) ? "complete" : "avatar");
          } else if (firstUnanswered >= 0) {
            setCurrentIndex(firstUnanswered);
          } else if (answered.size >= normalized.length) {
            setCurrentIndex(normalized.length - 1);
            setStage((savedAvatar && gameAvatars.some((avatar) => avatar.id === savedAvatar)) ? "complete" : "avatar");
          }
        }
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load this mission.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadMission();
    return () => { active = false; };
  }, [supabase]);

  useEffect(() => {
    if (stage !== "intro" || lineIndex >= introLines.length) return;
    const timer = window.setTimeout(() => setLineIndex((value) => value + 1), 2500);
    return () => window.clearTimeout(timer);
  }, [stage, lineIndex]);

  const selectedAvatar = gameAvatars.find((avatar) => avatar.id === avatarId) ?? gameAvatars[0];
  const urgencyMission = missionSlug === "the-urgency-game";
  const phishingMission = missionSlug === "the-phishing-trap";
  const bankImpersonationMission = missionSlug === "trust-me-im-from-your-bank";
  const otpMission = missionSlug === "the-missing-otp";
  const missionLabel = mission?.title?.toUpperCase() ?? "YOUR NEXT EPISODE";
  const missionNumberLabel = mission ? String(mission.mission_number).padStart(2, "0") : "01";
  const introHeading = urgencyMission
    ? (lineIndex === 0 ? "A deadline appears." : lineIndex === 1 ? "Pressure changes your thinking." : lineIndex === 2 ? "The clock is part of the trap." : "Your decisions matter.")
    : phishingMission
      ? (lineIndex === 0 ? "It looks official." : lineIndex === 1 ? "Details reveal the trap." : lineIndex === 2 ? "The link is the lure." : "Your decisions matter.")
      : bankImpersonationMission
        ? (lineIndex === 0 ? "The caller claims authority." : lineIndex === 1 ? "A bank logo proves nothing." : lineIndex === 2 ? "Your codes belong to you." : "Verify the person, not the claim.")
        : otpMission
          ? (lineIndex === 0 ? "A code arrives unexpectedly." : lineIndex === 1 ? "Someone asks you to share it." : lineIndex === 2 ? "That code can unlock your account." : "Keep the code private.")
          : lineIndex === 0
            ? (challenges[0]?.title ?? mission?.title ?? "Your next security decision")
            : lineIndex === 1
              ? (mission?.title ?? seasonTitle)
              : lineIndex === 2
                ? "Examine the evidence before you act."
                : "Your decisions matter.";
  const missionTakeaway = urgencyMission
    ? "Urgency is a tactic. Slow down, verify independently, and never let a deadline make the decision for you."
    : phishingMission
      ? "A message can look official and still be dangerous. Inspect the details and verify through an independently found official channel."
      : bankImpersonationMission
        ? "A bank's name, logo, or caller ID does not prove identity. End unsolicited calls and contact the institution using an official channel you find independently."
        : otpMission
          ? "Never share an OTP or registration code with another person. If a code arrives unexpectedly, secure the account and check activity through the official service."
          : (mission?.briefing?.trim() || "Pause before acting, examine the evidence, and verify through an independently found official channel. Do not share codes, money, or sensitive information until you have confirmed who is asking and why.");
  const introLines = urgencyMission
    ? [
        "A message arrives with an offer that expires today.",
        "The sender wants you to act before you have time to think.",
        "A deadline, a payment request, and fear of missing out begin to stack up.",
        "Your mission: slow the pressure down and verify before you act.",
      ]
    : phishingMission
      ? [
          "A message looks official. That is exactly why you should look closer.",
          "A familiar logo, a convincing warning, and a link are designed to earn your trust.",
          "The danger is hidden in the details the sender hopes you will ignore.",
          "Your mission: inspect the message, verify the source, and never trust the link by default.",
        ]
      : bankImpersonationMission
        ? [
            "An incoming call claims to be from your bank's security team.",
            "The caller sounds confident and says urgent action is needed to protect your account.",
            "They may ask for an OTP, PIN, or USSD action to take control of the situation.",
            "Your mission: refuse to share secrets and verify through a trusted official channel.",
          ]
        : otpMission
          ? [
              "A login code arrives even though you did not request one.",
              "Soon after, someone says the code was sent by mistake and asks you to forward it.",
              "The code may be the final step in an attempt to take over your account.",
              "Your mission: keep the code private and secure your account independently.",
            ]
          : [
              `Episode ${missionNumberLabel}: ${mission?.title ?? "Your next security challenge"}.`,
              mission?.briefing?.trim() || `${seasonTitle} will test how you respond to a suspicious situation.`,
              challenges[0]?.scenario_text?.trim() || `Your first challenge is ${challenges[0]?.title ?? "to identify the warning signs"}. Examine the details before you decide.`,
              `Your objective: complete ${mission?.title ?? "this episode"} by making evidence-based security decisions.`,
            ];
  const currentChallenge = challenges[currentIndex] ?? null;
  const currentOptions = (currentChallenge?.options ?? []).map(optionText);

  useEffect(() => {
    if (stage !== "decision" || !attemptId || !challengeStartedAt || !currentChallenge?.time_limit_seconds) {
      return;
    }
    const limitSeconds = currentChallenge.time_limit_seconds;
    const updateRemaining = () => {
      const elapsed = (Date.now() - new Date(challengeStartedAt).getTime()) / 1000;
      setSecondsRemaining(Math.max(0, Math.ceil(limitSeconds - elapsed)));
    };
    updateRemaining();
    const timer = window.setInterval(updateRemaining, 250);
    return () => window.clearInterval(timer);
  }, [stage, attemptId, challengeStartedAt, currentChallenge?.id, currentChallenge?.time_limit_seconds]);

  const formattedTime = secondsRemaining === null ? null : `${Math.floor(secondsRemaining / 60).toString().padStart(2, "0")}:${(secondsRemaining % 60).toString().padStart(2, "0")}`;
  const isLast = currentIndex === challenges.length - 1;
  const allCorrect = challenges.length > 0 && correctIds.size >= challenges.length;
  const allAnswered = challenges.length > 0 && answeredIds.size >= challenges.length;

  const chooseAvatar = (id: string) => {
    setAvatarId(id);
    try { window.localStorage.setItem(GAME_AVATAR_KEY, id); } catch {}
    setLineIndex(0);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setOutcome(null);
    setError("");
    setStage("intro");
  };

  const beginDecision = () => {
    if (!signedIn) {
      setStage("signin");
      return;
    }
    if (allCorrect || (challenges.length > 0 && answeredIds.size >= challenges.length)) {
      setStage("complete");
      return;
    }
    setError("");
    setSelectedIndex(null);
    setOutcome(null);
    setStage("decision");
  };

  async function startChallengeFor(challenge: Challenge) {
    if (starting || submitting) return false;
    if (!signedIn) {
      setStage("signin");
      return false;
    }
    setStarting(true);
    setError("");
    try {
      const response = await fetch(`/api/challenges/${challenge.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start" }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to enter this challenge.");
      setAttemptId(payload.attempt_id);
      setChallengeStartedAt(typeof payload.started_at === "string" ? payload.started_at : new Date().toISOString());
      return true;
    } catch (startError) {
      setError(startError instanceof Error ? startError.message : "Unable to enter this challenge.");
      return false;
    } finally {
      setStarting(false);
    }
  }

  async function startChallenge() {
    if (!currentChallenge) return;
    await startChallengeFor(currentChallenge);
  }

  async function submitAnswer() {
    if (!currentChallenge || !attemptId || selectedIndex === null || submitting || outcome) return;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`/api/challenges/${currentChallenge.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          attempt_id: attemptId,
          selected_choice_index: selectedIndex,
          client_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to submit your decision.");
      const result = payload as Outcome;
      setOutcome(result);
      setLastResult(result);
      setSessionXp((value) => value + Math.max(0, result.xp_earned ?? 0) + Math.max(0, result.mission_completion_xp ?? 0));
      setStage("outcome");
      setAnsweredIds((previous) => new Set(previous).add(currentChallenge.id));
      if (result.correct) setCorrectIds((previous) => new Set(previous).add(currentChallenge.id));
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit your decision.");
    } finally {
      setSubmitting(false);
    }
  }

  async function continueMission() {
    if (!currentChallenge || !outcome) return;
    if (outcome.mission_completed) {
      setStage("complete");
      return;
    }
    if (isLast && !retryMode) {
      setStage("complete");
      return;
    }

    const nextIndex = retryMode
      ? challenges.findIndex((item, index) => index > currentIndex && !correctIds.has(item.id))
      : currentIndex + 1;

    if (nextIndex < 0) {
      setRetryMode(false);
      setStage("complete");
      return;
    }
    const nextChallenge = challenges[nextIndex];
    if (!nextChallenge) {
      setStage("complete");
      return;
    }

    setCurrentIndex(nextIndex);
    setAttemptId(null);
    setChallengeStartedAt(null);
    setSecondsRemaining(null);
    setSelectedIndex(null);
    setOutcome(null);
    setError("");
    setStage("decision");
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Move directly into the next challenge so the player does not
    // have to press a second "Enter challenge" button between questions.
    await startChallengeFor(nextChallenge);
  }

  async function retryMission() {
    const firstUnpassed = challenges.findIndex((item) => !correctIds.has(item.id));
    if (firstUnpassed < 0) {
      setStage("complete");
      return;
    }

    setRetryMode(true);
    setCurrentIndex(firstUnpassed);
    setAttemptId(null);
    setChallengeStartedAt(null);
    setSecondsRemaining(null);
    setSelectedIndex(null);
    setOutcome(null);
    setLastResult(null);
    setError("");
    setStage("decision");
    window.scrollTo({ top: 0, behavior: "smooth" });
    await startChallengeFor(challenges[firstUnpassed]);
  }

  function restartStory() {
    setLineIndex(0);
    setCurrentIndex(0);
    setSelectedIndex(null);
    setAttemptId(null);
    setOutcome(null);
    setLastResult(null);
    setSessionXp(0);
    setError("");
    setStage("intro");
  }

  if (loading) {
    return <main className={styles.page}><section className={styles.stage}><div className={styles.completeScene}><p className={styles.kicker}>LOADING MISSION</p><h1>Preparing your story...</h1></div></section></main>;
  }

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/missions" className={styles.back}><ArrowLeft size={16} /> Mission Center</Link>
        <div className={styles.brand}><span className={styles.brandIcon}><ShieldCheck size={19} /></span><span>VERIFY BEFORE YOU TRUST<small>INTERACTIVE CYBER ADVENTURE</small></span></div>
        <button className={styles.soundButton} onClick={() => setSoundOn((value) => !value)} aria-pressed={soundOn} title={soundOn ? "Sound on" : "Sound off"}>{soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}<span>{soundOn ? "Sound on" : "Sound off"}</span></button>
      </header>

      <section className={styles.stage}>
        <div className={styles.sceneGlow} aria-hidden="true" />
        <div className={styles.sceneGrid} aria-hidden="true" />
        <div className={styles.missionTag}><span className={styles.liveDot} /> SEASON {String(seasonNumber).padStart(2, "0")} · {seasonTitle.toUpperCase()} <b>EPISODE {missionNumberLabel}</b></div>

        {error && !mission && <div className={styles.completeScene}><p className={styles.kicker}>MISSION UNAVAILABLE</p><h1>We could not load the mission.</h1><p className={styles.completeLead}>{error}</p><Link href="/missions" className={styles.primaryButton}>Return to Mission Center <ArrowRight size={18}/></Link></div>}

        {mission && stage === "avatar" && (
          <div className={styles.avatarPicker}>
            <p className={styles.kicker}>YOUR IN-GAME IDENTITY</p>
            <h1>Choose the face that represents you.</h1>
            <p className={styles.avatarIntro}>Choose your cyber identity before entering {missionLabel}. This character is separate from your account profile and stays on this device.</p>
            <div className={styles.avatarGrid}>
              {gameAvatars.map((avatar) => (
                <button key={avatar.id} type="button" className={`${styles.avatarOption} ${avatarId === avatar.id ? styles.avatarOptionSelected : ""}`} onClick={() => setAvatarId(avatar.id)} aria-pressed={avatarId === avatar.id}>
                  <span className={styles.avatarPortrait} style={{ backgroundImage: `url(${avatar.image})` }} />
                  <span className={styles.avatarName}>{avatar.name}</span><span className={styles.avatarStyle}>{avatar.style}</span>
                  <span className={styles.avatarMotto}>“{avatar.motto}”</span>
                  {avatarId === avatar.id && <span className={styles.avatarChosen}>SELECTED</span>}
                </button>
              ))}
            </div>
            <button type="button" className={styles.primaryButton} onClick={() => chooseAvatar(avatarId)}>Use this character <ArrowRight size={18} /></button>
            <p className={styles.avatarNote}>You can change your game identity later.</p>
          </div>
        )}

        {mission && stage === "intro" && (
          <div className={styles.introScene}>
            <div className={styles.photoScene}>
              <div className={`${styles.photoPanel} ${styles.scammerPanel}`}>
                <div className={`${styles.personPhoto} ${styles.scammerPhoto}`} style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049405160-9b800f5645f5?auto=format&fit=crop&fm=jpg&q=85&w=1200)" }} role="img" aria-label="Hooded anonymous figure representing an unverified contact" />
                <span className={styles.maskHood} aria-hidden="true" /><span className={styles.hackerLaptop} aria-hidden="true"><span /></span>
                <span className={styles.characterLabel}>UNKNOWN CONTACT</span><span className={styles.scammerFlag}>UNVERIFIED</span>
              </div>
              <div className={styles.photoDivider} aria-hidden="true" />
              <div className={styles.photoPanel}><div className={styles.personPhoto} style={{ backgroundImage: `url(${selectedAvatar.image})` }} role="img" aria-label={`Selected player avatar: ${selectedAvatar.name}`} /><span className={styles.characterLabel}>YOU · {selectedAvatar.name.toUpperCase()}</span><span className={styles.playerIdentity}>{selectedAvatar.style}</span></div>
            </div>
            <div className={styles.storyText} aria-live="polite">
              <p className={styles.kicker}>{missionLabel}</p>
              <h1>{introHeading}</h1>
              <p className={styles.storyLine}>{introLines[Math.min(lineIndex, introLines.length - 1)]}</p>
              <div className={styles.lineProgress} aria-label={`Introduction ${Math.min(lineIndex + 1, introLines.length)} of ${introLines.length}`}>{introLines.map((_, i) => <span key={i} className={i <= lineIndex ? styles.lineActive : ""} />)}</div>
            </div>
            <div className={styles.introActions}>
              <button className={styles.skipButton} onClick={() => setStage("avatar")}><RotateCcw size={15} /> Change identity</button>
              <button className={styles.skipButton} onClick={beginDecision}>Skip introduction <ArrowRight size={16} /></button>
              {lineIndex >= 4 && <button className={styles.primaryButton} onClick={beginDecision}>Enter Episode {missionNumberLabel} <ArrowRight size={18} /></button>}
            </div>
          </div>
        )}

        {mission && stage === "signin" && (
          <div className={styles.completeScene}>
            <div className={styles.completeBadge}><LockKeyhole size={32}/></div><p className={styles.kicker}>SAVE YOUR JOURNEY</p>
            <h1>Sign in to enter Episode {missionNumberLabel}.</h1>
            <p className={styles.completeLead}>Your challenge answers, XP, streaks, and mission progress are saved to your account. Sign in first, then return to this story.</p>
            <div className={styles.outcomeActions}><Link href={`/login?next=${encodeURIComponent(`/missions/experience?mission=${missionSlug}`)}`} className={styles.primaryButton}>Sign in to continue <ArrowRight size={18}/></Link><button className={styles.secondaryButton} onClick={() => setStage("intro")}>Back to story</button></div>
          </div>
        )}

        {mission && stage === "decision" && currentChallenge && (
          <div className={styles.decisionScene}>
            <div className={styles.chapter}><span>EPISODE {missionNumberLabel} · {missionLabel}</span><span>{String(currentIndex + 1).padStart(2, "0")} / {String(challenges.length).padStart(2, "0")}</span></div>
            {attemptId && currentChallenge.time_limit_seconds !== null && currentChallenge.time_limit_seconds > 0 && formattedTime !== null && (
              <div className={`${styles.timerBar} ${secondsRemaining !== null && secondsRemaining <= 10 ? styles.timerUrgent : ""} ${secondsRemaining === 0 ? styles.timerExpired : ""}`} role="timer" aria-label={`Time remaining: ${formattedTime}`}>
                <span className={styles.timerLabel}>TIME REMAINING</span><strong>{formattedTime}</strong>
                <span className={styles.timerTrack} aria-hidden="true"><span style={{ width: `${Math.min(100, (Math.max(0, secondsRemaining ?? 0) / currentChallenge.time_limit_seconds) * 100)}%` }} /></span>
                {secondsRemaining === 0 && <span className={styles.timerNotice} role="status">Time expired. Submit your decision to record the outcome.</span>}
              </div>
            )}
            <div className={styles.missionProgress}><span style={{ width: `${((currentIndex + 1) / challenges.length) * 100}%` }} /></div>
            <div className={styles.messageCard}>
              <div className={styles.messageAvatar} role="img" aria-label="Unverified contact profile" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049405160-9b800f5645f5?auto=format&fit=crop&fm=jpg&q=85&w=240)" }} />
              <div className={styles.messageMeta}><strong>{currentChallenge.title}</strong><span>Episode {missionNumberLabel} · Challenge {currentIndex + 1}</span></div><span className={styles.messageBadge}>LIVE CHALLENGE</span>
              <p>{currentChallenge.scenario_text}</p>
              <div className={styles.messageFooter}><span>Scenario loaded from Mission Center</span><span className={styles.typingDots}><i /><i /><i /></span></div>
            </div>
            {attemptId && currentChallenge.time_limit_seconds !== null && currentChallenge.time_limit_seconds > 0 && formattedTime !== null && (
              <div className={[styles.timerBar, styles.timerBarSticky, secondsRemaining !== null && secondsRemaining <= 10 ? styles.timerUrgent : "", secondsRemaining === 0 ? styles.timerExpired : ""].filter(Boolean).join(" ")} role="timer" aria-label={`Time remaining while choosing: ${formattedTime}`}>
                <span className={styles.timerLabel}>TIME REMAINING</span><strong>{formattedTime}</strong>
                <span className={styles.timerTrack} aria-hidden="true"><span style={{ width: `${Math.min(100, (Math.max(0, secondsRemaining ?? 0) / currentChallenge.time_limit_seconds) * 100)}%` }} /></span>
                {secondsRemaining === 0 && <span className={styles.timerNotice} role="status">Time expired. Submit your decision to record the outcome.</span>}
              </div>
            )}
            <div className={styles.question}><span className={styles.kicker}>YOUR DECISION</span><h1>{currentChallenge.title}</h1>{currentChallenge.description && <p>{currentChallenge.description}</p>}</div>
            {!attemptId ? (
              <div className={styles.outcomeActions}><button className={styles.primaryButton} onClick={() => void startChallenge()} disabled={starting}>{starting ? "Preparing challenge..." : "Enter challenge"} <ArrowRight size={18}/></button></div>
            ) : (
              <>
                <div className={styles.choiceList}>{currentOptions.map((option, index) => <button key={`${currentChallenge.id}-${index}`} type="button" className={`${styles.choice} ${selectedIndex === index ? styles.choiceSelected : ""}`} disabled={submitting} onClick={() => setSelectedIndex(index)}><span className={styles.choiceLetter}>{String.fromCharCode(65 + index)}</span><span>{option}</span><span className={styles.choiceArrow}><ArrowRight size={17}/></span></button>)}</div>
                <button className={styles.primaryButton} disabled={selectedIndex === null || submitting} onClick={() => void submitAnswer()}>{submitting ? "Submitting decision..." : "Submit my decision"} <ShieldCheck size={18}/></button>
              </>
            )}
            {error && <div className={styles.lessonCard} role="alert"><p>{error}</p></div>}
          </div>
        )}

        {mission && stage === "outcome" && currentChallenge && outcome && (
          <div className={styles.outcomeScene}>
            <div className={`${styles.outcomeIcon} ${outcome.correct ? styles.outcomeSafe : styles.outcomeWarning}`}>{outcome.correct ? <CheckCircle2 size={32}/> : <XCircle size={32}/>}</div>
            <p className={styles.kicker}>{outcome.timed_out ? "TIME EXPIRED" : outcome.correct ? "GOOD INSTINCT" : "CONSEQUENCE"}</p>
            <h1>{outcome.correct ? "You made the safer decision." : "That decision created risk."}</h1>
            <div className={styles.lessonCard}><div className={styles.lessonLabel}>SECURITY INSIGHT</div><p>{outcome.explanation ?? "Pause and verify independently before acting on an unexpected request."}</p></div>
            <div className={styles.reward}><span className={styles.rewardMark}>{outcome.correct ? "✦" : "◈"}</span><div><strong>{(outcome.xp_earned + (outcome.mission_completion_xp ?? 0)) > 0 ? `+${outcome.xp_earned + (outcome.mission_completion_xp ?? 0)} XP recorded` : "No XP this attempt"}</strong><small>Challenge {currentIndex + 1} of {challenges.length}{(outcome.mission_completion_xp ?? 0) > 0 ? " · Episode completion bonus included" : ""} · {outcome.correct ? "Correct decision" : "Learning opportunity"}</small></div></div>
            <div className={styles.outcomeActions}><button className={styles.primaryButton} onClick={continueMission}>{outcome.mission_completed || isLast ? "View episode result" : "Continue challenge"} <ArrowRight size={18}/></button></div>
          </div>
        )}

        {mission && stage === "complete" && (
          <div className={styles.completeScene}>
            <div className={styles.completeBadge}>{allCorrect ? <Trophy size={34}/> : <ShieldCheck size={34}/>}</div>
            <p className={styles.kicker}>{allAnswered ? (allCorrect ? "EPISODE MASTERED" : "EPISODE COMPLETED") : "EPISODE RESULT"}</p>
            <h1>{allAnswered ? (allCorrect ? `You mastered ${mission?.title ?? "the mission"}.` : `You completed ${mission?.title ?? "the mission"}.`) : "Your run is complete. Keep learning."}</h1>
            <p className={styles.completeLead}>{allCorrect ? (urgencyMission ? "You slowed the pressure down, recognized manufactured deadlines, and verified before acting." : phishingMission ? "You examined suspicious messages, treated links as untrusted, and verified through independent official channels." : bankImpersonationMission ? "You challenged claims of banking authority, kept account secrets private, and verified independently." : otpMission ? "You protected verification codes and chose official account-security steps instead of sharing secrets." : "You verified before trusting, protected the money, avoided suspicious links, and chose a safer way to report the threat.") : allAnswered ? "Your answers have been recorded and the next episode can be unlocked. Review the security insights, and retry any missed challenges whenever you are ready." : "Your decisions have been recorded. Review what you missed, then retry from the first challenge you have not yet passed."}</p>
            <div className={styles.finalStats}><div><strong>{sessionXp}</strong><span>XP earned this run</span></div><div><strong>{correctIds.size}/{challenges.length}</strong><span>Challenges passed</span></div><div><strong>{challenges.length ? Math.round((correctIds.size / challenges.length) * 100) : 0}%</strong><span>Mission accuracy</span></div></div>
            <div className={styles.missionTakeaway}><span className={styles.lessonLabel}>EPISODE TAKEAWAY</span><p>{missionTakeaway}</p></div>
            {error && <div className={styles.lessonCard} role="alert"><p>{error}</p></div>}
            <div className={styles.outcomeActions}>
              {!allCorrect && <button className={styles.secondaryButton} onClick={retryMission}><RotateCcw size={16}/> Retry missed challenges</button>}
              {allAnswered && <Link href="/missions" className={styles.primaryButton}>Continue to Mission Center <ArrowRight size={18}/></Link>}
              <Link href="/security-hub" className={styles.secondaryButton}>Security Hub</Link>
              <Link href="/missions" className={styles.secondaryButton}>Mission Center</Link>
              <button className={styles.secondaryButton} onClick={restartStory}><RotateCcw size={16}/> Replay story</button>
            </div>
            <p className={styles.prototypeNote}>Your challenge answers and XP are saved to your account. The selected game identity is stored on this device.</p>
          </div>
        )}
      </section>
      <footer className={styles.footer}><span>TRAIN YOUR INSTINCTS. VERIFY BEFORE YOU TRUST.</span><span>EPISODE {missionNumberLabel} · PROGRESS SAVED TO YOUR ACCOUNT</span></footer>
    </main>
  );
}
