import { Hero, Card, Explain } from "@/components/ui";

const workflows = [
  {
    title: "Suspicious message",
    href: "/analyzer",
    description:
      "Analyze a suspicious message, request or communication for warning signs.",
  },
  {
    title: "Something clicked",
    href: "/emergency",
    description:
      "Get immediate guidance if you clicked a suspicious link or may have exposed information.",
  },
  {
    title: "Account concern",
    href: "/assessment",
    description:
      "Review your account-security situation and identify areas that need attention.",
  },
  {
    title: "Scammed / payment issue",
    href: "/emergency",
    description:
      "Start first-response guidance when money or payment information may be at risk.",
  },
  {
    title: "Crypto problem",
    href: "/crypto",
    description:
      "Work through wallet, transaction, network and crypto-security problems.",
  },
  {
    title: "Business concern",
    href: "/business",
    description:
      "Review common business-security situations involving accounts, payments and access.",
  },
];

export default function Assistant() {
  return (
    <main>
      <Hero
        eyebrow="VERIFY SECURITY ASSISTANT"
        title="Tell me what happened."
      >
        A guided assistant for safer next steps. It never needs passwords,
        OTPs, PINs, recovery phrases or private keys.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with what happened.</strong>

          <p>
            You do not need to know the technical name of a cybersecurity
            problem before asking for help. Choose the situation that most
            closely matches what happened and follow the guided workflow.
          </p>

          <p>
            When the situation involves money, credentials, identity,
            sensitive information or irreversible actions, stop and verify
            before taking the next step.
          </p>

          <Explain term="What will the assistant ask for?">
            The current assistant routes you to structured security workflows.
            A future version may provide more conversational guidance, but it
            should still avoid requesting passwords, PINs, OTPs, recovery
            phrases, private keys or other authentication secrets.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>CHOOSE YOUR SITUATION</small>

          <h2>What happened?</h2>

          <p>
            Start with the situation that best describes your concern.
          </p>
        </div>

        <div className="grid">
          {workflows.map((workflow) => (
            <Card
              title={workflow.title}
              href={workflow.href}
              key={workflow.title}
            >
              {workflow.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Important safety rule</strong>

          <p>
            Never provide a password, PIN, OTP, recovery phrase or private key
            to an assistant, support agent or person claiming they can recover
            your account or funds.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}