export default function CybaKongFooter() {
  return (
    <footer className="cybakong-brand-footer" aria-label="CybaKong footer">
      <strong>CybaKong</strong>
      <span>Built by Verify Before You Trust</span>
      <span className="cybakong-brand-tagline">Stop. Verify. Stay Safe.</span>
      <small>© 2026 Verify Before You Trust Ltd. All rights reserved.</small>
      <style>{`
        .cybakong-brand-footer{
          width:100%;
          box-sizing:border-box;
          margin:0;
          padding:28px 18px 24px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:10px;
          background:transparent;
          border:0;
          color:inherit;
          text-align:center;
        }
        .cybakong-brand-footer strong{
          display:block;
          margin:0;
          color:inherit;
          font-size:1rem;
          line-height:1.4;
          font-weight:850;
        }
        .cybakong-brand-footer span{
          display:block;
          color:inherit;
          opacity:.82;
          font-size:.9rem;
          line-height:1.55;
        }
        .cybakong-brand-footer .cybakong-brand-tagline{
          letter-spacing:.08em;
          font-weight:750;
        }
        .cybakong-brand-footer small{
          display:block;
          margin-top:5px;
          color:inherit;
          opacity:.65;
          font-size:.76rem;
          line-height:1.6;
        }
      `}</style>
    </footer>
  );
}
