import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import {
  Activity, Award, BookOpen, Flame, FlaskConical, GraduationCap,
  ShieldCheck, Sparkles, Trophy, Zap,
} from "lucide-react";

export const dynamic = "force-dynamic";

function StatCard({
  label, value, detail, icon: Icon,
}: {
  label: string; value: number; detail: string; icon: typeof Zap;
}) {
  return (
    <article className="cybakong-stat">
      <span className="cybakong-stat-icon"><Icon size={20} /></span>
      <span className="cybakong-stat-label">{label}</span>
      <strong>{value.toLocaleString()}</strong>
      <small>{detail}</small>
    </article>
  );
}

export default async function CybaKongPublicDashboard() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) redirect("/login?next=%2Fcybakong%2Fdashboard");

  const [profileResult, progressResult, lessonsResult, simulationsResult, achievementsResult, activityResult, clinicResult] =
    await Promise.all([
      supabase.from("user_profiles").select("username,display_name,avatar_url").eq("id", user.id).maybeSingle(),
      supabase.from("cybakong_public_progress").select("*").eq("user_id", user.id).maybeSingle(),
      supabase.from("cybakong_public_lesson_progress").select("lesson_id,module_slug,status,updated_at").eq("user_id", user.id).order("updated_at", { ascending: false }).limit(5),
      supabase.from("cybakong_public_simulation_attempts").select("id,scenario_id,scenario_category,status,score,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
      supabase.from("cybakong_public_achievements").select("achievement_key,earned_at,cybakong_public_achievement_catalog(title,description,category,icon_key,xp_reward)").eq("user_id", user.id).order("earned_at", { ascending: false }).limit(4),
      supabase.from("cybakong_public_xp_events").select("id,source_type,source_id,xp_delta,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
      supabase.from("cybakong_public_clinic_assessments").select("id,domain_title,overall_score,risk_level,completed_at", { count: "exact" }).eq("user_id", user.id).order("completed_at", { ascending: false }).limit(3),
    ]);

  const dataError = [profileResult, progressResult, lessonsResult, simulationsResult, achievementsResult, activityResult, clinicResult]
    .some((result) => result.error);
  const profile = profileResult.data;
  const progress = progressResult.data;
  const lessons = lessonsResult.data ?? [];
  const simulations = simulationsResult.data ?? [];
  const achievements = achievementsResult.data ?? [];
  const activity = activityResult.data ?? [];
  const clinicAssessments = clinicResult.data ?? [];
  const clinicAssessmentCount = clinicResult.count ?? 0;
  const displayName = profile?.display_name || profile?.username || user.email?.split("@")[0] || "Learner";
  const firstName = displayName.trim().split(/\s+/)[0];
  const xp = progress?.total_xp ?? 0;
  const level = progress?.current_level ?? 1;

  return (
    <main className="cybakong-public-dashboard">
      <style>{`
        .cybakong-public-dashboard{max-width:1180px;margin:0 auto;padding:42px 24px 80px;color:#17212b}
        .cybakong-dashboard-top{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:28px}
        .cybakong-brand{display:flex;align-items:center;gap:12px;color:#0b3d5c;font-weight:900;font-size:1.12rem}
        .cybakong-brand-mark{width:42px;height:42px;border-radius:14px;display:grid;place-items:center;background:#0b3d5c;color:#fff}
        .cybakong-account{font-size:.85rem;color:#64727d;overflow-wrap:anywhere}
        .cybakong-welcome{padding:34px;border-radius:26px;background:linear-gradient(125deg,#0b3d5c,#12618d);color:#fff;position:relative;overflow:hidden}
        .cybakong-welcome:after{content:"";position:absolute;width:260px;height:260px;border:1px solid rgba(255,255,255,.14);border-radius:50%;right:-70px;top:-110px;box-shadow:0 0 0 32px rgba(255,255,255,.035),0 0 0 64px rgba(255,255,255,.025)}
        .cybakong-eyebrow{font-size:.7rem;letter-spacing:.16em;font-weight:900;text-transform:uppercase;color:#f4c64e}
        .cybakong-welcome h1{font-size:clamp(2rem,5vw,3.4rem);letter-spacing:-.055em;line-height:1.06;margin:12px 0}
        .cybakong-welcome p{max-width:650px;color:#e3edf3;margin:0}
        .cybakong-quick-links{display:flex;gap:10px;flex-wrap:wrap;margin-top:24px}
        .cybakong-quick-links a{display:inline-flex;align-items:center;gap:8px;padding:11px 16px;border-radius:12px;background:#f4b400;color:#17212b;font-size:.84rem;font-weight:850}
        .cybakong-quick-links a.secondary{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.24)}
        .cybakong-stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin:20px 0 32px}
        .cybakong-stat{display:flex;flex-direction:column;gap:5px;padding:20px;border:1px solid #d9e2e8;border-radius:18px;background:#fff;min-width:0}
        .cybakong-stat-icon{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:#eef5f8;color:#12618d}
        .cybakong-stat-label{font-size:.76rem;color:#64727d;font-weight:750}
        .cybakong-stat strong{font-size:1.8rem;line-height:1.2;letter-spacing:-.04em}
        .cybakong-stat small{font-size:.72rem;color:#64727d}
        .cybakong-dashboard-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:18px}
        .cybakong-panel{padding:23px;border:1px solid #d9e2e8;border-radius:20px;background:#fff;min-width:0}
        .cybakong-panel h2{font-size:1.08rem;margin:0 0 15px;display:flex;align-items:center;gap:9px}
        .cybakong-empty{padding:18px;border-radius:13px;background:#f5f7fa;color:#64727d;font-size:.85rem}
        .cybakong-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #edf1f3}
        .cybakong-row:last-child{border-bottom:0}
        .cybakong-row strong{display:block;font-size:.85rem;overflow-wrap:anywhere}
        .cybakong-row small{display:block;color:#64727d;font-size:.72rem}
        .cybakong-pill{font-size:.68rem;font-weight:850;border-radius:999px;padding:5px 9px;background:#edf5f8;color:#12618d;white-space:nowrap}
        .cybakong-error{margin:16px 0;padding:13px 16px;border-radius:12px;background:#fff5e5;color:#805300;font-size:.84rem}
        .cybakong-level{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:17px;padding-top:16px;border-top:1px solid rgba(255,255,255,.2);font-size:.83rem}
        @media(max-width:850px){.cybakong-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.cybakong-dashboard-grid{grid-template-columns:1fr}}
        @media(max-width:520px){.cybakong-public-dashboard{padding:25px 15px 55px}.cybakong-welcome{padding:25px 20px}.cybakong-stat{padding:15px}.cybakong-stat strong{font-size:1.55rem}.cybakong-account{max-width:135px;text-align:right}}
      `}</style>

      <header className="cybakong-dashboard-top">
        <Link href="/cybakong" className="cybakong-brand">
          <span className="cybakong-brand-mark"><ShieldCheck size={23} /></span>
          <span>CybaKong</span>
        </Link>
        <span className="cybakong-account">{user.email}</span>
      </header>

      <section className="cybakong-welcome">
        <div className="cybakong-eyebrow">Your learning workspace</div>
        <h1>Welcome back, {firstName}.</h1>
        <p>Build practical cybersecurity skills, test your decisions in realistic scenarios and track your progress as you learn.</p>
        <div className="cybakong-quick-links">
          <Link href="/cybakong/academy"><BookOpen size={17} /> Continue learning</Link>
          <Link href="/cybakong/simulations" className="secondary"><FlaskConical size={17} /> Explore simulations</Link>
          <Link href="/cybakong/security-clinic" className="secondary"><ShieldCheck size={17} /> Security Clinic</Link>
        </div>
        <div className="cybakong-level">
          <span><Zap size={16} /> Level {level}</span>
          <strong>{xp.toLocaleString()} XP earned</strong>
        </div>
      </section>

      {dataError && <p className="cybakong-error">Some dashboard information could not be loaded. Refresh the page to try again.</p>}

      <section className="cybakong-stats" aria-label="Your learning statistics">
        <StatCard label="Total XP" value={xp} detail="Experience points earned" icon={Zap} />
        <StatCard label="Lessons completed" value={progress?.lessons_completed ?? 0} detail={`${progress?.lessons_started ?? 0} lessons started`} icon={GraduationCap} />
        <StatCard label="Simulations completed" value={progress?.simulations_completed ?? 0} detail={`${progress?.simulations_started ?? 0} attempts started`} icon={FlaskConical} />
        <StatCard label="Current streak" value={progress?.current_streak ?? 0} detail={`Longest: ${progress?.longest_streak ?? 0} days`} icon={Flame} />
        <StatCard label="Clinic assessments" value={clinicAssessmentCount} detail="Security checks completed" icon={ShieldCheck} />
      </section>

      <section className="cybakong-dashboard-grid">
        <article className="cybakong-panel">
          <h2><Activity size={19} /> Recent learning activity</h2>
          {lessons.length === 0 && simulations.length === 0 && activity.length === 0 && clinicAssessments.length === 0
            ? <div className="cybakong-empty">Your learning activity will appear here when you complete lessons and simulations.</div>
            : <>
                {lessons.slice(0, 3).map((lesson) => <div className="cybakong-row" key={lesson.lesson_id}>
                  <span><strong>{lesson.lesson_id.replace(/[-_]/g, " ")}</strong><small>{lesson.module_slug.replace(/[-_]/g, " ")}</small></span>
                  <span className="cybakong-pill">{lesson.status.replace("_", " ")}</span>
                </div>)}
                {simulations.slice(0, 2).map((attempt) => <div className="cybakong-row" key={attempt.id}>
                  <span><strong>{attempt.scenario_id.replace(/[-_]/g, " ")}</strong><small>{attempt.scenario_category.replace(/[-_]/g, " ")}</small></span>
                  <span className="cybakong-pill">{attempt.status}</span>
                </div>)}
                {clinicAssessments.slice(0, 2).map((assessment) => <div className="cybakong-row" key={assessment.id}>
                  <span><strong>{assessment.domain_title}</strong><small>Security Clinic · {assessment.risk_level} risk</small></span>
                  <span className="cybakong-pill">{assessment.overall_score}/100</span>
                </div>)}
                {activity.slice(0, 2).map((event) => <div className="cybakong-row" key={event.id}>
                  <span><strong>{event.source_type.replace("_", " ")} reward</strong><small>{event.source_id}</small></span>
                  <span className="cybakong-pill">{event.xp_delta > 0 ? "+" : ""}{event.xp_delta} XP</span>
                </div>)}
              </>}
        </article>

        <article className="cybakong-panel">
          <h2><Award size={19} /> Achievements</h2>
          {achievements.length === 0
            ? <div className="cybakong-empty">Your achievements will appear here as you complete learning milestones and challenges.</div>
            : achievements.map((item) => {
                const details = Array.isArray(item.cybakong_public_achievement_catalog)
                  ? item.cybakong_public_achievement_catalog[0]
                  : item.cybakong_public_achievement_catalog;
                return <div className="cybakong-row" key={item.achievement_key}>
                  <span><strong>{details?.title || item.achievement_key}</strong><small>{details?.description || "Achievement unlocked"}</small></span>
                  <span className="cybakong-pill">{details?.xp_reward ?? 0} XP</span>
                </div>;
              })}
        </article>
      </section>
    </main>
  );
}
