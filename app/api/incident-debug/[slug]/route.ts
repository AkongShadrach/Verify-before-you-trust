import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  if (!supabase) {
    return NextResponse.json({
      ok: false,
      stage: "supabase-client",
      message: "Supabase client is null. Check runtime environment variables.",
    });
  }

  const { data, error } = await supabase
    .from("incidents")
    .select("id, slug, title, published")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    return NextResponse.json({
      ok: false,
      stage: "supabase-query",
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
  }

  if (!data) {
    return NextResponse.json({
      ok: false,
      stage: "incident-lookup",
      message: "Supabase responded successfully, but no published incident matched this slug.",
      slug,
    });
  }

  return NextResponse.json({
    ok: true,
    stage: "incident-lookup",
    incident: data,
  });
}
