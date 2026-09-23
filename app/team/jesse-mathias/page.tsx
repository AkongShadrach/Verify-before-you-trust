import Image from "next/image";
import Link from "next/link";
import { Hero, Card, Explain } from "@/components/ui";

export default function JesseMathiasProfile() {
  return (
    <main className="team-member-profile-page">
      <Hero
        eyebrow="TEAM MEMBER PROFILE"
        title="Jesse Mathias"
      >
        Growth, Marketing & Communications Strategist focused on helping
        businesses and organizations grow through strategic marketing,
        effective communication, customer acquisition, and data-driven growth
        initiatives.
      </Hero>

      <section className="section">
        <div className="team-profile">
          <div className="team-profile-portrait">
            <div className="team-profile-image">
            <img
              src="/team/jesse-mathias.png"
              alt="Jesse Mathias"
            />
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
            <small className="gold-label">
              01 · ABOUT THE TEAM MEMBER
            </small>

            <h2>Jesse Mathias</h2>

            <p className="team-role">
              Growth, Marketing &amp; Communications Strategist
            </p>

            <p>
              Jesse Mathias is a Growth, Marketing &amp; Communications
              Strategist focused on helping businesses and organizations grow
              through strategic marketing, effective communication, customer
              acquisition, and data-driven growth initiatives.
            </p>

            <p>
              With experience across digital marketing, paid advertising,
              sales funnels, conversion optimization, content strategy, brand
              positioning, and customer engagement, Jesse combines strategic
              thinking with practical execution to turn marketing efforts into
              measurable business outcomes.
            </p>

            <div className="team-profile-highlight">
              <strong>Core Focus</strong>
              <p>
                Growth Strategy • Marketing Strategy • Brand &amp; Corporate
                Communication • Customer Acquisition
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>02 · GROWTH &amp; MARKETING</small>

          <h2>
            Turning strategy into measurable growth.
          </h2>

          <p>
            Effective growth requires more than simply promoting a product or
            organisation. It requires understanding the audience, identifying
            opportunities, building the right strategy, and continuously
            improving based on results.
          </p>
        </div>

        <div className="grid">
          <Card title="Growth Strategy">
            <p>
              Identifying growth opportunities and developing practical
              strategies designed to attract the right audience and support
              sustainable growth.
            </p>

            <Explain term="What does this mean?">
              Growth strategy involves understanding where an organisation
              wants to go, identifying the opportunities available to it, and
              developing a clear approach for turning those opportunities into
              measurable results.
            </Explain>
          </Card>

          <Card title="Digital Marketing">
            <p>
              Using digital marketing channels, content, advertising and
              customer engagement strategies to reach and connect with the
              right audiences.
            </p>

            <Explain term="Why does this matter?">
              Effective digital marketing is not simply about reaching more
              people. It is about reaching the right people with the right
              message and creating a clear path from awareness to engagement
              and action.
            </Explain>
          </Card>

          <Card title="Customer Acquisition">
            <p>
              Developing strategies and systems that help attract, engage and
              convert potential customers into meaningful relationships.
            </p>

            <Explain term="The approach">
              <p>
                Customer acquisition works best when businesses understand
                their audiences, communicate clearly, remove unnecessary
                friction and continuously measure what is working.
              </p>

              <strong>
                UNDERSTAND. ATTRACT. ENGAGE. CONVERT.
              </strong>

              <div className="team-principle">
                <span>UNDERSTAND</span>
                <span>ATTRACT</span>
                <span>ENGAGE</span>
                <span>CONVERT</span>
              </div>
            </Explain>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="result team-mission">
          <small className="gold-label">
            03 · HIS ROLE AT VERIFY BEFORE YOU TRUST
          </small>

          <h2>
            Building awareness, reach and sustainable growth.
          </h2>

          <p>
            As Growth, Marketing &amp; Communications Lead, Jesse contributes
            to the growth and public communication of VERIFY BEFORE YOU TRUST.
          </p>

          <p>
            His role focuses on developing marketing and growth strategies,
            strengthening brand communication, expanding audience reach,
            improving customer and community engagement, and identifying
            opportunities that can help the organisation grow its impact.
          </p>

          <p>
            By combining strategic thinking, creativity, data and practical
            execution, Jesse helps translate the organisation's mission into
            communication and growth initiatives that can reach, engage and
            convert the right audiences.
          </p>

          <div className="team-principle">
            <span>REACH</span>
            <span>ENGAGE</span>
            <span>GROW</span>
            <span>IMPACT</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>04 · PROFESSIONAL EXPERTISE</small>

          <h2>
            Strategy, communication and execution.
          </h2>

          <p>
            Jesse brings together marketing strategy, communication,
            audience development and performance-focused execution to help
            organisations turn ideas into measurable outcomes.
          </p>
        </div>

        <div className="grid">
          <Card title="Brand &amp; Communication">
            <p>
              Strengthening brand positioning and developing clear,
              consistent communication that helps organisations connect with
              their audiences.
            </p>
          </Card>

          <Card title="Content &amp; Audience Growth">
            <p>
              Developing content and audience strategies designed to attract
              attention, build engagement and grow meaningful communities.
            </p>
          </Card>

          <Card title="Paid Advertising &amp; Funnels">
            <p>
              Using paid advertising, sales funnels and conversion
              optimisation to create more effective paths from audience
              awareness to action.
            </p>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="result team-mission">
          <small className="gold-label">
            05 · HIS APPROACH
          </small>

          <h2>
            Understand the goal. Build the strategy. Measure the result.
          </h2>

          <p>
            Jesse approaches growth with a combination of entrepreneurial
            thinking, creativity and analytical problem-solving.
          </p>

          <p>
            His approach is to first understand the objective, identify the
            opportunity, develop a strategy, execute effectively, measure the
            results and continuously improve.
          </p>

          <div className="team-principle">
            <span>UNDERSTAND</span>
            <span>STRATEGISE</span>
            <span>EXECUTE</span>
            <span>IMPROVE</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="callout">
          <small className="gold-label">
            06 · THE VISION
          </small>

          <h2>
            Growth should create meaningful impact.
          </h2>

          <p>
            Marketing and communication are most effective when they connect
            the right message with the right audience and create a clear path
            toward meaningful action.
          </p>

          <p>
            At VERIFY BEFORE YOU TRUST, the objective is to build awareness,
            reach more people with practical cybersecurity education, grow a
            strong community and expand the organisation's ability to create
            positive digital-safety impact.
          </p>

          <p>
            <strong>
              REACH. ENGAGE. EDUCATE. CREATE IMPACT.
            </strong>
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="result team-next">
          <small className="gold-label">
            07 · CONTINUE
          </small>

          <h2>
            Continue exploring the team.
          </h2>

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