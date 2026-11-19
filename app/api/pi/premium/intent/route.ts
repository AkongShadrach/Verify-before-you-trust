import { NextRequest, NextResponse } from "next/server";
import { PI_SESSION_COOKIE, PI_SIGNED_OUT_COOKIE, readPiSession } from "@/lib/pi/session";
import { CYBAKONG_PREMIUM_PLANS, isCybaKongPremiumPlanKey } from "@/lib/pi/premium-plans";
import { createPremiumPaymentIntent } from "@/lib/pi/premium-payments";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Request origin was not accepted." }, { status: 403 });
  }
  if (request.cookies.get(PI_SIGNED_OUT_COOKIE)?.value === "1") {
    return NextResponse.json({ error: "Please sign in with Pi." }, { status: 401 });
  }
  const session = readPiSession(request.cookies.get(PI_SESSION_COOKIE)?.value);
  if (!session) return NextResponse.json({ error: "Please sign in with Pi." }, { status: 401 });
  const body: unknown = await request.json().catch(() => null);
  const plan = body && typeof body === "object" ? (body as { plan?: unknown }).plan : undefined;
  if (!isCybaKongPremiumPlanKey(plan)) {
    return NextResponse.json({ error: "Select a valid Premium plan." }, { status: 400 });
  }
  try {
    const selected = CYBAKONG_PREMIUM_PLANS[plan];
    const intent = createPremiumPaymentIntent(session.uid, plan);
    const response = NextResponse.json({
      plan,
      uid: session.uid,
      amount: selected.amount,
      durationDays: selected.durationDays,
      memo: `CybaKong ${selected.label} (${selected.durationDays} days)`,
      metadata: { cybakongPremiumIntent: intent },
    });
    response.headers.set("Cache-Control", "no-store");
    return response;
  } catch {
    return NextResponse.json({ error: "Premium checkout is temporarily unavailable." }, { status: 503 });
  }
}
