import { Hero, Explain } from "@/components/ui";

const principles = [
  {
    title: "Never collect authentication secrets",
    text:
      "The platform should never ask users to submit passwords, OTPs, PINs, recovery phrases, private keys or similar authentication secrets.",
  },
  {
    title: "Collect only what is necessary",
    text:
      "Minimize personal and incident information collected through forms, tools, assessments and consultations.",
  },
  {
    title: "Link Checker privacy",
    text:
      "The Link Checker does not currently save submitted URLs to the application's Supabase database. Verification results are returned to the user as part of the check rather than being added to a user-accessible history.",
  },
  {
    title: "Define retention and deletion",
    text:
      "Production systems should have clear rules for how long personal or incident-related information is retained and when it is deleted.",
  },
  {
    title: "Use authentication appropriately",
    text:
      "Require authentication where it provides a clear security or product benefit, rather than collecting account information unnecessarily.",
  },
  {
    title: "Protect user-owned data",
    text:
      "Supabase Row Level Security and appropriate access controls should prevent users from accessing information belonging to other users.",
  },
  {
    title: "Protect incident information",
    text:
      "Security incidents can contain sensitive information. Access to such information should be limited and handled carefully.",
  },
];

export default function Privacy() {
  return (
    <main>
      <Hero
        eyebrow="PRIVACY"
        title="Collect less. Protect what is collected."
      >
        Privacy should be part of the platform's security architecture, not
        something added only at launch.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Privacy is part of security.</strong>

          <p>
            VERIFY BEFORE YOU TRUST is designed around a simple principle:
            collect only what is necessary, protect what is collected and avoid
            asking users for information that could put them at additional
            risk.
          </p>

          <p>
            Formal production privacy terms will be finalized before launch
            and should reflect the actual data, services, retention practices
            and legal requirements applicable to the organization.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PRIVACY PRINCIPLES</small>

          <h2>How the platform should handle information.</h2>

          <p>
            These principles guide the technical and product decisions behind
            the platform.
          </p>
        </div>

        <div className="grid">
          {principles.map((principle) => (
            <article className="card" key={principle.title}>
              <h3>{principle.title}</h3>

              <p>{principle.text}</p>

              <Explain term="Why this matters">
                Personal and security information can become dangerous when it
                is unnecessarily collected, exposed or retained. Reducing the
                amount collected reduces the potential impact of a breach or
                misuse.
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Never ask for what a user should never share.</strong>

          <p>
            Passwords, PINs, OTPs, recovery phrases and private keys should
            remain under the user's control.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}