import type { ReactNode } from "react";
import "./public-academy.css";
import "./payment-checkout.css";
import "../pi/pi.css";
import "../pi/dashboard/academy/academy-v2.css";

export default function CybaKongLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <footer className="cybakong-public-footer">
        <div className="cybakong-public-footer-brand">CybaKong</div>
        <p>CybaKong is developed by Verify Before You Trust Ltd.</p>
        <span>Practical cybersecurity learning. Safer digital decisions.</span>
        <strong>STOP. VERIFY. STAY SAFE.</strong>
        <small>© {new Date().getFullYear()} Verify Before You Trust Ltd. All rights reserved.</small>
      </footer>
      <style>{`
        .cybakong-public-footer{margin-top:56px;padding:38px 20px 30px;background:#0b2638;color:#dceaf1;text-align:center;display:flex;flex-direction:column;align-items:center;gap:9px}
        .cybakong-public-footer-brand{font-size:1.35rem;font-weight:950;letter-spacing:-.04em;color:#fff}
        .cybakong-public-footer p{margin:0;font-size:.9rem;font-weight:750;color:#fff}
        .cybakong-public-footer span{font-size:.82rem;color:#b8ccd7}
        .cybakong-public-footer strong{margin-top:8px;color:#f4c64e;font-size:.72rem;letter-spacing:.16em}
        .cybakong-public-footer small{margin-top:10px;color:#91aab8;font-size:.72rem}
      `}</style>
    </>
  );
}
