"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Gamepad2, LockKeyhole, MapPin, ShieldAlert, ShieldCheck, Sparkles, Target, Zap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import styles from "./adventure.module.css";

type Episode = {
  id: string;
  slug: string;
  mission_number: number;
  title: string;
  briefing: string | null;
  objective: string | null;
  difficulty: string;
  challenge_count: number;
  completion_xp: number;
  progress: { status: "available" | "in_progress" | "completed"; xp_earned: number; attempt_id: string | null };
};
type Campaign = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  difficulty: string;
  cover_icon: string | null;
  completion_xp: number;
  region: string | null;
  episodes: Episode[];
};
type AdventureData = {
  campaigns: Campaign[];
  totals: { campaigns: number; episodes: number; challenges: number; completedEpisodes: number; totalXp: number };
};

export default function CyberTrustAdventurePage() {
  const [data, setData] = useState<AdventureData | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;
    fetch("/api/pi/adventure/campaigns", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || "Adventure could not be loaded.");
        if (active) { setData(payload as AdventureData); setError(""); }
      })
      .catch((cause) => {
        if (active) setError(cause instanceof Error ? cause.message : "Adventure could not be loaded.");
      });
    return () => { active = false; };
  }, [retry]);

  const allEpisodes = data?.campaigns.flatMap((campaign, campaignIndex) =>
    campaign.episodes.map((episode) => ({ ...episode, campaignIndex, campaignTitle: campaign.title }))
  ) ?? [];
  const continueEpisode = allEpisodes.find((episode) => episode.progress.status === "in_progress")
    ?? allEpisodes.find((episode) => episode.progress.status !== "completed")
    ?? null;
  const totalSeasonXp = data?.campaigns.reduce((sum, campaign) => sum + campaign.completion_xp, 0) ?? 0;
  const completedSeasons = data?.campaigns.filter((campaign) =>
    campaign.episodes.length > 0 && campaign.episodes.every((episode) => episode.progress.status === "completed")
  ).length ?? 0;

  return (
    <main className={styles.shell}>
      <CyberTrustNavigation />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>PIONEER MISSION CENTER</div>
          <h1>Your CyberTrust Adventure</h1>
          <p>Step into a cinematic journey through everyday digital life. Investigate real-world situations, make consequential decisions, and discover how your choices shape what happens next.</p>
          <div className={styles.meta}>
            <span><Target size={15}/> {data?.totals.campaigns ?? "—"} seasons</span>
            <span><Zap size={15}/> {data?.totals.episodes ?? "—"} episodes</span>
            <span><Award size={15}/> {data ? totalSeasonXp.toLocaleString() : "—"} season XP</span>
          </div>
          {continueEpisode && <div className={styles.heroActions}>
            <Link href={`/pi/dashboard/adventure/${continueEpisode.slug}`} className={styles.startGame}>
              <Gamepad2 size={21} aria-hidden="true"/>
              <span><strong>{continueEpisode.progress.status === "in_progress" ? `CONTINUE EPISODE ${continueEpisode.mission_number}` : data?.totals.completedEpisodes ? "CONTINUE ADVENTURE" : "START PIONEER ADVENTURE"}</strong><small>Season {continueEpisode.campaignIndex + 1} · Episode {continueEpisode.mission_number}{continueEpisode.progress.status === "in_progress" ? " · In progress" : ""}</small></span>
              <ArrowRight size={21} aria-hidden="true"/>
            </Link>
          </div>}
          {data && !continueEpisode && <div className={styles.heroActions}>
            <div className={styles.startGame}><CheckCircle2 size={21}/><span><strong>ADVENTURE JOURNEY COMPLETE</strong><small>You've completed every available episode.</small></span></div>
          </div>}
          <div className={styles.heroNote}><ShieldCheck size={18}/><span>You play as yourself — an everyday digital user, not a cybersecurity specialist. Your adventure progress is linked to your Pi identity.</span></div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.intro}>
          <div>
            <div className={styles.label}>STORY PROTOCOL</div>
            <h2>One season at a time. One decision at a time.</h2>
            <p>Follow everyday people through situations involving money, identity, devices, relationships and online trust. Investigate each scene, choose what you would do, and see the consequences unfold.</p>
          </div>
          <div className={styles.rule}>
            <strong>Your Pioneer journey</strong>
            <span>Each episode is a story to experience, not a lesson to read. Your decisions and progress are saved to your authenticated Pi profile.</span>
          </div>
        </div>

        {data && <section className={styles.progressOverview} aria-label="Your CyberTrust adventure progress">
          <div className={styles.overviewHeading}>
            <div><div className={styles.label}>FIELD RECORD</div><h2>Your progress at a glance</h2></div>
            <span className={styles.savedIndicator}><ShieldCheck size={14}/> Progress saved</span>
          </div>
          <div className={styles.overviewStats}>
            <div className={styles.overviewStat}><span className={styles.statIcon}><CheckCircle2 size={18}/></span><strong>{data.totals.completedEpisodes}<small>/{data.totals.episodes}</small></strong><span>Episodes completed</span></div>
            <div className={styles.overviewStat}><span className={styles.statIcon}><Target size={18}/></span><strong>{Math.max(0,data.totals.episodes-data.totals.completedEpisodes)}</strong><span>Episodes remaining</span></div>
            <div className={styles.overviewStat}><span className={styles.statIcon}><Zap size={18}/></span><strong>{data.totals.totalXp.toLocaleString()}</strong><span>Total XP earned</span></div>
          </div>
          <div className={styles.overviewFooter}>
            <div className={styles.overviewTrack}><span style={{width:`${data.totals.episodes ? (data.totals.completedEpisodes/data.totals.episodes)*100 : 0}%`}}/></div>
            <span>{continueEpisode ? `Next mission: Season ${continueEpisode.campaignIndex+1} · Episode ${continueEpisode.mission_number} — ${continueEpisode.title}` : "Every available episode has been completed. Your journey is up to date."}</span>
          </div>
        </section>}
        {error && <div className={styles.error} role="alert"><p>{error}</p><button onClick={() => setRetry((value) => value + 1)}>Try again</button></div>}
        {!data && !error && <div className={styles.loading}>Preparing your CyberTrust Adventure…</div>}
        {data && !data.campaigns.length && <div className={styles.card}><ShieldAlert size={34}/><h2>No seasons available yet</h2><p>New Pioneer episodes are being prepared. Check back soon.</p></div>}

        {data && data.campaigns.length > 0 && <div className={styles.campaignList}>
          {data.campaigns.map((campaign, campaignIndex) => {
            const completed = campaign.episodes.filter((episode) => episode.progress.status === "completed").length;
            const seasonComplete = campaign.episodes.length > 0 && completed === campaign.episodes.length;
            const seasonXpEarned = campaign.episodes.reduce((sum, episode) => sum + episode.progress.xp_earned, 0);
            const nextCampaign = data.campaigns[campaignIndex + 1];
            const previousCampaign = data.campaigns[campaignIndex - 1];
            const previousComplete = !previousCampaign || (previousCampaign.episodes.length > 0 && previousCampaign.episodes.every((episode) => episode.progress.status === "completed"));
            const unlocked = campaignIndex === 0 || previousComplete;
            const active = unlocked && completed < campaign.episodes.length;
            return <section className={`${styles.campaign} ${seasonComplete ? styles.campaignCompleted : active ? styles.campaignActive : styles.campaignLocked}`} key={campaign.id}>
              <div className={styles.campaignHeader}>
                <div className={styles.campaignNumber}>{unlocked ? String(campaignIndex + 1).padStart(2, "0") : <LockKeyhole size={21}/>}</div>
                <div className={styles.campaignTitle}>
                  <div className={styles.label}>SEASON {String(campaignIndex + 1).padStart(2, "0")} · {completed === campaign.episodes.length && campaign.episodes.length ? "COMPLETED" : !unlocked ? "LOCKED" : active && campaignIndex === data.campaigns.findIndex((item) => item.episodes.some((ep) => ep.progress.status !== "completed")) ? "CURRENT SEASON" : campaign.difficulty.toUpperCase()}</div>
                  <h2>{campaign.title}</h2>
                  <p>{campaign.subtitle || campaign.description || "A new chapter in your everyday digital-life adventure."}</p>
                </div>
                <div className={styles.campaignXP}><Zap size={15}/><strong>{campaign.completion_xp}</strong><span>XP</span></div>
              </div>
              <div className={styles.campaignProgress}>
                <div><span>{completed}/{campaign.episodes.length} episodes completed</span><strong>{seasonXpEarned.toLocaleString()} XP earned</strong></div>
                <div className={styles.progressTrack}><span style={{width:`${campaign.episodes.length?(completed/campaign.episodes.length)*100:0}%`}}/></div>
              </div>
              {seasonComplete && <div className={styles.unlockCelebration}>
                <span className={styles.unlockIcon}><Award size={21}/></span>
                <span className={styles.unlockCopy}>
                  <strong>{nextCampaign ? "SEASON COMPLETE · NEXT SEASON UNLOCKED" : "SEASON COMPLETE · ADVENTURE MILESTONE"}</strong>
                  <small>{nextCampaign ? `You completed every episode in ${campaign.title}. ${nextCampaign.title} is now available.` : `You completed every episode in ${campaign.title}. Your CyberTrust Adventure record has been updated.`}</small>
                </span>
                {nextCampaign && <ArrowRight className={styles.unlockArrow} size={19}/>}
              </div>}
              <div className={styles.episodeMeta}><span><MapPin size={14}/>{campaign.region || "Everyday digital life"}</span><span>{campaign.episodes.length} episodes</span></div>
              <div className={styles.missionList}>
                {campaign.episodes.map((episode, index) => {
                  const previousEpisode = campaign.episodes[index - 1];
                  const episodeUnlocked = unlocked && (!previousEpisode || previousEpisode.progress.status === "completed");
                  const status = episode.progress.status === "completed" ? "completed" : !episodeUnlocked ? "locked" : episode.progress.status === "in_progress" ? "in_progress" : "available";
                  const content = <><span className={styles.number}>{status === "locked" ? <LockKeyhole size={20}/> : status === "completed" ? <CheckCircle2 size={22}/> : String(episode.mission_number).padStart(2,"0")}</span><div className={styles.missionBody}><div className={styles.label}>EPISODE {episode.mission_number} · {status === "locked" ? "LOCKED" : status === "completed" ? "COMPLETED · REPLAY" : status === "in_progress" ? "IN PROGRESS" : episode.difficulty.toUpperCase()}</div><h3>{episode.title}</h3><p>{episode.briefing || episode.objective || "A new everyday digital-life situation awaits."}</p><div className={styles.meta}><span><Target size={14}/> {episode.challenge_count} decisions</span><span><Zap size={14}/> {episode.completion_xp} XP</span></div></div>{status !== "locked" && <ArrowRight className={styles.arrow} size={22}/>}</>;
                  return status === "locked" ? <div className={`${styles.mission} ${styles.locked}`} key={episode.id}>{content}</div> : <Link href={`/pi/dashboard/adventure/${episode.slug}`} className={styles.mission} key={episode.id}>{content}</Link>;
                })}
              </div>
            </section>;
          })}
        </div>}
        <footer className={styles.footer}>CYBERTRUST ADVENTURE <span>STOP. VERIFY. STAY SAFE.</span></footer>
      </section>
    </main>
  );
}
