import Link from "next/link";
import { headers } from "next/headers";
import { Suspense } from "react";
import CybaKongPublicLanding from "./cybakong/page";
import { PublicStats } from "@/components/PublicStats";
import EpisodeCarousel from "@/components/EpisodeCarousel";
import RoadmapScroll from "@/components/RoadmapScroll";
import ScrollReveal from "@/components/ScrollReveal";
import ClosingAtmosphere from "@/components/ClosingAtmosphere";
import TypewriterHero from "@/components/TypewriterHero";
import { BookOpen, Building2, Compass, FileWarning, Gamepad2, Link2, LockKeyhole, Mail, MapPin, MessageCircleWarning, Phone, ShieldCheck, Siren, UserRoundCheck, WalletCards } from "lucide-react";


function CybaKongSessionFallback() {
  return (
    <main role="status" aria-live="polite" aria-label="Restoring your CybaKong session" style={{
      position: "fixed", top: 0, right: 0, bottom: 0, left: 0, width: "100vw", height: "100vh", minHeight: "100dvh", minWidth: "100vw", boxSizing: "border-box", overflow: "hidden", zIndex: 2147483000, display: "flex",
      alignItems: "center", justifyContent: "center", flexDirection: "column",
      gap: 16, padding: 24, background: "#061722", color: "#F4F8FA", textAlign: "center",
    }}>
      <style>{`@keyframes cybakong-session-progress { 0% { transform: translateX(-110%); } 100% { transform: translateX(260%); } }`}</style>
      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.2em", color: "#D6AE55" }}>CYBAKONG</div>
      <div style={{ fontSize: 25, fontWeight: 800 }}>Restoring your CybaKong session</div>
      <div style={{ width: "min(280px, 78vw)", height: 5, borderRadius: 99, background: "#263B56", overflow: "hidden" }}>
        <div style={{ width: "38%", height: "100%", borderRadius: 99, background: "#D6AE55", animation: "cybakong-session-progress 1.35s ease-in-out infinite" }} />
      </div>
    </main>
  );
}

const actions = [
  { icon: MessageCircleWarning, title: "Suspicious message", href: "/analyzer" },
  { icon: Siren, title: "Something happened", href: "/emergency" },
  { icon: Link2, title: "Verify a link", href: "/link-checker" },
  { icon: ShieldCheck, title: "Verify this", href: "/verify" },
  { icon: ShieldCheck, title: "Check my security", href: "/assessment" },
  { icon: ShieldCheck, title: "Test my security", href: "/simulations" },
  { icon: Gamepad2, title: "Cybersecurity Game Zone", href: "/missions" },
  { icon: WalletCards, title: "Crypto problem", href: "/crypto/troubleshooting" },
  { icon: Building2, title: "Protect my business", href: "/business" },
  { icon: LockKeyhole, title: "Protect my accounts", href: "/secure-accounts" },
  { icon: BookOpen, title: "Knowledge Center", href: "/knowledge" },
  { icon: Compass, title: "I don't know where to start", href: "/verify" },
  { icon: UserRoundCheck, title: "Need professional help", href: "/consultancy" },
  { icon: FileWarning, title: "Report an incident", href: "/incidents/submit", danger: true },
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://verifybeforeyoutrust.com/#organization",
      "name": "VERIFY BEFORE YOU TRUST",
      "legalName": "VERIFY BEFORE YOU TRUST LTD",
      "identifier": { "@type": "PropertyValue", "propertyID": "CAC RC Number", "value": "9925172" },
      "url": "https://verifybeforeyoutrust.com/",
      "logo": "https://verifybeforeyoutrust.com/logo-icon.png",
      "description": "Practical cybersecurity awareness, guidance and response.",
      "email": "consultant@verifybeforeyoutrust.com",
      "sameAs": [
        "https://www.facebook.com/verifybeforeyoutrustofficial",
        "https://www.linkedin.com/company/verifybeforeyoutrust/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://verifybeforeyoutrust.com/#website",
      "url": "https://verifybeforeyoutrust.com/",
      "name": "VERIFY BEFORE YOU TRUST",
      "publisher": {
        "@id": "https://verifybeforeyoutrust.com/#organization"
      }
    }
  ]
};

export default async function Home() {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") ?? "").split(":")[0].toLowerCase();

  if (hostname === "cybakong.verifybeforeyoutrust.com" || hostname.endsWith(".vercel.app")) {
    return (
      <Suspense fallback={<CybaKongSessionFallback />}>
        <CybaKongPublicLanding />
      </Suspense>
    );
  }

  return (
    <main className="homepage-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <section className="hero homepage-hero">
        <div>
          <div className="eyebrow">CYBERSECURITY AWARENESS • GUIDANCE • RESPONSE</div>
          <TypewriterHero />
          <p className="lead">Practical cybersecurity guidance for scams, compromised accounts, phones, payments, crypto, privacy and business security.</p>
          <div className="actions"><Link className="button primary" href="/verify">VERIFY THIS</Link><Link className="button secondary" href="/assistant">ASK THE SECURITY ASSISTANT</Link></div>
          <b className="principle">STOP. VERIFY. THEN TRUST.</b>
        </div>
        <div className="panel">
          <small>START HERE</small><h2>What happened?</h2>
          <p>Choose what best matches your situation. You don't need to know the cybersecurity term. Just start with what happened.</p>
          <div className="action-grid">{actions.map((action) => { const Icon = action.icon; const dangerStyle = action.danger ? { background: "#a93535", borderColor: "#a93535", color: "#fff" } : undefined; return <Link className="action" href={action.href} key={action.title} style={dangerStyle}><span aria-hidden="true" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",color:action.danger ? "#fff" : undefined}}><Icon size={20} strokeWidth={1.9}/></span><b style={action.danger ? {color:"#fff"} : undefined}>{action.title}</b><em aria-hidden="true" style={action.danger ? {color:"#fff"} : undefined}>→</em></Link>; })}</div>
        </div>
      </section>
      <div className="trust">Practical · Beginner-friendly · Nigeria + Africa aware · Safety-first · Human escalation</div>
      <section className="section homepage-mission-section">
        <div className="section-intro homepage-mission-copy" style={{maxWidth:"900px",marginInline:"auto",textAlign:"center",display:"block"}}>
          <div className="eyebrow">WHY THIS MATTERS</div>
          <h2>Cybersecurity should be for everyone.</h2>
          <p style={{fontSize:"1.15rem",lineHeight:1.8,marginTop:"1.25rem"}}>
            As more of everyday life moves online, staying safe can no longer be left to cybersecurity professionals alone. Many modern attacks do not need to break sophisticated systems. They exploit ordinary human decisions: a rushed click, a trusted-looking message, a shared code, a fake payment request or information given to the wrong person.
          </p>
          <p style={{fontSize:"1.15rem",lineHeight:1.8,marginTop:"1rem"}}>
            We believe cybersecurity should be simple enough for everyone to understand and practical enough for everyone to use. <strong>VERIFY BEFORE YOU TRUST</strong> exists to help everyday people recognize risks, make safer decisions and know what to do when something goes wrong.
          </p>
        </div>
      </section>
      <div className="homepage-closing-zone">
        <ClosingAtmosphere />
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
      <ScrollReveal><EpisodeCarousel /></ScrollReveal>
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
      </div>
    </main>
  );
}
