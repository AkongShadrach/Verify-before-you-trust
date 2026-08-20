import { Hero } from "@/components/ui";

export default function About() {
  return (
    <main>
      <Hero
        eyebrow="ABOUT US"
        title="Cybersecurity education that starts with real life."
      >
        VERIFY BEFORE YOU TRUST exists to help people make safer digital
        decisions when pressure is real and technical language is confusing.
      </Hero>

      <section className="section two">
        <div>
          <div>
            <div className="eyebrow">OUR MISSION</div>

            <h2>Make practical security easier to understand and act on.</h2>

            <p>
              The platform combines learning, verification tools, simulations,
              emergency guidance, incident organization and human consultancy.
            </p>

            <p>
              Its perspective deliberately includes situations people encounter
              in Nigeria and across Africa.
            </p>
          </div>

          <article className="card">
            <h3>Our approach</h3>

            <ol>
              <li>Stop.</li>
              <li>Verify independently.</li>
              <li>Understand the risk.</li>
              <li>Take the safest practical action.</li>
              <li>Practice the skill.</li>
              <li>Escalate when human help is needed.</li>
            </ol>
          </article>
        </div>
      </section>
    </main>
  );
}