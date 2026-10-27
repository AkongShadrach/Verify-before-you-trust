"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock3,
  GraduationCap,
  LockKeyhole,
  ShieldAlert,
  ShieldCheck,
  Target,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import { createClient } from "@/lib/browser-client";
import styles from "./mission-player.module.css";
import MissionScene from "./mission-scene";

type Mission = {
  id: string;
  campaign_id: string;
  mission_number: number;
  title: string;
  briefing: string | null;
  objective: string | null;
  difficulty: string;
  challenge_count: number;
  completion_xp: number;
};

type Campaign = {
  id: string;
  slug?: string;
  sort_order?: number;
  title: string;
  subtitle: string | null;
  description: string | null;
};

type Option = string | { label?: string; text?: string };
type Challenge = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  challenge_type: string;
  difficulty: string;
  scenario_text: string | null;
  options: Option[] | null;
  base_xp: number;
  bonus_xp: number;
  mission_order: number;
  time_limit_seconds: number | null;
};

type AttemptResult = {
  correct: boolean;
  timed_out: boolean;
  xp_earned: number;
  xp_breakdown?: {
    base?: number;
    first_challenge_bonus?: number;
    correct_streak_bonus?: number;
    mission_completion_bonus?: number;
  };
  explanation: string | null;
  current_level: number;
  current_streak: number;
  mission_completed: boolean;
  mission_completion_xp: number;
  mission_xp_earned?: number;
  mission_xp_available?: number;
  mission_score?: number;
  mission_total?: number;
  badges_awarded?: string[];
};

const typeLabels: Record<string, string> = {
  knowledge: "Knowledge",
  spot_scam: "Spot the Scam",
  what_would_you_do: "What Would You Do?",
  real_world: "Real World",
  skill: "Skill Challenge",
};

function optionText(option: Option) {
  if (typeof option === "string") return option;
  return option.label ?? option.text ?? "Answer";
}

function difficultyLabel(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function MissionPlayer({ params, searchParams }: { params: Promise<{ missionSlug: string }>; searchParams: Promise<{ retry?: string; challenge?: string; run?: string }> }) {
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();
  const [mission, setMission] = useState<Mission | null>(null);
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [completedChallengeIds, setCompletedChallengeIds] = useState<Set<string>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [result, setResult] = useState<AttemptResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [missionComplete, setMissionComplete] = useState(false);
  const [missionFinished, setMissionFinished] = useState(false);
  const [missionXpEarned, setMissionXpEarned] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [nextMissionSlug, setNextMissionSlug] = useState<string | null>(null);
  const [nextActionLabel, setNextActionLabel] = useState("Continue Playing");
  const [securityLevel, setSecurityLevel] = useState<number | null>(null);
  const [missionSlug, setMissionSlug] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const resolved = await params;
        const resolvedSearch = await searchParams;
        const retryRequested = resolvedSearch.retry === "1";
        const retryChallengeId = resolvedSearch.challenge ?? null;
        setMissionSlug(resolved.missionSlug);
        const [{ data: authData }, { data: missionData, error: missionError }] = await Promise.all([
          supabase.auth.getUser(),
          supabase
            .from("challenge_missions")
            .select("id,campaign_id,mission_number,title,briefing,objective,difficulty,challenge_count,completion_xp")
            .eq("slug", resolved.missionSlug)
            .eq("active", true)
            .maybeSingle(),
        ]);
        if (!active) return;
        const user = authData.user ?? null;
        setSignedIn(Boolean(user));
        if (missionError) throw new Error(missionError.message);
        if (!missionData) {
          setError("This mission is not available.");
          return;
        }

        const missionRow = missionData as Mission;
        setMission(missionRow);

        const [{ data: campaignData, error: campaignError }, { data: challengeData, error: challengeError }, { data: nextMission }] = await Promise.all([
          supabase
            .from("challenge_campaigns")
            .select("id,slug,title,subtitle,description,sort_order")
            .eq("id", missionRow.campaign_id)
            .eq("active", true)
            .maybeSingle(),
          supabase
            .from("challenge_definitions")
            .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,base_xp,bonus_xp,mission_order,time_limit_seconds")
            .eq("mission_id", missionRow.id)
            .eq("active", true)
            .order("mission_order", { ascending: true }),
          supabase
            .from("challenge_missions")
            .select("slug")
            .eq("campaign_id", missionRow.campaign_id)
            .eq("mission_number", missionRow.mission_number + 1)
            .eq("active", true)
            .maybeSingle(),
        ]);
        if (campaignError) throw new Error(campaignError.message);
        if (challengeError) throw new Error(challengeError.message);
        if (!campaignData) throw new Error("The campaign for this mission could not be loaded.");

        const normalized = ((challengeData ?? []) as Challenge[]).filter(
          (challenge) => Array.isArray(challenge.options) && challenge.options.length > 0,
        );
        setCampaign(campaignData as Campaign);
        setChallenges(normalized);
        let nextSlug = (nextMission as { slug?: string } | null)?.slug ?? null;
        let nextLabel = "Continue Playing";
        if (!nextSlug && typeof (campaignData as Campaign).sort_order === "number") {
          const { data: nextCampaign } = await supabase
            .from("challenge_campaigns")
            .select("id,title,sort_order")
            .eq("active", true)
            .gt("sort_order", (campaignData as Campaign).sort_order as number)
            .order("sort_order", { ascending: true })
            .limit(1)
            .maybeSingle();
          if (nextCampaign) {
            const { data: firstNextMission } = await supabase
              .from("challenge_missions")
              .select("slug")
              .eq("campaign_id", nextCampaign.id)
              .eq("active", true)
              .order("mission_number", { ascending: true })
              .limit(1)
              .maybeSingle();
            nextSlug = (firstNextMission as { slug?: string } | null)?.slug ?? null;
            if (nextSlug) nextLabel = `Continue to ${nextCampaign.title}`;
          }
        }
        setNextMissionSlug(nextSlug);
        setNextActionLabel(nextLabel);

        if (user) {
          const { data: attempts, error: attemptsError } = await supabase
            .from("challenge_attempts")
            .select("challenge_id,is_correct,xp_earned")
            .eq("user_id", user.id)
            .eq("status", "completed")
            .in("challenge_id", normalized.map((challenge) => challenge.id));

          if (!attemptsError) {
            const answeredIds = new Set((attempts ?? []).map((attempt) => attempt.challenge_id));
            const correctIds = new Set(
              (attempts ?? [])
                .filter((attempt) => attempt.is_correct === true)
                .map((attempt) => attempt.challenge_id),
            );
            const missionAttemptXp = (attempts ?? [])
              .filter((attempt) => attempt.is_correct === true)
              .reduce((sum, attempt) => sum + Number(attempt.xp_earned ?? 0), 0);

            if (retryRequested) {
              const retryIndex = retryChallengeId
                ? normalized.findIndex((challenge) => challenge.id === retryChallengeId)
                : -1;

              // A retry is a fresh run from the failed challenge onward.
              // Keep challenges already passed, but treat the failed challenge
              // as unanswered so the user can earn a new successful result.
              const carriedCorrectIds = new Set(correctIds);
              if (retryChallengeId) carriedCorrectIds.delete(retryChallengeId);

              const carriedXp = (attempts ?? [])
                .filter(
                  (attempt) =>
                    attempt.is_correct === true &&
                    attempt.challenge_id !== retryChallengeId,
                )
                .reduce((sum, attempt) => sum + Number(attempt.xp_earned ?? 0), 0);

              setCompletedChallengeIds(carriedCorrectIds);
              setCompletedCount(carriedCorrectIds.size);
              setAnsweredCount(carriedCorrectIds.size);
              setMissionXpEarned(
                Math.min(missionRow.completion_xp, Math.max(0, carriedXp)),
              );
              setMissionComplete(false);
              setMissionFinished(false);
              setCurrentIndex(retryIndex >= 0 ? retryIndex : 0);
              setAttemptId(null);
              setStartedAt(null);
              setSecondsLeft(null);
              setSelectedIndex(null);
              setResult(null);
              setError("");
            } else {
              setCompletedChallengeIds(correctIds);
              setCompletedCount(correctIds.size);
              setAnsweredCount(answeredIds.size);
              setMissionXpEarned(
                Math.min(missionRow.completion_xp, Math.max(0, missionAttemptXp)),
              );

              if (correctIds.size >= normalized.length && normalized.length > 0) {
                setMissionComplete(true);
              } else if (answeredIds.size >= normalized.length && normalized.length > 0) {
                setMissionFinished(true);
              } else {
                const firstUnanswered = normalized.findIndex((challenge) => !answeredIds.has(challenge.id));
                if (firstUnanswered >= 0) setCurrentIndex(firstUnanswered);
              }
            }
          }

          const { data: stats } = await supabase
            .from("challenge_user_stats")
            .select("level")
            .eq("user_id", user.id)
            .maybeSingle();
          if (typeof stats?.level === "number") setSecurityLevel(stats.level);
        }
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load this mission.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, [params, searchParams, supabase]);

  const currentChallenge = challenges[currentIndex] ?? null;
  const isLast = currentIndex === challenges.length - 1;
  const progressPercent = challenges.length ? Math.round(((currentIndex + (result ? 1 : 0)) / challenges.length) * 100) : 0;

  useEffect(() => {
    if (!missionComplete && !missionFinished) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [missionComplete, missionFinished]);

  useEffect(() => {
    if (!startedAt || !secondsLeft || result || !currentChallenge?.time_limit_seconds) return;
    const interval = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil(
          (new Date(startedAt).getTime() + currentChallenge.time_limit_seconds! * 1000 - Date.now()) / 1000,
        ),
      );
      setSecondsLeft(remaining);
      if (remaining === 0 && !submitting) {
        void submitAnswer(selectedIndex ?? 0, true);
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [startedAt, currentChallenge, result, selectedIndex, submitting]);

  async function startChallenge() {
    if (!currentChallenge || !signedIn || starting || submitting) return;
    setStarting(true);
    setError("");
    setResult(null);
    setSelectedIndex(null);
    try {
      const response = await fetch(`/api/challenges/${currentChallenge.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start" }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to start this challenge.");
      setAttemptId(payload.attempt_id);
      setStartedAt(payload.started_at);
      const limit = currentChallenge.time_limit_seconds;
      setSecondsLeft(limit ? Math.max(0, Math.ceil((new Date(payload.started_at).getTime() + limit * 1000 - Date.now()) / 1000)) : null);
    } catch (startError) {
      setError(startError instanceof Error ? startError.message : "Unable to start this challenge.");
    } finally {
      setStarting(false);
    }
  }

  async function submitAnswer(choiceIndex: number, timedOut = false) {
    if (!currentChallenge || !attemptId || submitting || result) return;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch(`/api/challenges/${currentChallenge.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit",
          attempt_id: attemptId,
          selected_choice_index: choiceIndex,
          client_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? "Unable to submit this challenge.");
      const nextResult = payload as AttemptResult;
      setResult(nextResult);
      setSecurityLevel(nextResult.current_level);
      setSecondsLeft(0);
      setMissionXpEarned((value) =>
        Math.min(
          mission?.completion_xp ?? challenges.length * 100,
          Math.max(0, value) + Math.max(0, nextResult.xp_earned ?? 0),
        ),
      );
      setAnsweredCount((value) => Math.min(challenges.length, value + 1));
      if (nextResult.correct) {
        setCompletedCount((value) =>
          Math.min(
            challenges.length,
            Math.max(value, nextResult.mission_score ?? value + 1),
          ),
        );
      }
      if (nextResult.mission_completed) {
        setMissionComplete(true);
        setCompletedCount(challenges.length);
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit your answer.");
    } finally {
      setSubmitting(false);
    }
  }

  function goNext() {
    if (!result) return;
    if (result.mission_completed) {
      setMissionComplete(true);
      return;
    }
    if (isLast) {
      setMissionFinished(true);
      return;
    }
    setCurrentIndex((value) => value + 1);
    setAttemptId(null);
    setStartedAt(null);
    setSecondsLeft(null);
    setSelectedIndex(null);
    setResult(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const currentOptions = (currentChallenge?.options ?? []).map(optionText);

  if (loading) {
    return <main className={styles.shell}><section className={styles.content}><div className={styles.loading}><p>Loading your mission...</p></div></section></main>;
  }

  if (error && !mission) {
    return <main className={styles.shell}><section className={styles.content}><div className={styles.errorCard}><ShieldAlert size={34} color="#b42318" /><h2>Mission unavailable</h2><p className={styles.muted}>{error}</p><Link className="button primary" href="/security-hub">Return to Security Hub</Link></div></section></main>;
  }

  if (!mission || !campaign || !challenges.length) return null;

  if (!signedIn) {
    return (
      <main className={styles.shell}>
        <section className={styles.hero}><div className={styles.heroInner}>
          <div className={styles.eyebrow}>MISSION {mission.mission_number} · {campaign.title.toUpperCase()}</div>
          <h1>{mission.title}</h1>
          <p>{mission.briefing}</p>
        </div></section>
        <section className={styles.content}>
          <MissionScene
            title={mission.title}
            briefing={mission.briefing}
            scenario={challenges[0]?.scenario_text}
            challengeTitle={challenges[0]?.title}
          />
          <div className={styles.authCard}>
            <LockKeyhole size={36} color="#0b3d5c" />
            <h2>Sign in to enter this mission</h2>
            <p className={styles.muted}>Your challenge attempts, XP, streak and mission progress are saved to your Security Hub.</p>
            <Link className="button primary" href="/login">Sign in to continue</Link>
          </div>
        </section>
      </main>
    );
  }

  if (missionComplete || missionFinished) {
    const score = Math.min(
      challenges.length,
      Math.max(0, result?.mission_score ?? completedCount),
    );
    const missionXp = Math.max(0, result?.mission_xp_earned ?? missionXpEarned);
    const scorePercent = challenges.length
      ? Math.min(100, Math.max(0, Math.round((score / challenges.length) * 100)))
      : 0;
    const isSuccessful = score === challenges.length && challenges.length > 0;
    return (
      <main className={`${styles.shell} ${styles.completionShell}`}>
        <section className={styles.completionHero}>
          {isSuccessful && <div className={styles.completionCelebration} aria-hidden="true">
            <span className={styles.completionOrbitOne} />
            <span className={styles.completionOrbitTwo} />
            <span className={styles.completionGlowOne} />
            <span className={styles.completionGlowTwo} />
            <span className={styles.completionStarOne}>✦</span>
            <span className={styles.completionStarTwo}>✦</span>
            <span className={styles.completionStarThree}>✦</span>
            <span className={styles.completionConfettiOne} />
            <span className={styles.completionConfettiTwo} />
            <span className={styles.completionConfettiThree} />
            <span className={styles.completionConfettiFour} />
          </div>}
          <div className={styles.completionHeroInner}>
            <div className={styles.completionBadge}>
              {isSuccessful ? <Trophy size={34} strokeWidth={2.2} /> : <XCircle size={34} strokeWidth={2.2} />}
            </div>
            <div className={styles.completionEyebrow}>{isSuccessful ? "MISSION COMPLETE" : "MISSION RESULT"}</div>
            <h1>{isSuccessful ? "Mission accomplished." : "Mission finished."}</h1>
            <p>{isSuccessful ? `${mission.title} is complete. You recognized the trust signals attackers use to lower your guard.` : `${mission.title} is finished. Your decisions have been recorded. Review what you missed and use the result to sharpen your judgment.`}</p>
            <div className={styles.completionRibbon}>
              <span>CAMPAIGN</span>
              <strong>{campaign.title}</strong>
            </div>
          </div>
        </section>

        <section className={styles.completionContent}>
          <div className={styles.completionScore}>
            <div className={styles.completionScoreTop}>
              <div>
                <span className={styles.scoreLabel}>MISSION SCORE</span>
                <strong>{score}/{challenges.length}</strong>
                <span>challenges correct</span>
              </div>
              <div className={styles.xpBurst}>
                <Zap size={18} />
                <strong>+{missionXp} XP</strong>
                <span>{isSuccessful ? "mission XP earned" : `earned from ${score}/${challenges.length}`}</span>
              </div>
            </div>

            <div className={styles.completionProgress}>
              <div className={styles.completionProgressTrack}>
                <div className={styles.completionProgressFill} style={{ width: `${scorePercent}%` }} />
              </div>
              <span>{scorePercent}% mission score</span>
            </div>

            <div className={styles.completionStats}>
              <div className={styles.stat}>
                <span className={styles.statIcon}><Target size={18} /></span>
                <strong>{score}/{challenges.length}</strong>
                <span>Score</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statIcon}><Zap size={18} /></span>
                <strong>+{missionXp}</strong>
                <span>XP Earned</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statIcon}><Award size={18} /></span>
                <strong>Level {securityLevel ?? result?.current_level ?? 1}</strong>
                <span>Security level</span>
              </div>
            </div>
          </div>

          <div className={styles.completionMessage}>
            <span className={styles.completionMessageEyebrow}>{isSuccessful ? "KEEP THE HABIT" : "LEARN FROM THE MISS"}</span>
            <h2>{isSuccessful ? "Familiarity is not proof of authenticity." : "A wrong decision is still useful data."}</h2>
            <p>{isSuccessful ? "Keep verifying when a familiar person, brand or account asks you to act. Attackers often borrow trust before they ask for money, codes, information or access." : "This run is finished, but you can retry from the challenge where you made the wrong decision. Your previous correct challenges stay counted, and a new correct decision will be saved to your mission progress."}</p>
          </div>

          <div className={styles.completionActions}>
            {isSuccessful && nextMissionSlug ? <Link className={styles.primaryAction} href={`/missions/${nextMissionSlug}`}>{nextActionLabel} <span>→</span></Link> : !isSuccessful ? <button className={styles.primaryAction} type="button" onClick={() => { const retryChallenge = challenges.find((challenge) => !completedChallengeIds.has(challenge.id)) ?? currentChallenge; router.push(`/missions/${missionSlug}?retry=1&challenge=${encodeURIComponent(retryChallenge?.id ?? "")}&run=${Date.now()}`); }}>Retry Mission <span>↻</span></button> : <Link className={styles.primaryAction} href="/security-hub">Open Security Hub <span>→</span></Link>}
            <Link className={styles.secondaryAction} href="/security-hub">Security Hub</Link>
            <Link className={styles.secondaryAction} href="/missions">Mission Center</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.shell}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>MISSION {mission.mission_number} · {campaign.title.toUpperCase()}</div>
          <h1>{mission.title}</h1>
          <p>{mission.briefing}</p>
          <div className={styles.meta}>
            <span className={styles.pill}><Target size={14} /> {mission.challenge_count} challenges</span>
            <span className={styles.pill}><Zap size={14} /> up to {mission.completion_xp} XP</span>
            <span className={styles.pill}><Award size={14} /> {difficultyLabel(mission.difficulty)}</span>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <Link className={styles.back} href="/security-hub"><ArrowLeft size={16} /> Security Hub</Link>

        <div className={styles.briefing}>
          <div className={styles.briefObjective}>
            <div className={styles.briefObjectiveCopy}>
              <div className={styles.briefLabel}>Mission objective</div>
              <h2>{mission.objective}</h2>
            </div>
            <div className={styles.briefShield} aria-hidden="true">
              <span className={styles.briefShieldOrbit} />
              <span className={styles.briefShieldOrbitTwo} />
              <Image src="/logo-icon.png" alt="" width={112} height={112} className={styles.briefShieldImage} />
              <span className={styles.briefShieldStar}>✦</span>
              <span className={styles.briefShieldStarTwo}>✦</span>
            </div>
          </div>

          <div className={styles.briefGrid}>
            <div className={styles.briefCard}>
              <div className={styles.briefCardIcon}><GraduationCap size={22} /></div>
              <div>
                <div className={styles.briefLabel}>What you are learning</div>
                <p>How familiarity, authority and friendliness can be used to lower your guard.</p>
              </div>
            </div>
            <div className={styles.briefCard}>
              <div className={styles.briefCardIcon}><ShieldCheck size={22} /></div>
              <div>
                <div className={styles.briefLabel}>Mission rule</div>
                <p>Familiarity is not proof of identity. Verify through a separate trusted channel before acting.</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.progressWrap}>
          <div className={styles.progressTop}><span>Mission progress</span><span>{Math.min(answeredCount, challenges.length)} of {challenges.length} answered · {completedCount} correct</span></div>
          <div className={styles.progressTrack}><div className={styles.progressFill} style={{ width: `${Math.min(100, Math.max(progressPercent, Math.round((answeredCount / challenges.length) * 100)))}%` }} /></div>
        </div>

        <MissionScene title={mission.title} briefing={mission.briefing} scenario={currentChallenge.scenario_text} challengeTitle={currentChallenge.title} />

        <div className={styles.challenge}>
          <div className={styles.challengeHeader}>
            <div>
              <div className={styles.typeLabel}>{typeLabels[currentChallenge.challenge_type] ?? "Challenge"} · Challenge {currentIndex + 1}</div>
              <h2 className={styles.challengeTitle}>{currentChallenge.title}</h2>
              {currentChallenge.description && <p className={styles.muted}>{currentChallenge.description}</p>}
            </div>
            {currentChallenge.time_limit_seconds && attemptId && !result && (
              <div className={`${styles.timer} ${secondsLeft !== null && secondsLeft <= 5 ? styles.danger : ""}`} aria-live="polite">
                <Clock3 size={15} />
                <strong>{secondsLeft ?? currentChallenge.time_limit_seconds}s</strong>
                <span>remaining</span>
              </div>
            )}
          </div>

          {attemptId ? (
            <>
              <div className={styles.scenario}>
                <strong>Situation</strong>
                <div>{currentChallenge.scenario_text}</div>
              </div>

              <div className={styles.choices}>
                {currentOptions.map((option, index) => {
                  const selected = selectedIndex === index;
                  return (
                    <button
                      key={`${currentChallenge.id}-${index}`}
                      className={`${styles.choice} ${selected ? styles.selected : ""}`}
                      type="button"
                      disabled={Boolean(result) || submitting}
                      onClick={() => setSelectedIndex(index)}
                    >
                      <span className={styles.choiceLetter}>{String.fromCharCode(65 + index)}</span>
                      <span className={styles.choiceText}>{option}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className={styles.preStart}>
              <div className={styles.preStartIcon}><ShieldAlert size={24} /></div>
              <div>
                <strong>Challenge locked</strong>
                <p>The situation and answer choices will appear when you enter the challenge.</p>
              </div>
              <span className={styles.preStartRule}>Your timer starts immediately.</span>
            </div>
          )}

          {error && <div className="feedback" role="alert"><strong>Something went wrong.</strong><p>{error}</p></div>}

          {!result ? (
            <div className={styles.actions}>
              <span className={styles.hint}>{attemptId ? "Choose the safest response, then submit it." : "Your timer starts when you enter the challenge."}</span>
              {!attemptId ? (
                <button className="button primary" type="button" onClick={() => void startChallenge()} disabled={starting}>{starting ? "Starting..." : "Enter Challenge"}</button>
              ) : (
                <button className="button primary" type="button" onClick={() => void submitAnswer(selectedIndex ?? 0)} disabled={selectedIndex === null || submitting}>{submitting ? "Submitting..." : "Submit Answer"}</button>
              )}
            </div>
          ) : (
            <div className={`${styles.result} ${result.correct ? styles.good : styles.bad}`} aria-live="polite">
              {result.correct && (
                <div className={styles.answerCelebration} aria-hidden="true">
                  {Array.from({ length: 24 }, (_, index) => (
                    <span key={index} className={styles.celebrationParticle} />
                  ))}
                </div>
              )}
              <div className={styles.resultTop}>
                <div className={styles.resultIcon}>{result.correct ? <CheckCircle2 color="#27704b" size={25} /> : <XCircle color="#b42318" size={25} />}</div>
                <div>
                  <h3>{result.timed_out ? "Time expired" : result.correct ? "Correct decision" : "Incorrect decision"}</h3>
                  <p>{result.explanation}</p>
                  {result.xp_earned > 0 && <span className={styles.xp}><Zap size={14} /> +{result.xp_earned} XP</span>}
                  {result.mission_completion_xp > 0 && <span className={styles.xp}><Trophy size={14} /> +{result.mission_completion_xp} mission XP</span>}
                </div>
              </div>
              <div className={styles.actions}>
                <span className={styles.hint}>Level {result.current_level} · Streak {result.current_streak} day{result.current_streak === 1 ? "" : "s"}</span>
                <button className="button primary" type="button" onClick={goNext}>{result.mission_completed ? "View Mission Result" : isLast ? "View Final Score" : "Next Challenge"}</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}