import { GET as piGet } from "@/app/api/pi/simulations/attempts/[attemptId]/route";
import { forwardPublicSimulationRequest } from "@/lib/cybakong-public/simulation-adapter";
import { NextRequest } from "next/server";

export const runtime = "nodejs";
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ attemptId: string }> },
) {
  return forwardPublicSimulationRequest(request, piGet, context);
}
