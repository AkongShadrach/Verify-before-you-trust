import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Who sent the message?",
    description:
      "Confirm who is actually behind the WhatsApp account before trusting the request.",
    guidance:
      "A familiar name, profile photo or display name does not prove that the person is genuine. Accounts can be impersonated or taken over.",
  },
  {
    title: "Is the request unusual?",
    description:
      "Pay attention when someone suddenly asks for money, information, access or another unusual action.",
    guidance:
      "Unexpected requests deserve independent verification, especially when the person creates urgency or discourages you from checking.",
  },
  {
    title: "Is there urgency or pressure?",
    description:
      "Be cautious when the message tells you to act immediately or threatens a negative consequence if you wait.",
    guidance:
      "Pressure can make people skip normal verification steps. Slow down and confirm the situation through a trusted channel.",
  },
  {
    title: "Does it contain a link?",
    description:
      "Treat links in unexpected WhatsApp messages carefully, especially when they lead to login, payment or download pages.",
    guidance:
      "Do not assume a link is legitimate because it contains a familiar company name or logo. Check the destination independently before opening or signing in.",
  },
  {
    title: "Is money involved?",
    description:
      "Verify payment requests, account details, transfers and beneficiary information before sending money.",
    guidance:
      "Do not rely only on the WhatsApp conversation to confirm where money should go. Use a trusted, independent contact method when necessary.",
  },
  {
    title: "Are they asking for a secret?",
    description:
      "Never send passwords, OTPs, PINs, recovery phrases or private keys through WhatsApp.",
    guidance:
      "Authentication secrets can allow someone to access an account or digital asset. Keep them under your control even when the request appears to come from someone you know.",
  },
];

export default function WhatsAppVerification() {
  return (
    <main>
      <Hero
        eyebrow="WHATSAPP VERIFICATION"
        title="Pause before you trust a WhatsApp message."
      >
        WhatsApp messages can look convincing because they may come with a
        familiar name, profile photo, conversation history or urgent request.
        Before you click, pay, disclose information or take another important
        action, work through these checks.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>A familiar WhatsApp account is not proof of identity.</strong>

          <p>
            Someone may impersonate a person you know, compromise an existing
            account or create a convincing profile using another person's name
            and photograph.
          </p>

          <p>
            If a message involves money, account access, sensitive information
            or an unusual request, verify the situation independently before
            acting.
          </p>

          <Explain term="What should I never send through WhatsApp?">
            Never send passwords, one-time passwords, PINs, recovery phrases,
            private keys or other authentication secrets. These should remain
            under your control.
          </Explain>

          <Explain term="What if the message appears to come from someone I know?">
            Do not rely only on the WhatsApp account or conversation. If the
            request is unusual or high-impact, contact the person using a
            trusted method you already know rather than relying solely on the
            details contained in the message.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHATSAPP SAFETY CHECKS</small>

          <h2>Check the message before acting.</h2>

          <p>
            Work through the checks below. The more important the requested
            action, the more important independent verification becomes.
          </p>
        </div>

        <div className="grid">
          {checks.map((check) => (
            <article className="card" key={check.title}>
              <h3>{check.title}</h3>

              <p>{check.description}</p>

              <Explain term="Why this matters">
                {check.guidance}
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Before you act, ask three questions.</strong>

          <p>
            <strong>Who is asking?</strong> Confirm the identity independently.
          </p>

          <p>
            <strong>What are they asking me to do?</strong> Understand exactly
            what action is being requested.
          </p>

          <p>
            <strong>What happens if I am wrong?</strong> The greater the
            potential loss, the more carefully you should verify.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Never let WhatsApp urgency replace verification.</strong>

          <p>
            If money, credentials, identity, sensitive information or an
            irreversible action is involved, pause and verify through a trusted
            channel before acting.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}