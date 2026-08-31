import Link from "next/link";
import { Hero, Card } from "@/components/ui";

const securityCategories = [
  {
    number: "01",
    title: "Accounts & Identity",
    description:
      "Protect the accounts, credentials and recovery methods that control access to your digital life.",
    lessons: [
      {
        title: "Password Security",
        slug: "password-security-explained",
      },
      {
        title: "Multi-Factor Authentication (MFA)",
        slug: "mfa-explained",
      },
      {
        title: "Recovery Methods",
        slug: "recovery-methods-explained",
      },
      {
        title: "Active Sessions",
        slug: "active-sessions-explained",
      },
      {
        title: "Connected Apps",
        slug: "connected-apps-explained",
      },
      {
        title: "Security Notifications",
        slug: "security-notifications-explained",
      },
      {
        title: "Authentication Secrets",
        slug: "authentication-secrets-explained",
      },
    ],
  },
  {
    number: "02",
    title: "Phishing & Social Engineering",
    description:
      "Recognize manipulation, suspicious messages, impersonation and other attempts to influence your decisions.",
    lessons: [
      {
        title: "Phishing Messages",
        slug: "phishing-messages-explained",
      },
      {
        title: "Suspicious Links",
        slug: "suspicious-links-explained",
      },
      {
        title: "Social Engineering",
        slug: "social-engineering-explained",
      },
      {
        title: "Impersonation Scams",
        slug: "impersonation-scams-explained",
      },
      {
        title: "Urgency & Manipulation",
        slug: "urgency-manipulation-explained",
      },
    ],
  },
  {
    number: "03",
    title: "Devices & Phone Security",
    description:
      "Protect the phones, computers and other devices that provide access to your accounts and information.",
    lessons: [
      {
        title: "Device Security",
        slug: "device-security-explained",
      },
      {
        title: "Lost or Stolen Phone",
        slug: "lost-stolen-phone-explained",
      },
      {
        title: "App Permissions",
        slug: "app-permissions-explained",
      },
      {
        title: "Device Updates",
        slug: "device-updates-explained",
      },
      {
        title: "SIM & Mobile Security",
        slug: "sim-mobile-security-explained",
      },
    ],
  },
  {
    number: "04",
    title: "Payments & Money",
    description:
      "Build safer habits around transfers, payment requests, transaction confirmation and financial decisions.",
    lessons: [
      {
        title: "Verify Before You Pay",
        slug: "verify-before-you-pay",
      },
      {
        title: "Transfer Scams",
        slug: "transfer-scams-explained",
      },
      {
        title: "Fake Payment Evidence",
        slug: "fake-payment-evidence-explained",
      },
      {
        title: "Payment Confirmation",
        slug: "payment-confirmation-explained",
      },
    ],
  },
  {
    number: "05",
    title: "Privacy & Personal Information",
    description:
      "Understand what information you expose, who can access it and how seemingly small details can become security risks.",
    lessons: [
      {
        title: "Personal Information",
        slug: "personal-information-explained",
      },
      {
        title: "Oversharing",
        slug: "oversharing-explained",
      },
      {
        title: "Privacy Settings",
        slug: "privacy-settings-explained",
      },
      {
        title: "Sensitive Information",
        slug: "sensitive-information-explained",
      },
      {
        title: "What Not to Share",
        slug: "what-not-to-share-explained",
      },
    ],
  },
  {
    number: "06",
    title: "Crypto & Web3",
    description:
      "Understand the security decisions involved in wallets, recovery phrases, transactions, networks and tokens.",
    lessons: [
      {
        title: "Crypto Wallet Recovery Phrases",
        slug: "crypto-recovery-phrase",
      },
      {
        title: "Wrong Wallet Address",
        slug: "wrong-wallet-address-explained",
      },
      {
        title: "Wrong Crypto Amount",
        slug: "wrong-crypto-amount-explained",
      },
      {
        title: "Crypto Wallet Troubleshooting",
        slug: "wallet-troubleshooting-explained",
      },
      {
        title: "Networks & RPCs",
        slug: "network-rpc-explained",
      },
      {
        title: "Token Visibility",
        slug: "token-visibility-explained",
      },
    ],
  },
  {
    number: "07",
    title: "Incident Response",
    description:
      "Know what to do when an account, device, payment or personal information may already be compromised.",
    lessons: [
      {
        title: "What To Do When Something Goes Wrong",
        slug: "incident-first-response",
      },
      {
        title: "Account Compromise",
        slug: "account-compromise-explained",
      },
      {
        title: "Financial Scam Response",
        slug: "financial-scam-response-explained",
      },
      {
        title: "Lost or Stolen Device Response",
        slug: "lost-device-response-explained",
      },
      {
        title: "Evidence Preservation",
        slug: "evidence-preservation-explained",
      },
      {
        title: "Reporting & Escalation",
        slug: "reporting-escalation-explained",
      },
    ],
  },
];

export default function IndividualSecurity() {
  return (
    <main>
      <Hero
        eyebrow="INDIVIDUAL & PERSONAL SECURITY"
        title="Protect your digital life."
      >
        Practical cybersecurity knowledge for your accounts, devices, money,
        identity, privacy and everyday digital decisions.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            Learn the risk. Understand the decision. Build the habit.
          </strong>

          <p>
            Personal cybersecurity is not one setting or one password. It is
            a collection of habits that help protect the things you rely on
            every day.
          </p>

          <p>
            Explore the areas below, then open the individual lessons for
            deeper explanations, examples and practical actions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>INDIVIDUAL SECURITY CENTER</small>

          <h2>Choose an area to explore.</h2>

          <p>
            Each section brings related security lessons together so you can
            learn the principle and apply it to real situations.
          </p>
        </div>

        <div className="grid">
          {securityCategories.map((category) => (
            <article className="card" key={category.number}>
              <div className="knowledge-path-number">
                {category.number}
              </div>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <div className="lesson-list">
                {category.lessons.map((lesson) => (
                  <div className="lesson-list-item" key={lesson.slug}>
                    <Link href={`/knowledge/${lesson.slug}`}>
                      Learn more about {lesson.title} →
                    </Link>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>When something feels unusual, pause.</strong>

          <p>
            An unexpected message, payment request, login alert, device
            problem or account change is a reason to slow down and verify
            before taking a high-impact action.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <small>NEED BUSINESS GUIDANCE?</small>

          <h2>Protect the organization too.</h2>

          <p>
            If you are responsible for a business, team or organization,
            explore the Business & Organization Security Center for practical
            guidance on accounts, payments, access, recovery and incident
            response.
          </p>

          <Link href="/business" className="button primary">
            Explore Business & Organization →
          </Link>
        </div>
      </section>
    </main>
  );
}