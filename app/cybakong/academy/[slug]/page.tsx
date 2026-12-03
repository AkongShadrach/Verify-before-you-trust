import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { getBillingAdminClient } from "@/lib/cybakong-public-payments";
import { hasPublicCybaKongPremium } from "@/lib/cybakong-public-entitlements";
import { getAcademyModule, getAcademyLessonContent } from "@/lib/academy";
import { ArrowLeft, CheckCircle2, LockKeyhole } from "lucide-react";\nimport PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";

export const dynamic = "force-dynamic";

export default async function PublicAcademyModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const module = getAcademyModule(slug);
  if (!module) notFound();

  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect(`/login?next=${encodeURIComponent(`/cybakong/academy/${slug}`)}`);

  const isPremium = await hasPublicCybaKongPremium(getBillingAdminClient(), user.id);
  const { data: rows, error: progressError } = await supabase.from("cybakong_public_lesson_progress")
    .select("lesson_id,status,module_slug").eq("user_id", user.id);
  const progress = rows ?? [];
  const moduleRows = progress.filter((row) => [module.slug, ...module.legacySlugs].includes(row.module_slug));
  const otherModules = new Set(progress.filter((row) => row.module_slug !== module.slug && !module.legacySlugs.includes(row.module_slug)).map((row) => row.module_slug));
  const hasAccess = isPremium || moduleRows.length > 0 || otherModules.size === 0;
  const completedCount = module.lessons.filter((lesson) => moduleRows.some((row) => row.lesson_id === lesson.id && row.status === "completed")).length;

  return (
    <main className="cybakong-academy-page">\n      <PublicPremiumGate open={!hasAccess} onClose={() => {}} returnTo={`/cybakong/academy/${module.slug}`} message="Your free Academy module has been used. Upgrade to unlock this learning path and the rest of the Academy."/>
      <Link href="/cybakong/academy" className="cybakong-academy-back"><ArrowLeft size={16}/> All learning paths</Link>
      <header className="cybakong-academy-heading">
        <div className="eyebrow">MODULE {module.number} · CYBAKONG ACADEMY</div>
        <h1>{module.title}</h1>
        <p>{module.description}</p>
      </header>
      <section className="cybakong-academy-progress">
        <span><strong>{completedCount}</strong> / 6 lessons completed</span>
        <span><strong>{Math.round(completedCount / 6 * 100)}%</strong> module progress</span>
      </section>
      {progressError && <p role="status" className="cybakong-academy-premium">Your saved progress could not be loaded. Refresh to try again.</p>}
      {!hasAccess && <aside className="cybakong-academy-premium">
        <strong><LockKeyhole size={16} style={{display:"inline",verticalAlign:"middle"}}/> Free access includes one complete Academy module.</strong>
        <p>Your saved progress is safe. Upgrade to CybaKong Premium to unlock this module and the rest of the Academy.</p>
        <Link href="/cybakong/premium" className="cybakong-academy-back">Explore Premium →</Link>
      </aside>}
      <div className="cybakong-academy-lesson-list">
        {module.lessons.map((lesson) => {
          const saved = moduleRows.find((row) => row.lesson_id === lesson.id);
          const available = Boolean(lesson.title && getAcademyLessonContent(lesson.id));
          const locked = !hasAccess || !available;
          return <div className="cybakong-academy-lesson" key={lesson.id}>
            <div>
              <strong>{String(lesson.sequence).padStart(2,"0")}. {lesson.title || "Lesson content in preparation"}</strong>
              <small>{lesson.id} · {available ? "Lesson content available" : "Content being prepared"}</small>
            </div>
            <span className="status">{saved?.status === "completed" ? "Completed" : saved ? "In progress" : locked ? "Locked" : "Start lesson"}</span>
            {available && hasAccess && <Link href={`/cybakong/academy/${module.slug}/lessons/${lesson.id}`} aria-label={`Open ${lesson.title}`} className="cybakong-academy-back">Open →</Link>}
          </div>;
        })}
      </div>
    </main>
  );
}
