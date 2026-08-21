import { Hero, Card, Explain } from "@/components/ui";

const items = [
  {
    title: "Suspicious message",
    description:
      "SMS, WhatsApp, email or social request that feels unusual, urgent or suspicious.",
    href: "/analyzer",
  },
  {
    title: "Website or link",
    description:
      "A URL, website or link you are unsure about.",
    href: "/link-checker",
  },
  {
    title: "Payment",
    description:
      "POS, transfer, payment screenshot, recipient or unusual payment request.",
    href: "/learn",
  },
  {
    title: "Account",
    description:
      "Password, MFA, recovery method, unexpected login or possible takeover.",
    href: "/assessment",
  },
  {
    title: "Crypto",
    description:
      "Wallet, address, token, network or transaction concern.",
    href: "/crypto",
  },
  {
    title: "Phone/device",
    description:
      "Lost, stolen, compromised or suspiciously behaving phone or device.",
    href: "/emergency",
  },
  {
    title: "Business",
    description:
      "Payment, supplier, staff access, account or business incident concern.",
    href: "/business",
  },
  {
    title: "Something else",
    description:
      "Not sure where your situation fits? Start with the guided assistant.",
    href: "/assistant",
  },
];

export default function Verify() {
  return (
    <main>
      <Hero
        eyebrow="VERIFY THIS"
        title="Start with the problem—not the cybersecurity jargon."
      >
        Choose the situation closest to yours and we will route you to the
        most useful next step.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>You don't need to know what the threat is called.</strong>

          <p>
            Describe the situation in ordinary language and start with the
            option that feels closest. The platform will guide you toward the
            appropriate tool, lesson or response workflow.
          </p>

          <Explain term="A simple rule">
            When money, credentials, identity, sensitive information or an
            irreversible action is involved, slow down and verify before
            acting.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>CHOOSE YOUR SITUATION</small>

          <h2>What are you trying to verify?</h2>

          <p>
            Start with the situation that most closely matches what happened.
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

      <section className="section narrow">
        <div className="callout">
          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            A familiar name, professional-looking message, convincing
            screenshot or urgent request is not proof that something is
            legitimate.
          </p>
        </div>
      </section>
    </main>
  );
}