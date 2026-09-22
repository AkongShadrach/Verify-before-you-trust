import Link from "next/link";
import { Hero, Card } from "@/components/ui";
import TeamScrollReveal from "@/components/TeamScrollReveal";

export default function Team() {
  return (
    <main className="team-page">
      <Hero
        eyebrow="MEET OUR TEAM"
        title="The people behind VERIFY BEFORE YOU TRUST."
      >
        A growing team bringing together cybersecurity awareness, practical
        technology and human-centred security education.
      </Hero>

      <section className="section team-intro-section">
        <div className="section-heading team-intro-heading">
          <small>01 · OUR TEAM</small>
          <h2>People building a safer digital culture.</h2>
          <p>
            Meet the people contributing to VERIFY BEFORE YOU TRUST. Each team
            member brings a different perspective to our mission of helping
            people understand risk, verify before acting and develop safer
            digital habits.
          </p>
        </div>

        <TeamScrollReveal>
          <div className="team-reveal-card">
            <Card title="">
              <div className="team-card-centered">
                <div className="team-profile-image">
                  <img src="/team/shadrach-akong.jpg" alt="Shadrach Akong" />
                </div>

                <h3>Shadrach Akong</h3>

                <p className="team-role">Founder &amp; Technical Lead</p>
                <p className="team-role">Cybersecurity Awareness Advocate</p>

                <div className="team-card-actions">
                  <Link href="/team/shadrach-akong" className="team-profile-button">
                    <span className="team-profile-label">Profile</span>
                  </Link>
                  <a
                    href="https://linkedin.com/in/shadrachakong"
                    className="team-linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Shadrach Akong on LinkedIn"
                    title="View LinkedIn profile"
                  >
                    <span className="linkedin-mark" aria-hidden="true">in</span>
                  </a>
                </div>
              </div>
            </Card>
          </div>

          <div className="team-reveal-card">
            <Card title="">
              <div className="team-card-centered">
                <div className="team-profile-image">
                  <img
                    src="/team/Zolar-daniel.jpg"
                    alt="Analyst Zolar Daniel"
                  />
                </div>

                <h3>Analyst Zolar Daniel</h3>

                <p className="team-role">Technical Team Member</p>
                <p className="team-role">Supporting Role</p>

                <span className="team-profile-button" aria-disabled="true"><span className="team-profile-label">Profile</span></span>
              </div>
            </Card>
          </div>

          <div className="team-reveal-card">
            <Card title="">
              <div className="team-card-centered">
                <div className="team-profile-image">
                  <img
                    src="/team/jesse-mathias.png"
                    alt="Jesse Mathias"
                  />
                </div>

                <h3>Jesse Mathias</h3>

                <p className="team-role">Growth &amp; Marketing Strategist</p>
                <p className="team-role">Growth, Marketing &amp; Communications Lead</p>

                <Link href="/team/jesse-mathias" className="team-profile-button">
                    <span className="team-profile-label">Profile</span>
                  </Link>
              </div>
            </Card>
          </div>

          <div className="team-reveal-card">
            <Card title="">
              <div className="team-card-centered">
                <div className="team-profile-image">
                  <img
                    src="/team/andrew-arikpo.png"
                    alt="Andrew Arikpo"
                  />
                </div>

                <h3>Andrew Arikpo</h3>

                <p className="team-role">Technology &amp; Digital Solution Professional</p>
                <p className="team-role">Partnership Lead</p>

                <Link href="/team/andrew-arikpo" className="team-profile-button">
                    <span className="team-profile-label">Profile</span>
                  </Link>
              </div>
            </Card>
          </div>

          <div className="team-reveal-card">
            <Card title="">
              <div className="team-card-centered">
                <div className="team-profile-image">
                  <img
                    src="/team/rachel-akong.png"
                    alt="Rachel Shadrach"
                  />
                </div>

                <h3>Rachel Shadrach</h3>

                <p className="team-role">Business &amp; Operations Professional</p>
                <p className="team-role">Head of Business Operations</p>

                <Link href="/team/rachel-akong" className="team-profile-button">
                    <span className="team-profile-label">Profile</span>
                  </Link>
              </div>
            </Card>
          </div>
        </TeamScrollReveal>
      </section>

      <section className="section team-mission-section">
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
