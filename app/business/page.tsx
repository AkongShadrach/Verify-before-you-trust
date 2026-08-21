import { Hero, Card, Explain } from "@/components/ui";

const businessTopics = [
  {
    title: "Accounts & MFA",
    summary:
      "Protect business email, finance and administrator accounts.",
    guidance:
      "Business accounts often control money, customer information, systems and other accounts. Protect the accounts with the greatest impact first.",
    steps: [
      "Enable MFA on important accounts.",
      "Use strong, unique passwords.",
      "Review recovery methods and active sessions.",
      "Remove access that is no longer required.",
      "Give administrator privileges only where necessary.",
    ],
  },
  {
    title: "Payment verification",
    summary:
      "Independently verify supplier bank-detail changes and unusual payment instructions.",
    guidance:
      "A familiar name, email address or invoice does not automatically prove that a payment request is genuine.",
    steps: [
      "Treat unexpected bank-detail changes as high-risk.",
      "Verify the change through a known, independent contact.",
      "Confirm the beneficiary and amount before payment.",
      "Do not rely solely on a new email or message containing payment instructions.",
      "Use approval procedures for high-value or unusual payments.",
    ],
  },
  {
    title: "Least privilege",
    summary:
      "Give people the access required for their role—not everything available.",
    guidance:
      "Excessive access increases the potential impact of a compromised account or accidental mistake.",
    steps: [
      "Give users only the permissions they need.",
      "Separate administrative accounts from ordinary work accounts where appropriate.",
      "Review permissions periodically.",
      "Remove unnecessary privileges when responsibilities change.",
      "Avoid sharing administrator credentials.",
    ],
  },
  {
    title: "Onboarding & offboarding",
    summary:
      "Create access intentionally and remove access promptly.",
    guidance:
      "Access should be created as part of a controlled process and removed when a person's role or relationship with the business ends.",
    steps: [
      "Create accounts through an intentional onboarding process.",
      "Assign access according to the person's role.",
      "Record important systems and accounts the person can access.",
      "Remove access promptly when someone leaves.",
      "Review shared credentials, devices and recovery methods after role changes.",
    ],
  },
  {
    title: "Backups & recovery",
    summary:
      "Know what must be restored and how recovery works.",
    guidance:
      "A backup is useful only if the business can actually recover the information it needs when something goes wrong.",
    steps: [
      "Identify critical business information.",
      "Back up important data regularly.",
      "Protect backups from unauthorized access.",
      "Know who is responsible for recovery.",
      "Periodically test whether important data can actually be restored.",
    ],
  },
  {
    title: "Incident response",
    summary:
      "Know who owns accounts, payments, devices and incident decisions.",
    guidance:
      "When an incident happens, uncertainty about who should act can make the situation worse. Basic responsibilities should be established before an emergency.",
    steps: [
      "Know who handles account compromises.",
      "Know who can stop or review payments.",
      "Know who manages business devices and accounts.",
      "Preserve useful evidence before deleting or resetting things unnecessarily.",
      "Escalate serious or uncertain incidents rather than improvising.",
    ],
  },
];

export default function Business() {
  return (
    <main>
      <Hero
        eyebrow="BUSINESS SECURITY CENTER"
        title="Make security part of how your business operates."
      >
        Practical awareness for small teams, freelancers, organizations and
        growing businesses.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Security is a business process.</strong>

          <p>
            Good business security is not only about technology. It also
            depends on clear responsibilities, verification procedures,
            appropriate access and reliable recovery processes.
          </p>

          <p>
            The goal is to make safer decisions part of normal business
            operations rather than something the team remembers only after
            something goes wrong.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>BUSINESS SECURITY BASICS</small>

          <h2>Build safer business habits.</h2>

          <p>
            Choose an area below to understand the principle and the practical
            actions a small team can take.
          </p>
        </div>

        <div className="grid">
          {businessTopics.map((topic) => (
            <Card
              title={topic.title}
              key={topic.title}
            >
              {topic.summary}

              <Explain term="What should we do?">
                <p>{topic.guidance}</p>

                <strong>Practical checks</strong>

                <ul>
                  {topic.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>

                <p>
                  <strong>VERIFY BEFORE YOU TRUST.</strong>{" "}
                  Important business requests should be independently verified
                  before high-impact action is taken.
                </p>
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>One useful business rule</strong>

          <p>
            When a request changes where money, access or sensitive information
            is going, verify the change through a trusted channel before acting.
          </p>
        </div>
      </section>
    </main>
  );
}