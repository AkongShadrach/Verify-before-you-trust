import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, ScanEye, FlaskConical, Users, Mail, Target, Eye } from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";

const capabilities = [
  { icon: BookOpen, title: "Practical cybersecurity learning", text: "Structured lessons that make important security concepts understandable and useful in everyday digital life." },
  { icon: ScanEye, title: "Threat and scam awareness", text: "Guidance for recognising phishing, impersonation, cryptocurrency fraud and suspicious online requests." },
  { icon: FlaskConical, title: "Interactive practice", text: "Challenges and realistic simulations that help learners practise safer decisions, not just read about them." },
  { icon: ShieldCheck, title: "Digital asset protection", text: "Security education focused on account protection, wallet safety and protecting sensitive credentials." },
];

const values = [
  { title: "Trust through verification", text: "Check important claims independently instead of relying on appearances or pressure." },
  { title: "Practical education", text: "Make cybersecurity knowledge accessible, relevant and actionable." },
  { title: "User safety", text: "Promote safer habits and never ask users to disclose wallet passphrases or private keys." },
];

export default function CyberTrustAboutPage() {
  return (
    <main className="ct-dashboard-app ct-about-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>About CybaKong</strong></div>
        </header>

        <div className="ct-dashboard-content">
        <div
          className="ct-about-glass-shell"
          style={{ position: "relative", isolation: "isolate", width: "100%", maxWidth: "1160px", margin: "0 auto", padding: "clamp(22px,4.5vw,52px)", border: "1px solid rgba(83,198,189,.27)", borderRadius: "24px", background: "radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%)", boxShadow: "0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055)" }}
        >
        <div className="ct-about-content">
          <section className="ct-about-hero">
            <span className="ct-eyebrow">ABOUT CYBAKONG</span>
            <h1>Stop. Verify.<br /><span>Stay Safe.</span></h1>
            <p>CybaKong is a cybersecurity learning and awareness platform designed to help people understand digital threats, recognise scams, protect their accounts and make safer decisions online.</p>
          </section>

          <section className="ct-about-section ct-about-copy">
            <div className="ct-about-section-heading">
              <span className="ct-eyebrow">OUR STORY</span>
              <h2>Security knowledge should be practical and accessible.</h2>
            </div>
            <p>Digital risks often arrive through familiar channels: a message, a payment request, a login prompt, a link or an offer that seems urgent. CybaKong helps people slow down, understand the risk and verify before taking action.</p>
            <p>The platform gives learners a place to build cybersecurity knowledge, practise recognising threats and strengthen safer digital habits. Its learning approach includes situations relevant to Pi users, cryptocurrency communities and everyday online life.</p>
          </section>

          <section className="ct-about-section">
            <div className="ct-about-section-heading">
              <span className="ct-eyebrow">WHAT WE DO</span>
              <h2>Learn it. Practise it. Apply it.</h2>
              <p>CybaKong brings together education and practical security activities.</p>
            </div>
            <div className="ct-about-grid">
              {capabilities.map(({ icon: Icon, title, text }) => (
                <article className="ct-about-card" key={title}>
                  <span className="ct-settings-icon tone-teal"><Icon size={22}/></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="ct-about-section">
            <div className="ct-about-section-heading">
              <span className="ct-eyebrow">OUR MISSION & VISION</span>
              <h2>Build confidence for a safer digital world.</h2>
            </div>
            <div className="ct-about-grid">
              <article className="ct-about-card">
                <Target size={24} color="#70d5ca"/>
                <h3>Our mission</h3>
                <p>Make practical cybersecurity education accessible, helping people recognise threats, verify information and take safer action online.</p>
              </article>
              <article className="ct-about-card">
                <Eye size={24} color="#70d5ca"/>
                <h3>Our vision</h3>
                <p>A more security-aware digital community where people can use technology and digital assets with greater knowledge and confidence.</p>
              </article>
            </div>
          </section>

          <section className="ct-about-section">
            <div className="ct-about-section-heading">
              <span className="ct-eyebrow">OUR VALUES</span>
              <h2>What guides CybaKong.</h2>
            </div>
            <div className="ct-about-values">
              {values.map((value) => <article className="ct-about-value" key={value.title}><strong>{value.title}</strong><span>{value.text}</span></article>)}
            </div>
          </section>

          <section className="ct-about-section">
            <div className="ct-about-contact">
              <div>
                <h2>Need help or want to reach us?</h2>
                <p>Contact the CybaKong team at info@verifybeforeyoutrust.com.</p>
              </div>
              <a href="mailto:info@verifybeforeyoutrust.com?subject=CybaKong%20Enquiry"><Mail size={17}/> Email CybaKong <ArrowRight size={16}/></a>
            </div>
            <div className="ct-about-legal-links">
              <Link href="/pi/privacy">Privacy Policy</Link>
              <Link href="/pi/terms">Terms of Service</Link>
            </div>
          </section>

          <div
            className="ct-about-footer-divider"
            aria-hidden="true"
            style={{ width: "100%", height: "1px", margin: "72px 0 0", background: "rgba(207,225,239,.2)", boxShadow: "0 1px 0 rgba(255,255,255,.025)" }}
          />
          <CybaKongFooterContent />
        </div>
        </div>
        </div>
      </section>
    </main>
  );
}
