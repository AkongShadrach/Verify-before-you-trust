import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { Activity, Award, BookOpen, FlaskConical, GraduationCap, ShieldCheck, Zap } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CybaKongPublicDashboard() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login?next=%2Fcybakong%2Fdashboard");

  const [profileResult, progressResult, lessonsResult, simulationsResult, achievementsResult] = await Promise.all([
    supabase.from("user_profiles").select("username,display_name,avatar_url").eq("id", user.id).maybeSingle(),
    supabase.from("cybakong_public_progress").select("*").eq("user_id", user.id).maybeSingle(),
    supabase.from("cybakong_public_lesson_progress").select("lesson_id,module_slug,status,updated_at").eq("user_id", user.id).order("updated_at", { ascending: false }).limit(5),
    supabase.from("cybakong_public_simulation_attempts").select("id,scenario_id,scenario_category,status,score,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
    supabase.from("cybakong_public_achievements").select("achievement_key,earned_at,cybakong_public_achievement_catalog(title,description,category,icon_key,xp_reward)").eq("user_id", user.id).order("earned_at", { ascending: false }).limit(4),
  ]);

  const profile = profileResult.data;
  const progress = progressResult.data;
  const lessons = lessonsResult.data ?? [];
  const simulations = simulationsResult.data ?? [];
  const achievements = achievementsResult.data ?? [];
  const displayName = profile?.display_name || profile?.username || user.email?.split("@")[0] || "Learner";
  const firstName = displayName.trim().split(/\\s+/)[0];
  const xp = progress?.total_xp ?? 0;
  const level = progress?.current_level ?? 1;
  const dataError = [profileResult, progressResult, lessonsResult, simulationsResult, achievementsResult].some((result) => result.error);

  return (
    <main className="ct-dashboard-app ct-overview-v2">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div className="ct-overview-breadcrumb"><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Command Centre</strong></div>
        </header>
        <div className="ct-dashboard-content ct-overview-content">
          <section className="ct-overview-hero">
            <div className="ct-overview-hero-grid">
              <div className="ct-overview-intro">
                <span className="ct-overview-eyebrow"><span /> CYBAKONG COMMAND CENTRE</span>
                <h1>Good to have you back,<br /><span>{firstName}</span></h1>
                <p>Your cybersecurity workspace. Monitor your development, strengthen your security posture and continue building practical skills for a safer digital life.</p>
                <div className="ct-overview-actions">
                  <Link href="/cybakong/academy" className="ct-overview-primary"><BookOpen size={17} /> Continue learning <span aria-hidden="true">→</span></Link>
                  <Link href="/pi/dashboard/simulations" className="ct-overview-secondary">Explore simulations</Link>
                </div>
              </div>
              <aside className="ct-overview-identity" aria-label="Email account">
                <div className="ct-overview-identity-head"><span className="ct-overview-identity-icon"><ShieldCheck size={25} /></span><span className="ct-overview-status"><i /> ACCOUNT VERIFIED</span></div>
                <span className="ct-overview-label">EMAIL ACCOUNT</span><strong>{displayName}</strong>
                <span className="ct-overview-identity-foot">{user.email}</span>
                <Link href="/cybakong/premium">Explore Premium <span aria-hidden="true">↗</span></Link>
              </aside>
            </div>
            <div className="ct-overview-hero-meta">
              <span><ShieldCheck size={14} /> Practical cybersecurity development</span><span><Activity size={14} /> Personal progress tracking</span><span><FlaskConical size={14} /> Applied security practice</span>
            </div>
          </section>

          {dataError && <p className="ct-assessment-alert" role="status">Some learning information could not be loaded. Your account remains accessible; refresh to try again.</p>}

          <section className="ct-overview-performance" aria-labelledby="public-overview-performance">
            <div className="ct-overview-section-head"><div><span className="ct-overview-eyebrow">YOUR DEVELOPMENT</span><h2 id="public-overview-performance">Performance at a glance</h2><p>A summary of your recorded learning and practical activity.</p></div></div>
            <div className="ct-overview-metrics">
              <article className="ct-overview-xp-card"><div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><Zap size={19} /></span><span className="ct-overview-metric-tag">EXPERIENCE</span></div><span className="ct-overview-metric-label">Total experience points</span><strong>{xp.toLocaleString()} <small>XP</small></strong><div className="ct-overview-level-line"><span>Current level</span><b>{level}</b></div></article>
              <article className="ct-overview-metric-card tone-teal"><div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><GraduationCap size={19}/></span></div><span className="ct-overview-metric-label">Lessons completed</span><strong>{(progress?.lessons_completed ?? 0).toLocaleString()}</strong><span className="ct-overview-metric-detail">{progress?.lessons_started ?? 0} started</span></article>
              <article className="ct-overview-metric-card tone-blue"><div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><FlaskConical size={19}/></span></div><span className="ct-overview-metric-label">Simulations completed</span><strong>{(progress?.simulations_completed ?? 0).toLocaleString()}</strong><span className="ct-overview-metric-detail">{progress?.simulations_started ?? 0} attempts started</span></article>
            </div>
          </section>

          <section className="ct-overview-workspace" aria-labelledby="public-overview-workspace">
            <div className="ct-overview-section-head"><div><span className="ct-overview-eyebrow">PLATFORM WORKSPACE</span><h2 id="public-overview-workspace">Your security capabilities</h2><p>Access the core environments available in the public CybaKong workspace.</p></div></div>
            <div className="ct-overview-modules">
              <Link href="/pi/dashboard/security" className="ct-overview-module module-clinic"><span className="ct-overview-module-index">01</span><span className="ct-overview-module-icon"><ShieldCheck size={23}/></span><span className="ct-overview-module-kicker">ASSESS & STRENGTHEN</span><strong>Security Clinic</strong><span className="ct-overview-module-description">Assess your personal security posture and work through practical improvement priorities.</span><span className="ct-overview-module-link">Open Security Clinic <b>→</b></span></Link>
              <Link href="/cybakong/academy" className="ct-overview-module module-academy"><span className="ct-overview-module-index">02</span><span className="ct-overview-module-icon"><GraduationCap size={23}/></span><span className="ct-overview-module-kicker">LEARN & DEVELOP</span><strong>Learning Academy</strong><span className="ct-overview-module-description">Build structured knowledge across account protection, digital safety, fraud prevention and crypto security.</span><span className="ct-overview-module-link">Enter Learning Academy <b>→</b></span></Link>
              <Link href="/pi/dashboard/simulations" className="ct-overview-module module-simulation"><span className="ct-overview-module-index">03</span><span className="ct-overview-module-icon"><FlaskConical size={23}/></span><span className="ct-overview-module-kicker">INVESTIGATE & RESPOND</span><strong>Simulation Lab</strong><span className="ct-overview-module-description">Work through realistic threat scenarios and practise sound security decisions.</span><span className="ct-overview-module-link">Enter Simulation Lab <b>→</b></span></Link>
              <Link href="/cybakong/assessment" className="ct-overview-module module-adventure"><span className="ct-overview-module-index">04</span><span className="ct-overview-module-icon"><Award size={23}/></span><span className="ct-overview-module-kicker">MEASURE & IMPROVE</span><strong>Learning Assessment</strong><span className="ct-overview-module-description">Test your cybersecurity knowledge and decision-making across the curriculum.</span><span className="ct-overview-module-link">Start assessment <b>→</b></span></Link>
            </div>
          </section>

          <section className="ct-overview-lower-grid">
            <div className="ct-overview-panel"><div className="ct-overview-panel-head"><div><span className="ct-overview-eyebrow">RECENT ACTIVITY</span><h2>Continue where you left off</h2></div></div>
              {lessons.length || simulations.length ? <div className="ct-overview-achievement-list">
                {lessons.slice(0,3).map((lesson)=><article className="ct-overview-achievement" key={lesson.lesson_id}><span className="ct-overview-achievement-icon"><BookOpen size={19}/></span><span className="ct-overview-achievement-copy"><strong>{lesson.lesson_id.replace(/[-_]/g," ")}</strong><span>{lesson.module_slug.replace(/[-_]/g," ")}</span><small>{lesson.status.replace("_"," ")}</small></span></article>)}
                {simulations.slice(0,2).map((item)=><article className="ct-overview-achievement" key={item.id}><span className="ct-overview-achievement-icon"><FlaskConical size={19}/></span><span className="ct-overview-achievement-copy"><strong>{item.scenario_id.replace(/[-_]/g," ")}</strong><span>{item.scenario_category.replace(/[-_]/g," ")}</span><small>{item.status}</small></span></article>)}
              </div> : <div className="ct-overview-empty"><span className="ct-overview-empty-icon"><Activity size={22}/></span><strong>Your learning activity will appear here</strong><p>Start a lesson or simulation to begin building your activity history.</p></div>}
            </div>
            <div className="ct-overview-panel"><div className="ct-overview-panel-head"><div><span className="ct-overview-eyebrow">RECOGNITION</span><h2>Recent achievements</h2></div></div>
              {achievements.length ? <div className="ct-overview-achievement-list">{achievements.map((item)=>{const details=Array.isArray(item.cybakong_public_achievement_catalog)?item.cybakong_public_achievement_catalog[0]:item.cybakong_public_achievement_catalog;return <article className="ct-overview-achievement" key={item.achievement_key}><span className="ct-overview-achievement-icon"><Award size={19}/></span><span className="ct-overview-achievement-copy"><strong>{details?.title||item.achievement_key}</strong><span>{details?.description||"Achievement unlocked"}</span><small>{details?.xp_reward??0} XP earned</small></span></article>;})}</div>:<div className="ct-overview-empty"><span className="ct-overview-empty-icon"><Award size={22}/></span><strong>Your milestones will appear here</strong><p>Complete lessons and challenges to earn achievements.</p></div>}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
