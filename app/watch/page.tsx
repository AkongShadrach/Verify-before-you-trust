import Link from "next/link";
import { ArrowLeft, Clapperboard, ExternalLink, Play, ShieldCheck } from "lucide-react";

const episodeOneUrl = "https://enginespeak.com/session/c2968c42-eb51-4ff9-9275-45216130b74a/watch";

export const metadata = {
  title: "Watch Episodes | VERIFY BEFORE YOU TRUST",
  description: "Watch video episodes from VERIFY BEFORE YOU TRUST about cybersecurity awareness, scams, digital deception and safer online decisions.",
};

export default function WatchPage() {
  return (
    <main className="homepage-main">
      <section className="section" style={{minHeight:"72vh",background:"linear-gradient(180deg,#111916 0%,#0c100e 100%)",color:"#f8faf8",paddingTop:"clamp(56px,8vw,100px)"}}>
        <div style={{maxWidth:1050,margin:"0 auto"}}>
          <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:8,color:"#f4b400",textDecoration:"none",fontWeight:800,marginBottom:28}}><ArrowLeft size={17}/> Back to homepage</Link>
          <div className="eyebrow" style={{color:"#f4b400"}}>WATCH • LEARN • STAY SAFE</div>
          <h1 style={{fontSize:"clamp(2.4rem,6vw,4.8rem)",lineHeight:1.02,letterSpacing:"-.045em",margin:"12px 0 20px"}}>VERIFY BEFORE YOU TRUST TV</h1>
          <p style={{maxWidth:720,color:"#bdc8c0",fontSize:"1.08rem",lineHeight:1.8}}>A video-first learning space for practical cybersecurity awareness, real-world scam scenarios and safer digital decisions across Nigeria and Africa.</p>
          <article style={{marginTop:38,border:"1px solid rgba(244,180,0,.25)",borderRadius:22,overflow:"hidden",background:"#171e19"}}>
            <div style={{aspectRatio:"16/9",minHeight:230,display:"grid",placeItems:"center",textAlign:"center",padding:24,background:"radial-gradient(ellipse at 50% 30%,rgba(244,180,0,.18),transparent 42%),linear-gradient(135deg,#24352a,#111916)"}}>
              <div>
                <div style={{width:68,height:68,borderRadius:"50%",background:"#f4b400",color:"#111916",display:"grid",placeItems:"center",margin:"0 auto 18px"}}><Play size={28} fill="currentColor"/></div>
                <div style={{fontWeight:900,fontSize:"clamp(1.2rem,3vw,2rem)"}}>EPISODE 01</div>
                <div style={{fontWeight:800,color:"#f4b400",marginTop:7}}>INTRODUCING VERIFY BEFORE YOU TRUST</div>
                <p style={{color:"#bdc8c0",maxWidth:500,lineHeight:1.7,margin:"12px auto 20px"}}>Episode 1 is ready to watch through our video host.</p>
                <a href={episodeOneUrl} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:10,padding:"13px 20px",borderRadius:999,background:"#f4b400",color:"#111916",fontWeight:900,textDecoration:"none"}}><Play size={17} fill="currentColor"/> WATCH EPISODE 1 <ExternalLink size={16}/></a>
              </div>
            </div>
            <div style={{padding:"24px clamp(20px,4vw,36px)"}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:8,color:"#f4b400",fontSize:".75rem",letterSpacing:".12em",fontWeight:900}}><Clapperboard size={16}/> EPISODE 01 · INTRODUCTION</div>
              <h2 style={{fontSize:"clamp(1.4rem,3vw,2rem)",margin:"12px 0"}}>Stop. Verify. Stay Safe.</h2>
              <p style={{color:"#bdc8c0",lineHeight:1.8,maxWidth:780}}>Meet the purpose behind VERIFY BEFORE YOU TRUST: helping everyday people recognise digital deception, verify before acting, and know what to do when something goes wrong.</p>
              <div style={{display:"flex",alignItems:"center",gap:10,color:"#b5c1b8",fontSize:".9rem",marginTop:18}}><ShieldCheck size={18} color="#f4b400"/> Video-first episodes with accurate on-screen captions and practical lessons.</div>
            </div>
          </article>
          <div style={{marginTop:28,padding:"20px 22px",borderLeft:"3px solid #f4b400",background:"rgba(255,255,255,.035)",color:"#bdc8c0",lineHeight:1.7}}>
            <strong style={{color:"#f8faf8"}}>Episode library:</strong> New video episodes will be added to this page and the homepage carousel as they are published.
          </div>
        </div>
      </section>
    </main>
  );
}
