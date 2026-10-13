import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/ui";

const principles = [
  {
    title: "Stop",
    text: "Pause before an unexpected or high-pressure request becomes an irreversible action.",
  },
  {
    title: "Verify independently",
    text: "Check important claims through a trusted channel that is separate from the suspicious request.",
  },
  {
    title: "Understand the risk",
    text: "Know what could happen before deciding what to do next.",
  },
  {
    title: "Take the safest practical action",
    text: "Choose the response that reduces further risk rather than creating another problem.",
  },
  {
    title: "Practice the skill",
    text: "Use simulations, lessons and security tools to turn knowledge into repeatable habits.",
  },
  {
    title: "Escalate when human help is needed",
    text: "Recognize when a situation requires the relevant institution, professional or appropriate authority.",
  },
];

const pillars = [
  {
    number: "01",
    title: "Understand",
    text: "Learn what a threat looks like and why people fall for it.",
  },
  {
    number: "02",
    title: "Verify",
    text: "Check the person, message, link, payment request or information before acting.",
  },
  {
    number: "03",
    title: "Act",
    text: "Choose the safest practical response and know when to get help.",
  },
];

const platformSteps = ["Learn", "Practice", "Verify", "Assess", "Improve", "Reassess"];

export default function About() {
  return (
    <main className="about-page">
      <Hero
        eyebrow="ABOUT US"
        title="Cybersecurity education that starts with real life."
      >
        VERIFY BEFORE YOU TRUST exists to help people make safer digital
        decisions when pressure is real and technical language is confusing.
      </Hero>

      <section className="about-why section">
        <div className="about-why-grid">
          <div className="about-why-copy">
            <div className="eyebrow">WHY WE EXIST</div>
            <h2>Cybersecurity should not require you to be a security expert.</h2>
            <p>
              Everyday digital risks often arrive as ordinary conversations:
              a message from someone you know, a payment request, a login
              prompt, a new link or a request for personal information.
            </p>
            <p>
              We turn those moments into practical security decisions people
              can understand, verify and act on.
            </p>
          </div>

          <div className="about-trust-architecture" aria-label="Verify Before You Trust security approach">
            <div className="about-brand-lockup">
              <Image
                src="/logo-v3.png"
                alt="VERIFY BEFORE YOU TRUST"
                width={440}
                height={142}
                className="about-brand-logo"
              />
              <span>TRUST THROUGH VERIFICATION</span>
            </div>
            <div className="about-orbit about-orbit-one" />
            <div className="about-orbit about-orbit-two" />
            <div className="about-architecture-label">WHEN IT MATTERS</div>
            <div className="about-architecture-rule">VERIFY<br />BEFORE<br />YOU TRUST</div>
          </div>
        </div>
      </section>

      <section className="about-pillars-section">
        <div className="section">
          <div className="about-section-heading">
            <div className="eyebrow">OUR PRINCIPLE</div>
            <h2>Three habits. One safer decision.</h2>
          </div>

          <div className="about-pillars">
            {pillars.map((pillar) => (
              <article className="about-pillar" key={pillar.number}>
                <span>{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-mission-section">
        <div className="section about-mission-card">
          <div>
            <div className="eyebrow">OUR MISSION</div>
            <h2>Make practical security easier.</h2>
          </div>
          <div className="about-mission-copy">
            <p>
              The platform combines learning, verification tools, simulations,
              assessments, emergency guidance, incident organization and human
              consultancy.
            </p>
            <p>
              Its perspective deliberately includes situations people
              encounter in Nigeria and across Africa, while also addressing
              digital-security problems that affect people globally.
            </p>
            <p>
              The goal is not to make cybersecurity feel complicated. It is to
              help people recognize warning signs, slow down when necessary,
              verify important information and make safer decisions.
            </p>
          </div>
        </div>
      </section>

      <section className="section about-approach-section">
        <div className="about-section-heading about-approach-heading">
          <div className="eyebrow">HOW WE WORK</div>
          <h2>From awareness to action.</h2>
          <p>
            A security lesson becomes more useful when people can practise it,
            test their habits and know what to do next.
          </p>
        </div>

        <div className="about-platform-flow">
          {platformSteps.map((step, index) => (
            <div className="about-flow-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
              {index < platformSteps.length - 1 && <i aria-hidden="true">→</i>}
            </div>
          ))}
        </div>

        <div className="about-approach-grid">
          <article className="card">
            <h3>Real-world first</h3>
            <p>We teach through situations people actually encounter in everyday digital life.</p>
          </article>
          <article className="card">
            <h3>Practical by design</h3>
            <p>Lessons and tools are designed to support safer decisions, not just technical knowledge.</p>
          </article>
          <article className="card">
            <h3>Built for people</h3>
            <p>Complex cybersecurity ideas are translated into language people can understand and use.</p>
          </article>
        </div>
      </section>

      <section className="about-principles-section section">
        <div className="about-section-heading">
          <div className="eyebrow">OUR APPROACH</div>
          <h2>What we encourage people to do when something feels wrong.</h2>
        </div>

        <div className="about-principles-list">
          {principles.map((principle, index) => (
            <article className="about-principle-row" key={principle.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-rule-section">
        <div className="section narrow">
          <div className="about-rule-card">
            <div className="about-rule-mark" aria-hidden="true">
              <Image
                src="/logo-icon.png"
                alt=""
                width={72}
                height={72}
                className="about-rule-shield"
              />
            </div>
            <div>
              <div className="eyebrow">OUR CENTRAL PRINCIPLE</div>
              <h2>When the consequences matter, don't rely on appearance alone.</h2>
              <p>
                A message can look professional. A familiar person can be
                impersonated. A payment screenshot can look convincing. A
                website can look genuine.
              </p>
              <strong>Verify before you trust.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="company-registration-heading" style={{paddingTop:"0",paddingBottom:"64px"}}>
        <div style={{maxWidth:"960px",margin:"0 auto",padding:"clamp(22px,4vw,36px)",border:"1px solid var(--line)",borderRadius:"22px",background:"var(--surface, var(--white))",boxShadow:"var(--shadow-sm)"}}>
          <div className="eyebrow">LEGAL IDENTITY</div>
          <h2 id="company-registration-heading" style={{marginTop:"8px"}}>Our Company Registration</h2>
          <p style={{lineHeight:1.8}}>VERIFY BEFORE YOU TRUST LTD is a company registered in Nigeria. We develop and operate digital resources focused on cybersecurity awareness, digital safety education, verification guidance and related technology services.</p>
          <dl style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"16px",margin:"22px 0"}}>
            <div style={{padding:"14px 16px",borderRadius:"12px",background:"var(--page, rgba(18,97,141,.05))"}}><dt style={{fontSize:".78rem",fontWeight:800,letterSpacing:".05em",textTransform:"uppercase",color:"var(--muted)"}}>Registered company name</dt><dd style={{margin:"6px 0 0",fontWeight:850}}>VERIFY BEFORE YOU TRUST LTD</dd></div>
            <div style={{padding:"14px 16px",borderRadius:"12px",background:"var(--page, rgba(18,97,141,.05))"}}><dt style={{fontSize:".78rem",fontWeight:800,letterSpacing:".05em",textTransform:"uppercase",color:"var(--muted)"}}>Registration authority</dt><dd style={{margin:"6px 0 0",fontWeight:850}}>Corporate Affairs Commission (CAC), Nigeria</dd></div>
            <div style={{padding:"14px 16px",borderRadius:"12px",background:"var(--page, rgba(18,97,141,.05))"}}><dt style={{fontSize:".78rem",fontWeight:800,letterSpacing:".05em",textTransform:"uppercase",color:"var(--muted)"}}>RC number</dt><dd style={{margin:"6px 0 0",fontWeight:850}}>9925172</dd></div>
          </dl>
          <p style={{fontSize:".9rem",lineHeight:1.7,color:"var(--muted)"}}>We encourage visitors and partners to verify our company details independently through the official CAC search portal. Company registration identifies the legal entity; it does not imply that the CAC endorses or certifies every service offered on this website.</p>
          <a className="button primary" href="https://icrp.cac.gov.ng/public-search/" target="_blank" rel="noreferrer" style={{marginTop:"10px"}}>Verify Our Company Registration ↗</a>
        </div>
      </section>

      <section className="about-final-cta">
        <div className="section">
          <div className="about-final-cta-inner">
            <div>
              <div className="eyebrow">START WITH ONE HABIT</div>
              <h2>Your digital safety starts with verification.</h2>
            </div>
            <div className="actions">
              <Link href="/knowledge" className="button secondary">
                Explore the Knowledge Center
              </Link>
              <Link href="/security-hub" className="button primary">
                Check Your Security
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
