"use client";

export function CybaKongFooterContent() {
  return (
    <div className="cybakong-brand-footer-content" role="contentinfo" aria-label="CybaKong footer">
      <strong>CybaKong</strong>
      <span>Developed by Verify Before You Trust Ltd</span>
      <span>Stop. Verify. Stay Safe.</span>
      <small>© 2026 Verify Before You Trust Ltd. All rights reserved.</small>
      <style>{`
        .cybakong-brand-footer-content{
          box-sizing:border-box;
          width:100%;
          margin:58px 0 0;
          padding:0 0 2px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:10px;
          color:#E8F1F5;
          text-align:center;
        }
        .cybakong-brand-footer-content strong{
          display:block;margin:0;color:#F4F8FA;font-size:1rem;line-height:1.4;font-weight:850;
        }
        .cybakong-brand-footer-content span{
          display:block;color:#C4D4DE;opacity:1;font-size:.9rem;line-height:1.55;
        }
        .cybakong-brand-footer-content small{
          display:block;margin-top:5px;color:#9FB4C1;opacity:1;font-size:.76rem;line-height:1.6;
        }
      `}</style>
    </div>
  );
}
