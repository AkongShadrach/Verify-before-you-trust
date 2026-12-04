import "../pi.css";
import PiWorkspaceAuth from "@/components/pi/PiWorkspaceAuth";
import PiSdkLoader from "@/components/pi/PiSdkLoader";
import CybaKongFooter from "@/components/pi/CybaKongFooter";

// Always resolve the requested dashboard URL on the server. This prevents a
// cached dashboard route payload from being reused for a different workspace
// URL during Pi Browser refresh/restoration.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function PiDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="cybakong-workspace-root">
      <PiSdkLoader />
      <PiWorkspaceAuth>{children}<CybaKongFooter /></PiWorkspaceAuth>
    </div>
  );
}
