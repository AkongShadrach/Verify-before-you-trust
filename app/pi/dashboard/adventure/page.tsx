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
  totals: { campaigns: number; episodes: number; challenges: number };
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

  const firstEpisode = data?.campaigns.find((campaign) => campaign.episodes.length > 0)?.episodes[0] ?? null;
  const totalSeasonXp = data?.campaigns.reduce((sum, campaign) => sum + campaign.completion_xp, 0) ?? 0;

  return (
    <main className={styles.shell}>
      <CyberTrustNavigation />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>PIONEER MISSION CENTER</div>
          <h1>Your CyberTrust Adventure</h1>
          <p>Step into story-driven digital-life situations. Make decisions under pressure, investigate the evidence, and experience how each choice changes what happens next.</p>
          <div className={styles.meta}>
            <span><Target size={15}/> {data?.totals.campaigns ?? "—"} seasons</span>
            <span><Zap size={15}/> {data?.totals.episodes ?? "—"} episodes</span>
            <span><Award size={15}/> {data ? totalSeasonXp.toLocaleString() : "—"} season XP</span>
          </div>
          {firstEpisode && <div className={styles.heroActions}>
            <Link href={`/pi/dashboard/adventure/${firstEpisode.slug}`} className={styles.startGame}>
              <Gamepad2 size={21} aria-hidden="true"/>
              <span><strong>START PIONEER ADVENTURE</strong><small>Season 1 · Episode {firstEpisode.mission_number} · {firstEpisode.title}</small></span>
              <ArrowRight size={21} aria-hidden="true"/>
            </Link>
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

        {error && <div className={styles.error} role="alert"><p>{error}</p><button onClick={() => setRetry((value) => value + 1)}>Try again</button></div>}
        {!data && !error && <div className={styles.loading}>Preparing your CyberTrust Adventure…</div>}
        {data && !data.campaigns.length && <div className={styles.card}><ShieldAlert size={34}/><h2>No seasons available yet</h2><p>New Pioneer episodes are being prepared. Check back soon.</p></div>}

        {data && data.campaigns.length > 0 && <div className={styles.campaignList}>
          {data.campaigns.map((campaign, campaignIndex) => (
            <section className={styles.campaign} key={campaign.id}>
              <div className={styles.campaignHeader}>
                <div className={styles.campaignNumber}>{String(campaignIndex + 1).padStart(2, "0")}</div>
                <div className={styles.campaignTitle}>
                  <div className={styles.label}>SEASON {String(campaignIndex + 1).padStart(2, "0")} · {campaign.difficulty.toUpperCase()}</div>
                  <h2>{campaign.title}</h2>
                  <p>{campaign.subtitle || campaign.description || "A new chapter in your everyday digital-life adventure."}</p>
                </div>
                <div className={styles.campaignXP}><Zap size={15}/><strong>{campaign.completion_xp}</strong><span>XP</span></div>
              </div>
              <div className={styles.episodeMeta}>
                <span><MapPin size={14}/>{campaign.region || "Everyday digital life"}</span>
                <span>{campaign.episodes.length} episodes</span>
              </div>
              <div className={styles.missionList}>
                {campaign.episodes.map((episode) => (
                  <Link href={`/pi/dashboard/adventure/${episode.slug}`} className={styles.mission} key={episode.id}>
                    <span className={styles.number}>{String(episode.mission_number).padStart(2, "0")}</span>
                    <div className={styles.missionBody}>
                      <div className={styles.label}>EPISODE {episode.mission_number} · {episode.difficulty.toUpperCase()}</div>
                      <h3>{episode.title}</h3>
                      <p>{episode.briefing || episode.objective || "A new everyday digital-life situation awaits."}</p>
                      <div className={styles.meta}>
                        <span><Target size={14}/> {episode.challenge_count} decisions</span>
                        <span><Zap size={14}/> {episode.completion_xp} XP</span>
                      </div>
                    </div>
                    <ArrowRight className={styles.arrow} size={22}/>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>}
        <footer className={styles.footer}>CYBERTRUST ADVENTURE <span>STOP. VERIFY. STAY SAFE.</span></footer>
      </section>
    </main>
  );
}
