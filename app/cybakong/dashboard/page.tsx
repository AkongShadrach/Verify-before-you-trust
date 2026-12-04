import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createClient } from "@supabase/supabase-js";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongPageShell } from "@/components/pi/CybaKongPageShell";
import { Activity, Award, BookOpen, FlaskConical, GraduationCap, ShieldCheck, Zap } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CybaKongPublicDashboard() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login?next=%2Fcybakong%2Fdashboard");

  const databaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SECRET_KEY;
  if (!databaseUrl || !serviceKey) throw new Error("CybaKong progress storage is not configured.");
  // These learner tables are intentionally server-read: the public dashboard
  // scopes every service-role query to the authenticated user's own ID.
  const admin = createClient(databaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
  });
  const piUid = "public:" + user.id;
  const [profileResult, progressResult, legacyProgressResult, lessonsResult, simulationsResult, legacySimulationsResult, achievementsResult] = await Promise.all([
    admin.from("profiles").select("username,display_name,avatar_url").eq("id", user.id).maybeSingle(),
    admin.from("cybakong_public_progress").select("total_xp,current_level,lessons_started,lessons_completed,simulations_started,simulations_completed").eq("user_id", user.id).maybeSingle(),
    admin.from("cybertrust_pi_progress").select("total_xp,current_level").eq("pi_uid", piUid).maybeSingle(),
    admin.from("cybakong_public_lesson_progress").select("lesson_id,module_slug,status,updated_at").eq("user_id", user.id).order("updated_at", { ascending: false }),
    admin.from("cybakong_public_simulation_attempts").select("id,scenario_id,scenario_category,status,score,created_at,started_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(100),
    admin.from("cybertrust_pi_simulation_attempts").select("id,scenario_id,scenario_category,status,score,started_at,completed_at").eq("pi_uid", piUid).order("started_at", { ascending: false }).limit(100),
    admin.from("cybakong_public_achievements").select("achievement_key,earned_at,cybakong_public_achievement_catalog(title,description,category,icon_key,xp_reward)").eq("user_id", user.id).order("earned_at", { ascending: false }).limit(4),
  ]);

  const profile = profileResult.data;
  const publicProgress = progressResult.data;
  const legacyProgress = legacyProgressResult.data;
  const lessons = lessonsResult.data ?? [];
  const lessonStartedCount = lessons.length;
  const lessonCompletedCount = lessons.filter((item) => item.status === "completed").length;
  const simulationRows = [
    ...(simulationsResult.data ?? []).map((item) => ({ ...item, activity_at: item.created_at || item.started_at })),
    ...(legacySimulationsResult.data ?? []).map((item) => ({ ...item, created_at: item.started_at, activity_at: item.started_at })),
  ].filter((item) => item.scenario_category !== "cybertrust_adventure");
  const uniqueScenarios = new Map<string, (typeof simulationRows)[number]>();
  for (const item of simulationRows) {
    const previous = uniqueScenarios.get(item.scenario_id);
    if (!previous || new Date(item.activity_at || 0).getTime() > new Date(previous.activity_at || 0).getTime()) {
      uniqueScenarios.set(item.scenario_id, item);
    }
  }
  const simulations = [...uniqueScenarios.values()].sort((a, b) =>
    new Date(b.activity_at || 0).getTime() - new Date(a.activity_at || 0).getTime()
  ).slice(0, 5);
  const simulationsStartedCount = uniqueScenarios.size;
  const simulationsCompletedCount = new Set(simulationRows.filter((item) => item.status === "completed").map((item) => item.scenario_id)).size;
  const achievements = achievementsResult.data ?? [];
  const displayName = profile?.display_name || profile?.username || user.email?.split("@")[0] || "Learner";
  const firstName = displayName.trim().split(/\\s+/)[0];
  const xp = (publicProgress?.total_xp ?? 0) + (legacyProgress?.total_xp ?? 0);
  const level = Math.max(publicProgress?.current_level ?? 1, legacyProgress?.current_level ?? 1);
  const dataError = [profileResult, progressResult, legacyProgressResult, lessonsResult, simulationsResult, legacySimulationsResult, achievementsResult].some((result) => result.error);

  // Keep the dashboard's friendly in-page warning, but expose the precise
  // failing query in server logs so schema/permission errors can be diagnosed.
  const dashboardQueries = [
    ["profiles", profileResult.error],
    ["public progress", progressResult.error],
    ["legacy progress", legacyProgressResult.error],
    ["lesson progress", lessonsResult.error],
    ["public simulation attempts", simulationsResult.error],
    ["legacy simulation attempts", legacySimulationsResult.error],
    ["achievements", achievementsResult.error],
  ] as const;
  for (const [queryName, queryError] of dashboardQueries) {
    if (queryError) {
      console.error(`[CybaKong dashboard] ${queryName} query failed:`, queryError.message);
    }
  }

  return (
    <main className="ct-dashboard-app ct-overview-v2">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div className="ct-overview-breadcrumb"><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Command Centre</strong></div>
        </header>
        <CybaKongPageShell>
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

          {dataError && <p className="ct-dashboard-data-warning" role="status">Some learning information could not be loaded. Your account remains accessible; refresh to try again.</p>}

          <section className="ct-overview-performance" aria-labelledby="public-overview-performance">
            <div className="ct-overview-section-head"><div><span className="ct-overview-eyebrow">YOUR DEVELOPMENT</span><h2 id="public-overview-performance">Performance at a glance</h2><p>A summary of your recorded learning and practical activity.</p></div></div>
            <div className="ct-overview-metrics">
              <article className="ct-overview-xp-card"><div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><Zap size={19} /></span><span className="ct-overview-metric-tag">EXPERIENCE</span></div><span className="ct-overview-metric-label">Total experience points</span><strong>{xp.toLocaleString()} <small>XP</small></strong><div className="ct-overview-level-line"><span>Current level</span><b>{level}</b></div></article>
              <article className="ct-overview-metric-card tone-teal"><div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><GraduationCap size={19}/></span></div><span className="ct-overview-metric-label">Lessons completed</span><strong>{lessonCompletedCount.toLocaleString()}</strong><span className="ct-overview-metric-detail">{lessonStartedCount} started</span></article>
              <article className="ct-overview-metric-card tone-blue"><div className="ct-overview-metric-top"><span className="ct-overview-metric-icon"><FlaskConical size={19}/></span></div><span className="ct-overview-metric-label">Simulations completed</span><strong>{simulationsCompletedCount.toLocaleString()}</strong><span className="ct-overview-metric-detail">{simulationsStartedCount} attempts started</span></article>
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
        </CybaKongPageShell>
      </section>
    </main>
  );
}
