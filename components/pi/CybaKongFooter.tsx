export default function CybaKongFooter() {
  return (
    <footer className="cybakong-brand-footer" aria-label="CybaKong footer">
      <strong>CybaKong</strong>
      <span>Built by Verify Before You Trust</span>
      <span className="cybakong-brand-tagline">Stop. Verify. Stay Safe.</span>
      <small>© 2026 Verify Before You Trust Ltd. All rights reserved.</small>
      <style>{`
        .cybakong-workspace-root{
          min-height:100vh;
          background:#071521;
          color:#E8F1F5;
        }
        .cybakong-brand-footer{
          width:min(calc(100% - 42px), 1180px);
          box-sizing:border-box;
          /* Shared footer sits flush beneath the final page content, with matching side edges. */
          margin:-52px auto 18px;
          padding:30px 18px 32px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          gap:10px;
          background:#0D2736;
          -webkit-backdrop-filter:none;
          backdrop-filter:none;
          border:1px solid rgba(120, 166, 190, .22);
          border-top:0;
          border-radius:0 0 18px 18px;
          color:#E8F1F5;
          text-align:center;
          box-shadow:none;
        }
        @media(max-width:760px){
          .cybakong-brand-footer{
            width:calc(100vw - 42px);
            max-width:1180px;
            position:relative;
            left:50%;
            transform:translateX(-50%);
          }
        }
        .cybakong-brand-footer strong{
          display:block;
          margin:0;
          color:#F4F8FA;
          font-size:1rem;
          line-height:1.4;
          font-weight:850;
        }
        .cybakong-brand-footer span{
          display:block;
          color:#C4D4DE;
          opacity:1;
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
          color:#9FB4C1;
          opacity:1;
          font-size:.76rem;
          line-height:1.6;
        }
      `}</style>
    </footer>
  );
}
