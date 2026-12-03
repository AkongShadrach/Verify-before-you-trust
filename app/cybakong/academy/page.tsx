import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import CyberTrustAcademyPage from "./AcademyClient";

export const dynamic = "force-dynamic";

export default async function PublicAcademyPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login?next=%2Fcybakong%2Facademy");

  const { data: learner } = await supabase.from("cybakong_public_progress")
    .select("total_xp,current_level,lessons_completed,lessons_started")
    .eq("user_id", user.id).maybeSingle();

  return <CyberTrustAcademyPage initialProgress={{
    lessons_started: learner?.lessons_started ?? 0,
    lessons_completed: learner?.lessons_completed ?? 0,
    total_xp: learner?.total_xp ?? 0,
    current_level: learner?.current_level ?? 1,
  }} />;
}
