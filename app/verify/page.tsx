import { Hero, Card, Explain } from "@/components/ui";

const items = [
  {
    title: "Suspicious link",
    description:
      "A website address, URL, QR code or link you are unsure about before opening, signing in, downloading or making a payment.",
    href: "/link-checker",
  },
  {
    title: "Phone or SMS",
    description:
      "A suspicious phone call, SMS or message involving urgency, identity, money, account access or an unusual request.",
    href: "/analyzer",
  },
  {
    title: "WhatsApp message",
    description:
      "A WhatsApp message, profile or request that may involve impersonation, urgency, money, account access or suspicious links.",
    href: "/verify/whatsapp",
  },
  {
    title: "Email",
    description:
      "An email that appears unusual, urgent, threatening, rewarding or suspicious, especially when it asks you to click, pay or provide information.",
    href: "/verify/email",
  },
  {
    title: "Payment request",
    description:
      "A request to pay money, send a payment screenshot, approve a transaction or respond to an unusual payment instruction.",
    href: "/verify/payment",
  },
  {
    title: "Bank or transfer request",
    description:
      "A bank-transfer instruction, recipient account, account-number change, payment request or other request involving money movement.",
    href: "/verify/bank-transfer",
  },
  {
    title: "Job offer",
    description:
      "A job, recruitment or work-from-home opportunity that asks for money, personal information, documents or unusual actions.",
    href: "/verify/job-offer",
  },
  {
    title: "Investment opportunity",
    description:
      "An investment, trading or money-making opportunity that promises returns, urgency, guaranteed profit or unusual payment instructions.",
    href: "/verify/investment",
  },
  {
    title: "Online seller",
    description:
      "A seller, marketplace listing, social-media shop or online vendor you are unsure about before paying or sharing information.",
    href: "/verify/online-seller",
  },
  {
    title: "Crypto transaction",
    description:
      "A cryptocurrency transaction, wallet address, token, network or digital-asset request you are unsure about.",
    href: "/crypto",
  },
  {
    title: "Social-media account",
    description:
      "A social-media profile, account or message that may be impersonating someone or requesting money, information or account access.",
    href: "/verify/social-media",
  },
];

const guidedVerification = [
  {
    title: "Protect Your Recovery Phrase",
    description:
      "A structured guide for requests, support messages, websites or troubleshooting instructions involving wallet recovery phrases, seed phrases or other recovery secrets.",
    href: "/verify/crypto-recovery-phrase",
  },
  {
    title: "Verify a Crypto Transaction",
    description:
      "Check the asset, recipient, wallet address, network, amount, fees, approvals and final confirmation before signing or sending a crypto transaction.",
    href: "/verify/crypto-transaction-verification",
  },
  {
    title: "First Response When Something Goes Wrong",
    description:
      "A step-by-step response when an account, device, payment, credential or other security situation may already have been compromised.",
    href: "/verify/incident-first-response",
  },
  {
    title: "Preserve Evidence and Report",
    description:
      "Record what happened, preserve useful evidence, protect sensitive information and report a security incident through an appropriate channel.",
    href: "/verify/evidence-preservation",
  },
  {
    title: "Business Account Security",
    description:
      "Review business accounts, administrator access, MFA, recovery methods, sessions, connected applications, permissions and offboarding.",
    href: "/verify/business-account-security",
  },
  {
    title: "Business Payment Changes",
    description:
      "Verify changed supplier details, urgent payment requests, invoices, beneficiaries, wallet addresses, QR codes and other consequential payment instructions.",
    href: "/verify/payment-fraud",
  },
];

export default function Verify() {
  return (
    <main>
      <Hero
        eyebrow="VERIFY"
        title="Before you click. Before you pay. Before you trust."
      >
        Something suspicious happened and you are not sure what to do? Start
        here. You do not need to know the cybersecurity term for what you are
        seeing. Tell us what happened and we will help you find the safest
        next step.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with the situation—not the cybersecurity jargon.</strong>

          <p>
            Suspicious messages, fake websites, payment requests, account
            alerts and impersonation attempts do not always look dangerous.
            They may use familiar names, convincing logos, urgent language or
            professional-looking documents.
          </p>

          <p>
            Choose the situation that comes closest to what you are dealing
            with. The platform will guide you toward the most appropriate
            verification, learning or response workflow.
          </p>

          <Explain term="What happens after I choose?">
            Depending on the situation, you may be asked for additional
            information such as a message, link, description or other relevant
            details. The goal is not simply to label something safe or
            dangerous. A useful verification result should explain the risk,
            show why the result was reached, identify what could not be
            verified, and tell you what to do next.
          </Explain>

          <Explain term="What should I never share?">
            Never submit passwords, one-time passwords, recovery phrases,
            private keys, PINs, full bank-card details or other secrets that
            could give someone access to your accounts or money.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>QUICK VERIFICATION</small>

          <h2>What are you trying to verify?</h2>

          <p>
            Start with the situation that most closely matches what happened.
            These are the fast entry points for common verification needs.
          </p>
        </div>

        <div className="grid">
          {items.map((item) => (
            <Card
              title={item.title}
              href={item.href}
              key={item.title}
            >
              {item.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>GUIDED VERIFICATION</small>

          <h2>Need a deeper verification guide?</h2>

          <p>
            These structured guides are designed for higher-impact situations
            where a simple check is not enough. They are useful whether you
            arrive here directly or reach them through a learning module.
          </p>
        </div>

        <div className="grid">
          {guidedVerification.map((item) => (
            <Card
              title={item.title}
              href={item.href}
              key={item.title}
            >
              {item.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>How Verify fits into the learning system.</strong>

          <p>
            The Verify library is open to everyone. A learner may arrive here
            from a lesson, while someone facing a real situation can come
            directly to the appropriate guide.
          </p>

          <p>
            The wider learning path connects the same ideas:
            <strong> Knowledge → Learn → Practice → Verify → Assess → Improve</strong>.
            The verification guides provide a practical bridge between
            understanding a security topic and applying it to a real decision.
          </p>

          <Explain term="Why are some guides more detailed?">
            Some situations involve several decisions rather than one simple
            check. For example, a crypto transaction may require separate
            verification of the asset, recipient, network, amount, fees and
            final wallet confirmation. Business account security may require
            reviewing MFA, recovery, sessions, connected applications and
            permissions. The guided pages make those checks explicit.
          </Explain>

          <Explain term="Can I use a guide without taking the lesson?">
            Yes. The guided verification pages are public resources. The
            learning modules link to the same guides so learners can apply what
            they have just studied, but the guides are also available directly
            when someone needs them.
          </Explain>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>What a verification result should help you understand.</strong>

          <p>
            VERIFY BEFORE YOU TRUST is designed to help you move from
            uncertainty to a safer decision.
          </p>

          <Explain term="Why we think this">
            The result should explain the signals, behaviours or evidence that
            contributed to the assessment instead of simply giving you a
            warning without context.
          </Explain>

          <Explain term="Evidence and confidence">
            Where appropriate, the platform should distinguish between what it
            could verify, what it could not verify and how confident the
            assessment is. Automated guidance should never pretend to know
            something it cannot establish.
          </Explain>

          <Explain term="What you should do next">
            The most important part of a security warning is the action that
            follows it. Guidance should help you avoid unnecessary loss,
            protect your accounts or information, preserve useful evidence and
            choose an appropriate next step.
          </Explain>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            A familiar name, professional-looking message, convincing
            screenshot, urgent request or attractive offer is not proof that
            something is legitimate. When money, credentials, identity,
            sensitive information or an irreversible action is involved, slow
            down and verify before acting.
          </p>
        </div>
      </section>
    </main>
  );
}
