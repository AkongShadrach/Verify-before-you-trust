import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const auth = await createSupabaseServerClient();
    const { data: { user }, error } = await auth.auth.getUser();
    if (error || !user) return NextResponse.json({ access: false, error: "Sign in with your public CybaKong email and password to continue." }, { status: 401 });
    const { data: isRootAdmin, error: permissionError } = await auth.rpc("is_cybakong_root_admin" as never);
    if (permissionError) {
      console.error("[CybaKong Root Admin Access] Permission check failed:", permissionError.message);
      return NextResponse.json({ access: false, error: "Root Admin permission could not be verified." }, { status: 503 });
    }
    if (isRootAdmin !== true) return NextResponse.json({ access: false, error: "This public CybaKong account is not authorised for Root Admin access." }, { status: 403 });
    if (new URL(request.url).searchParams.get("access") === "1") {
      return NextResponse.json({ access: true }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
    }
    return NextResponse.json({ access: true, message: "Public Root Admin identity verified." }, { headers: { "Cache-Control": "private, no-store, max-age=0" } });
  } catch (error) {
    console.error("[CybaKong Root Admin Access] Failed:", error);
    return NextResponse.json({ access: false, error: "Root Admin access could not be verified." }, { status: 503 });
  }
}
