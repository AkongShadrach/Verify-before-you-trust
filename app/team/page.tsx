import Link from "next/link";
import { Hero, Card } from "@/components/ui";

export default function Team() {
  return (
    <main>
      <Hero
        eyebrow="MEET OUR TEAM"
        title="The people behind VERIFY BEFORE YOU TRUST."
      >
        A growing team bringing together cybersecurity awareness, practical
        technology and human-centred security education.
      </Hero>

      <section className="section">
        <div className="section-heading">
          <small>01 · OUR TEAM</small>
          <h2>People building a safer digital culture.</h2>
          <p>
            Meet the people contributing to VERIFY BEFORE YOU TRUST. Each team
            member brings a different perspective to our mission of helping
            people understand risk, verify before acting and develop safer
            digital habits.
          </p>
        </div>

        <div className="grid">
          <Card title="">
            <div className="team-card-centered">
              <div className="team-profile-image">
                <img src="/team/shadrach-akong.jpg" alt="Shadrach Akong" />
              </div>

              <h3>Shadrach Akong</h3>

              <p className="team-role">Cybersecurity Awareness Advocate</p>
              <p className="team-role">Founder &amp; CEO</p>

              <small className="gold-label">PROFILE</small>

              <p>
                Founder of VERIFY BEFORE YOU TRUST, focused on making practical
                cybersecurity knowledge easier to understand and apply.
              </p>

              <Link href="/team/shadrach-akong" className="button primary">
                Explore Profile →
              </Link>
            </div>
          </Card>

          <Card title="">
            <div className="team-card-centered">
              <div className="team-profile-image">
                <img
                  src="/team/Zolar-daniel.jpg"
                  alt="Analyst Zolar Daniel"
                />
              </div>

              <h3>Analyst Zolar Daniel</h3>

              <p className="team-role">Software &amp; Web Developer</p>
              <p className="team-role">Tech Lead</p>

              <small className="gold-label">PROFILE</small>

              <p>
                Contributing to the development of the platform's software,
                web experience and practical digital security tools.
              </p>

              <span className="button" aria-disabled="true">
                Profile Coming Soon
              </span>
            </div>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="result team-mission">
          <small className="gold-label">02 · OUR APPROACH</small>

          <h2>Different skills. One security mission.</h2>

          <p>
            VERIFY BEFORE YOU TRUST brings together technical development,
            cybersecurity awareness and practical education to help people make
            safer decisions in an increasingly connected world.
          </p>

          <div className="team-principle">
            <span>STOP</span>
            <span>CHECK</span>
            <span>VERIFY</span>
            <span>THEN ACT</span>
          </div>
        </div>
      </section>
    </main>
  );
}
