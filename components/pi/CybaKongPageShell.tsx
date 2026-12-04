import type { ReactNode } from "react";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";

/**
 * Shared outer glass panel for authenticated/public CybaKong workspace pages.
 * Page-specific content remains unchanged; the footer is rendered inside the
 * same continuous panel so it cannot detach during client-side navigation.
 */
export function CybaKongPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="ct-page-shell">
      <div className="ct-page-shell-content">{children}</div>
      <div className="ct-page-shell-footer-divider" aria-hidden="true" />
      <CybaKongFooterContent />
      <style>{`
        .ct-page-shell{
          box-sizing:border-box;
          min-width:0;
          min-height:calc(100vh - 104px);
          margin:0 18px 0 0;
          overflow:hidden;
          border:1px solid rgba(101,209,197,.24);
          border-top:0;
          border-radius:0 0 24px 24px;
          background:radial-gradient(ellipse at 100% 0%,rgba(83,198,189,.075),transparent 38%),linear-gradient(145deg,rgba(16,43,57,.96),rgba(8,27,40,.97));
          box-shadow:0 18px 42px rgba(0,0,0,.14),inset 0 1px rgba(255,255,255,.025);
        }
        .ct-page-shell-content{min-width:0}
        .ct-page-shell-footer-divider{
          width:calc(100% - 68px);
          max-width:1120px;
          height:1px;
          margin:34px auto 30px;
          background:rgba(152,187,198,.2);
        }
        .ct-page-shell .cybakong-brand-footer-content{
          box-sizing:border-box;
          width:100%;
          margin:0;
          padding:0 24px 38px;
          gap:10px;
          text-align:center;
        }
        .ct-page-shell .cybakong-brand-footer-content strong{
          color:#f4f8fa;
          font-size:1.08rem;
        }
        .ct-page-shell .cybakong-brand-footer-content span{
          color:#c4d4de;
          font-size:.94rem;
        }
        .ct-page-shell .cybakong-brand-footer-content small{
          color:#9fb4c1;
          font-size:.8rem;
        }
        @media(max-width:680px){
          .ct-page-shell{
            min-height:calc(100vh - 144px);
            margin:0 11px 0;
            border-radius:0 0 20px 20px;
          }
          .ct-page-shell-footer-divider{
            width:calc(100% - 42px);
            margin:30px auto 25px;
          }
          .ct-page-shell .cybakong-brand-footer-content{padding:0 16px 30px;gap:9px}
          .ct-page-shell .cybakong-brand-footer-content span{font-size:.88rem}
          .ct-page-shell .cybakong-brand-footer-content small{font-size:.72rem;line-height:1.65}
        }
      `}</style>
    </div>
  );
}
