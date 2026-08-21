import { Hero, Card } from "@/components/ui";

const team = [
  {
    title: "Founder / Lead Cybersecurity Awareness Consultant",
    description:
      "The founder profile will present verified information about the organization's leadership, cybersecurity awareness focus, experience, qualifications and professional background.",
  },
  {
    title: "Team Member",
    description:
      "Verified team profiles can be added here with the person's role, professional background, qualifications and relevant links.",
  },
  {
    title: "Future contributor",
    description:
      "Additional verified contributors, consultants or specialists can be added without changing the overall page structure.",
  },
];

export default function Team() {
  return (
    <main>
      <Hero
        eyebrow="MEET OUR TEAM"
        title="The people behind the mission."
      >
        Meet the people working to make cybersecurity awareness practical,
        understandable and useful for everyday digital life.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Verified information matters.</strong>

          <p>
            Team profiles will be published using verified names, photographs,
            roles, qualifications, professional experience and biographies
            supplied for the organization.
          </p>

          <p>
            We will not invent credentials or publish unverified professional
            information.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>OUR PEOPLE</small>

          <h2>The team behind the platform.</h2>

          <p>
            Verified team profiles will be added as the organization's
            information is finalized.
          </p>
        </div>

        <div className="grid">
          {team.map((member) => (
            <Card
              title={member.title}
              key={member.title}
            >
              {member.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            Just as we encourage users to verify digital information, the
            platform will apply the same principle to its own public team and
            professional information.
          </p>
        </div>
      </section>
    </main>
  );
}