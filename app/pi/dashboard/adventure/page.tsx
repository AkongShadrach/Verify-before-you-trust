"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Gamepad2, MapPin, ShieldCheck, Sparkles, Target, Zap, ArrowRight } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import styles from "./adventure.module.css";

type Episode = {
  id: string; slug: string; mission_number: number; title: string;
  briefing: string | null; objective: string | null; difficulty: string;
  challenge_count: number; completion_xp: number;
};
type Campaign = {
  id: string; slug: string; title: string; subtitle: string | null;
  description: string | null; difficulty: string; cover_icon: string | null;
  completion_xp: number; region: string | null; episodes: Episode[];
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
      .catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : "Adventure could not be loaded."); });
    return () => { active = false; };
  }, [retry]);

  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>CyberTrust Adventure</strong></div>
          <div className={styles.topTag}><span /> PIONEER ADVENTURE</div>
        </header>
        <div className={styles.content}>
          <section className={styles.hero}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}><Sparkles size={14}/> YOUR EVERYDAY DIGITAL LIFE. YOUR DECISIONS.</span>
              <h1>CyberTrust <span>Adventure</span></h1>
              <p>Step into real-life digital situations. Decide what to do, discover the consequences and learn how to protect yourself and the people who trust you.</p>
              <div className={styles.heroNote}><ShieldCheck size={18}/><span>You play as yourself — an everyday digital user, not a cybersecurity specialist.</span></div>
            </div>
            <div className={styles.heroArt} aria-hidden="true">
              <div className={styles.orbit}><ShieldCheck size={54}/></div>
              <span className={styles.artLabel}>STOP · VERIFY · STAY SAFE</span>
              <span className={styles.artSub}>REAL CHOICES. REAL CONSEQUENCES.</span>
            </div>
          </section>

          <section className={styles.stats} aria-label="Adventure story library">
            <div><Gamepad2/><strong>{data?.totals.campaigns ?? "—"}</strong><span>Story seasons</span></div>
            <div><Target/><strong>{data?.totals.episodes ?? "—"}</strong><span>Episodes</span></div>
            <div><Zap/><strong>{data?.totals.challenges ?? "—"}</strong><span>Story challenges</span></div>
          </section>

          <section className={styles.sectionHead}>
            <div><span className={styles.eyebrow}>THE STORY JOURNEY</span><h2>Choose a season. Face the decisions.</h2><p>Each season follows everyday people through situations involving money, identity, devices, relationships and online trust.</p></div>
            <span className={styles.libraryLabel}>STORY LIBRARY</span>
          </section>

          {error && <div className={styles.error} role="alert"><p>{error}</p><button onClick={() => setRetry((value) => value + 1)}>Try again</button></div>}
          {!data && !error && <div className={styles.loading}>Preparing your Adventure story library…</div>}
          {data && <div className={styles.seasons}>
            {data.campaigns.map((campaign, index) => (
              <article className={styles.season} key={campaign.id}>
                <div className={styles.seasonTop}>
                  <div className={styles.seasonNumber}>{String(index + 1).padStart(2, "0")}</div>
                  <div className={styles.seasonTitle}><span>SEASON {String(index + 1).padStart(2, "0")} · {campaign.difficulty.toUpperCase()}</span><h3>{campaign.title}</h3><p>{campaign.subtitle || campaign.description}</p></div>
                  <div className={styles.seasonReward}><Zap size={15}/><strong>{campaign.completion_xp}</strong><small>XP</small></div>
                </div>
                <div className={styles.episodeMeta}><span><MapPin size={14}/>{campaign.region || "Everyday digital life"}</span><span>{campaign.episodes.length} episodes</span></div>
                <div className={styles.episodes}>
                  {campaign.episodes.map((episode) => (
                    <Link href={`/pi/dashboard/adventure/${episode.slug}`} className={styles.episode} key={episode.id}>
                      <span className={styles.episodeNumber}>{String(episode.mission_number).padStart(2, "0")}</span>
                      <div><strong>{episode.title}</strong><p>{episode.briefing || episode.objective || "A new everyday digital-life situation awaits."}</p><small>{episode.challenge_count} decisions · {episode.completion_xp} XP</small></div>
                      <span className={styles.playEpisode}>PLAY EPISODE <ArrowRight size={13}/></span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>}
          <footer className={styles.footer}>CYBERTRUST ADVENTURE <span>STOP. VERIFY. STAY SAFE.</span></footer>
        </div>
      </section>
    </main>
  );
}
