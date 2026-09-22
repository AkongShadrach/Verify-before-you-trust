import { Hero, Card } from "@/components/ui";
import SiteSearch from "@/components/SiteSearch";
import { createClient } from "@/lib/browser-client";

const knowledgePaths = [
  {
    number: "01",
    title: "Individual & Personal Security",
    eyebrow: "PERSONAL PATH",
    description:
      "Learn the practical habits that protect your accounts, devices, identity, money, privacy and everyday digital life.",
    href: "/knowledge/path/personal",
    action: "Explore Personal Security →",
  },
  {
    number: "02",
    title: "Business & Organization",
    eyebrow: "BUSINESS PATH",
    description:
      "Learn cybersecurity through an organizational lens, including access control, payment verification, employee security, recovery and incident response.",
    href: "/knowledge/path/business",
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
        Explore practical cybersecurity lessons through the path that best
        matches what you are trying to protect.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Choose your learning path first.</strong>

          <p>
            The Knowledge Center is organized into two connected learning
            experiences: Individual &amp; Personal Security and Business &amp;
            Organization.
          </p>

          <p>
            Both paths use the same 10 security areas. The personal path
            focuses on everyday digital safety, while the business path adds
            organization-specific lessons and controls where they matter.
          </p>

          <p>
            Choose a path below. You will then see the 10 security areas and
            the lessons available within that path.
          </p>
        </div>
      </section>

      <section className="section knowledge-path-selection">
        <div className="section-heading">
          <small>KNOWLEDGE PATHS</small>
          <h2>What are you protecting?</h2>
          <p>
            Start with the environment that best matches your learning goal.
            You can switch paths at any time.
          </p>
        </div>

        <div className="grid">
          {knowledgePaths.map((path) => (
            <Card
              key={path.number}
              title={path.title}
              href={path.href}
              className="knowledge-path-card"
            >
              <div className="knowledge-path-number">{path.number}</div>
              <div className="knowledge-path-eyebrow">{path.eyebrow}</div>
              <p>{path.description}</p>
              <small>{path.action}</small>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Learn → Practice → Verify → Assess → Improve → Reassess</strong>

          <p>
            The Knowledge Center is designed to work with the rest of VERIFY
            BEFORE YOU TRUST. Learn a principle, practice the decision in a
            simulation, check your security habits, and use the appropriate
            tool when a real situation occurs.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
