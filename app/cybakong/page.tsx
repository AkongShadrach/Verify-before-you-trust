import Link from "next/link";
import { Suspense } from "react";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";
import {
  ArrowRight, Award, BookOpen, BrainCircuit, FlaskConical,
  Gamepad2, ShieldCheck, Sparkles, Trophy, Zap,
} from "lucide-react";

export const metadata = {
  title: "CybaKong | Practical Cybersecurity Learning",
  description: "Learn cybersecurity through practical lessons, realistic simulations and guided challenges.",
};

async function CybaKongLandingContent() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) redirect("/cybakong/dashboard");

  const features = [
    { icon: BookOpen, title: "Cybersecurity Academy", text: "Build practical knowledge through structured learning paths and focused lessons." },
    { icon: FlaskConical, title: "Realistic Simulations", text: "Practice spotting scams, protecting accounts and responding to digital threats." },
    { icon: Gamepad2, title: "Interactive Challenges", text: "Make decisions, learn from outcomes and improve your security instincts." },
    { icon: Award, title: "Progress & Achievements", text: "Track your learning, earn XP and celebrate milestones as your skills grow." },
    { icon: BrainCircuit, title: "Security Assessments", text: "Understand your strengths and identify the areas where you can improve." },
    { icon: Trophy, title: "Community Learning", text: "Work toward a safer digital community through shared learning and competition." },
  ];

  return (
    <main className="cybakong-public-home">
      <style>{`
        .cybakong-public-home{color:#17212b}
        .cybakong-home-nav{max-width:1180px;margin:auto;padding:18px 24px;display:flex;align-items:center;justify-content:space-between;gap:18px}
        .cybakong-home-brand{display:flex;align-items:center;gap:11px;color:#0b3d5c;font-weight:950;font-size:1.15rem}
        .cybakong-home-brand-mark{width:43px;height:43px;display:grid;place-items:center;border-radius:14px;background:#0b3d5c;color:#fff}
        .cybakong-home-nav-actions{display:flex;gap:10px;align-items:center}
        .cybakong-home-nav-actions a{padding:10px 16px;border-radius:11px;font-size:.84rem;font-weight:850}
        .cybakong-home-login{color:#0b3d5c}
        .cybakong-home-cta{background:#f4b400;color:#17212b}
        .cybakong-home-hero{max-width:1180px;margin:20px auto 0;padding:68px 24px 75px;display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center}
        .cybakong-home-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#12618d;font-size:.72rem;font-weight:950;letter-spacing:.15em;text-transform:uppercase}
        .cybakong-home-hero h1{font-size:clamp(3rem,6.7vw,5.7rem);line-height:.99;letter-spacing:-.075em;color:#0b3d5c;margin:18px 0}
        .cybakong-home-hero h1 span{color:#12618d}
        .cybakong-home-hero p{max-width:650px;color:#64727d;font-size:1.1rem;line-height:1.75}
        .cybakong-home-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:27px}
        .cybakong-home-actions a{display:inline-flex;align-items:center;gap:9px;padding:14px 19px;border-radius:13px;font-weight:900;font-size:.88rem}
        .cybakong-home-primary{background:#0b3d5c;color:#fff}
        .cybakong-home-secondary{background:#fff;color:#0b3d5c;border:1px solid #d9e2e8}
        .cybakong-home-visual{min-height:370px;border-radius:30px;background:linear-gradient(145deg,#0b3d5c,#12618d);padding:30px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 24px 60px rgba(11,61,92,.17);position:relative;overflow:hidden}
        .cybakong-home-visual:before,.cybakong-home-visual:after{content:"";position:absolute;border:1px solid rgba(255,255,255,.13);border-radius:50%;width:310px;height:310px;right:-100px;top:-90px}
        .cybakong-home-visual:after{width:230px;height:230px;right:-60px;top:-50px}
        .cybakong-home-visual-icon{position:relative;z-index:1;width:66px;height:66px;border-radius:20px;background:rgba(255,255,255,.13);display:grid;place-items:center;color:#f4c64e}
        .cybakong-home-visual h2{position:relative;z-index:1;font-size:2.2rem;line-height:1.1;letter-spacing:-.05em;max-width:330px;margin:28px 0 10px}
        .cybakong-home-visual p{position:relative;z-index:1;color:#dceaf1;margin:0}
        .cybakong-home-visual-foot{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,.2);padding-top:18px;margin-top:30px;font-size:.78rem;font-weight:850}
        .cybakong-home-section{background:#fff;padding:75px 24px}
        .cybakong-home-section-inner{max-width:1180px;margin:auto}
        .cybakong-home-section-heading{text-align:center;max-width:720px;margin:0 auto 35px}
        .cybakong-home-section-heading span{font-size:.7rem;color:#12618d;letter-spacing:.15em;font-weight:950}
        .cybakong-home-section-heading h2{font-size:clamp(2rem,4vw,3.1rem);line-height:1.08;letter-spacing:-.055em;color:#0b3d5c;margin:10px 0}
        .cybakong-home-section-heading p{color:#64727d}
        .cybakong-home-features{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
        .cybakong-home-feature{padding:23px;border:1px solid #d9e2e8;border-radius:19px;background:#fff}
        .cybakong-home-feature-icon{width:43px;height:43px;border-radius:13px;background:#eef5f8;color:#12618d;display:grid;place-items:center}
        .cybakong-home-feature h3{font-size:1.02rem;color:#0b3d5c;margin:15px 0 7px}
        .cybakong-home-feature p{color:#64727d;font-size:.85rem;line-height:1.65;margin:0}
        .cybakong-home-bottom{max-width:1180px;margin:0 auto;padding:60px 24px 75px}
        .cybakong-home-bottom-inner{background:#0b3d5c;border-radius:24px;padding:34px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:24px}
        .cybakong-home-bottom h2{font-size:clamp(1.7rem,4vw,2.6rem);letter-spacing:-.05em;margin:0 0 8px}
        .cybakong-home-bottom p{color:#dceaf1;margin:0}
        .cybakong-home-bottom a{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;background:#f4b400;color:#17212b;padding:13px 18px;border-radius:12px;font-weight:900}
        @media(max-width:850px){.cybakong-home-hero{grid-template-columns:1fr;padding-top:48px}.cybakong-home-visual{min-height:300px}.cybakong-home-features{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:560px){.cybakong-home-nav{padding:13px 16px}.cybakong-home-nav-actions a{padding:9px 11px}.cybakong-home-hero{padding:35px 17px 50px}.cybakong-home-hero h1{font-size:3.15rem}.cybakong-home-visual{padding:23px;min-height:285px}.cybakong-home-section{padding:55px 17px}.cybakong-home-features{grid-template-columns:1fr}.cybakong-home-bottom{padding:40px 17px 55px}.cybakong-home-bottom-inner{padding:25px;align-items:flex-start;flex-direction:column}}
      `}</style>

      <header className="cybakong-home-nav">
        <Link href="/cybakong" className="cybakong-home-brand">
          <span className="cybakong-home-brand-mark"><ShieldCheck size={24} /></span>
          <span>CybaKong</span>
        </Link>
        <nav className="cybakong-home-nav-actions" aria-label="Account navigation">
          <Link href="/login?next=%2Fcybakong%2Fdashboard" className="cybakong-home-login">Sign in</Link>
          <Link href="/login?next=%2Fcybakong%2Fdashboard" className="cybakong-home-cta">Get started <ArrowRight size={15} /></Link>
        </nav>
      </header>

      <section className="cybakong-home-hero">
        <div>
          <div className="cybakong-home-eyebrow"><Sparkles size={15} /> Practical cybersecurity starts here</div>
          <h1>Learn to stay safe. <span>Practice to stay ready.</span></h1>
          <p>CybaKong helps you build real-world cybersecurity skills through guided lessons, interactive simulations and practical challenges designed for everyday digital life.</p>
          <div className="cybakong-home-actions">
            <Link href="/login?next=%2Fcybakong%2Fdashboard" className="cybakong-home-primary">Create your account <ArrowRight size={17} /></Link>
            <Link href="/cybakong/academy" className="cybakong-home-secondary">Explore learning</Link>
          </div>
        </div>
        <div className="cybakong-home-visual">
          <div className="cybakong-home-visual-icon"><ShieldCheck size={36} /></div>
          <div>
            <div className="cybakong-home-eyebrow" style={{color:"#f4c64e"}}>Learn · Practice · Improve</div>
            <h2>Make safer decisions in a digital world.</h2>
            <p>Build confidence one lesson and one practical decision at a time.</p>
          </div>
          <div className="cybakong-home-visual-foot"><span><Zap size={15} /> Progress as you learn</span><span>CYBAKONG</span></div>
        </div>
      </section>

      <section className="cybakong-home-section">
        <div className="cybakong-home-section-inner">
          <div className="cybakong-home-section-heading">
            <span>YOUR LEARNING TOOLKIT</span>
            <h2>More than just cybersecurity theory.</h2>
            <p>Learn the concepts, practice the decisions and see how your skills improve over time.</p>
          </div>
          <div className="cybakong-home-features">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="cybakong-home-feature" key={title}>
                <span className="cybakong-home-feature-icon"><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cybakong-home-bottom">
        <div className="cybakong-home-bottom-inner">
          <div><h2>Start building safer digital habits.</h2><p>Create your free account and begin your cybersecurity learning journey.</p></div>
          <Link href="/login?next=%2Fcybakong%2Fdashboard">Get started <ArrowRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}


function CybaKongSessionLaunchScreen() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Restoring your CybaKong session"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 18,
        padding: 24,
        background: "#061722",
        color: "#F4F8FA",
        textAlign: "center",
      }}
    >
      <style>{`@keyframes cybakong-session-progress { 0% { transform: translateX(-110%); } 100% { transform: translateX(260%); } }`}</style>
      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.2em", color: "#D6AE55" }}>CYBAKONG</div>
      <div style={{ fontSize: 25, fontWeight: 800 }}>Restoring your CybaKong session</div>
      <div style={{ width: "min(280px, 78vw)", height: 5, borderRadius: 99, background: "#263B56", overflow: "hidden" }}>
        <div style={{ width: "38%", height: "100%", borderRadius: 99, background: "#D6AE55", animation: "cybakong-session-progress 1.35s ease-in-out infinite" }} />
      </div>
    </main>
  );
}

export default function CybaKongPublicLanding() {
  return (
    <Suspense fallback={<CybaKongSessionLaunchScreen />}>
      <CybaKongLandingContent />
    </Suspense>
  );
}

