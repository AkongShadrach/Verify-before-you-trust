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
        <small>© {new Date().getFullYear()} Verify Before You Trust Ltd. All rights reserved.</small>
      </footer>
      <style>{`
        .cybakong-public-footer{
          margin:0;
          padding:22px 20px 24px;
          background:transparent;
          color:inherit;
          text-align:center;
          display:block;
          border:0;
        }
        .cybakong-public-footer small{
          display:block;
          margin:0;
          color:inherit;
          opacity:.68;
          font-size:.72rem;
          line-height:1.6;
        }
      `}</style>
    </>
  );
}
