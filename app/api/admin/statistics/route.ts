import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function GET() {
  try {
    const projectId = process.env.VERCEL_ANALYTICS_PROJECT_ID;
    const teamId = process.env.VERCEL_ANALYTICS_TEAM_ID;
    const token = process.env.VERCEL_ANALYTICS_TOKEN;

    if (!projectId || !teamId || !token) {
      return NextResponse.json(
        { error: "Analytics configuration is incomplete." },
        { status: 500 }
      );
    }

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

    const [{ count: registeredMembers }, analyticsResponse] = await Promise.all([
      supabase
        .from("profiles")
        .select("id", { count: "exact", head: true }),
      fetch(
        `https://api.vercel.com/v1/query/web-analytics/visits/count?projectId=${encodeURIComponent(projectId)}&teamId=${encodeURIComponent(teamId)}`,
        {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        }
      ),
    ]);

    if (!analyticsResponse.ok) {
      const errorText = await analyticsResponse.text();
      console.error("Vercel Analytics error:", analyticsResponse.status, errorText);
      return NextResponse.json(
        { error: "Unable to load visitor analytics." },
        { status: 502 }
      );
    }

    const analyticsData = await analyticsResponse.json();

    return NextResponse.json(
      {
        success: true,
        statistics: {
          ...(data ?? {}),
          traffic: {
            visitors: analyticsData?.data?.visitors ?? 0,
            pageviews: analyticsData?.data?.pageviews ?? 0,
            registered_members: registeredMembers ?? 0,
          },
        },
      },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      }
    );
  } catch (error) {
    console.error("Admin statistics route error:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
