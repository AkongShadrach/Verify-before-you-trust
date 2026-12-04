import type { ReactNode } from "react";
import "./public-academy.css";
import "./payment-checkout.css";
import "../pi/pi.css";
import "../pi/dashboard/academy/academy-v2.css";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";

export default function CybaKongLayout({ children }: { children: ReactNode }) {
  return (
    <div className="cybakong-workspace-root">
      {children}
      <CybaKongFooterContent />
    </div>
  );
}
