import Link from "next/link";
import { Hero, Card } from "@/components/ui";
import SiteSearch from "@/components/SiteSearch";

const knowledgePaths = [
  {
    number: "01",
    title: "Individual & Personal Security",
    description:
      "Practical cybersecurity knowledge for protecting your accounts, devices, identity, money, privacy and everyday digital life.",
    href: "/knowledge/individual-security",
    action: "Explore Individual & Personal Security →",
  },
  {
    number: "02",
    title: "Business & Organization",
    description:
      "Professional cybersecurity awareness for businesses, teams and organizations—from account protection and payment verification to access control, recovery and incident response.",
    href: "/business",
    action: "Explore Business & Organization →",
  },
];

export default function Knowledge() {
  return (
    <main>
      <Hero
        eyebrow="KNOWLEDGE CENTER"
        title="Understand the Why. Not just the Warning."
      >
        Explore practical cybersecurity lessons designed to turn the
        principles of VERIFY BEFORE YOU TRUST into safer everyday decisions.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            Learn the principle. Understand the risk. Apply the habit.
          </strong>

          <p>
            The Knowledge Center turns cybersecurity concepts into
            plain-language lessons that can be applied to everyday situations.
          </p>

          <p>
            Choose the security area that best matches what you need to
            protect. Each center organizes practical lessons into clear,
            focused learning paths.
          </p>
        </div>
      </section>

      <SiteSearch
  label="SEARCH THE KNOWLEDGE CENTER"
  placeholder="Search lessons, security topics and guidance..."
/>

      {/* =========================================================
          KNOWLEDGE PATHS
          ========================================================= */}

      <section className="section">
        <div className="section-heading">
          <small>KNOWLEDGE PATHS</small>

          <h2>Choose what you need to protect.</h2>

          <p>
            Start with your personal digital security or explore practical
            cybersecurity guidance for businesses and organizations.
          </p>
        </div>

        <div className="grid">
          {knowledgePaths.map((path) => (
            <Card
              key={path.number}
              title={path.title}
              href={path.href}
            >
              <div className="knowledge-path-number">
                {path.number}
              </div>

              <p>{path.description}</p>

              <small>{path.action}</small>
            </Card>
          ))}
        </div>
      </section>

      {/* =========================================================
          HOW THE KNOWLEDGE CENTER WORKS
          ========================================================= */}

      <section className="section narrow">
        <div className="result">
          <small>HOW TO USE THE KNOWLEDGE CENTER</small>

          <h2>Learn. Verify. Apply.</h2>

          <p>
            Start with the center that matches your situation. Explore the
            relevant topic, open the full lesson and apply the recommended
            security habit.
          </p>

          <p>
            Important security decisions should never be based solely on a
            single article, message or person's advice. Use the lessons to
            understand what to verify and where appropriate seek independent,
            trusted information.
          </p>
        </div>
      </section>

      {/* =========================================================
          DIRECT BUSINESS PATH
          ========================================================= */}

      <section className="section">
        <div className="callout">
          <strong>Business & Organization</strong>

          <p>
            If you are responsible for a business, team or organization,
            explore practical guidance covering accounts and MFA, payment
            verification, least privilege, onboarding and offboarding,
            backups and recovery, and incident response.
          </p>

          <Link href="/business" className="button primary">
            Explore Business & Organization →
          </Link>
        </div>
      </section>

      {/* =========================================================
          FINAL CALLOUT
          ========================================================= */}

      <section className="section narrow">
        <div className="callout">
          <strong>Turn knowledge into a habit.</strong>

          <p>
            Reading about a threat is only the beginning. Practice the
            decision in a simulation, check your security habits, and use the
            appropriate tool when a real situation occurs.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}