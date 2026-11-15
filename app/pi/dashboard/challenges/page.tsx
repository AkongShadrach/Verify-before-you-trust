import Link from "next/link";
import { ArrowLeft, ArrowRight, Zap, FlaskConical, Construction, ShieldCheck } from "lucide-react";

export default function SecurityChallengesPage() {
  return (
    <main className="ct-dashboard-app">
      <section className="ct-dashboard-content ct-home-content" style={{ maxWidth: 920, margin: "0 auto", paddingTop: 36, paddingBottom: 64 }}>
        <div style={{ marginBottom: 28 }}>
          <Link href="/pi/dashboard" className="ct-home-secondary-action" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <ArrowLeft size={17} /> Back to overview
          </Link>
        </div>

        <section className="ct-home-hero" style={{ display: "block" }}>
          <div className="ct-home-hero-copy">
            <span className="ct-eyebrow">PRACTISE · CYBERTRUST</span>
            <div className="ct-action-icon" style={{ marginTop: 22, marginBottom: 18 }}><Zap size={28} /></div>
            <h1>Security <span>Challenges</span></h1>
            <p>Build quick, practical security habits through short challenges on phishing, impersonation, suspicious messages and cryptocurrency safety.</p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 9, marginTop: 18, padding: "10px 14px", borderRadius: 999, border: "1px solid rgba(232,190,104,.38)", color: "#e8be68", background: "rgba(232,190,104,.08)", fontWeight: 800, letterSpacing: ".08em", fontSize: 12 }}>
              <Construction size={15} /> FEATURE IN DEVELOPMENT
            </div>
          </div>
        </section>

        <section className="ct-home-section" style={{ marginTop: 28 }}>
          <div className="ct-home-threat-card" style={{ width: "100%" }}>
            <span className="ct-eyebrow">COMING TO THIS SPACE</span>
            <h2>Short challenges. Safer decisions.</h2>
            <p>We are preparing the challenge experience and its progress tracking. Challenge rounds, scoring and XP should appear here once the feature is ready; this page is intentionally showing its development status rather than a broken link.</p>
            <div style={{ display: "grid", gap: 14, marginTop: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}><ShieldCheck size={20} /><span>Scam-spotting and safe-or-suspicious exercises</span></div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Zap size={20} /><span>Short decision-based practice rounds</span></div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}><FlaskConical size={20} /><span>Progress and rewards connected to your learner profile</span></div>
            </div>
          </div>
        </section>

        <section className="ct-home-action-grid" style={{ marginTop: 24 }}>
          <Link href="/pi/dashboard/simulations" className="ct-home-action-card ct-action-simulations">
            <span className="ct-action-icon"><FlaskConical size={25} /></span>
            <span className="ct-feature-kicker">AVAILABLE NOW</span>
            <h3>Simulation Lab</h3>
            <p>Practise with full interactive cybersecurity scenarios and investigation decisions.</p>
            <span className="ct-card-link">Enter Simulation Lab <b><ArrowRight size={16} /></b></span>
          </Link>
          <Link href="/pi/dashboard/academy" className="ct-home-action-card ct-action-academy">
            <span className="ct-action-icon"><ShieldCheck size={25} /></span>
            <span className="ct-feature-kicker">KEEP LEARNING</span>
            <h3>Learning academy</h3>
            <p>Continue building your knowledge of Pi protection and cryptocurrency security.</p>
            <span className="ct-card-link">Explore academy <b><ArrowRight size={16} /></b></span>
          </Link>
        </section>
      </section>
    </main>
  );
}
