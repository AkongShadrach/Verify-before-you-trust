import { isIP } from "node:net";
import { NextResponse } from "next/server";
import { analyzeUrlStructure } from "@/lib/verification/structural";

const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60 * 1000;
const MAX_TRACKED_CLIENTS = 5000;
const MAX_BODY_BYTES = 10_000;
const MAX_URL_LENGTH = 2048;

const requestLog = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();

  if (realIp) {
    return realIp;
  }

  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim() || "unknown-client";
  }

  return "unknown-client";
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW_MS;

  const timestamps = requestLog.get(clientKey) ?? [];
  const recentRequests = timestamps.filter(
    (timestamp) => timestamp > windowStart
  );

  if (recentRequests.length >= RATE_LIMIT) {
    requestLog.set(clientKey, recentRequests);
    return true;
  }

  recentRequests.push(now);

  if (requestLog.size >= MAX_TRACKED_CLIENTS && !requestLog.has(clientKey)) {
    for (const [key, values] of requestLog) {
      if (values.every((timestamp) => timestamp <= windowStart)) {
        requestLog.delete(key);
        break;
      }
    }

    if (requestLog.size >= MAX_TRACKED_CLIENTS) {
      const oldestKey = requestLog.keys().next().value;
      if (oldestKey) {
        requestLog.delete(oldestKey);
      }
    }
  }

  requestLog.set(clientKey, recentRequests);
  return false;
}

function jsonResponse(body: unknown, init?: ResponseInit) {
  return NextResponse.json(body, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...(init?.headers ?? {}),
    },
  });
}

function ipv4ToOctets(hostname: string): number[] | null {
  if (isIP(hostname) !== 4) return null;

  const octets = hostname.split(".").map(Number);
  return octets.length === 4 && octets.every(Number.isInteger)
    ? octets
    : null;
}

function isPrivateOrReservedHost(hostname: string): boolean {
  const normalized = hostname.toLowerCase().replace(/^\[|\]$/g, "");

  if (normalized === "localhost" || normalized.endsWith(".localhost")) {
    return true;
  }

  const ipv4 = ipv4ToOctets(normalized);

  if (ipv4) {
    const [a, b] = ipv4;

    return (
      a === 0 ||
      a === 10 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 0) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      (a === 198 && b === 51 && ipv4[2] === 100) ||
      (a === 203 && b === 0 && ipv4[2] === 113) ||
      a >= 224
    );
  }

  if (isIP(normalized) === 6) {
    const compact = normalized.toLowerCase();

    if (compact === "::" || compact === "::1") return true;
    if (compact.startsWith("fc") || compact.startsWith("fd")) return true;
    if (compact.startsWith("fe8") || compact.startsWith("fe9")) return true;
    if (compact.startsWith("fea") || compact.startsWith("feb")) return true;
    if (compact.startsWith("ff")) return true;

    const mappedIpv4 = compact.match(/(?:^|:)ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mappedIpv4 && isPrivateOrReservedHost(mappedIpv4[1])) return true;
  }

  return false;
}

export async function POST(request: Request) {
  try {
    const clientKey = getClientKey(request);

    if (isRateLimited(clientKey)) {
      return jsonResponse(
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

    const contentLength = request.headers.get("content-length");

    if (
      contentLength &&
      Number.isFinite(Number(contentLength)) &&
      Number(contentLength) > MAX_BODY_BYTES
    ) {
      return jsonResponse(
        { error: "The submitted request is too large." },
        { status: 413 }
      );
    }

    const body = await request.json();
    const input = typeof body?.url === "string" ? body.url.trim() : "";

    if (!input) {
      return jsonResponse({ error: "A URL is required." }, { status: 400 });
    }

    if (input.length > MAX_URL_LENGTH) {
      return jsonResponse(
        { error: "The supplied URL is too long to verify." },
        { status: 400 }
      );
    }

    const hasExplicitScheme = /^[a-z][a-z0-9+.-]*:/i.test(input);

    if (hasExplicitScheme && !/^https?:\/\//i.test(input)) {
      return jsonResponse(
        { error: "Only HTTP and HTTPS website addresses can be verified." },
        { status: 400 }
      );
    }

    const value = /^https?:\/\//i.test(input)
      ? input
      : `https://${input}`;
    const parsed = new URL(value);

    if (isPrivateOrReservedHost(parsed.hostname)) {
      return jsonResponse(
        {
          error:
            "Private, local, loopback, or reserved network addresses cannot be verified.",
        },
        { status: 400 }
      );
    }

    const result = await analyzeUrlStructure(input);

    return jsonResponse(result);
  } catch {
    return jsonResponse(
      {
        error: "The supplied value could not be interpreted as a valid URL.",
      },
      { status: 400 }
    );
  }
}
