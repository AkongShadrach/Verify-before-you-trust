import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import PublicSecurityClinic from "./PublicSecurityClinic";

export const dynamic = "force-dynamic";

export default async function SecurityClinicPage() {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login?next=%2Fcybakong%2Fsecurity-clinic");
  return <PublicSecurityClinic />;
}
