"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BadgeCheck,
  CheckCircle2,
  Flame,
  LockKeyhole,
  ShieldCheck,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Stats = {
  total_xp: number;
  total_attempts: number;
  correct_attempts: number;
  accuracy_percent: number;
  current_streak: number;
  best_streak: number;
  level: number;
};
type BadgeDefinition = { id:string; slug:string; name:string; description:string; icon:string|null; category:string|null; xp_reward:number; };
type BadgeRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string | null;
  category: string | null;
  xp_reward: number;
  earned_at: string;
};
type Campaign = { id: string; slug: string; title: string; difficulty: string; completion_xp: number; sort_order: number };
type Mission = {
  id: string;
  campaign_id: string;
  mission_number: number;
  title: string;
  slug: string;
  challenge_count: number;
  completion_xp: number;
};
type Progress = {
  mission_id: string;
  status: string;
  completed_challenges: number;
  total_challenges: number;
  xp_earned: number;
};

const levelNames: Record<number,string> = {
  1:"Security Beginner",
  2:"Security Learner",
  3:"Security Defender",
  4:"Security Protector",
  5:"Security Guardian",
  6:"Security Champion",
  7:"Trust Guardian",
};

function IconForBadge({ icon }: { icon: string | null }) {
  const icons: Record<string, typeof Award> = {
    "badge-check": BadgeCheck,
    "shield-alert": ShieldCheck,
    "timer-reset": TrendingUp,
    "link-2-off": ShieldCheck,
    landmark: ShieldCheck,
    "key-round": LockKeyhole,
    flame: Flame,
    "shield-check": ShieldCheck,
  };
  const Icon = icons[icon ?? ""] ?? Award;
  return <Icon size={21} strokeWidth={1.9} aria-hidden="true" />;
}

export default function SecurityProfile() {
  const [loading,setLoading] = useState(true);
  const [signedIn,setSignedIn] = useState(false);
  const [stats,setStats] = useState<Stats | null>(null);
  const [badges,setBadges] = useState<BadgeRow[]>([]);
  const [allBadges,setAllBadges] = useState<BadgeDefinition[]>([]);
  const [campaigns,setCampaigns] = useState<Campaign[]>([]);
  const [missions,setMissions] = useState<Mission[]>([]);
  const [progress,setProgress] = useState<Progress[]>([]);

  useEffect(() => {
    const supabase = createClient();
    async function load() {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) { setLoading(false); return; }
      setSignedIn(true);

      const [{ data: statsRow }, { data: badgeRows }, { data: badgeDefinitions }, { data: campaignRows }, { data: missionRows }, { data: progressRows }] = await Promise.all([
        supabase.from("challenge_user_stats").select("total_xp,total_attempts,correct_attempts,accuracy_percent,current_streak,best_streak,level").eq("user_id",auth.user.id).maybeSingle(),
        supabase.from("challenge_user_badges").select("earned_at, badge:challenge_badges(id,slug,name,description,icon,category,xp_reward)").eq("user_id",auth.user.id).order("earned_at",{ascending:false}),
        supabase.from("challenge_badges").select("id,slug,name,description,icon,category,xp_reward").eq("active",true).order("sort_order"),
        supabase.from("challenge_campaigns").select("id,slug,title,difficulty,completion_xp,sort_order").eq("active",true).order("sort_order"),
        supabase.from("challenge_missions").select("id,campaign_id,mission_number,title,slug,challenge_count,completion_xp").eq("active",true).order("mission_number"),
        supabase.from("challenge_mission_progress").select("mission_id,status,completed_challenges,total_challenges,xp_earned").eq("user_id",auth.user.id),
      ]);

      if (statsRow) setStats(statsRow as Stats);
      setCampaigns((campaignRows ?? []) as Campaign[]);
      const normalizedBadges = ((badgeRows ?? []) as Array<{earned_at:string; badge: BadgeRow | BadgeRow[] | null}>)
        .map(row => {
          const badge = Array.isArray(row.badge) ? row.badge[0] : row.badge;
          return badge ? {...badge, earned_at:row.earned_at} : null;
        })
        .filter(Boolean) as BadgeRow[];
      setBadges(normalizedBadges);
      setAllBadges((badgeDefinitions ?? []) as BadgeDefinition[]);
      setMissions((missionRows ?? []) as Mission[]);
      setProgress((progressRows ?? []) as Progress[]);
      setLoading(false);
    }
    void load();
  },[]);

  const completedMissions = useMemo(() => progress.filter(p=>p.status==="completed").length,[progress]);
  const completedCampaigns = useMemo(() => campaigns.filter(c => {
    const campaignMissions = missions.filter(m => m.campaign_id === c.id);
    return campaignMissions.length > 0 && campaignMissions.every(m => progress.find(p => p.mission_id === m.id)?.status === "completed");
  }).length,[campaigns,missions,progress]);
  const currentCampaign = useMemo(() => {
    return campaigns.find(c => missions.some(m => m.campaign_id === c.id && progress.find(p => p.mission_id === m.id)?.status !== "completed"))
      ?? campaigns[campaigns.length - 1];
  },[campaigns,missions,progress]);
  const nextMission = useMemo(() => {
    if (!currentCampaign) return undefined;
    const completed = new Set(progress.filter(p=>p.status==="completed").map(p=>p.mission_id));
    const campaignMissions = missions.filter(m => m.campaign_id === currentCampaign.id);
    return campaignMissions.find(m=>!completed.has(m.id)) ?? campaignMissions[campaignMissions.length-1];
  },[currentCampaign,missions,progress]);
  const level = stats?.level ?? 1;
  const earnedBadgeIds = useMemo(() => new Set(badges.map(b => b.id)), [badges]);
  const badgeCompletion = allBadges.length ? Math.round((badges.length / allBadges.length) * 100) : 0;
  const levelName = levelNames[level] ?? "Security Beginner";
  const levelThresholds = [0,500,1200,2000,3000,4500,6500];
  const currentThreshold = levelThresholds[Math.max(0, Math.min(level - 1, levelThresholds.length - 1))] ?? 0;
  const nextThreshold = level >= 7 ? null : levelThresholds[level];
  const levelProgress = nextThreshold !== null ? Math.max(0, Math.min(100, Math.round(((stats?.total_xp ?? 0) - currentThreshold) / (nextThreshold - currentThreshold) * 100))) : 100;

  if (loading) return <main className="section"><div className="card">Loading your Security Profile...</div></main>;

  if (!signedIn) return (
    <main className="section">
      <div className="card profile-empty"><UserRound size={34}/><div className="eyebrow">SECURITY PROFILE</div><h1>Your cybersecurity identity starts here.</h1><p>Sign in to save your progress, badges, mission achievements and security development.</p><Link className="button primary" href="/login">Sign in</Link></div>
    </main>
  );

  return (
    <main>
      <section className="section profile-hero">
        <div className="eyebrow">SECURITY PROFILE</div>
        <div className="profile-title"><span className="profile-avatar"><ShieldCheck size={32}/></span><div><h1>{levelName}</h1><p>Your cybersecurity learning and practice record.</p></div></div>
        <div className="profile-level"><div><span>LEVEL {level}</span><strong>{stats?.total_xp ?? 0} XP</strong></div><div className="level-track"><span style={{width: `${levelProgress}%`}}/></div><small>{nextThreshold ? `${Math.max(0,nextThreshold-(stats?.total_xp ?? 0))} XP to Level ${level+1}` : "Maximum level reached"}</small></div>
      </section>

      <section className="section">
        <div className="profile-metrics"><div><TrendingUp/><strong>{completedCampaigns}</strong><span>Campaigns</span></div>
          <div><Target/><strong>{stats?.total_attempts ?? 0}</strong><span>Challenges</span></div>
          <div><CheckCircle2/><strong>{stats?.accuracy_percent ?? 0}%</strong><span>Accuracy</span></div>
          <div><Flame/><strong>{stats?.current_streak ?? 0}</strong><span>Current streak</span></div>
          <div><Award/><strong>{badges.length}</strong><span>Badges</span></div>
        </div>

        <div className="profile-grid">
          <section className="card">
            <div className="eyebrow">MISSION RECORD</div><h2>Campaign progress</h2>
            <div className="campaign-progress"><strong>{completedCampaigns}/{campaigns.length}</strong><span>campaigns completed</span><small>{completedMissions}/{missions.length} missions completed</small></div>
            {currentCampaign && <div className="current-campaign"><div><span>CURRENT CAMPAIGN</span><strong>{currentCampaign.title}</strong><small>{currentCampaign.difficulty} · {missions.filter(m=>m.campaign_id===currentCampaign.id).filter(m=>progress.find(p=>p.mission_id===m.id)?.status==="completed").length}/{missions.filter(m=>m.campaign_id===currentCampaign.id).length} missions complete</small></div><Link href="/missions">View roadmap →</Link></div>}
            <div className="mission-list">
              {missions.filter(m => m.campaign_id === currentCampaign?.id).map(m => {
                const p=progress.find(x=>x.mission_id===m.id);
                return <Link href={`/missions/${m.slug}`} key={m.id} className="mission-row"><span className="mission-number">{m.mission_number}</span><div><strong>{m.title}</strong><small>{p?.status==="completed" ? "Completed" : `${p?.completed_challenges ?? 0}/${m.challenge_count} challenges`}</small></div><span>→</span></Link>;
              })}
            </div>
          </section>

          <section className="card">
            <div className="eyebrow">ACHIEVEMENTS</div><h2>Badges earned</h2>
            <div className="achievement-summary"><strong>{badges.length}/{allBadges.length}</strong><span>achievements earned</span><div><span style={{width: `${badgeCompletion}%`}} /></div></div>
            <div className="badge-grid">{allBadges.map(b => {
              const earned = earnedBadgeIds.has(b.id);
              const earnedBadge = badges.find(item => item.id === b.id);
              return <div className={`badge-card ${earned ? "earned" : "locked"}`} key={b.id}>
                <span>{earned ? <IconForBadge icon={b.icon}/> : <LockKeyhole size={21}/>}</span>
                <div><strong>{b.name}</strong><small>{b.description}</small><em>{earned ? `Earned ${earnedBadge?.earned_at ? new Date(earnedBadge.earned_at).toLocaleDateString() : ""}` : `${b.xp_reward} XP reward`}</em></div>
              </div>;
            })}</div>
          </section>
        </div>

        <section className="card next-step">
          <div><div className="eyebrow">NEXT STEP</div><h2>{nextMission ? `Continue Mission ${nextMission.mission_number}: ${nextMission.title}` : "Continue your security journey"}</h2><p>Keep learning, practicing and building evidence of stronger security habits.</p></div>
          <Link className="button primary" href={nextMission ? `/missions/${nextMission.slug}` : "/missions"}>Continue →</Link>
        </section>

        <div className="profile-links"><Link href="/security-hub">← Security Hub</Link><Link href="/security-hub/assessment">Assessment Health</Link><Link href="/security-hub/practical">Practical Security Health</Link><Link href="/missions">Mission Center</Link></div>
      </section>

      <style>{`
        .profile-hero{background:linear-gradient(135deg,#0b3d5c,#12618d 60%,#174f68);color:#fff;padding-top:3rem;padding-bottom:2rem}
        .profile-title{display:flex;align-items:center;gap:.9rem;margin:1rem 0 1.4rem}.profile-title h1{margin:0;font-size:clamp(2rem,5vw,3.5rem);letter-spacing:-.04em}.profile-title p{margin:.25rem 0;color:#d9e9f1}.profile-avatar{width:4.2rem;height:4.2rem;display:flex;align-items:center;justify-content:center;border-radius:1rem;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2)}
        .profile-level{display:flex;align-items:center;gap:1rem;max-width:800px;flex-wrap:wrap}.profile-level span{display:block;font-size:.7rem;letter-spacing:.12em;font-weight:900;color:#f4b400}.profile-level strong{display:block;font-size:1.2rem}.profile-level small{color:#d9e9f1;font-weight:700}.level-track{flex:1;height:.65rem;background:rgba(255,255,255,.16);border-radius:999px;overflow:hidden}.level-track span{display:block;height:100%;background:#f4b400;border-radius:inherit}
        .profile-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem;margin-bottom:1rem}.profile-metrics>div{display:flex;align-items:center;gap:.6rem;padding:1rem;border:1px solid var(--line);border-radius:.75rem;background:#fff}.profile-metrics svg{color:#0b4f71}.profile-metrics strong{font-size:1.35rem;color:var(--blue2)}.profile-metrics span{color:#66757d;font-size:.78rem}
        .profile-grid{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.card h2{margin-top:.2rem}.campaign-progress{padding:.8rem;border-radius:.65rem;background:#f8fbfc;margin:1rem 0}.campaign-progress strong{font-size:1.6rem;color:var(--blue2);margin-right:.5rem}.campaign-progress span{color:#66757d}.campaign-progress small{display:block;margin-top:.25rem;color:#66757d}.current-campaign{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.9rem;margin:1rem 0;border:1px solid #c9dce8;border-left:4px solid #f4b400;border-radius:.65rem;background:#f8fbfc}.current-campaign span,.current-campaign small{display:block;color:#66757d;font-size:.72rem;font-weight:800}.current-campaign strong{display:block;color:var(--blue2);margin:.15rem 0}.current-campaign a{color:var(--blue2);font-weight:850;text-decoration:none}.mission-list{display:grid;gap:.5rem}.mission-row{display:grid;grid-template-columns:2rem 1fr auto;gap:.7rem;align-items:center;padding:.7rem;border:1px solid var(--line);border-radius:.6rem;text-decoration:none;color:inherit}.mission-row:hover{border-color:#9cb9c8;background:#f8fbfc}.mission-number{width:2rem;height:2rem;display:grid;place-items:center;border-radius:.5rem;background:#edf4f7;color:#0b4f71;font-weight:900}.mission-row strong,.mission-row small{display:block}.mission-row small{margin-top:.15rem;color:#66757d}.badge-grid{display:grid;gap:.6rem}.achievement-summary{padding:.8rem;border-radius:.65rem;background:#f8fbfc;margin:1rem 0}.achievement-summary strong{font-size:1.5rem;color:var(--blue2);margin-right:.45rem}.achievement-summary>span{color:#66757d}.achievement-summary>div{height:.45rem;background:#e5edf1;border-radius:999px;overflow:hidden;margin-top:.55rem}.achievement-summary>div>span{display:block;height:100%;background:#0b4f71;border-radius:inherit}.badge-card{display:flex;gap:.7rem;padding:.75rem;border:1px solid var(--line);border-radius:.6rem;background:#f8fbfc}.badge-card.locked{opacity:.58;filter:saturate(.3)}.badge-card.earned{background:#fffdf5;border-color:#ead39a}.badge-card>span{width:2.3rem;height:2.3rem;display:flex;align-items:center;justify-content:center;border-radius:.55rem;background:#fff3cf;color:#9a6700}.badge-card strong,.badge-card small,.badge-card em{display:block}.badge-card small{margin-top:.15rem;color:#66757d}.badge-card em{margin-top:.2rem;color:#9a6700;font-size:.7rem;font-style:normal;font-weight:800}.empty-achievements{padding:1.2rem;border:1px dashed #c9dce8;border-radius:.7rem;color:#66757d}.next-step{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-top:1rem;border-left:4px solid #f4b400}.next-step h2{margin-bottom:.3rem}.next-step p{margin:0;color:#66757d}.profile-links{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:1rem}.profile-links a{color:var(--blue2);font-weight:800;text-decoration:none}
        .profile-empty{max-width:650px;margin:3rem auto;text-align:center}.profile-empty svg{margin:auto;color:#0b4f71}.profile-empty p{color:#66757d}
        @media(max-width:700px){.profile-metrics{grid-template-columns:repeat(2,1fr)}.current-campaign{align-items:flex-start;flex-direction:column}.profile-grid{grid-template-columns:1fr}.profile-level{align-items:flex-start;flex-direction:column}.level-track{width:100%}.next-step{align-items:flex-start;flex-direction:column}}
      `}</style>
    </main>
  );
}
