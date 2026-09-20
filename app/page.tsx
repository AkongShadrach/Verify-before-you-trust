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
        <div className="closing-ambient" aria-hidden="true">
          <span className="closing-orbit closing-orbit-1" />
          <span className="closing-orbit closing-orbit-2" />
          <span className="closing-orbit closing-orbit-3" />
          <span className="closing-glow closing-glow-1" />
          <span className="closing-glow closing-glow-2" />
          {Array.from({ length: 18 }, (_, index) => (
            <span className={`closing-particle closing-particle-${index + 1}`} key={index} />
          ))}
        </div>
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
      <style jsx global>{`
        .homepage-closing-zone {
          position: relative !important;
          overflow: hidden;
          isolation: isolate;
          padding-top: 44px !important;
          padding-bottom: 70px !important;
          background:
            radial-gradient(circle at 8% 18%, rgba(244,180,0,.13), transparent 22%),
            radial-gradient(circle at 92% 38%, rgba(30,150,125,.15), transparent 24%),
            radial-gradient(circle at 50% 68%, rgba(244,180,0,.07), transparent 30%),
            linear-gradient(180deg, #071c24 0%, #082b35 32%, #073b49 68%, #061d28 100%) !important;
        }

        .homepage-closing-zone::before {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(115deg, transparent 0 18%, rgba(244,180,0,.08) 18.1%, transparent 18.3% 100%),
            linear-gradient(66deg, transparent 0 74%, rgba(244,180,0,.06) 74.1%, transparent 74.3% 100%);
          opacity: .8;
          z-index: 0;
        }

        .homepage-closing-zone::after {
          content: "";
          position: absolute;
          left: -8%;
          right: -8%;
          bottom: 0;
          height: 240px;
          pointer-events: none;
          background: radial-gradient(ellipse at center bottom, rgba(244,180,0,.10), transparent 68%);
          z-index: 0;
        }

        .homepage-closing-zone > .scroll-reveal,
        .homepage-closing-zone > .scroll-reveal > * {
          position: relative;
          z-index: 2;
        }

        .closing-ambient {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 1;
        }

        .closing-orbit {
          position: absolute;
          border: 1px solid rgba(244,180,0,.28);
          border-radius: 50%;
          transform: rotate(-16deg);
          box-shadow: 0 0 28px rgba(244,180,0,.05);
        }

        .closing-orbit-1 {
          width: 620px;
          height: 620px;
          left: -250px;
          top: 7%;
        }

        .closing-orbit-2 {
          width: 760px;
          height: 760px;
          right: -330px;
          top: 27%;
          transform: rotate(21deg);
        }

        .closing-orbit-3 {
          width: 900px;
          height: 900px;
          left: 18%;
          bottom: -650px;
          opacity: .45;
        }

        .closing-glow {
          position: absolute;
          width: 240px;
          height: 240px;
          border-radius: 50%;
          filter: blur(18px);
          background: radial-gradient(circle, rgba(244,180,0,.18), transparent 68%);
          animation: closingGlow 8s ease-in-out infinite alternate;
        }

        .closing-glow-1 { left: 3%; top: 28%; }
        .closing-glow-2 { right: 2%; top: 58%; animation-delay: -4s; }

        .closing-particle {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #f4b400;
          opacity: .35;
          box-shadow: 0 0 12px rgba(244,180,0,.55);
          animation: closingParticle 7s ease-in-out infinite;
        }

        .closing-particle-1 { left: 7%; top: 9%; animation-delay: -.5s; }
        .closing-particle-2 { left: 16%; top: 24%; animation-delay: -3.1s; }
        .closing-particle-3 { left: 29%; top: 14%; animation-delay: -1.7s; }
        .closing-particle-4 { left: 42%; top: 29%; animation-delay: -4.3s; }
        .closing-particle-5 { left: 55%; top: 11%; animation-delay: -2.2s; }
        .closing-particle-6 { left: 68%; top: 21%; animation-delay: -5.1s; }
        .closing-particle-7 { left: 82%; top: 13%; animation-delay: -1.4s; }
        .closing-particle-8 { left: 93%; top: 32%; animation-delay: -3.8s; }
        .closing-particle-9 { left: 5%; top: 47%; animation-delay: -2.7s; }
        .closing-particle-10 { left: 21%; top: 55%; animation-delay: -.9s; }
        .closing-particle-11 { left: 37%; top: 48%; animation-delay: -4.6s; }
        .closing-particle-12 { left: 51%; top: 61%; animation-delay: -2.4s; }
        .closing-particle-13 { left: 64%; top: 50%; animation-delay: -5.3s; }
        .closing-particle-14 { left: 78%; top: 62%; animation-delay: -1.8s; }
        .closing-particle-15 { left: 91%; top: 52%; animation-delay: -3.5s; }
        .closing-particle-16 { left: 13%; top: 76%; animation-delay: -4.2s; }
        .closing-particle-17 { left: 47%; top: 84%; animation-delay: -2.9s; }
        .closing-particle-18 { left: 86%; top: 81%; animation-delay: -1.2s; }

        @keyframes closingGlow {
          from { transform: translate3d(0,0,0) scale(.88); opacity: .55; }
          to { transform: translate3d(35px,-24px,0) scale(1.15); opacity: 1; }
        }

        @keyframes closingParticle {
          0%, 100% { transform: translate3d(0,0,0); opacity: .18; }
          50% { transform: translate3d(12px,-28px,0); opacity: .58; }
        }

        @media (max-width: 600px) {
          .homepage-closing-zone {
            padding-top: 28px !important;
            padding-bottom: 46px !important;
          }

          .closing-orbit-1 {
            width: 430px;
            height: 430px;
            left: -260px;
            top: 12%;
          }

          .closing-orbit-2 {
            width: 520px;
            height: 520px;
            right: -300px;
            top: 36%;
          }

          .closing-orbit-3 {
            width: 620px;
            height: 620px;
            left: -80px;
            bottom: -450px;
          }

          .closing-glow {
            width: 170px;
            height: 170px;
          }

          .closing-particle {
            width: 4px;
            height: 4px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .closing-glow,
          .closing-particle {
            animation: none !important;
          }
        }
      `}</style>
      </div>
    </main>
  );
}
