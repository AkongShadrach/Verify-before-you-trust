import Link from "next/link";
import type { CSSProperties } from "react";
import { PublicStats } from "@/components/PublicStats";
import { Building2, Compass, Link2, LockKeyhole, MessageCircleWarning, ShieldCheck, Siren, UserRoundCheck, WalletCards } from "lucide-react";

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
  { year: "2027", title: "Build the Foundation", description: "Make practical cybersecurity education accessible through schools, communities and the VERIFY BEFORE YOU TRUST platform.", goals: ["Expand cybersecurity awareness programmes.", "Take digital-safety education into schools and communities.", "Grow practical guides, checklists and learning resources.", "Begin building partnerships with schools, organisations and community groups."], outcome: "Help more people recognize digital danger before becoming victims." },
  { year: "2028", title: "Expand the Reach", description: "Take practical cybersecurity awareness further, reaching more people and strengthening community and institutional partnerships.", goals: ["Expand school and community outreach.", "Reach more young people, families and small businesses.", "Develop more practical cybersecurity learning experiences.", "Build a growing network committed to digital safety."], outcome: "Make digital safety a normal part of everyday life." },
  { year: "2029", title: "Build Digital Confidence", description: "Move beyond awareness and help people develop the practical skills to identify, question, verify and respond to digital threats.", goals: ["Expand scenario-based cybersecurity education.", "Introduce more interactive learning and simulations.", "Help young people develop safer digital habits.", "Support organisations in strengthening cybersecurity awareness."], outcome: "Move people from knowing about cyber threats to knowing how to respond to them." },
  { year: "2030", title: "Scale the Mission", description: "Build a growing ecosystem for practical cybersecurity education and awareness, extending the mission from Nigeria toward a wider African reach.", goals: ["Expand our reach across Africa.", "Strengthen educational and community partnerships.", "Scale practical cybersecurity education and accessible resources.", "Use real-world experience and data to continuously improve our programmes."], outcome: "Help build a safer, more digitally confident Africa." },
];

const roadmapStyle: Record<string, CSSProperties> = {
  section: { background: "#0b3d5c", color: "#fff", padding: "72px 24px" },
  inner: { maxWidth: "1180px", margin: "0 auto" },
  header: { display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: "60px", alignItems: "end", marginBottom: "42px" },
  period: { fontSize: "clamp(3rem, 7vw, 6.5rem)", lineHeight: .9, letterSpacing: "-.07em", fontWeight: 900, margin: "0 0 18px" },
  title: { fontSize: "clamp(2.2rem, 4vw, 4rem)", lineHeight: 1, letterSpacing: "-.055em", margin: 0 },
  muted: { color: "#c7dbe6" },
  progress: { display: "flex", gap: "18px", alignItems: "center", flexWrap: "wrap", padding: "16px 0 28px", borderBottom: "1px solid rgba(255,255,255,.18)", color: "#f4b400", fontSize: ".68rem", letterSpacing: ".13em", fontWeight: 900 },
  item: { display: "grid", gridTemplateColumns: "110px 1fr", gap: "24px" },
  year: { color: "#f4b400", fontWeight: 900, fontSize: "1.1rem", paddingTop: "28px" },
  card: { padding: "28px 0 38px", borderBottom: "1px solid rgba(255,255,255,.14)" },
  h3: { margin: 0, fontSize: "clamp(1.4rem, 2.4vw, 2.2rem)", textTransform: "uppercase", letterSpacing: "-.035em" },
  outcome: { marginTop: "20px", padding: "15px 17px", borderLeft: "3px solid #f4b400", background: "rgba(255,255,255,.06)", display: "grid", gap: "5px" },
  small: { color: "#f4b400", fontSize: ".63rem", letterSpacing: ".14em", fontWeight: 900 },
  vision: { marginTop: "55px", textAlign: "center", paddingTop: "25px" },
  visionTitle: { fontSize: "clamp(2rem, 4vw, 3.7rem)", lineHeight: 1.04, letterSpacing: "-.055em", maxWidth: "900px", margin: "0 auto 14px" },
  visionRule: { color: "#f4b400", fontSize: "clamp(2rem, 5vw, 4.5rem)", fontWeight: 900, letterSpacing: "-.06em", lineHeight: 1 },
};

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <div className="eyebrow">CYBERSECURITY AWARENESS • GUIDANCE • RESPONSE</div>
          <h1>Something suspicious happened?<br /><span>Don&apos;t guess. Verify.</span></h1>
          <p className="lead">Practical cybersecurity guidance for scams, compromised accounts, phones, payments, crypto, privacy and business security.</p>
          <div className="actions"><Link className="button primary" href="/verify">VERIFY THIS</Link><Link className="button secondary" href="/assistant">ASK THE SECURITY ASSISTANT</Link></div>
          <b className="principle">STOP. VERIFY. THEN TRUST.</b>
        </div>
        <div className="panel">
          <small>START HERE</small><h2>What happened?</h2>
          <p>Choose the situation closest to yours. You do not need to know the cybersecurity term first.</p>
          <div className="action-grid">{actions.map((action) => { const Icon = action.icon; return <Link className="action" href={action.href} key={action.title}><span aria-hidden="true" style={{display:"inline-flex",alignItems:"center",justifyContent:"center"}}><Icon size={20} strokeWidth={1.9}/></span><b>{action.title}</b><em aria-hidden="true">→</em></Link>; })}</div>
        </div>
      </section>
      <div className="trust">Practical · Beginner-friendly · Nigeria + Africa aware · Safety-first · Human escalation</div>
      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">THE PLATFORM</div><h2>From uncertainty to a safer next step.</h2></div><p>Understand the risk, explain it clearly, take a safer action, then practice and improve.</p></div>
        <div className="grid">{features.map((feature) => <Link className="card" href={feature.href} key={feature.title}><h3>{feature.title}</h3><p>{feature.description}</p><strong>{feature.action}</strong></Link>)}</div>
      </section>
      <section className="section">
        <div className="card" style={{borderTop:"4px solid #0b4f71",background:"#f8fbfc"}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:"1rem",flexWrap:"wrap"}}>
            <div style={{width:"3.5rem",height:"3.5rem",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"0.8rem",background:"#eef7f8",color:"#0b4f71",flexShrink:0}}><LockKeyhole size={29} strokeWidth={1.8} aria-hidden="true"/></div>
            <div style={{flex:1,minWidth:"240px"}}><div className="eyebrow">PROTECT WHAT MATTERS</div><h2 style={{marginTop:"0.35rem"}}>Secure Your Accounts</h2><p>Protect your banking, social media, email, crypto/Web3, password manager and cloud-storage accounts with practical, step-by-step guidance.</p><div className="actions"><Link className="button primary" href="/secure-accounts">SECURE MY ACCOUNTS →</Link></div></div>
          </div>
        </div>
      </section>
      <PublicStats />

      <section style={roadmapStyle.section} aria-labelledby="roadmap-heading">
        <div style={roadmapStyle.inner}>
          <div style={roadmapStyle.header}>
            <div><div className="eyebrow" style={{color:"#8fc4d8"}}>OUR ROADMAP</div><div style={roadmapStyle.period}>2027—2030</div><h2 id="roadmap-heading" style={roadmapStyle.title}>Building a safer, more digitally confident Africa.</h2></div>
            <p style={roadmapStyle.muted}>Our journey is bigger than telling people that cyber threats exist. We aim to give people the knowledge, practical skills and confidence to recognize risks, make safer decisions and respond when things go wrong.</p>
          </div>
          <div style={roadmapStyle.progress}><span>FOUNDATION</span><span>→</span><span>EXPANSION</span><span>→</span><span>CAPABILITY</span><span>→</span><span>SCALE</span></div>
          <div>{roadmap.map((item) => <article key={item.year} style={roadmapStyle.item}><div style={roadmapStyle.year}>{item.year}</div><div style={roadmapStyle.card}><h3 style={roadmapStyle.h3}>{item.title}</h3><p style={roadmapStyle.muted}>{item.description}</p><ul style={{paddingLeft:"1.1rem",color:"#e8f2f6",display:"grid",gap:"7px"}}>{item.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul><div style={roadmapStyle.outcome}><small style={roadmapStyle.small}>OUR GOAL</small><strong>{item.outcome}</strong></div></div></article>)}</div>
          <div style={roadmapStyle.vision}><div className="eyebrow gold">THE FUTURE WE ARE BUILDING</div><h3 style={roadmapStyle.visionTitle}>Cybersecurity education should not be a privilege reserved for experts.</h3><p style={roadmapStyle.muted}>It should be understandable, practical and accessible to everyone.</p><div style={roadmapStyle.visionRule}>VERIFY BEFORE YOU TRUST</div><span style={{display:"block",color:"#9fbfcd",fontSize:".8rem",marginTop:"12px"}}>Building the knowledge to stay safer in a connected world.</span></div>
        </div>
      </section>

      <section className="dark"><div><div className="eyebrow gold">THE RULE</div><h2>Urgency is not proof.</h2><p>When money, passwords, codes, recovery phrases or access are involved, slow down and verify through a trusted channel.</p></div><div className="rule">VERIFY<br />BEFORE<br />YOU TRUST.</div></section>
    </main>
  );
}
