import { POST as piPost } from "@/app/api/pi/simulations/events/route";
import { forwardPublicSimulationRequest } from "@/lib/cybakong-public/simulation-adapter";
import { NextRequest } from "next/server";

export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  return forwardPublicSimulationRequest(request, piPost);
}
