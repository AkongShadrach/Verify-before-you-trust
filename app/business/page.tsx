import Link from "next/link";
import { Hero, Explain } from "@/components/ui";

const businessTopics = [
  {
    number: "01",
    title: "Accounts & MFA",
    summary:
      "Protect the business accounts that control money, information, systems and other users.",
    keyIdea:
      "Business accounts should be protected according to the damage they could cause if compromised.",
    example:
      "A compromised administrator or business email account may give an attacker access to sensitive information, payment conversations or other accounts.",
    actions: [
      "Enable MFA on important business accounts.",
      "Use strong, unique passwords and store them securely.",
      "Protect administrator accounts with additional controls where available.",
      "Review recovery methods and active sessions.",
      "Remove access that is no longer required.",
    ],
    matters:
      "One compromised account can become a pathway into several business systems.",
    learnMoreHref: "/knowledge/business-account-security-explained",
    learnMoreText: "Learn more about Accounts & MFA →",
  },

  {
    number: "02",
    title: "Least privilege",
    summary:
      "Give people the access required for their role. Do not give access to everything available.",
    keyIdea:
      "Access should match responsibility. Someone should not receive administrative or sensitive access simply because it is convenient.",
    example:
      "An employee who only needs to prepare invoices may not need permission to approve payments or manage administrator settings.",
    actions: [
      "Define what each role actually needs to access.",
      "Give users only the permissions required for their work.",
      "Separate administrative accounts from ordinary work accounts where appropriate.",
      "Review permissions when responsibilities change.",
      "Remove unnecessary privileges promptly.",
    ],
    matters:
      "Reducing unnecessary access limits the damage caused by mistakes, stolen credentials or compromised accounts.",
    learnMoreHref: "/knowledge/business-least-privilege-explained",
    learnMoreText: "Learn more about Least Privilege →",
  },

  {
    number: "03",
    title: "Onboarding & offboarding",
    summary:
      "Create access intentionally and remove it promptly when roles or relationships change.",
    keyIdea:
      "Employee access should follow a controlled lifecycle from the first day of work until the person's access is no longer required.",
    example:
      "A former employee may still have access to company email, cloud storage, payment systems or shared documents if their accounts are not properly closed.",
    actions: [
      "Create accounts through an intentional onboarding process.",
      "Assign access according to the person's role.",
      "Record important systems, devices and accounts assigned to the person.",
      "Remove access promptly when someone leaves.",
      "Review shared credentials, devices, recovery methods and active sessions after role changes.",
    ],
    matters:
      "Old accounts and forgotten access can become invisible entry points into the organization.",
    learnMoreHref: "/knowledge/business-secure-onboarding",
    learnMoreText: "Learn more about Onboarding & Offboarding →",
  },

  {
    number: "04",
    title: "Payment verification",
    summary:
      "Verify payment requests, beneficiary changes and unusual financial instructions independently.",
    keyIdea:
      "A familiar name, email address, invoice or supplier relationship does not automatically prove that a payment instruction is genuine.",
    example:
      "A criminal may impersonate a supplier and request that future payments be sent to a different bank account.",
    actions: [
      "Treat unexpected bank-detail changes as high-risk.",
      "Verify changes through a known, independent contact.",
      "Confirm the beneficiary, amount and purpose before payment.",
      "Do not rely solely on email or messaging instructions for unusual transactions.",
      "Use appropriate approval procedures for high-value or unusual payments.",
    ],
    matters:
      "A single fraudulent payment can cause significant financial loss and may be difficult to recover.",
    learnMoreHref: "/knowledge/business-payment-verification",
    learnMoreText: "Learn more about Payment Verification →",
  },

  {
    number: "05",
    title: "Business email & impersonation",
    summary:
      "Protect the communication channels criminals commonly use to impersonate people and organizations.",
    keyIdea:
      "Attackers often exploit trust and urgency rather than breaking through sophisticated technical controls.",
    example:
      "A message that appears to come from a manager may urgently request a payment, confidential document or password reset.",
    actions: [
      "Verify unusual requests through an independent channel.",
      "Be cautious when a familiar person suddenly changes payment or account instructions.",
      "Do not disclose passwords, OTPs, recovery codes or private keys.",
      "Protect important email accounts with MFA.",
      "Teach employees how to report suspicious messages.",
    ],
    matters:
      "Strong technical controls can still be undermined when people are manipulated into authorizing unsafe actions.",
    learnMoreHref: "/knowledge/business-executive-impersonation-payments",
    learnMoreText: "Learn more about Business Email & Impersonation →",
  },

  {
    number: "06",
    title: "Data & information protection",
    summary:
      "Know what information the organization holds, who needs it and how it should be protected.",
    keyIdea:
      "Not every employee, application or external party needs access to every piece of business information.",
    example:
      "Customer records, financial information, employee documents and internal business plans may require different levels of protection.",
    actions: [
      "Identify sensitive and important business information.",
      "Limit access according to legitimate business need.",
      "Use appropriate controls when sharing documents externally.",
      "Avoid sending sensitive information through insecure or unintended channels.",
      "Remove or securely dispose of information that is no longer needed.",
    ],
    matters:
      "Good information handling reduces the consequences of accidental disclosure, theft and unauthorized access.",
    learnMoreHref: "/knowledge/business-critical-information",
    learnMoreText: "Learn more about Data & Information Protection →",
  },

  {
    number: "07",
    title: "Devices & remote work",
    summary:
      "Protect laptops, phones and other devices that connect to business systems.",
    keyIdea:
      "A business account can be exposed through the device used to access it.",
    example:
      "A lost company phone that remains signed in to email, cloud storage or business applications may expose sensitive information.",
    actions: [
      "Use screen locks and appropriate device protection.",
      "Keep operating systems and applications updated.",
      "Protect business devices from unauthorized use.",
      "Know what to do when a device is lost or stolen.",
      "Review remote-access arrangements and remove access that is no longer needed.",
    ],
    matters:
      "Devices are often the physical gateway to business accounts, information and systems.",
    learnMoreHref: "/knowledge/business-device-assignment",
    learnMoreText: "Learn more about Devices & Remote Work →",
  },

  {
    number: "08",
    title: "Backups & recovery",
    summary:
      "Know what must be recovered and whether the organization can actually restore it.",
    keyIdea:
      "A backup is useful only when important information can be recovered when the business needs it.",
    example:
      "A business may discover during an incident that its backups were incomplete, inaccessible or never tested.",
    actions: [
      "Identify critical business information and systems.",
      "Back up important information regularly.",
      "Protect backups from unauthorized access and unnecessary modification.",
      "Know who is responsible for recovery.",
      "Periodically test whether important information can actually be restored.",
    ],
    matters:
      "Recovery capability can determine whether an incident becomes a temporary disruption or a major business crisis.",
    learnMoreHref: "/knowledge/business-backups-explained",
    learnMoreText: "Learn more about Backups & Recovery →",
  },

  {
    number: "09",
    title: "Third-party access",
    summary:
      "Control the applications, vendors and external people that can access business systems.",
    keyIdea:
      "Trusting a vendor or application does not mean giving it unlimited access.",
    example:
      "A business may connect a third-party application to email, cloud storage or financial systems and later forget that the access still exists.",
    actions: [
      "Know which external applications and vendors have access.",
      "Grant only the permissions required.",
      "Review connected applications periodically.",
      "Remove access when a service or relationship ends.",
      "Review API keys, tokens and other access pathways where applicable.",
    ],
    matters:
      "Third-party access can become an overlooked route into otherwise protected business systems.",
    learnMoreHref: "/knowledge/business-access-reviews",
    learnMoreText: "Learn more about Third-Party Access →",
  },

  {
    number: "10",
    title: "Incident response",
    summary:
      "Know who acts when an account, device, payment or business system may be compromised.",
    keyIdea:
      "The first few decisions after an incident can affect how much damage occurs and how quickly the organization recovers.",
    example:
      "If an employee reports that a business account may have been compromised, the organization should know who can secure the account, review access and escalate the incident.",
    actions: [
      "Know who receives security incident reports.",
      "Know who can secure compromised accounts.",
      "Know who can stop or review suspicious payments.",
      "Preserve useful evidence before deleting or resetting things unnecessarily.",
      "Escalate serious or uncertain incidents rather than improvising.",
    ],
    matters:
      "Prepared organizations can respond faster because people already know what to do and who owns the decision.",
    learnMoreHref: "/knowledge/business-incident-response-explained",
    learnMoreText: "Learn more about Incident Response →",
  },

  {
    number: "11",
    title: "Security reporting culture",
    summary:
      "Make it easy for employees to report mistakes, suspicious activity and possible security incidents.",
    keyIdea:
      "People should be encouraged to report a problem early rather than hide it because they are afraid of blame.",
    example:
      "An employee who accidentally clicks a suspicious link should know exactly where to report it immediately.",
    actions: [
      "Create a clear reporting channel.",
      "Tell employees what types of incidents should be reported.",
      "Encourage early reporting.",
      "Treat reports seriously and investigate appropriately.",
      "Use incidents and near-misses as opportunities to improve controls.",
    ],
    matters:
      "Early reporting can give the organization more time to contain a problem before it becomes more serious.",
    learnMoreHref: "/knowledge/business-incident-escalation",
    learnMoreText: "Learn more about Security Reporting Culture →",
  },

  {
    number: "12",
    title: "Business continuity",
    summary:
      "Prepare for the possibility that important systems, people or services may become unavailable.",
    keyIdea:
      "Security is not only about preventing incidents. The organization also needs to know how it will continue operating when something goes wrong.",
    example:
      "If a payment platform, business email system or critical application becomes unavailable, staff should know the approved alternative process.",
    actions: [
      "Identify critical business processes.",
      "Identify important dependencies and single points of failure.",
      "Document practical recovery procedures.",
      "Assign responsibility for important continuity decisions.",
      "Review and update the plan as the business changes.",
    ],
    matters:
      "Preparedness reduces confusion and helps the organization maintain essential operations during disruption.",
    learnMoreHref: "/knowledge/business-recovery-planning",
    learnMoreText: "Learn more about Business Continuity →",
  },
];

function BusinessTopicCard({
  topic,
}: {
  topic: (typeof businessTopics)[number];
}) {
  return (
    <article className="card business-topic-card">
      <div className="business-topic-heading">
        <span className="business-topic-number">
          {topic.number}
        </span>

        <h3>{topic.title}</h3>
      </div>

      <p>{topic.summary}</p>

      <div className="business-topic-panel key-idea">
        <small>KEY IDEA</small>
        <p>{topic.keyIdea}</p>
      </div>

      <Explain term="What should we do?">
        <strong>Example</strong>

        <p>{topic.example}</p>

        <strong>Practical checks</strong>

        <ul>
          {topic.actions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ul>

        <strong>Why this matters</strong>

        <p>{topic.matters}</p>
      </Explain>

      <div className="business-topic-learn-more">
        <Link href={topic.learnMoreHref}>
          {topic.learnMoreText}
        </Link>
      </div>
    </article>
  );
}

export default function Business() {
  return (
    <main>
      <Hero
        eyebrow="BUSINESS SECURITY CENTER"
        title="Make security part of how your business operates."
      >
        Practical cybersecurity awareness for small teams, freelancers,
        organizations and growing businesses.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Security is a business process.</strong>

          <p>
            Good business security is not only about technology. It also
            depends on clear responsibilities, appropriate access,
            verification procedures, secure information handling and reliable
            recovery processes.
          </p>

          <p>
            The goal is to make safer decisions part of normal business
            operations. It should not be something the team remembers only after something
            goes wrong.
          </p>

          <Explain term="What should a business verify?">
            Verify requests that could change where money, access, sensitive
            information or important business decisions are going.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>01 · PEOPLE & ACCESS</small>

          <h2>Control who can access what.</h2>

          <p>
            Start with the people and accounts that have access to the
            organization. Give appropriate access, protect important
            accounts and remove access when it is no longer needed.
          </p>
        </div>

        <div className="grid">
          {businessTopics.slice(0, 3).map((topic) => (
            <BusinessTopicCard topic={topic} key={topic.title} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>02 · MONEY & COMMUNICATIONS</small>

          <h2>Verify before you authorize.</h2>

          <p>
            Financial fraud and impersonation often depend on urgency, trust
            and familiar-looking requests. Build independent verification
            into normal business processes.
          </p>
        </div>

        <div className="grid">
          {businessTopics.slice(3, 5).map((topic) => (
            <BusinessTopicCard topic={topic} key={topic.title} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>03 · DATA & TECHNOLOGY</small>

          <h2>Protect the systems behind the business.</h2>

          <p>
            Business security extends beyond employee accounts. Devices,
            information, backups and third-party connections all form part of
            the organization's security environment.
          </p>
        </div>

        <div className="grid">
          {businessTopics.slice(5, 9).map((topic) => (
            <BusinessTopicCard topic={topic} key={topic.title} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>04 · RESPONSE & READINESS</small>

          <h2>Prepare for when something goes wrong.</h2>

          <p>
            No organization can eliminate every risk. A mature security
            approach also prepares people to report problems, respond to
            incidents and continue essential operations.
          </p>
        </div>

        <div className="grid">
          {businessTopics.slice(9).map((topic) => (
            <BusinessTopicCard topic={topic} key={topic.title} />
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>One useful business rule</strong>

          <p>
            When a request changes where money, access or sensitive
            information is going, stop and verify the change through a trusted
            and independent channel before acting.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}