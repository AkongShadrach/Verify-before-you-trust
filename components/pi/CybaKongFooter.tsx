"use client";

import { usePathname } from "next/navigation";

export function CybaKongFooterContent() {
  return (
    <div className="cybakong-brand-footer-content" role="contentinfo" aria-label="CybaKong footer">
      <strong>CybaKong</strong>
      <span>Built by Verify Before You Trust</span>
      <span className="cybakong-brand-tagline">Stop. Verify. Stay Safe.</span>
      <small>© 2026 Verify Before You Trust Ltd. All rights reserved.</small>
      <style>{`
        .cybakong-brand-footer-content{
          box-sizing:border-box;
          width:100%;
          margin:30px 0 0;
          padding:24px 0 2px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:10px;
          border-top:1px solid rgba(152,187,198,.14);
          color:#E8F1F5;
          text-align:center;
        }
        .cybakong-brand-footer-content strong{
          display:block;margin:0;color:#F4F8FA;font-size:1rem;line-height:1.4;font-weight:850;
        }
        .cybakong-brand-footer-content span{
          display:block;color:#C4D4DE;opacity:1;font-size:.9rem;line-height:1.55;
        }
        .cybakong-brand-footer-content .cybakong-brand-tagline{
          letter-spacing:.08em;font-weight:750;
        }
        .cybakong-brand-footer-content small{
          display:block;margin-top:5px;color:#9FB4C1;opacity:1;font-size:.76rem;line-height:1.6;
        }
      `}</style>
    </div>
  );
}

export default function CybaKongFooter() {
  const pathname = usePathname();

  // The Command Centre renders the shared footer inside its final content card.
  // Other dashboard routes continue using this shared layout footer until migrated.
  if (pathname === "/pi/dashboard") return null;

  return (
    <footer className="cybakong-brand-footer" aria-label="CybaKong footer">
      <CybaKongFooterContent />
      <style>{`
        .cybakong-workspace-root{min-height:100vh;background:#071521;color:#E8F1F5}
        .cybakong-brand-footer{
          width:min(calc(100% - 42px),1180px);
          box-sizing:border-box;
          margin:0 auto 18px;
          padding:30px 18px 32px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          background:#0D2736;
          border:1px solid rgba(120,166,190,.22);
          border-radius:18px;
          color:#E8F1F5;
          text-align:center;
          box-shadow:none;
        }
        .cybakong-brand-footer-content{margin:0;padding:0;border:0}
        @media(max-width:760px){.cybakong-brand-footer{width:calc(100% - 28px)}}
      `}</style>
    </footer>
  );
}
