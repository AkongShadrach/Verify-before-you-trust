import { Hero, Card, Explain } from "@/components/ui";

const topics = [
  {
    title: "Phishing & malicious links",
    description:
      "Recognize pressure, impersonation, suspicious links and requests for secrets.",
    href: "/knowledge",
    action: "Learn how to verify suspicious messages and links.",
  },
  {
    title: "Payments & POS",
    description:
      "Verify the final amount, beneficiary and actual payment—not screenshots.",
    href: "/simulations",
    action: "Practice realistic payment and POS scenarios.",
  },
  {
    title: "Accounts & identity",
    description:
      "MFA, recovery methods, active sessions and compromised accounts.",
    href: "/assessment",
    action: "Check the strength of your everyday account security.",
  },
  {
    title: "WhatsApp & social engineering",
    description:
      "Verify urgent requests through a known and trusted channel.",
    href: "/simulations",
    action: "Practice recognizing impersonation and urgent requests.",
  },
  {
    title: "Crypto security",
    description:
      "Protect recovery phrases, verify transactions and understand wallet and network issues.",
    href: "/crypto",
    action: "Work through common wallet and Web3 security problems.",
  },
  {
    title: "Business security",
    description:
      "Roles, least privilege, payment approvals, backups and offboarding.",
    href: "/business",
    action: "Explore practical security controls for organisations.",
  },
  {
    title: "Emergency response",
    description:
      "Know what to do when something has already gone wrong.",
    href: "/emergency",
    action: "Get first-response guidance for common incidents.",
  },
  {
    title: "Evidence & lawful reporting",
    description:
      "Preserve useful evidence without hacking, threatening, doxxing or unlawful tracking.",
    href: "/emergency",
    action: "Learn how to preserve information and respond responsibly.",
  },
];

export default function Learn() {
  return (
    <main>
      <Hero
        eyebrow="LEARN"
        title="Learn the habit behind the tool."
      >
        The learning system turns real-world situations into plain-language
        lessons, checklists and practice.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Learn → Practice → Verify → Act</strong>

          <p>
            Cybersecurity is not only about knowing definitions. It is about
            developing habits that help you recognize warning signs and make
            safer decisions when something unexpected happens.
          </p>

          <p>
            Use the lessons below together with the practical tools,
            simulations and security checks throughout the platform.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>LEARNING CENTER</small>

          <h2>Choose a topic</h2>

          <p>
            Start with the area that is most relevant to the situation you
            want to understand or improve.
          </p>
        </div>

        <div className="grid">
          {topics.map((topic) => (
            <Card
              key={topic.title}
              title={topic.title}
              href={topic.href}
            >
              {topic.description}

              <Explain term="What will I learn?">
                <p>{topic.action}</p>

                <p>
                  The goal is not simply to recognize a threat. It is to
                  develop a repeatable habit of stopping, checking and
                  independently verifying before taking a high-impact action.
                </p>
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Make the lesson practical.</strong>

          <p>
            After learning a concept, use the relevant simulation or security
            tool to practice it. When you encounter a real situation, apply
            the same verification habit before acting.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}