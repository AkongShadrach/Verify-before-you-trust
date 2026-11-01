"use client";

import Link from "next/link";
import SecurityCommandNav from "@/components/SecurityCommandNav";
import { useEffect, useMemo, useState } from "react";
import { Award, BadgeCheck, Brain, CheckCircle2, ChevronRight, Coins, Flame, Flag, LockKeyhole, ShieldCheck, Target, TrendingUp, UserRound, Pencil, CalendarDays } from "lucide-react";
import { createClient } from "@/lib/browser-client";
import { GAME_LEVEL_NAMES, getGameLevelProgress } from "@/lib/game-levels";

type Stats = { total_xp:number; total_attempts:number; correct_attempts:number; accuracy_percent:number; current_streak:number; best_streak:number; level:number };
type Assessment = { score:number; created_at:string; risk_level:string };
type Practical = { score:number; completed_at:string };
type BadgeDefinition = { id:string; slug:string; name:string; description:string; icon:string|null; category:string|null; xp_reward:number };
type BadgeRow = BadgeDefinition & { earned_at:string };
type Campaign = { id:string; slug:string; title:string; difficulty:string; completion_xp:number; sort_order:number };
type Mission = { id:string; campaign_id:string; mission_number:number; title:string; slug:string; challenge_count:number; completion_xp:number };
type Progress = { mission_id:string; status:string; completed_challenges:number; total_challenges:number; xp_earned:number };

function IconForBadge({icon}:{icon:string|null}) {
  const icons:Record<string,typeof Award> = {
    "badge-check":BadgeCheck, "shield-alert":ShieldCheck, "timer-reset":TrendingUp,
    "link-2-off":ShieldCheck, landmark:ShieldCheck, "key-round":LockKeyhole,
    flame:Flame, "shield-check":ShieldCheck,
  };
  const Icon = icons[icon ?? ""] ?? Award;
  return <Icon size={20} strokeWidth={1.9} aria-hidden="true"/>;
}

function readinessLabel(score:number|null) {
  if(score===null) return "Build your baseline";
  if(score>=80) return "Strong";
  if(score>=60) return "Good";
  if(score>=40) return "Needs attention";
  return "Priority focus";
}

function readinessTone(score:number|null) {
  if(score===null) return "neutral";
  if(score>=80) return "strong";
  if(score>=60) return "good";
  if(score>=40) return "attention";
  return "priority";
}

function formatDate(value:string) {
  return new Intl.DateTimeFormat("en-NG",{day:"numeric",month:"short",year:"numeric"}).format(new Date(value));
}

export default function SecurityProfile() {
  const [loading,setLoading] = useState(true);
  const [signedIn,setSignedIn] = useState(false);
  const [profile,setProfile] = useState<{display_name:string|null;username:string|null;avatar_url:string|null;created_at:string|null}|null>(null);
  const [presence,setPresence] = useState(true);
  const [joinedAt,setJoinedAt] = useState<string|null>(null);
  const [stats,setStats] = useState<Stats|null>(null);
  const [assessment,setAssessment] = useState<Assessment|null>(null);
  const [practical,setPractical] = useState<Practical|null>(null);
  const [badges,setBadges] = useState<BadgeRow[]>([]);
  const [allBadges,setAllBadges] = useState<BadgeDefinition[]>([]);
  const [campaigns,setCampaigns] = useState<Campaign[]>([]);
  const [missions,setMissions] = useState<Mission[]>([]);
  const [progress,setProgress] = useState<Progress[]>([]);

  useEffect(()=>{
    const supabase=createClient();
    async function load(){
      const {data:auth}=await supabase.auth.getUser();
      if(!auth.user){setLoading(false);return;}
      setSignedIn(true);
      setJoinedAt(auth.user.created_at ?? null);
      const {data:profileRow}=await supabase.from("profiles").select("display_name,username,avatar_url,created_at").eq("id",auth.user.id).maybeSingle();
      setProfile(profileRow as {display_name:string|null;username:string|null;avatar_url:string|null;created_at:string|null}|null);
      if(profileRow?.created_at) setJoinedAt(profileRow.created_at);

      const clientTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
      const [
        {data:statsRow},{data:badgeRows},{data:badgeDefinitions},
        {data:campaignRows},{data:missionRows},{data:progressRows},
        {data:assessmentRows},{data:practicalRows},streakResponse,
      ]=await Promise.all([
        supabase.from("challenge_user_stats").select("total_xp,total_attempts,correct_attempts,accuracy_percent,current_streak,best_streak,level").eq("user_id",auth.user.id).maybeSingle(),
        supabase.from("challenge_user_badges").select("earned_at, badge:challenge_badges(id,slug,name,description,icon,category,xp_reward)").eq("user_id",auth.user.id).order("earned_at",{ascending:false}),
        supabase.from("challenge_badges").select("id,slug,name,description,icon,category,xp_reward").eq("active",true).order("sort_order"),
        supabase.from("challenge_campaigns").select("id,slug,title,difficulty,completion_xp,sort_order").eq("active",true).order("sort_order"),
        supabase.from("challenge_missions").select("id,campaign_id,mission_number,title,slug,challenge_count,completion_xp").eq("active",true).order("mission_number"),
        supabase.from("challenge_mission_progress").select("mission_id,status,completed_challenges,total_challenges,xp_earned").eq("user_id",auth.user.id),
        supabase.from("security_assessments").select("score,risk_level,created_at").eq("user_id",auth.user.id).order("created_at",{ascending:false}).limit(1),
        supabase.from("simulation_attempts").select("score,completed_at").eq("user_id",auth.user.id).not("completed_at","is",null).order("completed_at",{ascending:false}).limit(1),
        fetch(`/api/challenges/streak?timeZone=${encodeURIComponent(clientTimeZone)}`,{cache:"no-store"})
          .then(response=>response.ok?response.json():null)
          .catch(()=>null),
      ]);

      if(statsRow)setStats({
        ...(statsRow as Stats),
        current_streak:Number(streakResponse?.current_streak ?? (statsRow as Stats).current_streak ?? 0),
        best_streak:Number(streakResponse?.best_streak ?? (statsRow as Stats).best_streak ?? 0),
      });
      if(assessmentRows?.[0])setAssessment(assessmentRows[0] as Assessment);
      if(practicalRows?.[0])setPractical(practicalRows[0] as Practical);
      setCampaigns((campaignRows??[]) as Campaign[]);
      setMissions((missionRows??[]) as Mission[]);
      setProgress((progressRows??[]) as Progress[]);

      const normalizedBadges=((badgeRows??[]) as Array<{earned_at:string;badge:BadgeDefinition|BadgeDefinition[]|null}>)
        .map(row=>{
          const badge=Array.isArray(row.badge)?row.badge[0]:row.badge;
          return badge?{...badge,earned_at:row.earned_at}:null;
        }).filter(Boolean) as BadgeRow[];
      setBadges(normalizedBadges);
      setAllBadges((badgeDefinitions??[]) as BadgeDefinition[]);
      setLoading(false);
    }
    void load();
  },[]);

  const completedMissions=useMemo(()=>progress.filter(p=>p.status==="completed").length,[progress]);
  const totalXp=stats?.total_xp??0;
  const currentStreak=stats?.current_streak??0;
  const missionAccuracy=stats?.accuracy_percent??0;
  const completedCampaigns=useMemo(()=>campaigns.filter(c=>{
    const cm=missions.filter(m=>m.campaign_id===c.id);
    return cm.length>0&&cm.every(m=>progress.find(p=>p.mission_id===m.id)?.status==="completed");
  }).length,[campaigns,missions,progress]);
  const currentCampaign=useMemo(()=>campaigns.find(c=>
    missions.some(m=>m.campaign_id===c.id&&progress.find(p=>p.mission_id===m.id)?.status!=="completed")
  )??campaigns[campaigns.length-1],[campaigns,missions,progress]);
  const currentCampaignMissions=useMemo(()=>missions.filter(m=>m.campaign_id===currentCampaign?.id),[missions,currentCampaign]);
  const currentCampaignCompleted=currentCampaignMissions.filter(m=>progress.find(p=>p.mission_id===m.id)?.status==="completed").length;
  const nextMission=useMemo(()=>{
    if(!currentCampaign)return undefined;
    const completed=new Set(progress.filter(p=>p.status==="completed").map(p=>p.mission_id));
    return currentCampaignMissions.find(m=>!completed.has(m.id))??currentCampaignMissions[currentCampaignMissions.length-1];
  },[currentCampaign,currentCampaignMissions,progress]);

  const {level,nextThreshold,progress:levelProgress}=getGameLevelProgress(totalXp);


  const readinessSources=[assessment?.score??null,practical?.score??null,stats?.accuracy_percent??null].filter((value):value is number=>value!==null);
  const readiness=readinessSources.length?Math.round(readinessSources.reduce((sum,value)=>sum+value,0)/readinessSources.length):null;
  const earnedBadgeIds=useMemo(()=>new Set(badges.map(b=>b.id)),[badges]);
  const activeBadgeIds=useMemo(()=>new Set(allBadges.map(b=>b.id)),[allBadges]);
  const legacyEarnedBadges=useMemo(()=>badges.filter(b=>!activeBadgeIds.has(b.id)),[badges,activeBadgeIds]);
  const activeEarnedCount=allBadges.filter(b=>earnedBadgeIds.has(b.id)).length;
  const badgeCompletion=allBadges.length?Math.round(activeEarnedCount/allBadges.length*100):0;
  const orderedBadges = useMemo(()=>[...allBadges].sort((a,b)=>{
    const aEarned=earnedBadgeIds.has(a.id), bEarned=earnedBadgeIds.has(b.id);
    if(aEarned!==bEarned) return aEarned ? -1 : 1;
    return 0;
  }),[allBadges,earnedBadgeIds]);

  if(loading)return <main className="profile-page">
      <SecurityCommandNav active="profile" /><div className="profile-loading">Loading your Security Profile...</div></main>;

  if(!signedIn)return <main className="profile-page"><div className="profile-empty card"><UserRound size={36}/><div className="eyebrow">SECURITY PROFILE</div><h1>Your cybersecurity identity starts here.</h1><p>Sign in to save your progress, badges, mission achievements and security development.</p><Link className="button primary" href="/login">Sign in</Link></div></main>;

  return (
    <main className="profile-page">
      <SecurityCommandNav active="profile" />
      <section className="profile-hero">
        <div className="profile-hero-inner">
          <div className="profile-heading-row">
            <div>
              <div className="eyebrow">YOUR CYBERSECURITY JOURNEY</div>
              <p className="profile-heading-note">Your progress, achievements and safer digital decisions — all in one place.</p>
            </div>
          </div>
                    <div className="profile-combined-card">
            <div className="profile-combined-level"><span className="profile-combined-star"><Award size={34} fill="currentColor"/></span><strong>LEVEL {level} · {GAME_LEVEL_NAMES[level]??"Security Beginner"}</strong></div>
            <div className="profile-combined-xp">
              <div className="profile-xp-main">
                <div className="eyebrow">TOTAL XP</div>
                <strong>{totalXp.toLocaleString("en-NG")} XP</strong>
                <div className="profile-xp-progress" role="progressbar" aria-label={"Progress to Level "+(level+1)} aria-valuemin={0} aria-valuemax={100} aria-valuenow={levelProgress}><span style={{width:levelProgress+"%"}}/></div>
                <div className="profile-xp-labels"><span>Level {level}</span><span>{nextThreshold!==null?Math.max(0,nextThreshold-totalXp)+" XP to Level "+(level+1):"Maximum level reached"}</span></div>
              </div>
              <div className="profile-xp-emblem"><Award size={38}/><small>LEVEL {level}</small></div>
            </div>
            <div className="profile-combined-joined"><CalendarDays size={24}/><span>JOINED {joinedAt ? formatDate(joinedAt) : "DATE UNAVAILABLE"}</span></div>
          </div>        </div>
      </section>

      <section className="profile-shell">
        <section className="readiness-card card">
          <div className="section-heading">
            <div><div className="eyebrow">SECURITY READINESS</div><h2>How prepared are you?</h2></div>
            <span className={"readiness-pill "+readinessTone(readiness)}>{readinessLabel(readiness)}</span>
          </div>
          <div className="readiness-main">
            <div className="readiness-score" style={{["--score" as string]: readiness ?? 0}}><strong>{readiness??"—"}</strong><span>{readiness!==null?"/100":"No baseline"}</span></div>
            <div className="readiness-copy">
              <p>{readiness!==null?"Your readiness combines your latest assessment, practical simulation and mission accuracy. Keep building evidence across all three.":"Complete an assessment, practical simulation or mission to begin building your security readiness baseline."}</p>
              <div className="readiness-track"><span style={{width:(readiness??0)+"%"}}/></div>
            </div>
          </div>
          <div className="evidence-grid">
            <Link href="/security-hub/assessment" className="evidence-card">
              <span className="evidence-icon"><Brain size={20}/></span>
              <div><small>ASSESSMENT</small><strong>{assessment?assessment.score+"%":"Not assessed"}</strong><span>{assessment?"Updated "+formatDate(assessment.created_at):"Build your knowledge baseline"}</span></div><ChevronRight size={18}/>
            </Link>
            <Link href="/security-hub/practical" className="evidence-card">
              <span className="evidence-icon"><Target size={20}/></span>
              <div><small>PRACTICAL</small><strong>{practical?practical.score+"%":"Not assessed"}</strong><span>{practical?"Updated "+formatDate(practical.completed_at):"Test real-world decisions"}</span></div><ChevronRight size={18}/>
            </Link>
            <Link href="/missions" className="evidence-card">
              <span className="evidence-icon"><ShieldCheck size={20}/></span>
              <div><small>MISSIONS</small><strong>{missionAccuracy}%</strong><span>{stats?.total_attempts??0} challenges attempted</span></div><ChevronRight size={18}/>
            </Link>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><TrendingUp size={21}/><strong>{completedCampaigns}</strong><span>Campaigns completed</span></div>
          <div className="stat-card"><Target size={21}/><strong>{stats?.total_attempts??0}</strong><span>Challenges attempted</span></div>
          <div className="stat-card"><CheckCircle2 size={21}/><strong>{missionAccuracy}%</strong><span>Mission accuracy</span></div>
          <div className="stat-card"><Flame size={21}/><strong>{currentStreak}</strong><span>Current streak</span></div>
          <div className="stat-card"><Award size={21}/><strong>{badges.length}</strong><span>Achievements earned</span></div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <div><div className="eyebrow">MISSION JOURNEY</div><h2>Your security campaign</h2></div>
            <Link className="text-link" href="/missions">View roadmap <ChevronRight size={16}/></Link>
          </div>
          {currentCampaign?<div className="journey-card">
            <div className="journey-header">
              <div><span className="journey-label">CURRENT CAMPAIGN</span><h3>{currentCampaign.title}</h3><p>{currentCampaign.difficulty} · {currentCampaignCompleted}/{currentCampaignMissions.length} missions completed</p></div>
              <div className="journey-xp">{currentCampaignMissions.reduce((sum,m)=>sum+(progress.find(p=>p.mission_id===m.id)?.xp_earned??0),0)}<small>XP earned</small></div>
            </div>
            <div className="journey-track"><span style={{width:(currentCampaignMissions.length?Math.round(currentCampaignCompleted/currentCampaignMissions.length*100):0)+"%"}}/></div>
            <div className="journey-missions">
              {currentCampaignMissions.map(m=>{
                const item=progress.find(p=>p.mission_id===m.id);
                const completed=item?.status==="completed";
                const isNext=m.id===nextMission?.id;
                return <Link href={"/missions/"+m.slug} key={m.id} className={"journey-mission "+(completed?"completed":isNext?"next":"locked")}>
                  <span className="mission-dot">{completed?<CheckCircle2 size={18}/>:<span>{m.mission_number}</span>}</span>
                  <div><strong>{m.title}</strong><small>{completed?"Completed":isNext?(item?.completed_challenges??0)+"/"+m.challenge_count+" challenges · Ready to continue":"Unlock by completing the previous mission"}</small></div>
                  <ChevronRight size={18}/>
                </Link>;
              })}
            </div>
          </div>:<div className="empty-panel">Your mission journey will appear here when campaigns are available.</div>}
        </section>

        <section className="section-block two-column">
          <div className="card focus-card">
            <div className="eyebrow">SECURITY DEVELOPMENT</div>
            <h2>Build all three layers</h2>
            <p className="muted">Strong cybersecurity is more than knowing the right answer. Your profile tracks knowledge, practical judgment and performance under pressure.</p>
            <div className="layer-list">
              <Link href="/security-hub/assessment" className="layer-row assessment-layer"><span><span className="layer-icon"><Brain size={18}/></span><span className="layer-copy">Knowledge <small>Assessment</small></span></span><span className="layer-meter"><i style={{width:(assessment?.score??0)+"%"}}/></span><strong>{assessment?assessment.score+"%":"Start"}</strong><ChevronRight size={17}/></Link>
              <Link href="/security-hub/practical" className="layer-row practical-layer"><span><span className="layer-icon"><Target size={18}/></span><span className="layer-copy">Practical judgment <small>Simulation</small></span></span><span className="layer-meter"><i style={{width:(practical?.score??0)+"%"}}/></span><strong>{practical?practical.score+"%":"Start"}</strong><ChevronRight size={17}/></Link>
              <Link href="/missions" className="layer-row mission-layer"><span><span className="layer-icon"><ShieldCheck size={18}/></span><span className="layer-copy">Decision making <small>Missions</small></span></span><span className="layer-meter"><i style={{width:(stats?.accuracy_percent??0)+"%"}}/></span><strong>{missionAccuracy}%</strong><ChevronRight size={17}/></Link>
            </div>
          </div>
          <div className="card focus-card next-focus-card">
            <div className="eyebrow">NEXT FOCUS</div>
            <div className="next-focus-layout"><div><h2>{nextMission?nextMission.title:"Keep strengthening your security"}</h2><p className="muted">{nextMission?"Your next mission is the clearest action you can take to continue building your security record.":"Review your Security Hub and keep your strongest areas current."}</p></div>{nextMission?<div className="next-focus-chip"><span>{nextMission.mission_number}</span><div><strong>Mission {nextMission.mission_number} of {currentCampaignMissions.length}</strong><small>{progress.find(p=>p.mission_id===nextMission.id)?.completed_challenges??0}/{nextMission.challenge_count} challenges</small></div><ChevronRight size={19}/></div>:null}</div>
            {nextMission?<Link className="button primary full-button" href={"/missions/"+nextMission.slug}>Continue mission <ChevronRight size={17}/></Link>:<Link className="button primary full-button" href="/security-hub">Review Security Hub <ChevronRight size={17}/></Link>}
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <div><div className="eyebrow">ACHIEVEMENTS</div><h2>Security achievements</h2></div>
            <span className="section-count">{activeEarnedCount} / {allBadges.length} earned</span>
          </div>
          <div className="achievement-progress"><span style={{width:badgeCompletion+"%"}}/></div>
          <div className="badge-grid">
            {orderedBadges.map((b,index)=>{
              const earned=earnedBadgeIds.has(b.id);
              const earnedBadge=badges.find(item=>item.id===b.id);
              return <div className={"badge-card "+(earned?"earned":"locked")} key={b.id}>
                <span className="badge-icon" aria-label={"Achievement "+(index+1)}><span className="achievement-order">{index+1}</span>{earned?<IconForBadge icon={b.icon}/>:<LockKeyhole size={19}/>}</span>
                <div><strong>{b.name}</strong><small>{b.description}</small><em>{earned?"Earned "+(earnedBadge?.earned_at?formatDate(earnedBadge.earned_at):""):b.xp_reward+" XP reward"}</em></div>
              </div>;
            })}
          </div>
          {legacyEarnedBadges.length>0&&<div className="legacy-achievements">
            <div className="eyebrow">LEGACY ACHIEVEMENTS</div>
            <p>Previously earned achievements are preserved here for your history. They are not included in the current active achievement collection.</p>
            <div className="legacy-badge-list">
              {legacyEarnedBadges.map(b=><div className="legacy-badge-row" key={b.id}>
                <span className="badge-icon"><IconForBadge icon={b.icon}/></span>
                <div><strong>{b.name}</strong><small>{b.description}</small><em>Earned {b.earned_at?formatDate(b.earned_at):"date unavailable"}</em></div>
              </div>)}
            </div>
          </div>}
        </section>

        <section className="record-card">
          <div><div className="eyebrow">SECURITY RECORD</div><h2>A growing record of safer decisions.</h2><p>Your profile turns learning, practice and mission performance into a visible record of progress.</p></div>
          <div className="record-grid">
            <div className="record-stat xp-record"><span className="record-icon xp"><Award size={20}/></span><strong>{totalXp.toLocaleString()}</strong><span>Total XP</span></div>
            <div className="record-stat streak-record"><span className="record-icon streak"><Flame size={20}/></span><strong>{currentStreak}</strong><span>Current streak</span></div>
            <div className="record-stat mission-record"><span className="record-icon missions"><Flag size={20}/></span><strong>{completedMissions}</strong><span>Missions <em>completed</em></span></div>
          </div>
        </section>

        <div className="profile-links"><Link href="/security-hub">← Security Hub</Link><Link href="/security-hub/assessment">Assessment Health</Link><Link href="/security-hub/practical">Practical Security Health</Link><Link href="/missions">Mission Center</Link></div>
      </section>

      <style>{`
        .legacy-achievements{margin-top:1.25rem;padding:1rem;border:1px solid rgba(125,211,238,.22);border-radius:1rem;background:rgba(2,24,39,.42)}
        .legacy-achievements>.eyebrow{color:#f4bd25;font-size:.72rem;font-weight:900;letter-spacing:.12em}
        .legacy-achievements>p{margin:.45rem 0 1rem;color:#a9c1cc;font-size:.84rem;line-height:1.55}
        .legacy-badge-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:.65rem}
        .legacy-badge-row{display:flex;align-items:flex-start;gap:.75rem;padding:.8rem;border:1px solid rgba(125,211,238,.15);border-radius:.8rem;background:rgba(10,49,72,.45)}
        .legacy-badge-row .badge-icon{display:grid;place-items:center;flex:0 0 2.5rem;width:2.5rem;height:2.5rem;border-radius:.7rem;color:#f4bd25;background:rgba(244,189,37,.09)}
        .legacy-badge-row>div{min-width:0;display:grid;gap:.25rem}
        .legacy-badge-row strong{color:#eaf7fc;font-size:.88rem}
        .legacy-badge-row small{color:#a9c1cc;line-height:1.45}
        .legacy-badge-row em{color:#f4bd25;font-size:.72rem;font-style:normal;font-weight:750}
        .profile-page{--bg:#031b2b;--glass:rgba(10,49,72,.72);--line:rgba(125,211,238,.22);--text:#f3f8fb;--muted:#a9c1cc;--gold:#f4bd25;min-height:100vh;color:var(--text);background:radial-gradient(circle at 8% 8%,rgba(22,126,165,.28),transparent 24rem),radial-gradient(circle at 92% 22%,rgba(0,255,203,.11),transparent 20rem),radial-gradient(circle at 80% 78%,rgba(87,83,210,.13),transparent 22rem),linear-gradient(145deg,#021522 0%,#04304a 48%,#031a36 100%)}
        .profile-hero{position:relative;overflow:hidden;color:#fff;background:radial-gradient(circle at 82% 18%,rgba(43,206,255,.18),transparent 20rem),radial-gradient(circle at 8% 105%,rgba(0,255,193,.14),transparent 23rem),linear-gradient(135deg,#03243a 0%,#064b6b 52%,#075d75 100%);box-shadow:inset 0 -1px rgba(255,255,255,.08)}
        .profile-hero:before,.profile-hero:after{content:"";position:absolute;pointer-events:none;border-radius:50%;border:1px solid rgba(96,210,255,.1)}
        .profile-hero:before{width:30rem;height:30rem;right:-12rem;top:-18rem;box-shadow:0 0 0 4rem rgba(96,210,255,.025),0 0 0 8rem rgba(96,210,255,.018)}
        .profile-hero:after{width:22rem;height:22rem;left:-12rem;bottom:-16rem;box-shadow:0 0 0 3rem rgba(0,255,190,.025)}
        .profile-hero-inner{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:2.35rem 1.25rem 3rem}
        .profile-identity-avatar{position:relative;overflow:visible}
        .profile-identity-avatar>img,.profile-avatar-fallback{width:100%;height:100%;border-radius:50%;object-fit:cover;display:grid;place-items:center;overflow:hidden}
        .profile-online-dot{z-index:2;right:-.05rem;bottom:.15rem;width:1.05rem;height:1.05rem;border:3px solid #073249}
        .profile-online-dot.is-online{background:#00e5a0;box-shadow:0 0 0 3px rgba(0,229,160,.14),0 0 12px rgba(0,229,160,.7)}
        .profile-online-dot.is-offline{background:#8294a0;box-shadow:0 0 0 3px rgba(130,148,160,.12)}
        .profile-presence-label{position:absolute;left:50%;bottom:-1.35rem;transform:translateX(-50%);font-size:.62rem;font-weight:900;white-space:nowrap}
        .profile-presence-label.is-online{color:#48efb9}.profile-presence-label.is-offline{color:#a9bdc7}
        .profile-identity-meta span{display:inline-flex;align-items:center;gap:.4rem}
        body:has(.profile-page) .header-account-avatar,body:has(.profile-page) .mobile-account-avatar{display:none!important}
        .profile-identity-name-row{display:flex;align-items:center;gap:.65rem;flex-wrap:nowrap}
        .profile-edit-link{flex:0 0 auto;visibility:visible;opacity:1;position:relative;z-index:3}
        .profile-combined-card{position:relative;display:grid;gap:0;margin-top:1.2rem;padding:1.15rem 1.25rem;border:1px solid rgba(39,190,225,.72);border-radius:1.45rem;background:linear-gradient(145deg,rgba(3,52,75,.98),rgba(2,34,55,.98));box-shadow:inset 0 1px rgba(255,255,255,.045),0 14px 34px rgba(0,0,0,.16)}
        .profile-combined-level{display:flex;align-items:center;gap:.9rem;min-height:5rem;padding:.45rem .6rem;border:1px solid rgba(244,189,37,.85);border-radius:1.05rem;background:linear-gradient(110deg,rgba(244,189,37,.1),rgba(244,189,37,.025));color:#ffd34f}
        .profile-combined-level strong{font-size:clamp(.92rem,2.8vw,1.35rem);font-weight:950;letter-spacing:.035em;line-height:1.3;color:#ffd34f!important;text-shadow:0 1px 8px rgba(244,189,37,.12)}
        .profile-combined-star{display:grid;place-items:center;flex:0 0 4.3rem;width:4.3rem;height:4.3rem;border:4px solid #f7c83e;border-radius:50%;background:radial-gradient(circle,rgba(244,189,37,.2),rgba(3,39,58,.95));box-shadow:0 0 0 5px rgba(244,189,37,.08),0 0 18px rgba(244,189,37,.15)}
        .profile-combined-xp{display:grid;grid-template-columns:minmax(0,1fr) 5rem;align-items:center;gap:1rem;margin-top:1rem;padding:1.05rem 0 1.2rem;border-top:1px solid rgba(69,190,220,.28);border-bottom:1px solid rgba(69,190,220,.28)}
        .profile-combined-xp .profile-xp-main>.eyebrow{color:#ffd34f;font-size:.78rem}.profile-combined-xp .profile-xp-main>strong{display:block;margin:.2rem 0 .65rem;color:#f7fbff;font-size:clamp(2rem,5vw,3rem);font-weight:950;letter-spacing:-.035em;line-height:1.15}
        .profile-combined-xp .profile-xp-progress{height:.72rem;overflow:hidden;border:0;border-radius:999px;background:rgba(0,18,31,.6)}.profile-combined-xp .profile-xp-progress span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#f0b923,#ffdb66)}
        .profile-combined-xp .profile-xp-labels{display:flex;justify-content:space-between;gap:.6rem;margin-top:.55rem;color:#bdd2dc;font-size:.78rem}.profile-combined-xp .profile-xp-labels span:last-child{text-align:right}
        .profile-combined-xp .profile-xp-emblem{width:5rem;height:5.2rem;border:2px solid #f5c84e;border-radius:1rem;color:#ffd45d;background:linear-gradient(145deg,rgba(244,189,37,.12),rgba(244,189,37,.025))}
        .profile-combined-joined{display:flex;justify-content:center;align-items:center;gap:.85rem;padding:.95rem .25rem .15rem;color:#c4d8e1;font-size:clamp(.82rem,2.7vw,1.05rem);font-weight:750;letter-spacing:.035em}.profile-combined-joined svg{flex:0 0 auto;color:#c4e5f3}
        @media(max-width:650px){.profile-combined-card{padding:.9rem;border-radius:1.2rem;margin-top:1.05rem}.profile-combined-level{gap:.65rem;min-height:4.3rem;padding:.4rem}.profile-combined-star{flex-basis:3.55rem;width:3.55rem;height:3.55rem;border-width:3px}.profile-combined-star svg{width:27px;height:27px}.profile-combined-level strong{font-size:.84rem}.profile-combined-xp{grid-template-columns:minmax(0,1fr) 3.8rem;gap:.6rem;padding:.9rem 0 1rem}.profile-combined-xp .profile-xp-main>strong{font-size:2rem}.profile-combined-xp .profile-xp-emblem{width:3.65rem;height:4rem}.profile-combined-xp .profile-xp-emblem svg{width:28px;height:28px}.profile-combined-xp .profile-xp-emblem small{font-size:.48rem}.profile-combined-xp .profile-xp-labels{font-size:.66rem}.profile-combined-joined{gap:.55rem;font-size:.76rem;padding-top:.8rem}}
        .profile-identity-card{display:grid;grid-template-columns:7.4rem minmax(0,1fr);align-items:center;gap:1.1rem;padding:1.15rem 1.25rem;border:1px solid rgba(91,211,245,.3);border-radius:1.2rem;background:linear-gradient(120deg,rgba(10,66,91,.96),rgba(4,39,61,.96));box-shadow:inset 0 1px rgba(255,255,255,.06),0 12px 32px rgba(0,0,0,.14)}
        .profile-identity-avatar{position:relative;display:grid;place-items:center;width:7rem;height:7rem;border-radius:50%;border:3px solid #f4c54c;color:#73dfff;background:radial-gradient(circle at 35% 25%,rgba(94,220,255,.22),rgba(3,29,48,.95) 70%);box-shadow:0 0 0 4px rgba(244,197,76,.12);box-sizing:border-box}
        .profile-online-dot{position:absolute;right:.05rem;bottom:.2rem;width:1rem;height:1rem;border:3px solid #073249;border-radius:50%;background:#00e5a0}
        .profile-identity-details{min-width:0}.profile-identity-name-row{display:flex;align-items:center;gap:.65rem;flex-wrap:wrap}.profile-identity-name-row h1{margin:0;color:#f6fbfd;font-size:clamp(1.45rem,3vw,2.2rem);line-height:1.1;letter-spacing:-.035em;overflow-wrap:anywhere}
        .profile-edit-link{display:grid;place-items:center;width:2.35rem;height:2.35rem;flex:0 0 auto;border:1px solid rgba(141,207,231,.5);border-radius:.65rem;color:#c5e9f5;text-decoration:none;background:rgba(255,255,255,.035)}
        .profile-identity-handle{margin:.3rem 0 .65rem;color:#a9c9d5;font-size:.92rem}
        .profile-level-badge{display:inline-flex;align-items:center;gap:.55rem;max-width:100%;padding:.55rem .8rem;border:1px solid rgba(244,197,76,.7);border-radius:999px;color:#ffd45d;background:rgba(244,189,37,.08);font-size:.76rem;font-weight:950;letter-spacing:.045em}
        .profile-identity-meta{display:flex;flex-wrap:wrap;gap:.85rem;margin-top:.7rem;color:#b3cbd5;font-size:.78rem}.profile-identity-meta span{display:inline-flex;align-items:center;gap:.4rem}
        .profile-xp-card{display:grid;grid-template-columns:minmax(0,1fr) 5.4rem;align-items:center;gap:1rem;margin-top:.7rem;padding:1.1rem 1.25rem;border:1px solid rgba(91,211,245,.27);border-radius:1.1rem;background:linear-gradient(120deg,rgba(7,61,85,.97),rgba(3,34,54,.97));box-shadow:inset 0 1px rgba(255,255,255,.05)}
        .profile-xp-main>.eyebrow{color:#f3c94e;font-size:.72rem}.profile-xp-main>strong{display:block;margin:.18rem 0 .55rem;color:#f8fcff;font-size:clamp(1.8rem,4vw,2.45rem);font-weight:950;letter-spacing:-.035em;line-height:1.15}
        .profile-xp-progress{height:.72rem;overflow:hidden;border:1px solid rgba(147,197,217,.35);border-radius:999px;background:rgba(1,22,36,.65)}.profile-xp-progress span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#f0b923,#ffdb66);box-shadow:0 0 12px rgba(244,189,37,.25)}
        .profile-xp-labels{display:flex;justify-content:space-between;gap:.6rem;margin-top:.42rem;color:#a9c4cf;font-size:.7rem}.profile-xp-labels span:last-child{text-align:right}
        .profile-xp-emblem{display:grid;place-items:center;gap:.25rem;align-content:center;width:5rem;height:5.4rem;border:2px solid #f5c84e;border-radius:1rem;color:#ffd45d;background:linear-gradient(145deg,rgba(244,189,37,.18),rgba(244,189,37,.035));box-shadow:0 0 18px rgba(244,189,37,.13);transform:rotate(0deg)}
        .profile-xp-emblem small{font-size:.56rem;font-weight:950;letter-spacing:.04em}
        @media(max-width:650px){.profile-identity-card{grid-template-columns:5.3rem minmax(0,1fr);gap:.8rem;padding:.85rem}.profile-identity-avatar{width:5rem;height:5rem}.profile-identity-avatar svg{width:32px;height:32px}.profile-identity-name-row h1{font-size:1.35rem}.profile-edit-link{width:2rem;height:2rem}.profile-level-badge{font-size:.62rem;padding:.48rem .58rem;gap:.35rem}.profile-identity-meta{font-size:.68rem;gap:.45rem}.profile-xp-card{grid-template-columns:minmax(0,1fr) 3.6rem;gap:.65rem;padding:.9rem}.profile-xp-emblem{width:3.5rem;height:4rem;border-radius:.8rem}.profile-xp-emblem svg{width:28px;height:28px}.profile-xp-emblem small{font-size:.48rem}.profile-xp-labels{font-size:.62rem}}
        .profile-heading-row{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1.1rem}
        .profile-heading-row .eyebrow{margin-bottom:.35rem}
        .profile-heading-note{margin:0;color:#c2dce7;font-size:.92rem;max-width:36rem}
        .profile-avatar-heading{flex:0 0 auto;margin:0}
        .profile-hero .eyebrow{color:#f7c94a}.identity-row{display:flex;align-items:center;gap:1rem;margin:1rem 0 1.55rem}
        .profile-avatar{width:4.5rem;height:4.5rem;display:grid;place-items:center;flex:0 0 auto;border-radius:1.35rem;background:rgba(255,255,255,.08);border:1px solid rgba(126,220,255,.3);box-shadow:0 0 28px rgba(48,198,255,.09),inset 0 1px rgba(255,255,255,.15);color:#fff}
        .identity-kicker{font-size:.68rem;font-weight:950;letter-spacing:.15em;color:#b9dbe7}.identity-copy h1{margin:.18rem 0;color:#fff!important;font-size:clamp(2.15rem,5vw,3.45rem);line-height:1.03;letter-spacing:-.055em;text-shadow:0 3px 22px rgba(0,0,0,.22)}
        .identity-copy p{margin:.55rem 0 0;color:#d7ebf2;max-width:640px;font-size:.98rem}
        .level-panel{max-width:850px;padding:1.05rem 1.15rem;border:1px solid rgba(125,211,238,.22);border-radius:1.2rem;background:linear-gradient(145deg,rgba(14,74,101,.65),rgba(1,29,45,.58));box-shadow:0 18px 42px rgba(0,0,0,.18),inset 0 1px rgba(255,255,255,.07);backdrop-filter:blur(16px)}
        .level-meta{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem}.level-meta span{display:block;font-size:.68rem;font-weight:950;letter-spacing:.13em;color:#f7c94a}.level-meta strong{display:block;margin-top:.15rem;font-size:1.45rem;color:#fff}.level-target{font-size:.82rem;font-weight:850;color:#d6ebf2;text-align:right}
        .level-track,.readiness-track,.journey-track,.achievement-progress{height:.62rem;overflow:hidden;border-radius:999px;background:rgba(148,190,207,.18);box-shadow:inset 0 1px 3px rgba(0,0,0,.22)}
        .level-track{margin-top:.8rem}.level-track span,.readiness-track span,.journey-track span,.achievement-progress span{display:block;height:100%;border-radius:inherit}.level-track span{background:linear-gradient(90deg,#f0ad16,#ffe06a);box-shadow:0 0 16px rgba(245,190,37,.42)}
        .profile-shell{position:relative;z-index:2;max-width:1180px;margin:-1.45rem auto 0;padding:0 1.25rem 2.5rem}
        .card,.readiness-card,.stat-card,.journey-card,.focus-card,.badge-card{background:linear-gradient(145deg,rgba(10,58,82,.76),rgba(5,39,59,.72));border:1px solid var(--line);border-radius:1.15rem;box-shadow:0 16px 42px rgba(0,0,0,.18),inset 0 1px rgba(255,255,255,.055);backdrop-filter:blur(16px)}
        .readiness-card{padding:1.35rem}.section-heading{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1.05rem}.section-heading h2{margin:.2rem 0 0;color:#f4f9fb;font-size:clamp(1.4rem,3vw,1.9rem);letter-spacing:-.035em}.eyebrow{font-size:.68rem;letter-spacing:.15em;font-weight:950;color:#9eb8c3}
        .readiness-pill{padding:.42rem .75rem;border:1px solid;border-radius:999px;font-size:.7rem;font-weight:950;backdrop-filter:blur(8px)}.readiness-pill.strong{background:rgba(0,229,151,.13);color:#45f0bd;border-color:rgba(0,255,190,.3)}.readiness-pill.good{background:rgba(49,184,255,.13);color:#69d5ff;border-color:rgba(49,184,255,.3)}.readiness-pill.attention{background:rgba(244,189,37,.12);color:#ffd45d;border-color:rgba(244,189,37,.3)}.readiness-pill.priority{background:rgba(255,83,112,.12);color:#ff9cad;border-color:rgba(255,83,112,.28)}.readiness-pill.neutral{background:rgba(160,184,195,.1);color:#b7cad2;border-color:rgba(160,184,195,.2)}
        .readiness-main{display:grid;grid-template-columns:190px 1fr;align-items:center;gap:1.6rem;padding:1rem 0 1.3rem}
        .readiness-score{position:relative;width:150px;height:150px;display:grid;place-items:center;border-radius:50%;background:conic-gradient(#24f0b0 calc(var(--score,38)*1%),rgba(116,174,199,.18) 0);box-shadow:0 0 30px rgba(36,240,176,.1)}
        .readiness-score:before{content:"";position:absolute;inset:11px;border-radius:50%;background:#06324c;border:1px solid rgba(116,209,239,.16)}.readiness-score strong,.readiness-score span{position:relative;z-index:1}.readiness-score strong{font-size:3.65rem;line-height:.85;letter-spacing:-.075em;color:#fff}.readiness-score span{font-weight:900;color:#a9c8d3;margin-left:.25rem;margin-top:2.1rem}
        .readiness-copy p{margin:0 0 .85rem;color:#b6cbd4;line-height:1.65;font-size:.9rem;max-width:650px}.readiness-track{height:.7rem}.readiness-track span{background:linear-gradient(90deg,#18e9ae,#52f2c1);box-shadow:0 0 15px rgba(24,233,174,.25)}
        .evidence-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem}.evidence-card{display:grid;grid-template-columns:3.05rem 1fr auto;align-items:center;gap:.85rem;padding:.95rem;border:1px solid rgba(125,211,238,.19);border-radius:.95rem;text-decoration:none;color:inherit;background:rgba(4,36,55,.5);transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;min-width:0}
        .evidence-card:hover{transform:translateY(-2px);border-color:rgba(90,218,255,.45);box-shadow:0 10px 26px rgba(0,0,0,.16)}
        .evidence-icon{width:3.05rem;height:3.05rem;min-width:3.05rem;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:.9rem;color:#6bdcff;background:rgba(39,183,238,.11);border:1px solid rgba(72,204,255,.3);box-shadow:inset 0 1px rgba(255,255,255,.06)}
        .evidence-card:nth-child(2) .evidence-icon{color:#caa5ff;background:rgba(151,92,255,.13);border-color:rgba(171,119,255,.34)}.evidence-card:nth-child(3) .evidence-icon{color:#48f0bb;background:rgba(0,229,151,.12);border-color:rgba(0,255,190,.3)}
        .evidence-card small,.evidence-card strong,.evidence-card span{display:block}.evidence-card small{font-size:.6rem;letter-spacing:.12em;font-weight:950;color:#91acb7}.evidence-card strong{font-size:1.2rem;color:#f3fbfd;margin:.12rem 0}.evidence-card span{font-size:.66rem;color:#9bb3bd}.evidence-card>svg{color:#c5d9e1}
        .stats-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:.75rem;margin:1rem 0}.stat-card{min-height:96px;display:grid;grid-template-columns:3rem 1fr auto;grid-template-rows:auto auto;column-gap:.65rem;align-items:center;padding:.9rem;position:relative;overflow:hidden}
        .stat-card:after{content:"";position:absolute;width:100px;height:100px;right:-42px;bottom:-55px;border-radius:50%;background:rgba(255,255,255,.025);pointer-events:none}
        .stat-card svg{grid-row:span 2;width:3rem;height:3rem;padding:.68rem;box-sizing:border-box;border-radius:.85rem;background:rgba(38,186,240,.11);border:1px solid rgba(69,204,255,.28);color:#65d8ff}
        .stat-card:nth-child(2) svg{color:#66cfff;background:rgba(38,186,240,.1)}.stat-card:nth-child(3) svg{color:#ffd257;background:rgba(244,189,37,.11);border-color:rgba(244,189,37,.28)}.stat-card:nth-child(4) svg{color:#ff9b45;background:rgba(255,116,35,.11);border-color:rgba(255,130,59,.3)}.stat-card:nth-child(5) svg{color:#c39cff;background:rgba(151,92,255,.11);border-color:rgba(171,119,255,.28)}
        .stat-card strong{font-size:1.35rem;color:#f4fbfd}.stat-card span{font-size:.67rem;color:#9eb7c1}
        .section-block{margin-top:1.55rem}.text-link{display:flex;align-items:center;gap:.15rem;color:#66d9ff;font-weight:900;text-decoration:none;font-size:.78rem}
        .journey-card{padding:1.25rem;background:linear-gradient(145deg,rgba(10,64,88,.78),rgba(5,40,61,.72))}.journey-header{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem}.journey-label{font-size:.62rem;font-weight:950;letter-spacing:.14em;color:#8eabb6}.journey-header h3{margin:.22rem 0;font-size:1.55rem;color:#70dfff;letter-spacing:-.025em}.journey-header p{margin:0;color:#a7bec8;font-size:.76rem;font-weight:750;text-transform:capitalize}.journey-xp{font-size:1.4rem;font-weight:950;color:#f5c84a;text-align:right}.journey-xp small{display:block;font-size:.62rem;color:#8faab5}
        .journey-track{margin:1rem 0;background:rgba(137,185,203,.16)}.journey-track span{background:linear-gradient(90deg,#16e5aa,#57e9c0);box-shadow:0 0 14px rgba(22,229,170,.2)}.journey-missions{display:grid;gap:.6rem}
        .journey-mission{display:grid;grid-template-columns:2.45rem 1fr auto;align-items:center;gap:.75rem;padding:.8rem;border:1px solid rgba(125,211,238,.16);border-radius:.85rem;text-decoration:none;color:inherit;background:rgba(2,28,44,.43);transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}
        .journey-mission:hover{transform:translateX(2px);border-color:rgba(105,215,246,.4);box-shadow:0 7px 20px rgba(0,0,0,.14)}.journey-mission.completed{background:rgba(0,224,153,.075);border-color:rgba(0,245,181,.24)}.journey-mission.next{background:rgba(244,189,37,.075);border-color:rgba(244,189,37,.32);box-shadow:inset 3px 0 #e5b21d}.journey-mission.locked{background:rgba(2,22,35,.35);color:#708894}
        .journey-mission strong,.journey-mission small{display:block}.journey-mission strong{font-size:.87rem;color:#e9f5f8}.journey-mission small{margin-top:.13rem;font-size:.68rem;color:#8faab5;line-height:1.35}
        .mission-dot{width:2.45rem;height:2.45rem;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:.78rem;background:rgba(89,174,206,.1);border:1px solid rgba(104,196,224,.2);color:#6ddcff;font-weight:950}.completed .mission-dot{background:rgba(0,225,151,.12);border-color:rgba(0,245,181,.3);color:#48efb9}.next .mission-dot{background:rgba(244,189,37,.12);border-color:rgba(244,189,37,.3);color:#ffd45d}.journey-mission>svg{color:#9ab4bf}
        .two-column{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.focus-card{padding:1.25rem}.focus-card h2{margin:.25rem 0 .5rem;color:#f3f9fb;letter-spacing:-.025em}.muted{color:#a6bdc6;line-height:1.65;font-size:.88rem}
        .layer-list{display:grid;gap:.55rem;margin-top:1rem}.layer-row{display:flex;align-items:center;justify-content:space-between;padding:.8rem;border:1px solid rgba(125,211,238,.16);border-radius:.75rem;text-decoration:none;color:inherit;background:rgba(2,28,44,.4);transition:.18s ease}.layer-row:hover{border-color:rgba(100,215,245,.4);background:rgba(5,45,65,.6)}.layer-row span{display:flex;align-items:center;gap:.45rem;font-weight:850;color:#b9d0d9}.layer-row span svg{color:#69d8ff}.layer-row strong{color:#46eab6}
        .full-button{display:flex;justify-content:center;align-items:center;gap:.3rem;width:100%;margin-top:1rem;border-radius:.8rem}.section-count{font-size:.73rem;font-weight:950;color:#a0b7c0}.achievement-progress{margin:-.2rem 0 1rem;height:.48rem}.achievement-progress span{background:linear-gradient(90deg,#14dcb0,#4cd6ff);box-shadow:0 0 12px rgba(49,223,190,.25)}
        .badge-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:.75rem}.badge-card{display:flex;gap:.75rem;padding:.95rem;background:linear-gradient(145deg,rgba(13,62,82,.72),rgba(4,35,54,.7))}.badge-card.earned{border-color:rgba(244,189,37,.32);background:linear-gradient(145deg,rgba(83,66,20,.26),rgba(10,47,65,.68))}.badge-card.earned:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(244,189,37,.08)}.badge-card.locked{opacity:.42;filter:saturate(.25)}
        .badge-icon{width:2.65rem;height:2.65rem;flex:0 0 auto;display:flex;align-items:center;justify-content:center;box-sizing:border-box;border-radius:.82rem;background:rgba(244,189,37,.11);color:#ffd15a;border:1px solid rgba(244,189,37,.28)}
        .badge-card strong,.badge-card small,.badge-card em{display:block}.badge-card strong{font-size:.86rem;color:#f0f7f9}.badge-card small{margin-top:.15rem;color:#91abb5;font-size:.7rem;line-height:1.4}.badge-card em{margin-top:.3rem;color:#f3c84f;font-size:.62rem;font-style:normal;font-weight:950}
        .record-card{position:relative;overflow:hidden;display:grid;grid-template-columns:1fr auto;align-items:center;gap:1.5rem;margin-top:1.55rem;padding:1.35rem 1.4rem;border-radius:1.15rem;background:linear-gradient(135deg,rgba(8,73,99,.9),rgba(3,36,58,.9));color:#fff;border:1px solid rgba(91,211,245,.25);box-shadow:0 18px 42px rgba(0,0,0,.2),inset 0 1px rgba(255,255,255,.06)}
        .record-card:after{content:"";position:absolute;width:240px;height:240px;right:-110px;top:-145px;border:1px solid rgba(89,219,255,.13);border-radius:50%;box-shadow:0 0 0 35px rgba(89,219,255,.025),0 0 0 70px rgba(89,219,255,.018);pointer-events:none}.record-card .eyebrow{color:#f5c544}.record-card h2{margin:.25rem 0;color:#fff}.record-card p{margin:0;color:#bdd3dc;max-width:650px}
        .record-grid{display:flex;gap:.65rem;position:relative;z-index:1}.record-grid div{min-width:90px;padding:.75rem;border:1px solid rgba(116,213,240,.18);border-radius:.75rem;background:rgba(255,255,255,.055);text-align:center;backdrop-filter:blur(8px)}.record-grid strong,.record-grid span{display:block}.record-grid strong{font-size:1.25rem;color:#fff}.record-grid span{margin-top:.15rem;color:#aac2cc;font-size:.64rem}
        .profile-links{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:1rem;padding:.25rem .1rem}.profile-links a{color:#69d8ff;font-weight:850;text-decoration:none;font-size:.75rem}.profile-links a:hover{text-decoration:underline;text-underline-offset:3px}.profile-loading{max-width:700px;margin:4rem auto;padding:2rem;text-align:center;color:#a9c1cc}.profile-empty{max-width:650px;margin:3rem auto;padding:2rem;text-align:center}.profile-empty svg{margin:auto;color:#69d8ff}.profile-empty p{color:#a9c1cc}

        .two-column{grid-template-columns:1.25fr .75fr}
        .focus-card{background:linear-gradient(145deg,rgba(7,61,86,.82),rgba(4,31,51,.78));border-color:rgba(91,211,245,.24)}
        .focus-card .eyebrow{color:#73cdec}.focus-card h2{color:#fff}.focus-card .muted{color:#b7ccd5}
        .layer-row{display:grid;grid-template-columns:minmax(190px,1fr) minmax(90px,.8fr) auto auto;gap:.8rem;align-items:center;padding:.72rem .8rem;background:rgba(3,28,46,.48);border-color:rgba(105,201,231,.2)}
        .layer-row>span:first-child{display:flex;align-items:center;gap:.65rem;min-width:0}.layer-copy{display:flex!important;flex-direction:column;gap:.08rem;color:#e7f5f8!important}.layer-copy small{font-size:.58rem;letter-spacing:.08em;text-transform:uppercase;color:#7799a8;font-weight:800}
        .layer-icon{width:2.4rem;height:2.4rem;display:flex!important;align-items:center;justify-content:center;border-radius:.72rem;box-sizing:border-box;flex:0 0 auto}
        .assessment-layer .layer-icon{color:#63d8ff;background:rgba(30,178,236,.12);border:1px solid rgba(75,207,255,.3)}.practical-layer .layer-icon{color:#c095ff;background:rgba(150,86,255,.13);border:1px solid rgba(176,119,255,.32)}.mission-layer .layer-icon{color:#45efb8;background:rgba(0,225,151,.12);border:1px solid rgba(0,245,181,.3)}
        .layer-meter{height:.42rem;display:block!important;border-radius:999px;background:rgba(131,181,199,.16);overflow:hidden}.layer-meter i{display:block;height:100%;border-radius:inherit;background:#55d4ff}.practical-layer .layer-meter i{background:#ad7cff}.mission-layer .layer-meter i{background:#3ce4ad}.layer-row>svg{color:#92b4c1}
        .next-focus-card{position:relative;overflow:hidden}.next-focus-card:after{content:"";position:absolute;width:190px;height:190px;right:-95px;top:-105px;border-radius:50%;border:1px solid rgba(244,189,37,.12);box-shadow:0 0 0 28px rgba(244,189,37,.018);pointer-events:none}
        .next-focus-layout{display:grid;grid-template-columns:1fr;gap:1rem}.next-focus-chip{position:relative;z-index:1;display:grid;grid-template-columns:2.65rem 1fr auto;align-items:center;gap:.65rem;padding:.72rem;border:1px solid rgba(244,189,37,.36);border-radius:.85rem;background:linear-gradient(135deg,rgba(113,80,7,.22),rgba(28,52,58,.45))}
        .next-focus-chip>span{width:2.65rem;height:2.65rem;display:grid;place-items:center;border-radius:.75rem;background:rgba(244,189,37,.14);border:1px solid rgba(244,189,37,.35);color:#ffd052;font-size:1.2rem;font-weight:950}.next-focus-chip strong,.next-focus-chip small{display:block}.next-focus-chip strong{color:#fff;font-size:.78rem}.next-focus-chip small{margin-top:.15rem;color:#b5c6cc;font-size:.65rem}.next-focus-chip>svg{color:#f3d36b}
        .record-grid div{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:.55rem;align-items:center;text-align:left}.record-icon{grid-row:span 2;width:2.35rem;height:2.35rem;display:flex!important;align-items:center;justify-content:center;border-radius:.7rem;box-sizing:border-box}.record-icon.xp{color:#ffd050;background:rgba(244,189,37,.12);border:1px solid rgba(244,189,37,.3)}.record-icon.streak{color:#ff9347;background:rgba(255,116,35,.12);border:1px solid rgba(255,130,59,.3)}.record-icon.missions{color:#5bcfff;background:rgba(38,186,240,.12);border:1px solid rgba(69,204,255,.3)}
        .record-grid div>strong{align-self:end}.record-grid div>span:last-child{align-self:start}
        @media(max-width:850px){.two-column{grid-template-columns:1fr}.stats-grid{grid-template-columns:repeat(3,1fr)}.evidence-grid{grid-template-columns:1fr}.readiness-main{grid-template-columns:150px 1fr}}
        @media(max-width:650px){.profile-hero-inner{padding:1.75rem 1rem 2.55rem}.profile-shell{padding:0 .9rem 1.5rem;margin-top:-1rem}.identity-row{align-items:flex-start;margin-top:.9rem}.profile-avatar{width:3.65rem;height:3.65rem;border-radius:1.1rem}.identity-copy h1{font-size:2.18rem;line-height:1.05}.identity-copy p{font-size:.88rem;line-height:1.5}.level-panel{padding:.95rem;border-radius:1rem}.level-meta{align-items:flex-start;flex-direction:column;gap:.35rem}.level-target{text-align:left;font-size:.76rem}.readiness-card{padding:1.05rem}.section-heading{align-items:flex-start}.section-heading h2{font-size:1.55rem;line-height:1.1}.readiness-pill{margin-top:.15rem}.readiness-main{grid-template-columns:1fr;gap:.85rem;padding:.75rem 0 1rem}.readiness-score{width:142px;height:142px;margin:.15rem auto .25rem}.readiness-score strong{font-size:3.45rem}.readiness-copy p{font-size:.84rem}.evidence-grid{gap:.65rem}.evidence-card{grid-template-columns:3.15rem 1fr auto;padding:.85rem}.evidence-icon{width:3.15rem;height:3.15rem;min-width:3.15rem}.evidence-card strong{font-size:1.15rem}.stats-grid{grid-template-columns:repeat(2,1fr);gap:.6rem}.stat-card{min-height:88px;padding:.75rem;grid-template-columns:2.8rem 1fr}.stat-card svg{width:2.8rem;height:2.8rem;padding:.62rem}.stat-card strong{font-size:1.2rem}.journey-card{padding:1rem}.journey-header{flex-direction:column;gap:.45rem}.journey-xp{text-align:left;font-size:1.3rem}.journey-mission{grid-template-columns:2.25rem 1fr auto;padding:.72rem}.mission-dot{width:2.25rem;height:2.25rem}.journey-mission strong{font-size:.84rem}.journey-mission small{font-size:.65rem}.two-column{grid-template-columns:1fr}.focus-card{padding:1.05rem}.badge-grid{grid-template-columns:1fr}.record-card{grid-template-columns:1fr;padding:1.15rem}.record-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem}.record-grid div{min-width:0;padding:.65rem .35rem}.record-grid strong{font-size:1.08rem}.record-grid div{grid-template-columns:auto 1fr}.layer-row{grid-template-columns:1fr auto auto}.layer-meter{display:none!important}.profile-links{gap:.65rem 1rem}}
      
        /* Security Development: true centered icon zone */
        .profile-page .layer-row>span:first-child{
          display:grid !important;
          grid-template-columns:3.6rem minmax(0,1fr) !important;
          align-items:center !important;
          column-gap:.35rem !important;
          min-width:0 !important;
        }
        .profile-page .layer-row .layer-icon{
          grid-column:1 !important;
          justify-self:center !important;
          align-self:center !important;
          width:2.55rem !important;
          height:2.55rem !important;
          margin:0 auto !important;
          padding:0 !important;
          box-sizing:border-box !important;
          display:grid !important;
          place-items:center !important;
          line-height:0 !important;
        }
        .profile-page .layer-row .layer-icon svg{
          display:block !important;
          position:static !important;
          margin:0 !important;
          padding:0 !important;
          width:1.35rem !important;
          height:1.35rem !important;
          transform:none !important;
          flex:none !important;
        }
        .profile-page .layer-row .layer-copy{
          grid-column:2 !important;
          min-width:0 !important;
        }
        @media(max-width:650px){
          .profile-page .layer-row>span:first-child{
            grid-template-columns:3.6rem minmax(0,1fr) !important;
            column-gap:.35rem !important;
          }
        }
        .profile-page .focus-card{background:
          radial-gradient(circle at 90% 5%,rgba(77,216,255,.1),transparent 13rem),
          radial-gradient(circle at 5% 95%,rgba(0,226,164,.07),transparent 14rem),
          linear-gradient(145deg,rgba(8,54,78,.94),rgba(3,31,48,.92)) !important;
          border:1px solid rgba(116,220,246,.24) !important;
          box-shadow:0 22px 55px rgba(0,0,0,.28),inset 0 1px rgba(255,255,255,.08) !important;
          color:#f3f9fb !important}
        .profile-page .focus-card h2{color:#f5fbfd !important}
        .profile-page .focus-card .muted{color:#b8cfd8 !important}
        .profile-page .focus-card .eyebrow{color:#69d8ff !important}
        .profile-page .readiness-card .evidence-card .evidence-icon{
          display:grid !important;
          place-items:center !important;
          align-items:center !important;
          justify-items:center !important;
          width:3.15rem;
          height:3.15rem;
          min-width:3.15rem;
          padding:0 !important;
          margin:0 !important;
          box-sizing:border-box;
        }
        .profile-page .readiness-card .evidence-icon svg{
          display:block !important;
          width:22px;
          height:22px;
          margin:0 !important;
          transform:none !important;
        }
        .profile-page .readiness-card{background:
          radial-gradient(circle at 88% 8%,rgba(76,225,255,.12),transparent 14rem),
          radial-gradient(circle at 8% 92%,rgba(0,226,164,.08),transparent 15rem),
          linear-gradient(145deg,rgba(8,54,78,.94),rgba(3,31,48,.92)) !important;
          border:1px solid rgba(116,220,246,.26) !important;
          box-shadow:0 22px 55px rgba(0,0,0,.28),inset 0 1px rgba(255,255,255,.09) !important;
          color:#f3f9fb !important}
        .profile-page .readiness-card .section-heading h2{color:#f5fbfd !important}
        .profile-page .readiness-card .eyebrow{color:#a9c7d2}
        .profile-page .readiness-copy p{color:#b9d0d9}
        .profile-page .readiness-card .evidence-card{background:linear-gradient(145deg,rgba(15,76,101,.7),rgba(4,42,61,.68)) !important;border-color:rgba(116,220,246,.2)}
        .profile-page .readiness-card .evidence-card strong{color:#f3fbfd}
        .profile-page .readiness-card .evidence-card span{color:#a5bec8}
        .profile-page .next-focus-card{position:relative;overflow:hidden;background:
          radial-gradient(circle at 92% 4%,rgba(244,189,37,.14),transparent 13rem),
          radial-gradient(circle at 8% 100%,rgba(54,215,255,.11),transparent 15rem),
          linear-gradient(145deg,rgba(8,57,80,.94),rgba(3,31,49,.92)) !important;
          border:1px solid rgba(116,220,246,.24) !important;
          box-shadow:0 22px 55px rgba(0,0,0,.28),inset 0 1px rgba(255,255,255,.08) !important;
          color:#f3f9fb !important}
        .profile-page .next-focus-card:before{content:"";position:absolute;width:17rem;height:17rem;right:-8rem;top:-9rem;border-radius:50%;border:1px solid rgba(244,189,37,.14);box-shadow:0 0 0 2.2rem rgba(244,189,37,.025),0 0 0 4.4rem rgba(244,189,37,.018);pointer-events:none}
        .profile-page .next-focus-card .eyebrow{position:relative;z-index:1;color:#69d8ff}
        .profile-page .next-focus-card h2{position:relative;z-index:1;color:#f5fbfd !important}
        .profile-page .next-focus-card .muted{position:relative;z-index:1;color:#b8cfd8}
        .profile-page .next-focus-chip{position:relative;z-index:1;background:linear-gradient(145deg,rgba(244,189,37,.13),rgba(72,211,255,.08)) !important;border-color:rgba(244,189,37,.32) !important;color:#f5fbfd}
        .profile-page .next-focus-chip small{color:#a9c0c9}
        .profile-page .next-focus-chip strong{color:#f5fbfd}
        .profile-page .next-focus-card .full-button{position:relative;z-index:1;box-shadow:0 12px 30px rgba(0,0,0,.2)}
        .layer-row{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(90px,.8fr) auto auto;gap:.75rem;align-items:center}
        .layer-row>span:first-child{min-width:0}.layer-row>span:first-child>span{display:flex;align-items:baseline;gap:.25rem;flex-wrap:wrap}.layer-row small{font-size:.62rem;color:#7fa0ae;font-weight:750}.layer-meter{height:.46rem;border-radius:999px;background:rgba(137,185,203,.16);overflow:hidden;box-shadow:inset 0 1px 2px rgba(0,0,0,.2)}.layer-meter i{display:block;height:100%;border-radius:inherit;background:#55d9ff;box-shadow:0 0 10px rgba(85,217,255,.22)}.practical-layer .layer-meter i{background:#b38cff;box-shadow:0 0 10px rgba(179,140,255,.22)}.mission-layer .layer-meter i{background:#3ce5b2;box-shadow:0 0 10px rgba(60,229,178,.22)}
        .record-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65rem;position:relative;z-index:1}.record-grid .record-stat{min-width:0;min-height:112px;padding:.72rem .5rem;border:1px solid rgba(116,213,240,.18);border-radius:.8rem;background:rgba(255,255,255,.055);display:grid;grid-template-rows:2.45rem 1.65rem 2rem;align-content:center;justify-items:center;row-gap:.18rem;text-align:center;backdrop-filter:blur(8px)}.record-icon{width:2.35rem;height:2.35rem;display:grid;place-items:center;border-radius:.7rem;border:1px solid rgba(244,189,37,.28);background:rgba(244,189,37,.1);color:#ffd45d;box-sizing:border-box}.streak-record .record-icon{color:#ff9148;border-color:rgba(255,126,58,.3);background:rgba(255,108,38,.1)}.mission-record .record-icon{color:#64d8ff;border-color:rgba(72,204,255,.3);background:rgba(39,183,238,.1)}.record-stat>strong{font-size:1.18rem;line-height:1.65rem;color:#fff;white-space:nowrap;align-self:center}.record-stat>span:last-child{font-size:.62rem;line-height:1rem;color:#aac2cc;margin:0;align-self:start;max-width:100%}.record-stat>span:last-child em{font-style:normal;display:block}.record-stat>div span{font-size:.62rem;color:#aac2cc;margin-top:.12rem}
        @media(max-width:650px){.profile-heading-row{align-items:center;flex-direction:row}.profile-heading-note{font-size:.86rem}.layer-row{grid-template-columns:minmax(0,1fr) auto auto}.layer-meter{grid-column:1/-1;width:100%}.layer-row>span:first-child>span{display:block}.layer-row small{display:block;margin-top:.1rem}.record-grid .record-stat{min-height:116px;padding:.65rem .3rem;grid-template-rows:2.25rem 1.55rem 2.2rem;row-gap:.15rem}.record-icon{width:2.15rem;height:2.15rem}.record-icon svg{width:16px;height:16px}.record-stat>strong{font-size:1.08rem;line-height:1.55rem}.record-stat>span:last-child{font-size:.58rem;line-height:.85rem}.record-stat>span:last-child em{display:block}}

        /* Security Record: strict vertical stat stack */
        .profile-page .record-grid .record-stat{
          display:grid !important;
          grid-template-columns:1fr !important;
          grid-template-rows:2.45rem 1.65rem 2rem !important;
          align-items:center !important;
          justify-items:center !important;
          align-content:center !important;
          text-align:center !important;
          row-gap:.18rem !important;
        }
        .profile-page .record-grid .record-stat .record-icon{
          grid-column:1 !important;
          grid-row:1 !important;
          margin:0 !important;
          align-self:center !important;
          justify-self:center !important;
        }
        .profile-page .record-grid .record-stat>strong{
          grid-column:1 !important;
          grid-row:2 !important;
          margin:0 !important;
          align-self:center !important;
          justify-self:center !important;
          text-align:center !important;
        }
        .profile-page .record-grid .record-stat>span:last-child{
          grid-column:1 !important;
          grid-row:3 !important;
          margin:0 !important;
          align-self:start !important;
          justify-self:center !important;
          text-align:center !important;
          width:100% !important;
        }
        @media(max-width:650px){
          .profile-page .record-grid .record-stat{
            min-height:116px !important;
            grid-template-columns:1fr !important;
            grid-template-rows:2.25rem 1.55rem 2.2rem !important;
            row-gap:.15rem !important;
          }
        }
      `}</style>
    </main>
  );
}
