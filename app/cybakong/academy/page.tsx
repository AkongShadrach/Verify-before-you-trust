import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { ACADEMY_CURRICULUM_SUMMARY, ACADEMY_MODULES, ACADEMY_PATHS } from "@/lib/academy";
import { ArrowLeft, BookOpen, CheckCircle2, GraduationCap } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function PublicAcademyPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login?next=%2Fcybakong%2Facademy");

  const [{ data: progress }, { data: learner }] = await Promise.all([
    supabase.from("cybakong_public_lesson_progress").select("lesson_id,module_slug,status").eq("user_id", user.id),
    supabase.from("cybakong_public_progress").select("total_xp,current_level,lessons_completed,lessons_started").eq("user_id", user.id).maybeSingle(),
  ]);
  const rows = progress ?? [];
  const completed = rows.filter((row) => row.status === "completed").length;
  const started = rows.length;
  const completedModules = ACADEMY_MODULES.filter((module) =>
    module.lessons.every((lesson) => rows.some((row) => row.lesson_id === lesson.id && row.status === "completed"))
  ).length;

  return (
    <main className="cybakong-academy-page">
      <Link href="/cybakong/dashboard" className="cybakong-academy-back"><ArrowLeft size={16}/> Back to dashboard</Link>
      <header className="cybakong-academy-heading">
        <div className="eyebrow"><GraduationCap size={15} style={{display:"inline",verticalAlign:"middle"}}/> CYBAKONG LEARNING ACADEMY</div>
        <h1>Build knowledge. Strengthen your security.</h1>
        <p>Follow structured learning paths, complete practical lessons and develop safer digital habits. Your progress is saved to your public CybaKong account.</p>
      </header>
      <section className="cybakong-academy-progress">
        <span><strong>{completed}</strong> / {ACADEMY_CURRICULUM_SUMMARY.lessons} lessons completed</span>
        <span><strong>{started}</strong> lessons started</span>
        <span><strong>{completedModules}</strong> modules completed</span>
        <span><strong>{learner?.total_xp ?? 0}</strong> XP · Level {learner?.current_level ?? 1}</span>
      </section>
      {ACADEMY_PATHS.map((path) => {
        const modules = ACADEMY_MODULES.filter((module) => module.pathId === path.id);
        return <section className="cybakong-academy-path" key={path.id}>
          <h2>{path.code} · {path.title}</h2>
          <p>{path.description}</p>
          <div className="cybakong-academy-modules">
            {modules.map((module) => {
              const moduleRows = rows.filter((row) => [module.slug, ...module.legacySlugs].includes(row.module_slug));
              const done = module.lessons.filter((lesson) => moduleRows.some((row) => row.lesson_id === lesson.id && row.status === "completed")).length;
              return <Link href={`/cybakong/academy/${module.slug}`} className="cybakong-academy-module" key={module.id}>
                <small>MODULE {module.number} · {module.lessons.length} LESSONS</small>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <div className="cybakong-academy-module-foot">
                  <span>{done === 6 ? <><CheckCircle2 size={13} style={{display:"inline",verticalAlign:"middle"}}/> Completed</> : `${done} of 6 lessons completed`}</span>
                  <span><BookOpen size={13} style={{display:"inline",verticalAlign:"middle"}}/> Open module →</span>
                </div>
              </Link>;
            })}
          </div>
        </section>;
      })}
    </main>
  );
}
