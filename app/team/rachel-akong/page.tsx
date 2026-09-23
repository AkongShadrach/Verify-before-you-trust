import Image from "next/image";
import Link from "next/link";
import { Hero, Card, Explain } from "@/components/ui";

export default function WifeProfile() {
  return (
    <main className="team-member-profile-page">
      <Hero
        eyebrow="TEAM MEMBER PROFILE"
        title="Rachel Shadrach"
      >
        Business & operations professional and Head of Business Operations
        focused on supporting effective organisation, coordination and
        sustainable growth.
      </Hero>

      <section className="section">
        <div className="team-profile">
          <div className="team-profile-portrait">
            <div className="team-profile-image">
            <img
              src="/team/rachel-akong.png"
              alt="Rachel Shadrach"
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

            <h2>Rachel Shadrach</h2>

            <p className="team-role">
              Business &amp; Operations Professional
            </p>

            <p>
              Rachel Shadrach is a Business
              Administration student who brings an interest in business management,
              organisation and effective operations.
            </p>

            <p>
              Her focus is on supporting the organisation's day-to-day
              operations, helping coordinate activities, strengthening
              internal processes and contributing to the development of
              sustainable systems as VERIFY BEFORE YOU TRUST grows.
            </p>

            <div className="team-profile-highlight">
              <strong>Areas of Interest</strong>
              <p>
                Business Management • Operations • Organisation •
                Strategy
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>02 · BUSINESS &amp; OPERATIONS</small>

          <h2>Building strong foundations for sustainable growth.</h2>

          <p>
            Effective organisations need more than a good idea. They need
            structure, coordination and systems that allow people and
            projects to work together effectively.
          </p>
        </div>

        <div className="grid">
          <Card title="Business Operations">
            <p>
              Supporting the organisation's internal operations and helping
              ensure that activities are properly coordinated and organised.
            </p>

            <Explain term="What does this mean?">
              Business operations involve the processes, coordination and
              activities that help an organisation function effectively on a
              day-to-day basis.
            </Explain>
          </Card>

          <Card title="Organisation & Coordination">
            <p>
              Helping bring people, activities and responsibilities together
              in a structured way as the organisation develops.
            </p>

            <Explain term="Why does this matter?">
              Good coordination helps teams understand their responsibilities,
              work efficiently and stay aligned with the organisation's wider
              objectives.
            </Explain>
          </Card>

          <Card title="Business Development">
            <p>
              Supporting the development of practical strategies and
              opportunities that can contribute to the organisation's
              long-term growth.
            </p>

            <Explain term="The approach">
              <p>
                Sustainable growth requires understanding the organisation's
                goals, available resources, operational needs and the people
                or opportunities that can help move the mission forward.
              </p>

              <strong>PLAN. ORGANISE. DEVELOP. GROW.</strong>

              <div className="team-principle">
                <span>PLAN</span>
                <span>ORGANISE</span>
                <span>DEVELOP</span>
                <span>GROW</span>
              </div>
            </Explain>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="result team-mission">
          <small className="gold-label">
            03 · HER ROLE AT VERIFY BEFORE YOU TRUST
          </small>

          <h2>Supporting the organisation behind the mission.</h2>

          <p>
            As Head of Business Operations, Rachel Shadrach contributes to the
            organisation and coordination of activities that support VERIFY
            BEFORE YOU TRUST.
          </p>

          <p>
            Her role includes helping develop effective operational processes,
            coordinating internal activities, supporting planning and
            contributing to the organisation's business development as the
            platform grows.
          </p>

          <p>
            The objective is to help create a strong operational foundation
            that allows the team to focus effectively on its mission of
            improving cybersecurity awareness and digital safety.
          </p>

          <div className="team-principle">
            <span>ORGANISE</span>
            <span>COORDINATE</span>
            <span>BUILD</span>
            <span>GROW</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>04 · PROFESSIONAL FOUNDATION</small>

          <h2>Business knowledge supporting practical operations.</h2>

          <p>
            Her academic background in Business Administration provides a
            foundation for understanding business principles, organisational
            processes and effective management.
          </p>
        </div>

        <div className="grid">
          <Card title="Business Administration">
            <p>
              BSc in Business Administration, providing a foundation in
              business principles, management and organisational processes.
            </p>
          </Card>

          <Card title="Operations">
            <p>
              Supporting effective coordination, organisation and processes
              that help the team work towards its objectives.
            </p>
          </Card>

          <Card title="Strategic Growth">
            <p>
              Contributing to planning and practical approaches that can help
              the organisation develop sustainably.
            </p>
          </Card>
        </div>
      </section>

      <section className="section">
        <div className="callout">
          <small className="gold-label">05 · HER APPROACH</small>

          <h2>Strong ideas need strong foundations.</h2>

          <p>
            A meaningful mission requires the right structure and organisation
            behind it. Effective operations help turn ideas into coordinated
            action and create the foundation for sustainable growth.
          </p>

          <p>
            Her contribution is focused on helping VERIFY BEFORE YOU TRUST
            develop the organisation, processes and coordination needed to
            support its wider vision.
          </p>

          <p>
            <strong>ORGANISE. BUILD. GROW. CREATE IMPACT.</strong>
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