import Link from "next/link";
import { PublicStats } from "@/components/PublicStats";
import {
  Building2,
  Compass,
  Link2,
  LockKeyhole,
  MessageCircleWarning,
  ShieldCheck,
  Siren,
  UserRoundCheck,
  WalletCards,
} from "lucide-react";

const actions = [
  { icon: MessageCircleWarning, title: "Suspicious message", href: "/analyzer" },
  { icon: Siren, title: "Something happened", href: "/emergency" },
  { icon: Link2, title: "Verify a link", href: "/link-checker" },
  { icon: ShieldCheck, title: "Check my security", href: "/assessment" },
  { icon: WalletCards, title: "Crypto problem", href: "/crypto/troubleshooting" },
  { icon: Building2, title: "Protect my business", href: "/business" },
  { icon: UserRoundCheck, title: "Need professional help", href: "/consultancy" },
  { icon: Compass, title: "I don't know where to start", href: "/verify" },
];

const features = [
  { title: "Verify This", description: "Have something suspicious in front of you? Get a guided way to assess it before you act.", href: "/verify", action: "Verify something →" },
  { title: "Scam Analyzer", description: "Examine suspicious messages, offers and situations for common warning signs before acting.", href: "/analyzer", action: "Analyze a scam →" },
  { title: "Simulation Lab", description: "Practice realistic cybersecurity decisions before you face them in real life.", href: "/simulations", action: "Try a simulation →" },
  { title: "Security Emergency Center", description: "Find the safest next steps when you think something has already gone wrong.", href: "/emergency", action: "Get emergency guidance →" },
  { title: "Security Health", description: "Check your security habits and identify the areas that need the most attention.", href: "/assessment", action: "Check my security →" },
  { title: "Knowledge Center", description: "Learn practical cybersecurity concepts, explained in simple and useful terms.", href: "/knowledge", action: "Start learning →" },
];

const roadmap = [
  {
    year: "2027",
    title: "Build the Foundation",
    description: "Make practical cybersecurity education accessible through schools, communities and the VERIFY BEFORE YOU TRUST platform.",
    goals: ["Expand cybersecurity awareness programmes.", "Take digital-safety education into schools and communities.", "Grow practical guides, checklists and learning resources.", "Begin building partnerships with schools, organisations and community groups."],
    outcome: "Help more people recognize digital danger before becoming victims.",
  },
  {
    year: "2028",
    title: "Expand the Reach",
    description: "Take practical cybersecurity awareness further, reaching more people and strengthening community and institutional partnerships.",
    goals: ["Expand school and community outreach.", "Reach more young people, families and small businesses.", "Develop more practical cybersecurity learning experiences.", "Build a growing network committed to digital safety."],
    outcome: "Make digital safety a normal part of everyday life.",
  },
  {
    year: "2029",
    title: "Build Digital Confidence",
    description: "Move beyond awareness and help people develop the practical skills to identify, question, verify and respond to digital threats.",
    goals: ["Expand scenario-based cybersecurity education.", "Introduce more interactive learning and simulations.", "Help young people develop safer digital habits.", "Support organisations in strengthening cybersecurity awareness."],
    outcome: "Move people from knowing about cyber threats to knowing how to respond to them.",
  },
  {
    year: "2030",
    title: "Scale the Mission",
    description: "Build a growing ecosystem for practical cybersecurity education and awareness, extending the mission from Nigeria toward a wider African reach.",
    goals: ["Expand our reach across Africa.", "Strengthen educational and community partnerships.", "Scale practical cybersecurity education and accessible resources.", "Use real-world experience and data to continuously improve our programmes."],
    outcome: "Help build a safer, more digitally confident Africa.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <div className="eyebrow">CYBERSECURITY AWARENESS • GUIDANCE • RESPONSE</div>
          <h1>Something suspicious happened?<br /><span>Don&apos;t guess. Verify.</span></h1>
          <p className="lead">Practical cybersecurity guidance for scams, compromised accounts, phones, payments, crypto, privacy and business security.</p>
          <div className="actions">
            <Link className="button primary" href="/verify">VERIFY THIS</Link>
            <Link className="button secondary" href="/assistant">ASK THE SECURITY ASSISTANT</Link>
          </div>
          <b className="principle">STOP. VERIFY. THEN TRUST.</b>
        </div>

        <div className="panel">
          <small>START HERE</small>
          <h2>What happened?</h2>
          <p>Choose the situation closest to yours. You do not need to know the cybersecurity term first.</p>
          <div className="action-grid">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <Link className="action" href={action.href} key={action.title}>
                  <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon size={20} strokeWidth={1.9} /></span>
                  <b>{action.title}</b>
                  <em aria-hidden="true">→</em>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="trust">Practical · Beginner-friendly · Nigeria + Africa aware · Safety-first · Human escalation</div>

      <section className="section">
        <div className="section-intro">
          <div><div className="eyebrow">THE PLATFORM</div><h2>From uncertainty to a safer next step.</h2></div>
          <p>Understand the risk, explain it clearly, take a safer action, then practice and improve.</p>
        </div>
        <div className="grid">
          {features.map((feature) => (
            <Link className="card" href={feature.href} key={feature.title}>
              <h3>{feature.title}</h3><p>{feature.description}</p><strong>{feature.action}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="card" style={{ borderTop: "4px solid #0b4f71", background: "#f8fbfc" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
            <div style={{ width: "3.5rem", height: "3.5rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.8rem", background: "#eef7f8", color: "#0b4f71", flexShrink: 0 }}>
              <LockKeyhole size={29} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div style={{ flex: 1, minWidth: "240px" }}>
              <div className="eyebrow">PROTECT WHAT MATTERS</div>
              <h2 style={{ marginTop: "0.35rem" }}>Secure Your Accounts</h2>
              <p>Protect your banking, social media, email, crypto/Web3, password manager and cloud-storage accounts with practical, step-by-step guidance.</p>
              <div className="actions"><Link className="button primary" href="/secure-accounts">SECURE MY ACCOUNTS →</Link></div>
            </div>
          </div>
        </div>
      </section>

      <PublicStats />

      {/* Roadmap is intentionally separate from Impact. Impact can be updated later with verified outreach data. */}
      <section className="roadmap-section" aria-labelledby="roadmap-heading">
        <div className="roadmap-inner">
          <div className="roadmap-header">
            <div>
              <div className="eyebrow">OUR ROADMAP</div>
              <div className="roadmap-period">2027—2030</div>
              <h2 id="roadmap-heading">Building a safer, more digitally confident Africa.</h2>
            </div>
            <p>Our journey is bigger than telling people that cyber threats exist. We aim to give people the knowledge, practical skills and confidence to recognize risks, make safer decisions and respond when things go wrong.</p>
          </div>

          <div className="roadmap-progress" aria-hidden="true">
            <span>FOUNDATION</span><i>→</i><span>EXPANSION</span><i>→</i><span>CAPABILITY</span><i>→</i><span>SCALE</span>
          </div>

          <div className="roadmap-list">
            {roadmap.map((item, index) => (
              <article className="roadmap-item" key={item.year}>
                <div className="roadmap-marker"><span>{item.year}</span>{index < roadmap.length - 1 && <b />}</div>
                <div className="roadmap-card">
                  <div className="roadmap-card-top"><span className="roadmap-number">0{index + 1}</span><h3>{item.title}</h3></div>
                  <p className="roadmap-description">{item.description}</p>
                  <ul>{item.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul>
                  <div className="roadmap-outcome"><small>OUR GOAL</small><strong>{item.outcome}</strong></div>
                </div>
              </article>
            ))}
          </div>

          <div className="roadmap-vision">
            <div className="eyebrow gold">THE FUTURE WE ARE BUILDING</div>
            <h3>Cybersecurity education should not be a privilege reserved for experts.</h3>
            <p>It should be understandable, practical and accessible to everyone.</p>
            <div className="roadmap-vision-rule">VERIFY BEFORE YOU TRUST</div>
            <span>Building the knowledge to stay safer in a connected world.</span>
          </div>
        </div>
      </section>

      <section className="dark">
        <div><div className="eyebrow gold">THE RULE</div><h2>Urgency is not proof.</h2><p>When money, passwords, codes, recovery phrases or access are involved, slow down and verify through a trusted channel.</p></div>
        <div className="rule">VERIFY<br />BEFORE<br />YOU TRUST.</div>
      </section>

      <style jsx global>{`
        .roadmap-section { background: #0b3d5c; color: #fff; padding: 88px 24px; overflow: hidden; }
        .roadmap-inner { max-width: 1180px; margin: 0 auto; }
        .roadmap-header { display: grid; grid-template-columns: 1.1fr .9fr; gap: 70px; align-items: end; margin-bottom: 52px; }
        .roadmap-header .eyebrow { color: #8fc4d8; }
        .roadmap-period { font-size: clamp(3rem, 7vw, 6.8rem); line-height: .9; letter-spacing: -.07em; font-weight: 900; margin: 0 0 18px; }
        .roadmap-header h2 { font-size: clamp(2.2rem, 4vw, 4rem); line-height: 1; letter-spacing: -.055em; margin: 0; max-width: 780px; }
        .roadmap-header > p { color: #c7dbe6; margin: 0; font-size: 1.05rem; max-width: 560px; }
        .roadmap-progress { display: flex; align-items: center; gap: 18px; padding: 16px 0 34px; border-bottom: 1px solid rgba(255,255,255,.18); color: #f4b400; font-size: .68rem; letter-spacing: .13em; font-weight: 900; flex-wrap: wrap; }
        .roadmap-progress i { font-style: normal; color: #7faabd; }
        .roadmap-list { padding-top: 10px; }
        .roadmap-item { display: grid; grid-template-columns: 130px 1fr; gap: 28px; position: relative; }
        .roadmap-marker { position: relative; padding-top: 30px; color: #f4b400; font-weight: 900; font-size: 1.15rem; }
        .roadmap-marker b { position: absolute; left: 7px; top: 64px; bottom: 0; width: 1px; background: rgba(255,255,255,.2); }
        .roadmap-item:last-child .roadmap-marker b { display: none; }
        .roadmap-card { padding: 30px 0 44px; border-bottom: 1px solid rgba(255,255,255,.14); }
        .roadmap-card-top { display: flex; gap: 18px; align-items: baseline; }
        .roadmap-number { color: #7faabd; font-size: .68rem; font-weight: 900; letter-spacing: .12em; }
        .roadmap-card h3 { margin: 0; text-transform: uppercase; font-size: clamp(1.45rem, 2.4vw, 2.25rem); letter-spacing: -.035em; }
        .roadmap-description { color: #c7dbe6; max-width: 780px; margin: 12px 0 18px; }
        .roadmap-card ul { margin: 0; padding-left: 1.1rem; color: #e8f2f6; display: grid; gap: 7px; max-width: 850px; }
        .roadmap-outcome { margin-top: 22px; padding: 16px 18px; border-left: 3px solid #f4b400; background: rgba(255,255,255,.06); display: grid; gap: 5px; max-width: 850px; }
        .roadmap-outcome small { color: #f4b400; font-size: .63rem; letter-spacing: .14em; font-weight: 900; }
        .roadmap-outcome strong { color: #fff; }
        .roadmap-vision { margin-top: 62px; padding: 55px 0 10px; text-align: center; }
        .roadmap-vision h3 { font-size: clamp(2rem, 4vw, 3.8rem); line-height: 1.04; letter-spacing: -.055em; max-width: 900px; margin: 0 auto 14px; }
        .roadmap-vision p { color: #c7dbe6; font-size: 1.05rem; margin: 0 auto 32px; }
        .roadmap-vision-rule { color: #f4b400; font-size: clamp(2rem, 5vw, 4.5rem); font-weight: 900; letter-spacing: -.06em; line-height: 1; }
        .roadmap-vision span { display: block; color: #9fbfcd; font-size: .8rem; margin-top: 12px; }
        @media (max-width: 760px) {
          .roadmap-section { padding: 64px 20px; }
          .roadmap-header { grid-template-columns: 1fr; gap: 24px; margin-bottom: 38px; }
          .roadmap-period { font-size: clamp(3.2rem, 18vw, 5.5rem); }
          .roadmap-progress { gap: 9px; font-size: .58rem; }
          .roadmap-progress i { display: none; }
          .roadmap-item { grid-template-columns: 72px 1fr; gap: 15px; }
          .roadmap-marker { font-size: .9rem; padding-top: 26px; }
          .roadmap-marker b { left: 4px; top: 57px; }
          .roadmap-card { padding: 26px 0 34px; }
          .roadmap-card-top { gap: 10px; align-items: center; }
          .roadmap-number { display: none; }
          .roadmap-card h3 { font-size: 1.35rem; }
          .roadmap-description, .roadmap-card li { font-size: .9rem; }
          .roadmap-vision { margin-top: 40px; padding-top: 42px; }
          .roadmap-vision-rule { font-size: clamp(1.9rem, 10vw, 3.3rem); }
        }
      `}</style>
    </main>
  );
}
