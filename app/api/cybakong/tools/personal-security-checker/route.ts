import { NextRequest, NextResponse } from "next/server";
import { authorizePublicCybaKongTool } from "@/lib/cybakong-public-tool-access";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const access = await authorizePublicCybaKongTool(request, "personal_security_checker");
  if ("response" in access) return access.response;
  return NextResponse.json({ recorded: true }, { headers: { "Cache-Control": "no-store" } });
}
