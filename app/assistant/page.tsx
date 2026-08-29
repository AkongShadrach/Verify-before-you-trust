import { Hero, Card, Explain } from "@/components/ui";

const workflows = [
  {
    title: "I need to verify something",
    href: "/verify",
    description:
      "Check a suspicious message, website, payment request, account activity, crypto transaction or other situation before you act.",
  },
  {
    title: "Something already went wrong",
    href: "/emergency",
    description:
      "Get immediate first-response guidance if you clicked something suspicious, lost money, exposed information or believe an account or device may be compromised.",
  },
  {
    title: "My account may be compromised",
    href: "/assessment",
    description:
      "Review your security situation and identify weaknesses involving passwords, MFA, recovery methods and account protection.",
  },
  {
    title: "I have a crypto problem",
    href: "/crypto",
    description:
      "Get guidance for wallet, recovery phrase, transaction, address, token, network and other digital-asset security concerns.",
  },
  {
    title: "I need help with a business problem",
    href: "/business",
    description:
      "Explore security concerns involving staff, suppliers, payments, business accounts, access and organisational incidents.",
  },
  {
    title: "I want to learn about a security topic",
    href: "/learn",
    description:
      "Explore practical cybersecurity education, explanations, scenarios, safety guidance and deeper learning resources.",
  },
  {
    title: "I need professional human help",
    href: "/consultancy",
    description:
      "Request assistance when your situation requires more personalised cybersecurity guidance or professional consultation.",
  },
  {
    title: "I'm not sure what I need",
    href: "/verify",
    description:
      "Start with Verify Before You Trust. Describe the situation in ordinary language and let the platform guide you toward the safest next step.",
  },
];

export default function Assistant() {
  return (
    <main>
      <Hero
        eyebrow="SECURITY ASSISTANT"
        title="You don't have to figure out the cybersecurity problem yourself."
      >
        Tell us what is happening, what you are worried about or what you want
        to understand. We will help you find the most appropriate next step.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with the problem—not the technical name.</strong>

          <p>
            Cybersecurity problems do not always arrive with a clear label.
            You may simply know that something feels wrong, that someone is
            asking for information, that money may be at risk, or that an
            account or device is behaving differently.
          </p>

          <p>
            You do not need to diagnose the problem before asking for help.
            Choose the situation that comes closest and the platform will
            direct you toward the appropriate verification, protection,
            recovery, learning or consultation pathway.
          </p>

          <Explain term="What is the difference between Verify and the Assistant?">
            <strong>Verify</strong> is for checking something suspicious
            before you trust, click, pay, disclose information or take another
            potentially risky action.
            <br />
            <br />
            <strong>The Assistant</strong> is broader. It helps you understand
            a cybersecurity problem, find the right resource, decide what to
            do next or reach the appropriate recovery or professional-help
            pathway.
          </Explain>

          <Explain term="Can the assistant guarantee that something is safe?">
            No. Security guidance should never pretend to know something that
            cannot be established. Where verification is possible, the
            platform should explain the evidence, limitations and confidence
            behind its guidance.
          </Explain>

          <Explain term="What should I never share with an assistant?">
            Never provide passwords, one-time passwords, PINs, recovery
            phrases, private keys, full bank-card details or other secrets
            that could give someone access to your accounts, identity or
            money.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>HOW CAN WE HELP?</small>

          <h2>What do you need help with?</h2>

          <p>
            Choose the situation that most closely matches your concern. If
            something suspicious needs to be checked, start with Verify.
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
        <div className="result">
          <strong>Our approach to security guidance.</strong>

          <p>
            Good cybersecurity guidance should not simply tell you that
            something is dangerous. It should help you understand why the
            situation matters, what can be verified, what cannot be verified,
            what action you should take and where to go next.
          </p>

          <Explain term="VERIFY">
            Check suspicious things before trusting, clicking, paying or
            sharing sensitive information.
          </Explain>

          <Explain term="PROTECT">
            Strengthen the accounts, devices, privacy settings, payment
            habits and other security areas that reduce your exposure to
            common threats.
          </Explain>

          <Explain term="RECOVER">
            Take appropriate first-response steps when something has already
            gone wrong, preserve useful evidence and work toward restoring
            security.
          </Explain>

          <Explain term="LEARN">
            Understand cybersecurity concepts, real-world scenarios and
            practical safety principles in language that ordinary people can
            use.
          </Explain>

          <Explain term="CONSULT">
            Get human assistance when a situation requires personalised
            cybersecurity advice or professional intervention.
          </Explain>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>When in doubt, slow down.</strong>

          <p>
            If money, credentials, identity, sensitive information or an
            irreversible action is involved, do not rush because someone is
            creating urgency. Pause, verify independently and choose the
            safest next step.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}