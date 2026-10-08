"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Award, BadgeCheck, Brain, CheckCircle2, ChevronRight, Flame, LockKeyhole, ShieldCheck, Target, TrendingUp, UserRound } from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Stats = { total_xp:number; total_attempts:number; correct_attempts:number; accuracy_percent:number; current_streak:number; best_streak:number; level:number };
type Assessment = { score:number; created_at:string; risk_level:string };
type Practical = { score:number; completed_at:string };
type BadgeDefinition = { id:string; slug:string; name:string; description:string; icon:string|null; category:string|null; xp_reward:number };
type BadgeRow = BadgeDefinition & { earned_at:string };
type Campaign = { id:string; slug:string; title:string; difficulty:string; completion_xp:number; sort_order:number };
type Mission = { id:string; campaign_id:string; mission_number:number; title:string; slug:string; challenge_count:number; completion_xp:number };
type Progress = { mission_id:string; status:string; completed_challenges:number; total_challenges:number; xp_earned:number };

const levelNames:Record<number,string> = {
  1:"Security Beginner", 2:"Security Learner", 3:"Security Defender", 4:"Security Protector",
  5:"Security Guardian", 6:"Security Champion", 7:"Trust Guardian",
};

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

      const [
        {data:statsRow},{data:badgeRows},{data:badgeDefinitions},
        {data:campaignRows},{data:missionRows},{data:progressRows},
        {data:assessmentRows},{data:practicalRows},
      ]=await Promise.all([
        supabase.from("challenge_user_stats").select("total_xp,total_attempts,correct_attempts,accuracy_percent,current_streak,best_streak,level").eq("user_id",auth.user.id).maybeSingle(),
        supabase.from("challenge_user_badges").select("earned_at, badge:challenge_badges(id,slug,name,description,icon,category,xp_reward)").eq("user_id",auth.user.id).order("earned_at",{ascending:false}),
        supabase.from("challenge_badges").select("id,slug,name,description,icon,category,xp_reward").eq("active",true).order("sort_order"),
        supabase.from("challenge_campaigns").select("id,slug,title,difficulty,completion_xp,sort_order").eq("active",true).order("sort_order"),
        supabase.from("challenge_missions").select("id,campaign_id,mission_number,title,slug,challenge_count,completion_xp").eq("active",true).order("mission_number"),
        supabase.from("challenge_mission_progress").select("mission_id,status,completed_challenges,total_challenges,xp_earned").eq("user_id",auth.user.id),
        supabase.from("security_assessments").select("score,risk_level,created_at").eq("user_id",auth.user.id).order("created_at",{ascending:false}).limit(1),
        supabase.from("simulation_attempts").select("score,completed_at").eq("user_id",auth.user.id).not("completed_at","is",null).order("completed_at",{ascending:false}).limit(1),
      ]);

      if(statsRow)setStats(statsRow as Stats);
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

  const level=stats?.level??1;
  const levelThresholds=[0,500,1200,2000,3000,4500,6500];
  const currentThreshold=levelThresholds[Math.max(0,Math.min(level-1,levelThresholds.length-1))]??0;
  const nextThreshold=level>=7?null:levelThresholds[level];
  const levelProgress=nextThreshold!==null
    ?Math.max(0,Math.min(100,Math.round(((stats?.total_xp??0)-currentThreshold)/(nextThreshold-currentThreshold)*100)))
    :100;

  const readinessSources=[assessment?.score??null,practical?.score??null,stats?.accuracy_percent??null].filter((value):value is number=>value!==null);
  const readiness=readinessSources.length?Math.round(readinessSources.reduce((sum,value)=>sum+value,0)/readinessSources.length):null;
  const earnedBadgeIds=useMemo(()=>new Set(badges.map(b=>b.id)),[badges]);
  const badgeCompletion=allBadges.length?Math.round(badges.length/allBadges.length*100):0;

  if(loading)return <main className="profile-page"><div className="profile-loading">Loading your Security Profile...</div></main>;

  if(!signedIn)return <main className="profile-page"><div className="profile-empty card"><UserRound size={36}/><div className="eyebrow">SECURITY PROFILE</div><h1>Your cybersecurity identity starts here.</h1><p>Sign in to save your progress, badges, mission achievements and security development.</p><Link className="button primary" href="/login">Sign in</Link></div></main>;

  return (
    <main className="profile-page">
      <section className="profile-hero">
        <div className="profile-hero-inner">
          <div className="eyebrow">SECURITY PROFILE</div>
          <div className="identity-row">
            <div className="profile-avatar"><ShieldCheck size={30}/></div>
            <div className="identity-copy">
              <span className="identity-kicker">CURRENT SECURITY LEVEL</span>
              <h1>{levelNames[level]??"Security Beginner"}</h1>
              <p>Your record of learning, practice and safer security decisions.</p>
            </div>
          </div>
          <div className="level-panel">
            <div className="level-meta">
              <div><span>LEVEL {level}</span><strong>{stats?.total_xp??0} XP</strong></div>
              <div className="level-target">{nextThreshold!==null?(Math.max(0,nextThreshold-(stats?.total_xp??0))+" XP to "+(levelNames[level+1]??"next level")):"Maximum level reached"}</div>
            </div>
            <div className="level-track"><span style={{width:levelProgress+"%"}}/></div>
          </div>
        </div>
      </section>

      <section className="profile-shell">
        <section className="readiness-card card">
          <div className="section-heading">
            <div><div className="eyebrow">SECURITY READINESS</div><h2>How prepared are you?</h2></div>
            <span className={"readiness-pill "+readinessTone(readiness)}>{readinessLabel(readiness)}</span>
          </div>
          <div className="readiness-main">
            <div className="readiness-score"><strong>{readiness??"—"}</strong><span>{readiness!==null?"/100":"No baseline"}</span></div>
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
              <div><small>MISSIONS</small><strong>{stats?.accuracy_percent??0}%</strong><span>{stats?.total_attempts??0} challenges attempted</span></div><ChevronRight size={18}/>
            </Link>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card"><TrendingUp size={21}/><strong>{completedCampaigns}</strong><span>Campaigns completed</span></div>
          <div className="stat-card"><Target size={21}/><strong>{stats?.total_attempts??0}</strong><span>Challenges attempted</span></div>
          <div className="stat-card"><CheckCircle2 size={21}/><strong>{stats?.accuracy_percent??0}%</strong><span>Mission accuracy</span></div>
          <div className="stat-card"><Flame size={21}/><strong>{stats?.current_streak??0}</strong><span>Current streak</span></div>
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
              <Link href="/security-hub/assessment" className="layer-row"><span><Brain size={18}/> Knowledge</span><strong>{assessment?assessment.score+"%":"Start"}</strong></Link>
              <Link href="/security-hub/practical" className="layer-row"><span><Target size={18}/> Practical judgment</span><strong>{practical?practical.score+"%":"Start"}</strong></Link>
              <Link href="/missions" className="layer-row"><span><ShieldCheck size={18}/> Decision making</span><strong>{stats?.accuracy_percent??0}%</strong></Link>
            </div>
          </div>
          <div className="card focus-card">
            <div className="eyebrow">NEXT FOCUS</div>
            <h2>{nextMission?nextMission.title:"Keep strengthening your security"}</h2>
            <p className="muted">{nextMission?"Your next mission is the clearest action you can take to continue building your security record.":"Review your Security Hub and keep your strongest areas current."}</p>
            {nextMission?<Link className="button primary full-button" href={"/missions/"+nextMission.slug}>Continue mission <ChevronRight size={17}/></Link>:<Link className="button primary full-button" href="/security-hub">Review Security Hub <ChevronRight size={17}/></Link>}
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <div><div className="eyebrow">ACHIEVEMENTS</div><h2>Security achievements</h2></div>
            <span className="section-count">{badges.length} / {allBadges.length} earned</span>
          </div>
          <div className="achievement-progress"><span style={{width:badgeCompletion+"%"}}/></div>
          <div className="badge-grid">
            {allBadges.map(b=>{
              const earned=earnedBadgeIds.has(b.id);
              const earnedBadge=badges.find(item=>item.id===b.id);
              return <div className={"badge-card "+(earned?"earned":"locked")} key={b.id}>
                <span className="badge-icon">{earned?<IconForBadge icon={b.icon}/>:<LockKeyhole size={19}/>}</span>
                <div><strong>{b.name}</strong><small>{b.description}</small><em>{earned?"Earned "+(earnedBadge?.earned_at?formatDate(earnedBadge.earned_at):""):b.xp_reward+" XP reward"}</em></div>
              </div>;
            })}
          </div>
        </section>

        <section className="record-card">
          <div><div className="eyebrow">SECURITY RECORD</div><h2>A growing record of safer decisions.</h2><p>Your profile turns learning, practice and mission performance into a visible record of progress.</p></div>
          <div className="record-grid"><div><strong>{stats?.total_xp??0}</strong><span>Total XP</span></div><div><strong>{stats?.best_streak??0}</strong><span>Best streak</span></div><div><strong>{completedMissions}</strong><span>Missions completed</span></div></div>
        </section>

        <div className="profile-links"><Link href="/security-hub">← Security Hub</Link><Link href="/security-hub/assessment">Assessment Health</Link><Link href="/security-hub/practical">Practical Security Health</Link><Link href="/missions">Mission Center</Link></div>
      </section>

      <style>{\`
        .profile-page{
          --ink:#10232d;--muted:#667983;--blue:#075274;--blue-deep:#063a56;--teal:#087b68;
          --gold:#d9a313;--gold-soft:#fff5d7;--surface:#ffffff;--surface-soft:#f7fafb;--line:#d9e5e9;
          min-height:100vh;color:var(--ink);
          background:
            radial-gradient(circle at 8% 14%,rgba(18,113,143,.07),transparent 28rem),
            radial-gradient(circle at 92% 38%,rgba(218,166,27,.06),transparent 26rem),
            linear-gradient(180deg,#eef4f6 0%,#f7f9fa 45%,#f1f6f7 100%);
        }
        .profile-hero{
          position:relative;overflow:hidden;color:#fff;
          background:
            radial-gradient(circle at 82% 18%,rgba(255,255,255,.12),transparent 18rem),
            radial-gradient(circle at 12% 110%,rgba(18,141,142,.18),transparent 24rem),
            linear-gradient(135deg,#063a56 0%,#075878 52%,#086d83 100%);
          box-shadow:inset 0 -1px rgba(255,255,255,.12);
        }
        .profile-hero:after{
          content:"";position:absolute;inset:auto -10% -75px;height:150px;
          background:rgba(255,255,255,.045);border-radius:50% 50% 0 0;
          transform:rotate(-2deg);pointer-events:none;
        }
        .profile-hero-inner{position:relative;z-index:1;max-width:1180px;margin:0 auto;padding:2.45rem 1.25rem 3rem}
        .profile-hero .eyebrow{color:#f5c544}
        .identity-row{display:flex;align-items:center;gap:1rem;margin:1rem 0 1.55rem}
        .profile-avatar{
          width:4.5rem;height:4.5rem;display:grid;place-items:center;flex:0 0 auto;
          border-radius:1.35rem;background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.25);
          box-shadow:0 12px 28px rgba(0,0,0,.12),inset 0 1px rgba(255,255,255,.15);
        }
        .identity-kicker{font-size:.68rem;font-weight:950;letter-spacing:.15em;color:#cde6ee}
        .identity-copy h1{margin:.18rem 0;color:#fff!important;font-size:clamp(2.15rem,5vw,3.45rem);line-height:1.03;letter-spacing:-.055em;text-shadow:0 2px 18px rgba(0,0,0,.12)}
        .identity-copy p{margin:.55rem 0 0;color:#dcecf1;max-width:640px;font-size:.98rem}
        .level-panel{
          max-width:850px;padding:1.05rem 1.15rem;border:1px solid rgba(255,255,255,.17);border-radius:1.2rem;
          background:linear-gradient(145deg,rgba(255,255,255,.10),rgba(0,31,47,.16));
          box-shadow:0 16px 35px rgba(0,22,35,.14),inset 0 1px rgba(255,255,255,.1);
          backdrop-filter:blur(12px);
        }
        .level-meta{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem}
        .level-meta span{display:block;font-size:.68rem;font-weight:950;letter-spacing:.13em;color:#f5c544}
        .level-meta strong{display:block;margin-top:.15rem;font-size:1.45rem;color:#fff}
        .level-target{font-size:.82rem;font-weight:850;color:#dcecf1;text-align:right}
        .level-track,.readiness-track,.journey-track,.achievement-progress{height:.65rem;overflow:hidden;border-radius:999px;background:#dfe9ed}
        .level-track{margin-top:.8rem;background:rgba(255,255,255,.15);box-shadow:inset 0 1px 2px rgba(0,0,0,.08)}
        .level-track span,.readiness-track span,.journey-track span,.achievement-progress span{display:block;height:100%;border-radius:inherit}
        .level-track span{background:linear-gradient(90deg,#f0b51b,#f7cf55);box-shadow:0 0 14px rgba(245,196,68,.35)}
        .profile-shell{position:relative;z-index:2;max-width:1180px;margin:-1.65rem auto 0;padding:0 1.25rem 2rem}
        .card,.readiness-card,.stat-card,.journey-card{
          background:rgba(255,255,255,.96);border:1px solid rgba(201,216,222,.9);border-radius:1.15rem;
          box-shadow:0 12px 34px rgba(8,49,69,.07),0 2px 5px rgba(8,49,69,.035);
        }
        .readiness-card{padding:1.35rem}
        .section-heading{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:1.05rem}
        .section-heading h2{margin:.2rem 0 0;color:#132833;font-size:clamp(1.4rem,3vw,1.9rem);letter-spacing:-.035em}
        .eyebrow{font-size:.68rem;letter-spacing:.15em;font-weight:950;color:#687b84}
        .readiness-pill{padding:.42rem .75rem;border:1px solid transparent;border-radius:999px;font-size:.7rem;font-weight:950}
        .readiness-pill.strong{background:#e9f7ef;color:#177245;border-color:#c9e9d5}.readiness-pill.good{background:#edf5fb;color:#2563a6;border-color:#d4e6f3}
        .readiness-pill.attention{background:#fff6df;color:#936200;border-color:#f0dfae}.readiness-pill.priority{background:#fff0ef;color:#b42318;border-color:#f4d0cd}
        .readiness-pill.neutral{background:#edf2f4;color:#66757d;border-color:#dbe4e7}
        .readiness-main{display:grid;grid-template-columns:180px 1fr;align-items:center;gap:1.5rem;padding:1rem 0 1.3rem}
        .readiness-score{padding:.3rem 0}.readiness-score strong{font-size:4.45rem;line-height:.88;letter-spacing:-.075em;color:#08688d}.readiness-score span{font-weight:950;color:#71828a;margin-left:.32rem}
        .readiness-copy p{margin:0 0 .85rem;color:#596d77;line-height:1.65;font-size:.9rem;max-width:650px}.readiness-track{height:.7rem;background:#e2eaed}.readiness-track span{background:linear-gradient(90deg,#087b68,#15a079)}
        .evidence-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem}
        .evidence-card{
          display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.75rem;padding:.95rem;
          border:1px solid #d9e5e9;border-radius:.9rem;text-decoration:none;color:inherit;
          background:linear-gradient(145deg,#fbfdfd,#f5f9fa);transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease;
        }
        .evidence-card:hover{transform:translateY(-2px);border-color:#a8c5d0;box-shadow:0 8px 20px rgba(8,49,69,.06)}
        .evidence-icon{width:2.55rem;height:2.55rem;display:grid;place-items:center;border-radius:.78rem;background:#e9f3f6;color:#0b5d7d;border:1px solid #d6e7ec}
        .evidence-card small,.evidence-card strong,.evidence-card span{display:block}.evidence-card small{font-size:.6rem;letter-spacing:.12em;font-weight:950;color:#71818a}
        .evidence-card strong{font-size:1.15rem;color:#137452;margin:.12rem 0}.evidence-card span{font-size:.66rem;color:#74848c}
        .stats-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:.75rem;margin:1rem 0}
        .stat-card{min-height:82px;display:grid;grid-template-columns:auto 1fr;column-gap:.6rem;align-items:center;padding:.9rem}
        .stat-card svg{grid-row:span 2;color:#0b607f}.stat-card strong{font-size:1.32rem;color:#126d51}.stat-card span{font-size:.67rem;color:#6e7e86}
        .section-block{margin-top:1.55rem}.text-link{display:flex;align-items:center;gap:.15rem;color:#0b587f;font-weight:900;text-decoration:none;font-size:.78rem}
        .journey-card{padding:1.25rem;background:linear-gradient(145deg,#fff,#f8fbfb)}
        .journey-header{display:flex;align-items:flex-start;justify-content:space-between;gap:1rem}
        .journey-label{font-size:.62rem;font-weight:950;letter-spacing:.14em;color:#71818a}.journey-header h3{margin:.22rem 0;font-size:1.55rem;color:#075878;letter-spacing:-.025em}
        .journey-header p{margin:0;color:#6b7b83;font-size:.76rem;font-weight:750;text-transform:capitalize}
        .journey-xp{font-size:1.4rem;font-weight:950;color:#a06d00;text-align:right}.journey-xp small{display:block;font-size:.62rem;color:#71818a}
        .journey-track{margin:1rem 0;background:#e5edef}.journey-track span{background:linear-gradient(90deg,#087b68,#14a079)}
        .journey-missions{display:grid;gap:.6rem}.journey-mission{
          display:grid;grid-template-columns:2.35rem 1fr auto;align-items:center;gap:.75rem;padding:.8rem;
          border:1px solid #dbe6ea;border-radius:.85rem;text-decoration:none;color:inherit;background:#fbfdfd;
          transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease;
        }
        .journey-mission:hover{transform:translateX(2px);border-color:#abc6d0;box-shadow:0 6px 18px rgba(8,49,69,.05)}
        .journey-mission.completed{background:linear-gradient(90deg,#f1faf5,#fbfdfc);border-color:#c8e4d1}
        .journey-mission.next{background:linear-gradient(90deg,#fff9eb,#fffdf8);border-color:#ead39a;box-shadow:inset 3px 0 #d9a313}
        .journey-mission.locked{background:#f6f9fa;color:#89979e}.journey-mission strong,.journey-mission small{display:block}
        .journey-mission strong{font-size:.87rem}.journey-mission small{margin-top:.13rem;font-size:.68rem;color:#71818a;line-height:1.35}
        .mission-dot{width:2.35rem;height:2.35rem;display:grid;place-items:center;border-radius:.72rem;background:#edf3f6;color:#0b587f;font-weight:950}
        .completed .mission-dot{background:#dff2e6;color:#177245}.next .mission-dot{background:#fff0c9;color:#936200}
        .two-column{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.focus-card{padding:1.25rem}
        .focus-card h2{margin:.25rem 0 .5rem;color:#132833;letter-spacing:-.025em}.muted{color:#64757e;line-height:1.65;font-size:.88rem}
        .layer-list{display:grid;gap:.55rem;margin-top:1rem}.layer-row{
          display:flex;align-items:center;justify-content:space-between;padding:.8rem;border:1px solid #dbe6ea;border-radius:.75rem;
          text-decoration:none;color:inherit;background:#f9fbfc;transition:.18s ease;
        }
        .layer-row:hover{border-color:#abc6d0;background:#f4f9fa}.layer-row span{display:flex;align-items:center;gap:.45rem;font-weight:850;color:#34505e}.layer-row strong{color:#177245}
        .full-button{display:flex;justify-content:center;align-items:center;gap:.3rem;width:100%;margin-top:1rem;border-radius:.8rem}
        .section-count{font-size:.73rem;font-weight:950;color:#64757e}.achievement-progress{margin:-.2rem 0 1rem;height:.48rem}.achievement-progress span{background:linear-gradient(90deg,#0b587f,#1681a0)}
        .badge-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:.75rem}
        .badge-card{
          display:flex;gap:.75rem;padding:.95rem;border:1px solid #dbe5ea;border-radius:.9rem;background:rgba(255,255,255,.96);
          transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease;
        }
        .badge-card.earned{background:linear-gradient(145deg,#fffdf6,#fffaf0);border-color:#ead9a6}.badge-card.earned:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(151,107,0,.08)}
        .badge-card.locked{opacity:.48;filter:saturate(.25)}.badge-icon{width:2.55rem;height:2.55rem;flex:0 0 auto;display:grid;place-items:center;border-radius:.78rem;background:#fff1c9;color:#9a6700;border:1px solid #f0dda1}
        .badge-card strong,.badge-card small,.badge-card em{display:block}.badge-card strong{font-size:.86rem}.badge-card small{margin-top:.15rem;color:#687a83;font-size:.7rem;line-height:1.4}.badge-card em{margin-top:.3rem;color:#9a6700;font-size:.62rem;font-style:normal;font-weight:950}
        .record-card{
          position:relative;overflow:hidden;display:grid;grid-template-columns:1fr auto;align-items:center;gap:1.5rem;margin-top:1.55rem;padding:1.35rem 1.4rem;
          border-radius:1.15rem;background:linear-gradient(135deg,#063c58,#08657e);color:#fff;box-shadow:0 14px 32px rgba(6,60,88,.16);
        }
        .record-card:after{content:"";position:absolute;width:240px;height:240px;right:-110px;top:-145px;border:1px solid rgba(255,255,255,.1);border-radius:50%;box-shadow:0 0 0 35px rgba(255,255,255,.025),0 0 0 70px rgba(255,255,255,.018);pointer-events:none}
        .record-card .eyebrow{color:#f5c544}.record-card h2{margin:.25rem 0;color:#fff}.record-card p{margin:0;color:#d6e8ef;max-width:650px}
        .record-grid{display:flex;gap:.65rem;position:relative;z-index:1}.record-grid div{min-width:90px;padding:.75rem;border:1px solid rgba(255,255,255,.15);border-radius:.75rem;background:rgba(255,255,255,.08);text-align:center;backdrop-filter:blur(6px)}
        .record-grid strong,.record-grid span{display:block}.record-grid strong{font-size:1.25rem}.record-grid span{margin-top:.15rem;color:#cfe3ea;font-size:.64rem}
        .profile-links{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:1rem;padding:.25rem .1rem}.profile-links a{color:#0b587f;font-weight:850;text-decoration:none;font-size:.75rem}
        .profile-links a:hover{text-decoration:underline;text-underline-offset:3px}
        .profile-loading{max-width:700px;margin:4rem auto;padding:2rem;text-align:center;color:#64757e}.profile-empty{max-width:650px;margin:3rem auto;padding:2rem;text-align:center}
        .profile-empty svg{margin:auto;color:#0b587f}.profile-empty p{color:#64757e}
        @media(max-width:850px){
          .stats-grid{grid-template-columns:repeat(3,1fr)}.evidence-grid{grid-template-columns:1fr}.readiness-main{grid-template-columns:130px 1fr}
        }
        @media(max-width:650px){
          .profile-hero-inner{padding:1.75rem 1rem 2.6rem}.profile-shell{padding:0 .9rem 1.5rem;margin-top:-1.15rem}
          .identity-row{align-items:flex-start;margin-top:.9rem}.profile-avatar{width:3.65rem;height:3.65rem;border-radius:1.1rem}.identity-copy h1{font-size:2.18rem;line-height:1.05}
          .identity-copy p{font-size:.88rem;line-height:1.5}.level-panel{padding:.95rem;border-radius:1rem}.level-meta{align-items:flex-start;flex-direction:column;gap:.35rem}.level-target{text-align:left;font-size:.76rem}
          .readiness-card{padding:1.05rem}.section-heading{align-items:flex-start}.section-heading h2{font-size:1.55rem;line-height:1.1}.readiness-pill{margin-top:.15rem}
          .readiness-main{grid-template-columns:1fr;gap:.7rem;padding:.75rem 0 1rem}.readiness-score strong{font-size:4rem}.readiness-copy p{font-size:.84rem}
          .stats-grid{grid-template-columns:repeat(2,1fr);gap:.6rem}.stat-card{min-height:78px;padding:.78rem}.stat-card strong{font-size:1.22rem}
          .journey-card{padding:1rem}.journey-header{flex-direction:column;gap:.45rem}.journey-xp{text-align:left;font-size:1.3rem}.journey-mission{grid-template-columns:2.15rem 1fr auto;padding:.72rem}
          .mission-dot{width:2.15rem;height:2.15rem}.journey-mission strong{font-size:.84rem}.journey-mission small{font-size:.65rem}
          .two-column{grid-template-columns:1fr}.focus-card{padding:1.05rem}.badge-grid{grid-template-columns:1fr}
          .record-card{grid-template-columns:1fr;padding:1.15rem}.record-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem}.record-grid div{min-width:0;padding:.65rem .35rem}.record-grid strong{font-size:1.08rem}
          .profile-links{gap:.65rem 1rem}
        }
      \`}</style>
    </main>
  );
}
