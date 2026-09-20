import Link from "next/link";
import { PublicStats } from "@/components/PublicStats";
import RoadmapScroll from "@/components/RoadmapScroll";
import ScrollReveal from "@/components/ScrollReveal";
import { Building2, Compass, FileWarning, Link2, LockKeyhole, Mail, MapPin, MessageCircleWarning, Phone, ShieldCheck, Siren, UserRoundCheck, WalletCards } from "lucide-react";

const actions = [
  { icon: MessageCircleWarning, title: "Suspicious message", href: "/analyzer" },
  { icon: Siren, title: "Something happened", href: "/emergency" },
  { icon: Link2, title: "Verify a link", href: "/link-checker" },
  { icon: ShieldCheck, title: "Check my security", href: "/assessment" },
  { icon: ShieldCheck, title: "Test my security", href: "/simulations" },
  { icon: WalletCards, title: "Crypto problem", href: "/crypto/troubleshooting" },
  { icon: Building2, title: "Protect my business", href: "/business" },
  { icon: LockKeyhole, title: "Protect my accounts", href: "/secure-accounts" },
  { icon: Compass, title: "I don't know where to start", href: "/verify" },
  { icon: UserRoundCheck, title: "Need professional help", href: "/consultancy" },
  { icon: FileWarning, title: "Report an incident", href: "/incidents/submit", danger: true },
];

const features = [
  { title: "Verify This", description: "Have something suspicious in front of you? Get a guided way to assess it before you act.", href: "/verify", action: "Verify something →" },
  { title: "Scam Analyzer", description: "Examine suspicious messages, offers and situations for common warning signs before acting.", href: "/analyzer", action: "Analyze a scam →" },
  { title: "Simulation Lab", description: "Practice realistic cybersecurity decisions before you face them in real life.", href: "/simulations", action: "Try a simulation →" },
  { title: "Security Emergency Center", description: "Find the safest next steps when you think something has already gone wrong.", href: "/emergency", action: "Get emergency guidance →" },
  { title: "Security Health", description: "Check your security habits and identify the areas that need the most attention.", href: "/assessment", action: "Check my security →" },
  { title: "Knowledge Center", description: "Learn practical cybersecurity concepts, explained in simple and useful terms.", href: "/knowledge", action: "Start learning →" },
];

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
          <div className="action-grid">{actions.map((action) => { const Icon = action.icon; const dangerStyle = action.danger ? { background: "#a93535", borderColor: "#a93535", color: "#fff" } : undefined; return <Link className="action" href={action.href} key={action.title} style={dangerStyle}><span aria-hidden="true" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",color:action.danger ? "#fff" : undefined}}><Icon size={20} strokeWidth={1.9}/></span><b style={action.danger ? {color:"#fff"} : undefined}>{action.title}</b><em aria-hidden="true" style={action.danger ? {color:"#fff"} : undefined}>→</em></Link>; })}</div>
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
      <div className="homepage-closing-zone">
      <ScrollReveal><PublicStats /></ScrollReveal>
      <ScrollReveal><RoadmapScroll /></ScrollReveal>
      <ScrollReveal>
        <section className="section partnership-section">
          <div className="partnership-shell">
            <div className="partnership-orbit" aria-hidden="true"><span>PARTNER</span><span>COLLABORATE</span><span>IMPACT</span></div>
            <div className="partnership-content">
              <div className="eyebrow partnership-eyebrow">PARTNER WITH US</div>
              <h2>Help us build a safer digital culture.</h2>
              <p className="partnership-lead">
                VERIFY BEFORE YOU TRUST is open to meaningful partnerships with schools,
                businesses, community organizations, NGOs, technology companies,
                financial institutions and other groups working to improve digital safety.
              </p>
              <div className="partnership-grid">
                <div className="partnership-item">
                  <span className="partnership-number">01</span>
                  <div><h3>Schools &amp; Communities</h3><p>Cybersecurity education, workshops and awareness programmes.</p></div>
                </div>
                <div className="partnership-item">
                  <span className="partnership-number">02</span>
                  <div><h3>Businesses &amp; Organizations</h3><p>Staff awareness, digital safety education and practical security guidance.</p></div>
                </div>
                <div className="partnership-item">
                  <span className="partnership-number">03</span>
                  <div><h3>NGOs &amp; Funders</h3><p>Support scalable cybersecurity awareness and community impact programmes.</p></div>
                </div>
                <div className="partnership-item">
                  <span className="partnership-number">04</span>
                  <div><h3>Technology &amp; Professional Partners</h3><p>Collaborate on tools, research, education and digital safety initiatives.</p></div>
                </div>
              </div>
              <div className="partnership-action">
                <a className="button primary partnership-button" href="mailto:consultant@verifybeforeyoutrust.com?subject=Partnership%20with%20VERIFY%20BEFORE%20YOU%20TRUST">
                  START A PARTNERSHIP CONVERSATION →
                </a>
                <span>Let&apos;s explore what we can build together.</span>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="section sponsor-home-section">
          <div className="sponsor-home-shell">
            <div className="sponsor-home-mark" aria-hidden="true">♥</div>
            <div className="sponsor-home-copy">
              <div className="eyebrow">SUPPORT THE MISSION</div>
              <h2>Become a Sponsor.</h2>
              <p>
                Help us keep building and expand practical cybersecurity education
                across Nigeria and Africa. Whether you can provide funding, sponsor
                an outreach programme, support educational resources or contribute
                in another meaningful way, we&apos;d like to hear from you.
              </p>
              <div className="sponsor-home-actions">
                <Link className="button primary" href="/sponsor">BECOME A SPONSOR →</Link>
                <span>Support the mission in a way that works for you.</span>
              </div>
            </div>
          </div>
          <style jsx>{`
            .sponsor-home-shell{position:relative;overflow:hidden;display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:center;max-width:1120px;margin:0 auto;padding:34px;border:1px solid rgba(244,180,0,.58);border-radius:28px;background:radial-gradient(circle at 88% 20%,rgba(244,180,0,.13),transparent 25%),linear-gradient(145deg,#0b2924,#0b4a60);box-shadow:0 22px 55px rgba(7,30,28,.13)}
            .sponsor-home-shell:before{content:"";position:absolute;inset:10px;border:1px solid rgba(244,180,0,.18);border-radius:20px;pointer-events:none}
            .sponsor-home-mark{position:relative;z-index:1;width:78px;height:78px;border-radius:22px;display:grid;place-items:center;background:rgba(244,180,0,.1);border:1px solid rgba(244,180,0,.45);color:#f4b400;font-size:2rem;box-shadow:0 0 35px rgba(244,180,0,.1)}
            .sponsor-home-copy{position:relative;z-index:1}.sponsor-home-copy .eyebrow{color:#f4b400}.sponsor-home-copy h2{color:#fff;font-size:clamp(2.5rem,6vw,4.8rem);line-height:.95;letter-spacing:-.05em;margin:.25rem 0 .8rem}.sponsor-home-copy p{color:#d4e4e8;max-width:780px;line-height:1.75;margin:0}.sponsor-home-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:22px}.sponsor-home-actions .button{background:#c98700;border-color:#c98700;color:#fff}.sponsor-home-actions span{color:#cbdde2;font-weight:700}
            @media(max-width:600px){.sponsor-home-shell{grid-template-columns:1fr;padding:24px}.sponsor-home-mark{width:64px;height:64px}.sponsor-home-copy h2{font-size:3rem}.sponsor-home-actions{align-items:flex-start;flex-direction:column}.sponsor-home-actions .button{width:100%;text-align:center}}
          `}</style>
        </section>
      </ScrollReveal>
      <ScrollReveal className="scroll-reveal-delayed">
        <section className="section contact-section">
          <div className="contact-shell">
            <div className="contact-heading">
              <div>
                <div className="eyebrow contact-eyebrow">GET IN TOUCH</div>
                <h2>Talk to VERIFY BEFORE YOU TRUST.</h2>
              </div>
              <p>For cybersecurity awareness, education, partnerships and professional support, reach us through the details below.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-icon"><MapPin size={24} strokeWidth={1.8} aria-hidden="true" /></div>
                <div className="contact-card-copy">
                  <span>OUR OFFICE</span>
                  <h3>Visit us</h3>
                  <p>No. 4 Ikom–Calabar Road, Ntamkpo, Ugep, Cross River State, Nigeria</p>
                </div>
              </div>
              <a className="contact-card" href="tel:+2348021453679">
                <div className="contact-icon"><Phone size={24} strokeWidth={1.8} aria-hidden="true" /></div>
                <div className="contact-card-copy">
                  <span>PHONE</span>
                  <h3>Call us</h3>
                  <p>+234 802 145 3679</p>
                </div>
              </a>
              <a className="contact-card" href="mailto:consultant@verifybeforeyoutrust.com">
                <div className="contact-icon"><Mail size={24} strokeWidth={1.8} aria-hidden="true" /></div>
                <div className="contact-card-copy">
                  <span>EMAIL</span>
                  <h3>Email us</h3>
                  <p>consultant@verifybeforeyoutrust.com</p>
                </div>
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>
      <ScrollReveal>
        <section className="dark" style={{borderTop:"5px solid #f4b400",background:"#171b18",paddingTop:"72px"}}><div><div className="eyebrow gold">THE RULE</div><h2>Urgency is not proof.</h2><p>When money, passwords, codes, recovery phrases or access are involved, slow down and verify through a trusted channel.</p></div><div className="rule">VERIFY<br />BEFORE<br />YOU TRUST.</div></section>
      </ScrollReveal>
      </div>
    </main>
  );
}
