import { NextResponse } from "next/server";
import { analyzeUrlStructure } from "@/lib/verification/structural";

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60 * 1000;

const requestLog = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return (
    request.headers.get("x-real-ip") ||
    "unknown-client"
  );
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;

  const timestamps =
    requestLog.get(clientKey) ?? [];

  const recentRequests = timestamps.filter(
    (timestamp) => timestamp > windowStart
  );

  if (recentRequests.length >= RATE_LIMIT) {
    requestLog.set(clientKey, recentRequests);
    return true;
  }

  recentRequests.push(now);
  requestLog.set(clientKey, recentRequests);

  return false;
}

export async function POST(request: Request) {
  try {
    const clientKey = getClientKey(request);

    if (isRateLimited(clientKey)) {
      return NextResponse.json(
        {
          error:
            "Too many verification requests. Please wait a moment and try again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": "60",
          },
        }
      );
    }

    const contentLength =
      request.headers.get("content-length");

    if (
      contentLength &&
      Number(contentLength) > 10_000
    ) {
      return NextResponse.json(
        {
          error:
            "The submitted request is too large.",
        },
        { status: 413 }
      );
    }

    const body = await request.json();

    const input =
      typeof body?.url === "string"
        ? body.url.trim()
        : "";

    if (!input) {
      return NextResponse.json(
        { error: "A URL is required." },
        { status: 400 }
      );
    }

    if (input.length > 2048) {
      return NextResponse.json(
        {
          error:
            "The supplied URL is too long to verify.",
        },
        { status: 400 }
      );
    }

    const result =
      await analyzeUrlStructure(input);

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        error:
          "The supplied value could not be interpreted as a valid URL.",
      },
      { status: 400 }
    );
  }
}