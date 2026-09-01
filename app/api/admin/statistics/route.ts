import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    const { data, error } = await supabase.rpc("get_admin_statistics");

    if (error) {
      if (
        error.message?.toLowerCase().includes("admin access required") ||
        error.code === "42501"
      ) {
        return NextResponse.json(
          { error: "Administrator access required." },
          { status: 403 }
        );
      }

      console.error("Admin statistics error:", error);

      return NextResponse.json(
        { error: "Unable to load statistics." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      statistics: data,
    });
  } catch (error) {
    console.error("Admin statistics route error:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}