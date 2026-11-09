import "../pi.css";
import PiWorkspaceAuth from "@/components/pi/PiWorkspaceAuth";

export default function PiDashboardLayout({ children }: { children: React.ReactNode }) {
  return <PiWorkspaceAuth>{children}</PiWorkspaceAuth>;
}
