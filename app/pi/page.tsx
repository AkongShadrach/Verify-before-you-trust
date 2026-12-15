import "./pi.css";
import PiSdkProvider from "@/components/pi/PiSdkProvider";
import { ShieldCheck, Wallet, ScanEye, GraduationCap, BookOpen, Trophy, LockKeyhole, ArrowRight, ArrowUpRight, Compass, UsersRound, Stethoscope, Zap, Award, Activity, TrendingUp } from "lucide-react";
import Image from "next/image";
import { headers } from "next/headers";

export const metadata = {
  title: "CybaKong | Practical Cybersecurity Learning & Protection",
  description:
    "Build practical cybersecurity skills with CybaKong. Explore guided learning, realistic security simulations, personal security reviews, interactive missions and community competitions.",
  applicationName: "CybaKong",
  keywords: [
    "CybaKong",
    "cybersecurity learning",
    "Pi Network security awareness",
    "cryptocurrency scam prevention",
    "security simulations",
    "digital safety",
    "personal cybersecurity",
  ],
  openGraph: {
    title: "CybaKong | Stop. Verify. Stay Safe.",
    description:
      "Learn, practise and build safer digital habits through CybaKong's connected cybersecurity experiences.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "CybaKong | Stop. Verify. Stay Safe.",
    description:
      "Practical cybersecurity learning, realistic simulations and safer digital decisions.",
  },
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

const journey = [
  { number: "01", icon: LockKeyhole, title: "Sign in with Pi", description: "Connect your Pi Network identity using the CybaKong sign-in flow. Your wallet passphrase is never requested." },
  { number: "02", icon: BookOpen, title: "Choose where to begin", description: "Start with a guided Academy lesson, explore a security simulation or review your personal security." },
  { number: "03", icon: Trophy, title: "Practise and progress", description: "Build practical skills, complete eligible activities and follow your recorded progress over time." },
];

export default async function PiHomePage() {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") || "").split(":")[0].toLowerCase();
  const configuredPublicHost = (process.env.CYBAKONG_PUBLIC_HOST || process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST || "").trim().toLowerCase();
  const isPublicHost = hostname === "cybakong.verifybeforeyoutrust.com" || hostname.endsWith(".vercel.app") || Boolean(configuredPublicHost && hostname === configuredPublicHost);
  const displayJourney = isPublicHost
    ? [
        { number: "01", icon: LockKeyhole, title: "Create your account", description: "Sign up securely with your email address and a strong password." },
        { number: "02", icon: BookOpen, title: "Choose where to begin", description: "Start with a guided Academy lesson, explore a security simulation or review your personal security." },
        { number: "03", icon: Trophy, title: "Practise and progress", description: "Build practical skills, complete eligible activities and follow your recorded progress over time." },
      ]
    : journey;
  return (
    <main className="cybertrust-shell ct-landing">
      <header className="cybertrust-topbar ct-landing-topbar">
        <a className="cybertrust-brand" href="/pi" aria-label="CybaKong home">
          <span className="cybertrust-brand-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={44} height={44} priority /></span>
          <span>Cyba<span>Kong</span></span>
        </a>
        <nav className="ct-landing-nav" aria-label="Main navigation">
          <a href="#experience">Platform</a>
          <a href="#journey">How it works</a>
          <a href="#why-cybertrust">Why CybaKong</a>
        </nav>
        <a className="ct-landing-nav-cta" href="#join">Get started <ArrowUpRight size={15} /></a>
        <span className="cybertrust-network-label"><i /> {isPublicHost ? "PUBLIC PLATFORM" : "PI NETWORK · TESTNET"}</span>
      </header>

      <section className="ct-landing-hero">
        <div className="ct-landing-hero-copy">
          <span className="ct-landing-eyebrow"><i /> DIGITAL SAFETY STARTS HERE</span>
          <h1>Stop. Verify.<br /><span>Stay Safe.</span></h1>
          <p className="ct-landing-intro">
            Build practical cybersecurity skills, make safer digital decisions and learn how to recognise and respond to real-world threats, including risks targeting Pi and cryptocurrency users.
          </p>
          <div className="ct-landing-hero-actions">
            <a className="ct-landing-explore-button" href="#experience">Explore the platform <ArrowRight size={17} /></a>
            <span><ShieldCheck size={15} /> Practical learning. Real-world awareness.</span>
          </div>
          <div className="ct-landing-signin" id="join">
            <div className="ct-landing-signin-heading">
              <span className="ct-landing-lock"><LockKeyhole size={20} /></span>
              <div><strong>Start your CybaKong journey</strong><p>{isPublicHost ? "Sign in or create your account with your email address." : "Sign in securely with Pi Network inside Pi Browser."}</p></div>
            </div>
            <PiSdkProvider isPublicHost={isPublicHost} />
            <div className="ct-landing-secure-note"><ShieldCheck size={15} /> CybaKong will never ask for your wallet passphrase or private keys.</div>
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


      <section className="ct-landing-ecosystem" aria-labelledby="ct-ecosystem-title">
        <div className="ct-landing-section-head">
          <span className="ct-landing-eyebrow">ONE CONNECTED EXPERIENCE</span>
          <h2 id="ct-ecosystem-title">Explore the CybaKong ecosystem.</h2>
          <p>Move beyond reading about cybersecurity. Learn, practise, assess your protection and grow alongside a community.</p>
        </div>
        <div className="ct-landing-ecosystem-grid">
          <a className="ct-landing-ecosystem-card ct-ecosystem-academy" href="/pi/dashboard/academy">
            <span className="ct-landing-ecosystem-icon"><BookOpen size={23} /></span>
            <span className="ct-landing-ecosystem-kicker">STRUCTURED LEARNING</span>
            <h3>Learning Academy</h3>
            <p>Build your knowledge through guided learning paths, practical lessons and knowledge checks.</p>
            <span className="ct-landing-ecosystem-link">Explore learning <ArrowUpRight size={16} /></span>
          </a>
          <a className="ct-landing-ecosystem-card ct-ecosystem-simulations" href="/pi/dashboard/simulations">
            <span className="ct-landing-ecosystem-icon"><ScanEye size={23} /></span>
            <span className="ct-landing-ecosystem-kicker">PRACTISE YOUR DECISIONS</span>
            <h3>Security Simulations</h3>
            <p>Work through realistic scenarios, evaluate risks and practise choosing safer responses.</p>
            <span className="ct-landing-ecosystem-link">Enter simulations <ArrowUpRight size={16} /></span>
          </a>
          <a className="ct-landing-ecosystem-card ct-ecosystem-adventure" href="/pi/dashboard/adventure">
            <span className="ct-landing-ecosystem-icon"><Compass size={23} /></span>
            <span className="ct-landing-ecosystem-kicker">IMMERSIVE MISSIONS</span>
            <h3>Security Adventure</h3>
            <p>Take on mission-based experiences that turn cybersecurity decisions into an interactive journey.</p>
            <span className="ct-landing-ecosystem-link">Start an adventure <ArrowUpRight size={16} /></span>
          </a>
          <a className="ct-landing-ecosystem-card ct-ecosystem-clinic" href="/pi/dashboard/security/personal">
            <span className="ct-landing-ecosystem-icon"><Stethoscope size={23} /></span>
            <span className="ct-landing-ecosystem-kicker">PERSONAL PROTECTION</span>
            <h3>Personal Security Clinic</h3>
            <p>Review important areas of your digital safety and identify practical steps to strengthen your protection.</p>
            <span className="ct-landing-ecosystem-link">Visit the clinic <ArrowUpRight size={16} /></span>
          </a>
          <a className="ct-landing-ecosystem-card ct-ecosystem-competition" href="/pi/dashboard/competition">
            <span className="ct-landing-ecosystem-icon"><Trophy size={23} /></span>
            <span className="ct-landing-ecosystem-kicker">CHALLENGE YOURSELF</span>
            <h3>Competitions</h3>
            <p>Test your knowledge, take part in challenges and compete with other learners and communities.</p>
            <span className="ct-landing-ecosystem-link">Explore competitions <ArrowUpRight size={16} /></span>
          </a>
          <a className="ct-landing-ecosystem-card ct-ecosystem-community" href="/pi/dashboard/community">
            <span className="ct-landing-ecosystem-icon"><UsersRound size={23} /></span>
            <span className="ct-landing-ecosystem-kicker">LEARN TOGETHER</span>
            <h3>Pioneer Community</h3>
            <p>Connect with fellow Pioneers, exchange knowledge and take part in a growing security-minded community.</p>
            <span className="ct-landing-ecosystem-link">Meet the community <ArrowUpRight size={16} /></span>
          </a>
        </div>
        <p className="ct-landing-ecosystem-note"><LockKeyhole size={14} /> Sign in with Pi to access your personalised CybaKong experience.</p>
      </section>


      <section className="ct-landing-progress" aria-labelledby="ct-progress-title">
        <div className="ct-landing-progress-intro">
          <span className="ct-landing-eyebrow">MAKE EVERY STEP COUNT</span>
          <h2 id="ct-progress-title">See your progress. Celebrate your growth.</h2>
          <p>CybaKong brings your learning and security activities together, so you can recognise what you have achieved and see where to grow next.</p>
          <a className="ct-landing-progress-cta" href="/pi/dashboard/profile">Explore your progress <ArrowUpRight size={16} /></a>
        </div>
        <div className="ct-landing-progress-grid">
          <article className="ct-landing-progress-card ct-progress-xp">
            <span className="ct-landing-progress-icon"><Zap size={22} /></span>
            <span className="ct-landing-progress-kicker">EXPERIENCE & LEVELS</span>
            <h3>Build momentum</h3>
            <p>Follow your experience points and level progression as you take part in eligible CybaKong activities.</p>
          </article>
          <article className="ct-landing-progress-card ct-progress-learning">
            <span className="ct-landing-progress-icon"><TrendingUp size={22} /></span>
            <span className="ct-landing-progress-kicker">LEARNING MILESTONES</span>
            <h3>Measure what you complete</h3>
            <p>Keep track of completed lessons and simulations, and monitor your progress through your learning journey.</p>
          </article>
          <article className="ct-landing-progress-card ct-progress-streak">
            <span className="ct-landing-progress-icon"><Activity size={22} /></span>
            <span className="ct-landing-progress-kicker">CONSISTENCY</span>
            <h3>Build safer habits</h3>
            <p>See your current activity streak and your personal best as you keep showing up to learn and practise.</p>
          </article>
          <article className="ct-landing-progress-card ct-progress-achievements">
            <span className="ct-landing-progress-icon"><Award size={22} /></span>
            <span className="ct-landing-progress-kicker">ACHIEVEMENTS</span>
            <h3>Recognise your effort</h3>
            <p>Unlock achievements through supported learning, challenges and participation across CybaKong.</p>
          </article>
        </div>
        <div className="ct-landing-progress-footer">
          <span><ShieldCheck size={16} /> Your dashboard reflects your own recorded activity.</span>
          <a href="/pi/dashboard/security/progress">View security progress <ArrowRight size={15} /></a>
          <a href="/pi/dashboard/activity">See activity history <ArrowRight size={15} /></a>
        </div>
      </section>

      <section className="ct-landing-trust" id="why-cybertrust" aria-labelledby="ct-trust-title">
        <div className="ct-landing-trust-heading">
          <span className="ct-landing-eyebrow">WHY CYBAKONG</span>
          <h2 id="ct-trust-title">Build confidence through knowledge, practice and safer habits.</h2>
          <p>Cybersecurity is not just about knowing the names of threats. It is about recognising warning signs, making informed decisions and knowing what to do next.</p>
        </div>
        <div className="ct-landing-trust-grid">
          <article className="ct-landing-trust-card">
            <span className="ct-landing-trust-icon"><BookOpen size={22} /></span>
            <h3>Learn with structure</h3>
            <p>Follow guided learning paths and practical lessons designed to build understanding step by step.</p>
          </article>
          <article className="ct-landing-trust-card">
            <span className="ct-landing-trust-icon"><ScanEye size={22} /></span>
            <h3>Practise real decisions</h3>
            <p>Explore realistic security situations and practise identifying risks before deciding how to respond.</p>
          </article>
          <article className="ct-landing-trust-card">
            <span className="ct-landing-trust-icon"><ShieldCheck size={22} /></span>
            <h3>Put protection into action</h3>
            <p>Use personal security reviews and learning activities to identify practical ways to strengthen your digital safety.</p>
          </article>
          <article className="ct-landing-trust-card">
            <span className="ct-landing-trust-icon"><Activity size={22} /></span>
            <h3>See your development</h3>
            <p>Review your recorded progress, achievements and activity as you continue your CybaKong journey.</p>
          </article>
        </div>
        <div className="ct-landing-trust-note">
          <span className="ct-landing-trust-note-icon"><LockKeyhole size={19} /></span>
          <div>
            <strong>Clear identity. Clear expectations.</strong>
            <p>CybaKong is developed by Verify Before You Trust Ltd. and offers Pi Network sign-in integration. It is an independent platform, not an official Pi Network security service or endorsement. CybaKong will never ask you to disclose your wallet passphrase or private keys.</p>
          </div>
        </div>
      </section>

      <section className="ct-landing-journey" id="journey">
        <div className="ct-landing-section-head">
          <span className="ct-landing-eyebrow">YOUR FIRST STEPS</span>
          <h2>From visitor to active learner.</h2>
          <p>Getting started is straightforward. Connect, choose an experience and keep building your skills.</p>
        </div>
        <div className="ct-landing-steps">
          {displayJourney.map((step) => {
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
        <div className="ct-landing-journey-action">
          <div><strong>Ready to take your first step?</strong><span>{isPublicHost ? "Create your account to enter your personalised CybaKong workspace." : "Connect with Pi to enter your personalised CybaKong workspace."}</span></div>
          <a href="#join">{isPublicHost ? "Create your account" : "Sign in and get started"} <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="ct-landing-final">
        <div><span className="ct-landing-eyebrow">YOUR SECURITY JOURNEY STARTS HERE</span><h2>Make your next digital decision a safer one.</h2><p>Start learning, practise your response to threats and build stronger security habits with CybaKong.</p></div>
        <a href="#join" className="ct-landing-final-cta">Get started with CybaKong <ArrowUpRight size={17} /></a>
      </section>

      <footer className="cybertrust-footer ct-landing-footer">
        <strong>CybaKong</strong>
        <span>Built by Verify Before You Trust Ltd.</span>
        <span>{isPublicHost ? "Secure access with your email account." : "Account identity is verified by Pi Network."}</span>
        <span className="ct-landing-footer-tag">STOP. VERIFY. STAY SAFE.</span>
      </footer>
    </main>
  );
}
