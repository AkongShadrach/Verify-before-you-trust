import "./pi.css";
import PiSdkProvider from "@/components/pi/PiSdkProvider";
import { ShieldCheck, Wallet, ScanEye, GraduationCap, BookOpen, Trophy, LockKeyhole, CheckCircle2, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export const metadata = {
  title: "CyberTrust | Stop. Verify. Stay Safe.",
  description:
    "Protect your Pi assets, recognise cryptocurrency fraud, and build practical cybersecurity skills with CyberTrust.",
};

const focusAreas = [
  {
    icon: Wallet,
    tone: "teal",
    title: "Pi protection",
    description: "Understand wallet safety, protect your recovery phrase and recognise threats targeting Pi accounts.",
  },
  {
    icon: ScanEye,
    tone: "violet",
    title: "Scam detection",
    description: "Learn to recognise phishing, fake apps, impersonation and suspicious cryptocurrency activity.",
  },
  {
    icon: GraduationCap,
    tone: "gold",
    title: "Cyber learning",
    description: "Build practical cybersecurity knowledge through guided lessons and realistic exercises.",
  },
];

const benefits = [
  "Pi account and wallet protection",
  "Cryptocurrency fraud awareness",
  "Practical security exercises",
  "Learning progress and achievements",
];

const journey = [
  { number: "01", icon: LockKeyhole, title: "Connect with Pi", description: "Sign in securely using your Pi Network identity." },
  { number: "02", icon: BookOpen, title: "Learn and practise", description: "Build knowledge through lessons and hands-on security challenges." },
  { number: "03", icon: Trophy, title: "Track your progress", description: "Earn progress through eligible activities and celebrate your achievements." },
];

export default function PiHomePage() {
  return (
    <main className="cybertrust-shell ct-landing">
      <header className="cybertrust-topbar ct-landing-topbar">
        <a className="cybertrust-brand" href="/pi" aria-label="CyberTrust home">
          <span className="cybertrust-brand-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={44} height={44} priority /></span>
          <span>Cyber<span>Trust</span></span>
        </a>
        <nav className="ct-landing-nav" aria-label="Main navigation">
          <a href="#experience">Platform</a>
          <a href="#journey">How it works</a>
          <a href="#why-cybertrust">Why CyberTrust</a>
        </nav>
        <a className="ct-landing-nav-cta" href="#join">Get started <ArrowUpRight size={15} /></a>
        <span className="cybertrust-network-label"><i /> PI NETWORK · TESTNET</span>
      </header>

      <section className="ct-landing-hero">
        <div className="ct-landing-hero-copy">
          <span className="ct-landing-eyebrow"><i /> DIGITAL SAFETY STARTS HERE</span>
          <h1>Stop. Verify.<br /><span>Stay Safe.</span></h1>
          <p className="ct-landing-intro">
            Build practical cybersecurity skills, make safer digital decisions and learn how to recognise and respond to real-world threats — including risks targeting Pi and cryptocurrency users.
          </p>
          <div className="ct-landing-hero-actions">
            <a className="ct-landing-explore-button" href="#experience">Explore the platform <ArrowRight size={17} /></a>
            <span><ShieldCheck size={15} /> Practical learning. Real-world awareness.</span>
          </div>
          <div className="ct-landing-signin" id="join">
            <div className="ct-landing-signin-heading">
              <span className="ct-landing-lock"><LockKeyhole size={20} /></span>
              <div><strong>Start your CyberTrust journey</strong><p>Secure access with your Pi Network account.</p></div>
            </div>
            <PiSdkProvider />
            <div className="ct-landing-secure-note"><ShieldCheck size={15} /> CyberTrust will never ask for your wallet passphrase or private keys.</div>
          </div>
        </div>
        <div className="ct-landing-visual" aria-hidden="true">
          <div className="ct-landing-visual-orbit ct-orbit-one" />
          <div className="ct-landing-visual-orbit ct-orbit-two" />
          <div className="ct-landing-shield"><Image src="/cybertrust-shield-v2.webp" alt="" width={132} height={132} priority /></div>
          <div className="ct-landing-float ct-float-top"><Wallet size={19} /><span>Wallet safety</span></div>
          <div className="ct-landing-float ct-float-bottom"><ScanEye size={19} /><span>Threat awareness</span></div>
          <div className="ct-landing-visual-caption">STOP <b>·</b> VERIFY <b>·</b> STAY SAFE</div>
        </div>
      </section>

      <section className="ct-landing-focus" id="experience">
        <div className="ct-landing-section-head">
          <span className="ct-landing-eyebrow">YOUR SECURITY JOURNEY</span>
          <h2>Knowledge that protects you.</h2>
          <p>Practical cybersecurity learning for Pioneers and the wider cryptocurrency community.</p>
        </div>
        <div className="ct-landing-focus-grid">
          {focusAreas.map((area) => {
            const Icon = area.icon;
            return (
              <article className={`ct-landing-focus-card ct-tone-${area.tone}`} key={area.title}>
                <span className="ct-landing-focus-icon"><Icon size={25} strokeWidth={1.9} /></span>
                <span className="ct-landing-card-kicker">EXPLORE</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <span className="ct-landing-card-accent" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="ct-landing-why" id="why-cybertrust">
        <div className="ct-landing-why-main">
          <span className="ct-landing-eyebrow">WHY CYBERTRUST</span>
          <h2>Cybersecurity knowledge that goes beyond theory.</h2>
          <p>Knowing about threats is important. Knowing how to recognise them and respond safely is what makes the difference.</p>
          <ul>
            {benefits.map((benefit) => <li key={benefit}><CheckCircle2 size={17} />{benefit}</li>)}
          </ul>
        </div>
        <div className="ct-landing-why-art" aria-hidden="true">
          <div className="ct-landing-ring"><ShieldCheck size={66} /></div>
          <span className="ct-landing-art-label">BUILT FOR SAFER DIGITAL DECISIONS</span>
        </div>
      </section>

      <section className="ct-landing-journey" id="journey">
        <div className="ct-landing-section-head">
          <span className="ct-landing-eyebrow">SIMPLE TO GET STARTED</span>
          <h2>Your journey. Three steps.</h2>
          <p>From connecting your Pi identity to building stronger security habits.</p>
        </div>
        <div className="ct-landing-steps">
          {journey.map((step) => {
            const Icon = step.icon;
            return (
              <article className="ct-landing-step" key={step.number}>
                <div className="ct-landing-step-top"><span>{step.number}</span><Icon size={23} /></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="ct-landing-final">
        <div><span className="ct-landing-eyebrow">YOUR SECURITY JOURNEY STARTS HERE</span><h2>Stop. Verify. Stay Safe.</h2><p>Build the confidence to make safer decisions in the digital world.</p></div>
        <a href="/pi" className="ct-landing-back-top">Return to top <ArrowRight size={17} /></a>
      </section>

      <footer className="cybertrust-footer ct-landing-footer">
        <strong>CyberTrust</strong>
        <span>Built by Verify Before You Trust Ltd.</span>
        <span>Account identity is verified by Pi Network.</span>
        <span className="ct-landing-footer-tag">STOP. VERIFY. STAY SAFE.</span>
      </footer>
    </main>
  );
}
