import Image from "next/image";
import Link from "next/link";
import { Hero, Card, Explain } from "@/components/ui";

export default function AndrewArikpoProfile() {
  return (
    <main className="team-member-profile-page">
      <Hero
        eyebrow="TEAM MEMBER PROFILE"
        title="Andrew Arikpo"
      >
        Technology & digital solutions professional and Partnerships Lead
        focused on using technology and innovation to solve real-world
        problems and create practical solutions.
      </Hero>

      <section className="section">
        <div className="team-profile">
          <div className="team-profile-portrait">
            <div className="team-profile-image">
            <img src="/team/andrew-arikpo.png" alt="Andrew Arikpo" />
            </div>
            <div className="team-profile-seal" aria-label="Official VERIFY BEFORE YOU TRUST team member">
              <Image
                src="/logo-icon.png"
                alt=""
                width={44}
                height={44}
                className="team-profile-seal-icon"
              />
              <span>OFFICIAL<br />TEAM</span>
            </div>
          </div>

          <div className="team-profile-content">
            <small className="gold-label">01 · ABOUT THE TEAM MEMBER</small>

            <h2>Andrew Arikpo</h2>

            <p className="team-role">
              Technology &amp; Digital Solutions Professional
            </p>

            <p>
              Andrew Arikpo is a Computer Science student with a strong
              passion for technology and innovation. He is interested in using
              digital solutions to solve real-world problems, build useful
              systems, improve processes and make everyday life easier through
              technology.
            </p>

            <p>
              His approach combines curiosity, problem-solving and a strong
              interest in applying technology to create practical and
              meaningful solutions.
            </p>

            <div className="team-profile-highlight">
              <strong>Areas of Interest</strong>
              <p>Technology • Digital Solutions • Innovation • Problem Solving</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>02 · TECHNOLOGY &amp; INNOVATION</small>
          <h2>Using technology to solve real-world problems.</h2>
          <p>
            Andrew's interest in technology is centred on finding practical
            ways to use digital solutions to address problems, improve
            processes and create systems that are useful to people.
          </p>
        </div>

        <div className="grid">
          <Card title="Digital Solutions">
            <p>
              Exploring how digital tools and systems can be applied to solve
              practical problems and improve everyday experiences.
            </p>

            <Explain term="What does this mean?">
              Digital solutions use technology to address a specific problem,
              improve an existing process or make a task simpler and more
              efficient.
            </Explain>
          </Card>

          <Card title="Technology &amp; Innovation">
            <p>
              Exploring new ideas and technologies that can create useful,
              practical and meaningful solutions.
            </p>

            <Explain term="Why innovation matters">
              Innovation is not simply about using new technology. It is about
              finding better and more useful ways to solve problems and create
              value.
            </Explain>
          </Card>

          <Card title="Problem Solving">
            <p>
              Applying curiosity and structured thinking to understand
              challenges and explore practical technology-driven solutions.
            </p>

            <Explain term="The approach">
              <p>
                Effective problem solving begins with understanding the actual
                problem before deciding which technology or solution should be
                used.
              </p>

              <strong>Understand. Explore. Build. Improve.</strong>

              <div className="team-principle">
                <span>UNDERSTAND</span>
                <span>EXPLORE</span>
                <span>BUILD</span>
                <span>IMPROVE</span>
              </div>
            </Explain>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="result team-mission">
          <small className="gold-label">03 · HIS ROLE AT VERIFY BEFORE YOU TRUST</small>

          <h2>Building meaningful connections and opportunities.</h2>

          <p>
            As Partnerships Lead, Andrew contributes to the development of
            relationships and opportunities that can support the growth of
            VERIFY BEFORE YOU TRUST.
          </p>

          <p>
            The role involves exploring potential collaborations, identifying
            relevant opportunities and helping connect the organisation with
            people, organisations and initiatives that share an interest in
            cybersecurity awareness, digital safety, technology and positive
            impact.
          </p>

          <p>
            His technology background provides an additional perspective when
            evaluating how potential partnerships and collaborations can
            contribute to the organisation's wider goals.
          </p>

          <div className="team-principle">
            <span>CONNECT</span>
            <span>COLLABORATE</span>
            <span>CREATE</span>
            <span>IMPACT</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>04 · PROFESSIONAL FOUNDATION</small>
          <h2>Technology as a tool for meaningful impact.</h2>
          <p>
            Andrew's academic background in Computer Science provides a
            foundation for understanding digital systems and the possibilities
            of technology-driven solutions.
          </p>
        </div>

        <div className="grid">
          <Card title="Computer Science">
            <p>
              BSc in Computer Science, providing a foundation in computing,
              digital systems and technology.
            </p>
          </Card>

          <Card title="Digital Thinking">
            <p>
              Interested in understanding how technology can be applied to
              improve processes and solve practical challenges.
            </p>
          </Card>

          <Card title="Practical Innovation">
            <p>
              Focused on useful applications of technology rather than
              technology for its own sake.
            </p>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="callout">
          <small className="gold-label">05 · HIS APPROACH</small>
          <h2>Technology should make life better.</h2>

          <p>
            Technology is most valuable when it can be translated into
            practical solutions that address real problems and improve people's
            experiences.
          </p>

          <p>
            Andrew's interest is therefore not only in technology itself, but
            in how technology can be used creatively and responsibly to build
            useful systems and make everyday life easier.
          </p>

          <p>
            <strong>INNOVATE. SOLVE. CREATE IMPACT.</strong>
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="result team-next">
          <small className="gold-label">06 · CONTINUE</small>
          <h2>Continue exploring the team.</h2>

          <p>
            Return to the team page to meet the people contributing to VERIFY
            BEFORE YOU TRUST.
          </p>

          <div className="team-actions">
            <Link href="/team" className="button primary">
              Back to Meet Our Team →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}