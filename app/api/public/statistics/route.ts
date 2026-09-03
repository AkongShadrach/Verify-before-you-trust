import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";

const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60 * 1000;
const MAX_TRACKED_CLIENTS = 5000;
const requestLog = new Map<string, number[]>();

function getClientKey(request: Request) {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown-client"
  );
}

function isRateLimited(clientKey: string) {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;
  const recent = (requestLog.get(clientKey) || []).filter(
    (time) => time > windowStart
  );

  if (recent.length >= RATE_LIMIT) {
    requestLog.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(clientKey, recent);

  if (requestLog.size > MAX_TRACKED_CLIENTS) {
    for (const [key, times] of requestLog) {
      if (times.every((time) => time <= windowStart)) {
        requestLog.delete(key);
      }
    }
  }

  return false;
}

export async function GET(request: Request) {
  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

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
      signal: AbortSignal.timeout(5000),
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
          "Cache-Control": "private, no-store, max-age=0",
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
