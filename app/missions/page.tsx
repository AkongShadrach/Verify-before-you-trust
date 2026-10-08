"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Award, ShieldAlert, Target, Zap } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import styles from "./missions.module.css";

type Campaign = { id: string; slug: string; title: string; subtitle: string | null; description: string | null; difficulty: string; completion_xp: number; cover_icon: string };
type Mission = { id: string; campaign_id: string; slug: string; mission_number: number; title: string; briefing: string | null; difficulty: string; challenge_count: number; completion_xp: number };

export default function MissionsIndex() {
  const supabase = useMemo(() => createClient(), []);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [{ data: campaignData }, { data: missionData }] = await Promise.all([
        supabase.from("challenge_campaigns").select("id,slug,title,subtitle,description,difficulty,completion_xp,cover_icon").eq("active", true).order("sort_order"),
        supabase.from("challenge_missions").select("id,campaign_id,slug,mission_number,title,briefing,difficulty,challenge_count,completion_xp").eq("active", true).order("mission_number"),
      ]);
      setCampaigns((campaignData ?? []) as Campaign[]);
      setMissions((missionData ?? []) as Mission[]);
      setLoading(false);
    }
    void load();
  }, [supabase]);

  const campaign = campaigns[0];
  const campaignMissions = missions.filter((mission) => mission.campaign_id === campaign?.id);

  if (loading) return <main className={styles.shell}><section className={styles.content}><p>Loading missions...</p></section></main>;

  if (!campaign) return <main className={styles.shell}><section className={styles.content}><div className={styles.card}><ShieldAlert size={34}/><h2>No missions available yet</h2><p>New missions are being prepared. Check back soon.</p></div></section></main>;

  return (
    <main className={styles.shell}>
      <section className={styles.hero}><div className={styles.heroInner}>
        <div className={styles.eyebrow}>MISSION CENTER</div>
        <h1>{campaign.title}</h1>
        <p>{campaign.subtitle}</p>
        <div className={styles.meta}><span><Target size={15}/> {campaignMissions.length} missions</span><span><Zap size={15}/> {campaign.completion_xp} campaign completion XP</span><span><Award size={15}/> {campaign.difficulty}</span></div>
      </div></section>
      <section className={styles.content}>
        <div className={styles.intro}>
          <div><div className={styles.label}>CAMPAIGN BRIEF</div><h2>Learn to recognize the opening move.</h2><p>{campaign.description}</p></div>
          <div className={styles.rule}><strong>Mission rule</strong><span>Slow down when familiarity, urgency or authority is being used to influence your decision.</span></div>
        </div>
        <div className={styles.list}>
          {campaignMissions.map((mission) => (
            <Link href={`/missions/${mission.slug}`} className={styles.mission} key={mission.id}>
              <div className={styles.number}>{String(mission.mission_number).padStart(2,"0")}</div>
              <div className={styles.missionBody}><div className={styles.label}>MISSION {mission.mission_number} · {mission.difficulty.toUpperCase()}</div><h3>{mission.title}</h3><p>{mission.briefing}</p><div className={styles.meta}><span><Target size={14}/> {mission.challenge_count} challenges</span><span><Zap size={14}/> {mission.completion_xp} XP</span></div></div>
              <ArrowRight className={styles.arrow} size={22}/>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
