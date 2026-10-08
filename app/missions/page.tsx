"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Award, CheckCircle2, LockKeyhole, ShieldAlert, Target, Zap } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import styles from "./missions.module.css";

type Campaign = { id: string; slug: string; title: string; subtitle: string | null; description: string | null; difficulty: string; completion_xp: number; cover_icon: string };
type Mission = { id: string; campaign_id: string; slug: string; mission_number: number; title: string; briefing: string | null; difficulty: string; challenge_count: number; completion_xp: number };
type MissionStatus = "locked" | "available" | "in_progress" | "completed";
type MissionProgress = { mission_id: string; status: MissionStatus; completed_challenges: number; total_challenges: number };

export default function MissionsIndex() {
  const supabase = useMemo(() => createClient(), []);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [progress, setProgress] = useState<MissionProgress[]>([]);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [{ data: authData }, { data: campaignData }, { data: missionData }] = await Promise.all([
        supabase.auth.getUser(),
        supabase.from("challenge_campaigns").select("id,slug,title,subtitle,description,difficulty,completion_xp,cover_icon").eq("active", true).order("sort_order"),
        supabase.from("challenge_missions").select("id,campaign_id,slug,mission_number,title,briefing,difficulty,challenge_count,completion_xp").eq("active", true).order("mission_number"),
      ]);

      const user = authData.user ?? null;
      setSignedIn(Boolean(user));

      if (user) {
        const { data: progressData } = await supabase
          .from("challenge_mission_progress")
          .select("mission_id,status,completed_challenges,total_challenges")
          .eq("user_id", user.id);
        setProgress((progressData ?? []) as MissionProgress[]);
      }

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
          <div className={styles.rule}><strong>{signedIn ? "Your mission path" : "Mission rule"}</strong><span>{signedIn ? "Missions unlock in order. Complete the previous mission to open the next one." : "Sign in to save your progress, XP and mission completions."}</span></div>
        </div>
        <div className={styles.list}>
          {campaignMissions.map((mission, index) => {
            const saved = progress.find((item) => item.mission_id === mission.id);
            const previous = campaignMissions[index - 1];
            const previousSaved = previous ? progress.find((item) => item.mission_id === previous.id) : null;
            const status: MissionStatus =
              saved?.status === "completed"
                ? "completed"
                : previous && previousSaved?.status !== "completed"
                  ? "locked"
                  : saved?.status === "in_progress"
                    ? "in_progress"
                    : "available";
            const completedChallenges = saved?.completed_challenges ?? 0;
            const missionContent = (
              <>
                <div className={styles.number}>{status === "locked" ? <LockKeyhole size={20}/> : status === "completed" ? <CheckCircle2 size={22}/> : String(mission.mission_number).padStart(2,"0")}</div>
                <div className={styles.missionBody}>
                  <div className={styles.label}>MISSION {mission.mission_number} · {status === "locked" ? "LOCKED" : status === "completed" ? "COMPLETED" : status === "in_progress" ? "IN PROGRESS" : mission.difficulty.toUpperCase()}</div>
                  <h3>{mission.title}</h3>
                  <p>{mission.briefing}</p>
                  <div className={styles.meta}>
                    <span><Target size={14}/> {completedChallenges}/{mission.challenge_count} challenges</span>
                    <span><Zap size={14}/> {mission.completion_xp} XP</span>
                  </div>
                </div>
                {status !== "locked" && <ArrowRight className={styles.arrow} size={22}/>}
              </>
            );

            if (status === "locked") {
              return <div className={`${styles.mission} ${styles.locked}`} key={mission.id}>{missionContent}</div>;
            }

            return <Link href={`/missions/${mission.slug}`} className={styles.mission} key={mission.id}>{missionContent}</Link>;
          })}
        </div>
      </section>
    </main>
  );
}
