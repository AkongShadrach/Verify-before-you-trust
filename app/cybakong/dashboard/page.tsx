import { redirect } from "next/navigation";

/**
 * Keep one authoritative Command Centre for both public CybaKong and Pi
 * workspace entry points. The legacy dashboard already handles public-host
 * sessions and unified public learner progress, and preserves the approved
 * glass UI and Security Principle card.
 */
export default function CybaKongDashboardRedirect() {
  redirect("/pi/dashboard");
}
