import { Hero } from "@/components/ui";

const principles = [
  {
    title: "Stop",
    text: "Pause before an unexpected or high-pressure request becomes an irreversible action.",
  },
  {
    title: "Verify independently",
    text: "Check important claims through a trusted channel that is separate from the suspicious request.",
  },
  {
    title: "Understand the risk",
    text: "Know what could happen before deciding what to do next.",
  },
  {
    title: "Take the safest practical action",
    text: "Choose the response that reduces further risk rather than creating another problem.",
  },
  {
    title: "Practice the skill",
    text: "Use simulations, lessons and security tools to turn knowledge into repeatable habits.",
  },
  {
    title: "Escalate when human help is needed",
    text: "Recognize when a situation requires the relevant institution, professional or appropriate authority.",
  },
];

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

            <h2>
              Make practical security easier to understand and act on.
            </h2>

            <p>
              The platform combines learning, verification tools, simulations,
              emergency guidance, incident organization and human consultancy.
            </p>

            <p>
              Its perspective deliberately includes situations people
              encounter in Nigeria and across Africa, while also addressing
              digital-security problems that affect people globally.
            </p>

            <p>
              The goal is not to make cybersecurity feel complicated. It is to
              help people recognize warning signs, slow down when necessary,
              verify important information and make safer decisions.
            </p>
          </div>

          <article className="card">
            <h3>Our approach</h3>

            <ol>
              {principles.map((principle) => (
                <li key={principle.title}>
                  <strong>{principle.title}.</strong>{" "}
                  {principle.text}
                </li>
              ))}
            </ol>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Our central principle</strong>

          <p>
            A message can look professional. A familiar person can be
            impersonated. A payment screenshot can look convincing. A website
            can look genuine.
          </p>

          <p>
            When the consequences matter, don't rely on appearance alone.
            <strong> Verify before you trust.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}