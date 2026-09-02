import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export async function GET() {
  try {
    const projectId = process.env.VERCEL_ANALYTICS_PROJECT_ID;
    const teamId = process.env.VERCEL_ANALYTICS_TEAM_ID;
    const token = process.env.VERCEL_ANALYTICS_TOKEN;

    if (!projectId || !teamId || !token) {
      console.error("Missing Vercel Analytics environment variables.");

      return NextResponse.json(
        { error: "Analytics configuration is incomplete." },
        { status: 500 }
      );
    }

    /*
     * ---------------------------------------------------------
     * 1. Get platform statistics from Supabase
     * ---------------------------------------------------------
     */

    const supabase = await createSupabaseServerClient();

    const { data: platformStats, error: platformError } =
      await supabase.rpc("get_public_statistics");

    if (platformError) {
      console.error("Public statistics error:", platformError);

      return NextResponse.json(
        { error: "Unable to load platform statistics." },
        { status: 500 }
      );
    }

    /*
     * ---------------------------------------------------------
     * 2. Get real visitor/page-view statistics from Vercel
     * ---------------------------------------------------------
     */

    const analyticsUrl = new URL(
      "https://api.vercel.com/v1/query/web-analytics/visits/count"
    );

    analyticsUrl.searchParams.set("projectId", projectId);
    analyticsUrl.searchParams.set("teamId", teamId);

    const analyticsResponse = await fetch(analyticsUrl.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!analyticsResponse.ok) {
      const errorText = await analyticsResponse.text();

      console.error(
        "Vercel Analytics error:",
        analyticsResponse.status,
        errorText
      );

      return NextResponse.json(
        { error: "Unable to load visitor analytics." },
        { status: 502 }
      );
    }

    const analyticsData = await analyticsResponse.json();

    /*
     * ---------------------------------------------------------
     * 3. Return a clean public response
     * ---------------------------------------------------------
     */

    return NextResponse.json(
      {
        success: true,

        visitors: analyticsData?.data?.visitors ?? 0,
        pageviews: analyticsData?.data?.pageviews ?? 0,

        platform: platformStats ?? {
          lessons: 0,
          assessments: 0,
          simulations: 0,
          consultations: 0,
          scam_analyses: 0,
          incidents: 0,
        },
      },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error) {
    console.error("Public statistics route error:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}