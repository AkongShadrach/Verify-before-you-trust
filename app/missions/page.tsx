"use client";

import Link from "next/link";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Award, CheckCircle2, Gamepad2, LockKeyhole, ShieldAlert, Target, Zap } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import styles from "./missions.module.css";
import ChallengeFriend from "@/components/ChallengeFriend";

type Campaign = { id: string; slug: string; title: string; subtitle: string | null; description: string | null; difficulty: string; completion_xp: number; cover_icon: string };
type Mission = { id: string; campaign_id: string; slug: string; mission_number: number; title: string; briefing: string | null; difficulty: string; challenge_count: number; completion_xp: number };
type MissionStatus = "locked" | "available" | "in_progress" | "completed";
type MissionProgress = { mission_id: string; status: MissionStatus; completed_challenges: number; total_challenges: number; xp_earned: number };

export default function MissionsIndex() {
  const supabase = useMemo(() => createClient(), []);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [progress, setProgress] = useState<MissionProgress[]>([]);
  const [totalXp, setTotalXp] = useState(0);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [{ data: authData }, { data: campaignData }, { data: missionData }] = await Promise.all([
        supabase.auth.getUser(),
        supabase.from("challenge_campaigns").select("id,slug,title,subtitle,description,difficulty,completion_xp,cover_icon").eq("active", true).order("sort_order", { ascending: true }).order("title", { ascending: true }),
        supabase.from("challenge_missions").select("id,campaign_id,slug,mission_number,title,briefing,difficulty,challenge_count,completion_xp").eq("active", true).order("mission_number"),
      ]);

      const user = authData.user ?? null;
      setSignedIn(Boolean(user));

      if (user) {
        const [{ data: progressData }, { data: statsData }] = await Promise.all([
          supabase
            .from("challenge_mission_progress")
            .select("mission_id,status,completed_challenges,total_challenges,xp_earned")
            .eq("user_id", user.id),
          supabase
            .from("challenge_user_stats")
            .select("total_xp")
            .eq("user_id", user.id)
            .maybeSingle(),
        ]);
        setProgress((progressData ?? []) as MissionProgress[]);
        setTotalXp(Number(statsData?.total_xp ?? 0));
      }

      setCampaigns((campaignData ?? []) as Campaign[]);
      setMissions((missionData ?? []) as Mission[]);
      setLoading(false);
    }
    void load();
  }, [supabase]);

  const continueTarget = useMemo(() => {
    for (const [campaignIndex, campaign] of campaigns.entries()) {
      const campaignMissions = missions
        .filter((mission) => mission.campaign_id === campaign.id)
        .sort((a, b) => a.mission_number - b.mission_number);
      if (!campaignMissions.length) continue;

      const allPreviousCampaignsComplete = campaigns.slice(0, campaignIndex).every((previousCampaign) => {
        const previousMissions = missions.filter((mission) => mission.campaign_id === previousCampaign.id);
        return previousMissions.length > 0 && previousMissions.every((mission) =>
          progress.find((item) => item.mission_id === mission.id)?.status === "completed"
        );
      });
      if (!allPreviousCampaignsComplete) break;

      const nextMission = campaignMissions.find((mission) =>
        progress.find((item) => item.mission_id === mission.id)?.status !== "completed"
      );
      if (nextMission) {
        const saved = progress.find((item) => item.mission_id === nextMission.id);
        const hasStarted = progress.some((item) => item.status === "in_progress" || item.status === "completed");
        return {
          mission: nextMission,
          campaign,
          campaignNumber: campaignIndex + 1,
          href: `/missions/experience?mission=${nextMission.slug}`,
          label: !hasStarted
            ? "START GAME"
            : campaignIndex > 0 && nextMission.mission_number === campaignMissions[0].mission_number
              ? `CONTINUE TO SEASON ${campaignIndex + 1}`
              : `CONTINUE EPISODE ${nextMission.mission_number}`,
          detail: `Season ${campaignIndex + 1} · Episode ${nextMission.mission_number}`,
          hasStarted,
          inProgress: saved?.status === "in_progress",
        };
      }
    }
    return null;
  }, [campaigns, missions, progress]);

  const campaignStates = useMemo(() => campaigns.map((campaign, index) => {
    const campaignMissions = missions.filter((mission) => mission.campaign_id === campaign.id);
    const completed = campaignMissions.filter((mission) => progress.find((item) => item.mission_id === mission.id)?.status === "completed").length;
    const previous = campaigns[index - 1];
    const previousMissions = previous ? missions.filter((mission) => mission.campaign_id === previous.id) : [];
    const unlocked = !signedIn ? index === 0 : !previous || (previousMissions.length > 0 && previousMissions.every((mission) => progress.find((item) => item.mission_id === mission.id)?.status === "completed"));
    return { campaign, campaignMissions, completed, unlocked };
  }), [campaigns, missions, progress, signedIn]);

  if (loading) return <main className={styles.shell}>
      <SecurityCommandNav active="missions" /><section className={styles.content}>
        <ChallengeFriend compact /><p>Loading missions...</p></section></main>;

  if (!campaigns.length) return <main className={styles.shell}><section className={styles.content}><div className={styles.card}><ShieldAlert size={34}/><h2>No episodes available yet</h2><p>New episodes are being prepared. Check back soon.</p></div></section></main>;

  return (
    <main className={styles.shell}>
      <SecurityCommandNav active="missions" />
      <section className={styles.hero}><div className={styles.heroInner}>
        <div className={styles.eyebrow}>MISSION CENTER</div><h1>Your Security Adventure</h1>
        <p>Progress through story-driven seasons that turn cybersecurity knowledge into decisions you can make under pressure.</p>
        <div className={styles.meta}><span><Target size={15}/> {campaigns.length} seasons</span><span><Zap size={15}/> {missions.length} episodes</span><span><Award size={15}/> {campaigns.reduce((sum,c)=>sum+c.completion_xp,0).toLocaleString()} season XP</span></div>
        {continueTarget ? <div className={styles.heroActions}>
          <Link href={continueTarget.href} className={styles.startGame}><Gamepad2 size={21} aria-hidden="true"/><span><strong>{continueTarget.label}</strong><small>{continueTarget.detail}{continueTarget.inProgress ? " · In progress" : ""}</small></span><ArrowRight size={21} aria-hidden="true"/></Link>
        </div> : <div className={styles.heroActions}>
          <Link href="/security-hub/profile" className={styles.startGame}><CheckCircle2 size={21} aria-hidden="true"/><span><strong>VIEW COMPLETED JOURNEY</strong><small>All available seasons completed</small></span><ArrowRight size={21} aria-hidden="true"/></Link>
        </div>}
      </div></section>
      <section className={styles.content}>
        <div className={styles.intro}><div><div className={styles.label}>STORY PROTOCOL</div><h2>One season at a time. One decision at a time.</h2><p>{signedIn?"Complete every episode in a season to unlock the next season. Your decisions, XP and achievements stay with your Security Profile.":"Sign in to save progress. Seasons unlock in order, with each episode testing a different part of your security judgment."}</p></div>
          <div className={styles.rule}><strong>{signedIn?"Unlock rule":"Start here"}</strong><span>{signedIn?"Finish every episode in the current season before the next season opens.":"Your first campaign is open. Sign in when you want your progress saved."}</span></div></div>
        {signedIn && <section className={styles.progressOverview} aria-label="Your adventure progress">
          <div className={styles.overviewHeading}><div><div className={styles.label}>FIELD RECORD</div><h2>Your progress at a glance</h2></div><span className={styles.savedIndicator}><CheckCircle2 size={14} aria-hidden="true"/> Progress saved</span></div>
          <div className={styles.overviewStats}>
            <div className={styles.overviewStat}><span className={styles.statIcon}><CheckCircle2 size={18}/></span><strong>{missions.filter((mission)=>progress.find((item)=>item.mission_id===mission.id)?.status==="completed").length}<small>/{missions.length}</small></strong><span>Episodes completed</span></div>
            <div className={styles.overviewStat}><span className={styles.statIcon}><Target size={18}/></span><strong>{Math.max(0,missions.length-missions.filter((mission)=>progress.find((item)=>item.mission_id===mission.id)?.status==="completed").length)}</strong><span>Episodes remaining</span></div>
            <div className={styles.overviewStat}><span className={styles.statIcon}><Zap size={18}/></span><strong>{totalXp.toLocaleString()}</strong><span>Total XP earned</span></div>
          </div>
          <div className={styles.overviewFooter}><div className={styles.overviewTrack}><span style={{width:`${missions.length?(missions.filter((mission)=>progress.find((item)=>item.mission_id===mission.id)?.status==="completed").length/missions.length)*100:0}%`}}/></div><span>{continueTarget ? `Next objective: Season ${continueTarget.campaignNumber} · Episode ${continueTarget.mission.mission_number} — ${continueTarget.mission.title}` : "All available episodes completed. Your journey is up to date."}</span></div>
        </section>}
        <div className={styles.campaignList}>
          {campaignStates.map(({campaign,campaignMissions,completed,unlocked},campaignIndex)=><section className={`${styles.campaign} ${completed===campaignMissions.length&&campaignMissions.length?styles.campaignCompleted:unlocked?styles.campaignActive:styles.campaignLocked}`} key={campaign.id}>
            <div className={styles.campaignHeader}><div className={styles.campaignNumber}>{unlocked?String(campaignIndex+1).padStart(2,"0"):<LockKeyhole size={21}/>}</div>
              <div className={styles.campaignTitle}><div className={styles.label}>SEASON {String(campaignIndex+1).padStart(2,"0")} · {completed===campaignMissions.length&&campaignMissions.length?"COMPLETED":unlocked&&campaignIndex===campaignStates.findIndex((item)=>item.unlocked&&!item.completed)?"CURRENT SEASON":unlocked?campaign.difficulty.toUpperCase():"LOCKED"}</div><h2>{campaign.title}</h2><p>{campaign.subtitle}</p></div>
              <div className={styles.campaignXP}><Zap size={15}/><strong>{campaign.completion_xp}</strong><span>XP</span></div></div>
            <div className={styles.campaignProgress}><div><span>{completed}/{campaignMissions.length} episodes completed</span><strong>{campaignMissions.reduce((sum,mission)=>sum+(progress.find(item=>item.mission_id===mission.id)?.xp_earned??0),0)} XP earned</strong></div><div className={styles.progressTrack}><span style={{width:`${campaignMissions.length?(completed/campaignMissions.length)*100:0}%`}}/></div></div>
            {signedIn && campaignMissions.length > 0 && completed === campaignMissions.length && (() => {
              const nextCampaign = campaignStates[campaignIndex + 1];
              if (!nextCampaign?.unlocked) return null;
              return <div className={styles.unlockCelebration} role="status">
                <span className={styles.unlockIcon}><Award size={20} aria-hidden="true" /></span>
                <span className={styles.unlockCopy}><strong>SEASON COMPLETE · NEXT SEASON UNLOCKED</strong><small>You completed every episode in {campaign.title}. {nextCampaign.campaign.title} is now available.</small></span>
                <ArrowRight size={19} aria-hidden="true" className={styles.unlockArrow}/>
              </div>;
            })()}
            <div className={styles.missionList}>
              {campaignMissions.map((mission,index)=>{const saved=progress.find(item=>item.mission_id===mission.id);const previous=campaignMissions[index-1];const previousComplete=!previous||progress.find(item=>item.mission_id===previous.id)?.status==="completed";const missionUnlocked=unlocked&&previousComplete;const status=saved?.status==="completed"?"completed":!missionUnlocked?"locked":saved?.status==="in_progress"?"in_progress":"available";
                const missionContent=<><div className={styles.number}>{status==="locked"?<LockKeyhole size={20}/>:status==="completed"?<CheckCircle2 size={22}/>:String(mission.mission_number).padStart(2,"0")}</div><div className={styles.missionBody}><div className={styles.label}>EPISODE {mission.mission_number} · {status==="locked"?"LOCKED":status==="completed"?"COMPLETED · REPLAY":status==="in_progress"?"IN PROGRESS":mission.difficulty.toUpperCase()}</div><h3>{mission.title}</h3><p>{mission.briefing}</p><div className={styles.meta}><span><Target size={14}/> {saved?.completed_challenges??0}/{mission.challenge_count} challenges</span><span><Zap size={14}/> {mission.completion_xp} XP</span></div></div>{status!=="locked"&&<ArrowRight className={styles.arrow} size={22}/>}</>;
                return status==="locked"?<div className={`${styles.mission} ${styles.locked}`} key={mission.id}>{missionContent}</div>:<Link href={`/missions/experience?mission=${mission.slug}`} className={styles.mission} key={mission.id}>{missionContent}</Link>;})}
            </div>
          </section>)}
        </div>
      </section>
    </main>
  );}
