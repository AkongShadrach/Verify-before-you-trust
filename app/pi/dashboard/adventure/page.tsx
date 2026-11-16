"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Gamepad2, LockKeyhole, ShieldAlert, Target, Zap } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import styles from "@/app/missions/missions.module.css";

type Episode = {
  id: string; slug: string; mission_number: number; title: string;
  briefing: string | null; objective: string | null; difficulty: string;
  challenge_count: number; completion_xp: number;
  progress?: { status: "available" | "in_progress" | "completed"; xp_earned: number; attempt_id: string | null };
};
type Campaign = {
  id: string; slug: string; title: string; subtitle: string | null;
  description: string | null; difficulty: string; completion_xp: number;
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
      .catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : "Adventure could not be loaded."); });
    return () => { active = false; };
  }, [retry]);

  const campaigns = data?.campaigns ?? [];
  const episodes = campaigns.flatMap((campaign) => campaign.episodes);
  const completedCount = episodes.filter((episode) => episode.progress?.status === "completed").length;
  const continueTarget = useMemo(() => {
    for (const [campaignIndex, campaign] of campaigns.entries()) {
      const previousCampaignsComplete = campaigns.slice(0, campaignIndex).every((previous) =>
        previous.episodes.length > 0 && previous.episodes.every((episode) => episode.progress?.status === "completed")
      );
      if (!previousCampaignsComplete) break;
      const nextEpisode = [...campaign.episodes].sort((a, b) => a.mission_number - b.mission_number)
        .find((episode) => episode.progress?.status !== "completed");
      if (nextEpisode) {
        const inProgress = nextEpisode.progress?.status === "in_progress";
        return { episode: nextEpisode, campaignIndex, inProgress };
      }
    }
    return null;
  }, [campaigns]);

  const campaignStates = campaigns.map((campaign, index) => {
    const completed = campaign.episodes.filter((episode) => episode.progress?.status === "completed").length;
    const previous = campaigns[index - 1];
    const previousComplete = !previous || (previous.episodes.length > 0 && previous.episodes.every((episode) => episode.progress?.status === "completed"));
    return { campaign, completed, unlocked: previousComplete };
  });

  return (
    <div className="ct-dashboard-app">
      <CyberTrustNavigation />
      <main className={`${styles.shell} ct-adventure-page`}>
      <header className="ct-dashboard-topbar">
        <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Cyber Adventure</strong></div>
        <span className="ct-adventure-topbar-tag"><Gamepad2 size={15}/> CYBERTRUST ADVENTURE</span>
      </header>
      <section className={`${styles.hero} ct-adventure-hero`}><div className={styles.heroInner}>
        <div className={styles.eyebrow}>CYBERTRUST ADVENTURE</div>
        <h1>Your Security Adventure</h1>
        <p>Progress through story-driven seasons that turn cybersecurity knowledge into decisions you can make under pressure.</p>
        <div className={styles.meta}>
          <span><Target size={15}/> {data?.totals.campaigns ?? "—"} seasons</span>
          <span><Zap size={15}/> {data?.totals.episodes ?? "—"} episodes</span>
          <span><Award size={15}/> {(data?.totals.totalXp ?? 0).toLocaleString()} Pi XP earned</span>
        </div>
        {continueTarget && <div className={styles.heroActions}>
          <Link href={`/pi/dashboard/adventure/${continueTarget.episode.slug}`} className={styles.startGame}>
            <Gamepad2 size={21}/><span><strong>{completedCount === 0 ? "START GAME" : continueTarget.inProgress ? "CONTINUE GAME" : "CONTINUE ADVENTURE"}</strong><small>Season {continueTarget.campaignIndex + 1} · Episode {continueTarget.episode.mission_number}{continueTarget.inProgress ? " · In progress" : ""}</small></span><ArrowRight size={21}/>
          </Link>
        </div>}
      </div></section>

      <section className={styles.content}>
        {error && <div className={styles.card} role="alert"><ShieldAlert size={30}/><h2>Adventure could not be loaded</h2><p>{error}</p><button className={styles.startGame} onClick={() => setRetry((value) => value + 1)}>Try again</button></div>}
        {!data && !error && <div className={styles.card}>Preparing your Adventure story library…</div>}
        {data && !campaigns.length && <div className={styles.card}><ShieldAlert size={30}/><h2>No episodes available yet</h2><p>New episodes are being prepared. Check back soon.</p></div>}

        {data && campaigns.length > 0 && <>
          <div className={styles.intro}>
            <div><div className={styles.label}>STORY PROTOCOL</div><h2>One season at a time. One decision at a time.</h2><p>Complete each episode to unlock the next part of your CyberTrust journey. Your decisions and Pi XP are saved to your Pioneer profile.</p></div>
            <div className={styles.rule}><strong>Your progress</strong><span>{completedCount} of {episodes.length} episodes completed · {data.totals.totalXp.toLocaleString()} Pi XP earned.</span></div>
          </div>
          <section className={styles.progressOverview} aria-label="Your CyberTrust Adventure progress">
            <div className={styles.overviewHeading}><div><div className={styles.label}>FIELD RECORD</div><h2>Your progress at a glance</h2></div><span className={styles.savedIndicator}><CheckCircle2 size={14}/> Pi progress saved</span></div>
            <div className={styles.overviewStats}>
              <div className={styles.overviewStat}><span className={styles.statIcon}><CheckCircle2 size={18}/></span><strong>{completedCount}<small>/{episodes.length}</small></strong><span>Episodes completed</span></div>
              <div className={styles.overviewStat}><span className={styles.statIcon}><Target size={18}/></span><strong>{Math.max(0, episodes.length - completedCount)}</strong><span>Episodes remaining</span></div>
              <div className={styles.overviewStat}><span className={styles.statIcon}><Zap size={18}/></span><strong>{data.totals.totalXp.toLocaleString()}</strong><span>Pi XP earned</span></div>
            </div>
            <div className={styles.overviewFooter}><div className={styles.overviewTrack}><span style={{width:`${episodes.length ? completedCount / episodes.length * 100 : 0}%`}}/></div><span>{continueTarget ? `Next objective: Season ${continueTarget.campaignIndex + 1} · Episode ${continueTarget.episode.mission_number} — ${continueTarget.episode.title}` : "All available episodes completed. Your journey is up to date."}</span></div>
          </section>
          <div className={styles.campaignList}>
            {campaignStates.map(({campaign, completed, unlocked}, campaignIndex) => {
              const sortedEpisodes = [...campaign.episodes].sort((a,b) => a.mission_number - b.mission_number);
              const allComplete = sortedEpisodes.length > 0 && completed === sortedEpisodes.length;
              return <section className={`${styles.campaign} ${allComplete ? styles.campaignCompleted : unlocked ? styles.campaignActive : styles.campaignLocked}`} key={campaign.id}>
                <div className={styles.campaignHeader}><div className={styles.campaignNumber}>{unlocked ? String(campaignIndex + 1).padStart(2,"0") : <LockKeyhole size={21}/>}</div>
                  <div className={styles.campaignTitle}><div className={styles.label}>SEASON {String(campaignIndex + 1).padStart(2,"0")} · {allComplete ? "COMPLETED" : unlocked ? campaign.difficulty.toUpperCase() : "LOCKED"}</div><h2>{campaign.title}</h2><p>{campaign.subtitle || campaign.description}</p></div>
                  <div className={styles.campaignXP}><Zap size={15}/><strong>{campaign.completion_xp}</strong><span>XP</span></div>
                </div>
                <div className={styles.campaignProgress}><div><span>{completed}/{sortedEpisodes.length} episodes completed</span><strong>{sortedEpisodes.reduce((sum, episode) => sum + (episode.progress?.xp_earned ?? 0), 0)} Pi XP earned</strong></div><div className={styles.progressTrack}><span style={{width:`${sortedEpisodes.length ? completed / sortedEpisodes.length * 100 : 0}%`}}/></div></div>
                <div className={styles.missionList}>
                  {sortedEpisodes.map((episode,index) => {
                    const previousComplete = index === 0 || sortedEpisodes[index - 1].progress?.status === "completed";
                    const isUnlocked = unlocked && previousComplete;
                    const status = episode.progress?.status === "completed" ? "completed" : !isUnlocked ? "locked" : episode.progress?.status === "in_progress" ? "in_progress" : "available";
                    const content = <><div className={styles.number}>{status === "locked" ? <LockKeyhole size={20}/> : status === "completed" ? <CheckCircle2 size={22}/> : String(episode.mission_number).padStart(2,"0")}</div><div className={styles.missionBody}><div className={styles.label}>EPISODE {episode.mission_number} · {status === "locked" ? "LOCKED" : status === "completed" ? "COMPLETED · REPLAY" : status === "in_progress" ? "IN PROGRESS" : episode.difficulty.toUpperCase()}</div><h3>{episode.title}</h3><p>{episode.briefing || episode.objective || "A new cybersecurity situation awaits."}</p><div className={styles.meta}><span><Target size={14}/> {episode.challenge_count} decisions</span><span><Zap size={14}/> {episode.completion_xp} Pi XP</span></div></div>{status !== "locked" && <ArrowRight className={styles.arrow} size={22}/>}</>;
                    return status === "locked" ? <div className={`${styles.mission} ${styles.locked}`} key={episode.id}>{content}</div> : <Link href={`/pi/dashboard/adventure/${episode.slug}`} className={styles.mission} key={episode.id}>{content}</Link>;
                  })}
                </div>
              </section>;
            })}
          </div>
        </>}
      </section>
      <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
      </main>
    </div>
  );
}
