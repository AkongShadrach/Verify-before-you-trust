import type { ReactNode } from "react";
import "./public-academy.css";
import "./payment-checkout.css";
import "../pi/pi.css";
import "../pi/dashboard/academy/academy-v2.css";



/* Keep the workspace canvas dark through route transitions and below the page shell. */
.cybakong-workspace-root{
  display:flow-root;
  min-height:100vh;
  background:#071521;
  color:#eaf2f8;
}
.cybakong-workspace-root .ct-dashboard-app{background:#071521;}

export default function CybaKongLayout({ children }: { children: ReactNode }) {
  return (
    <div className="cybakong-workspace-root">
      {children}
    </div>
  );
}
