import Link from "next/link";
import { Hero, Card, Explain } from "@/components/ui";

export default function Team() {
  return (
    <main>
      {/* =========================================================
          HERO
          ========================================================= */}

      <Hero
        eyebrow="MEET THE TEAM"
        title="The person behind VERIFY BEFORE YOU TRUST."
      >
        Cybersecurity awareness built around a simple idea: help people
        understand risk, verify before acting, and develop safer digital
        habits.
      </Hero>

      {/* =========================================================
          FEATURED PROFILE
          ========================================================= */}

      <section className="section">
        <div className="team-profile">
          <div className="team-profile-image">
            <img
              src="/team/shadrach-akong.jpg"
              alt="Shadrach Akong"
            />
          </div>

          <div className="team-profile-content">
            <small className="gold-label">01 · PROFILE</small>

            <h2>Shadrach Akong</h2>

            <p className="team-role">
              Cybersecurity Awareness Advocate
            </p>

            <p>
              Shadrach Akong is a Computer Science graduate and cybersecurity
              enthusiast with a growing practical focus on ethical hacking,
              digital security and cybersecurity awareness.
            </p>

            <p>
              His work brings together technical security knowledge and the
              human side of cybersecurity—helping ordinary users understand
              how everyday decisions can expose accounts, money, information
              and devices.
            </p>

            <div className="team-profile-highlight">
              <strong>Core message</strong>

              <p>
                STOP. CHECK. VERIFY. THEN ACT.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          ABOUT THE WORK
          ========================================================= */}

      <section className="section">
        <div className="section-heading">
          <small>02 · THE WORK</small>

          <h2>Making cybersecurity easier to understand.</h2>

          <p>
            Cybersecurity is often presented as a highly technical subject.
            Shadrach's approach is to make important security principles
            understandable and practical for people who may not have a
            technical background.
          </p>
        </div>

        <div className="grid">
          <Card title="Security Awareness">
            <p>
              Turning cybersecurity concepts into practical guidance that
              people can apply to their everyday digital lives.
            </p>

            <Explain term="What does this mean?">
              Security awareness is not simply knowing that threats exist. It
              is understanding how risky situations develop and knowing what
              to do before an unsafe action is taken.
            </Explain>
          </Card>

          <Card title="Human-Centred Security">
            <p>
              Helping people recognize the decisions attackers try to
              influence—clicking, approving, transferring, sharing or trusting.
            </p>

            <Explain term="Why focus on people?">
              Many attacks succeed because a person is persuaded to perform an
              action that benefits the attacker. Better awareness can interrupt
              that process.
            </Explain>
          </Card>

         <Card title="Practical Cybersecurity">
  <p>
    Turning security knowledge into practical decisions through
    simulations, assessments and interactive security tools.
  </p>

  <Explain term="How we make it practical">
    <p>
      VERIFY BEFORE YOU TRUST is designed to move cybersecurity
      awareness beyond reading. Users can learn a security principle,
      test their understanding, analyze realistic situations and
      practise making safer decisions.
    </p>

    <strong>Learn through practice</strong>

    <ul>
      <li>
        <strong>Security Simulations</strong> — practise responding
        to realistic security situations.
      </li>

      <li>
        <strong>Security Assessments</strong> — evaluate security
        habits and identify areas that need attention.
      </li>

      <li>
        <strong>Message Analyzer</strong> — examine suspicious
        messages and recognize warning signs.
      </li>

      <li>
        <strong>Scam Analyzer</strong> — assess potentially
        fraudulent situations before taking action.
      </li>

      <li>
        <strong>Security Tools</strong> — use practical resources
        when dealing with real-world security questions.
      </li>

      <li>
        <strong>Knowledge Center</strong> — understand the deeper
        principle behind each warning.
      </li>

      <li>
        <strong>Business & Organization</strong> — apply secure
        practices to accounts, payments, access, recovery and
        incident response.
      </li>
    </ul>

    <div className="team-principle">
      <span>LEARN</span>
      <span>PRACTISE</span>
      <span>VERIFY</span>
      <span>ACT</span>
    </div>
  </Explain>
</Card>
        </div>
      </section>

      {/* =========================================================
          WHY VERIFY BEFORE YOU TRUST
          ========================================================= */}

      <section className="section">
        <div className="result team-mission">
          <small className="gold-label">
            03 · WHY VERIFY BEFORE YOU TRUST
          </small>

          <h2>Because trust should not replace verification.</h2>

          <p>
            The idea behind VERIFY BEFORE YOU TRUST grew from a simple
            observation: sophisticated security systems can still be
            undermined when people are manipulated into making unsafe
            decisions.
          </p>

          <p>
            A message can look legitimate. A familiar name can be copied. A
            voice can be imitated. A website can be designed to look genuine.
            An urgent request can create pressure before someone has time to
            think.
          </p>

          <p>
            The goal is therefore not to make people afraid of technology.
            It is to give them the confidence to pause, ask questions,
            independently verify information and make better decisions.
          </p>

          <div className="team-principle">
            <span>STOP</span>
            <span>CHECK</span>
            <span>VERIFY</span>
            <span>THEN ACT</span>
          </div>
        </div>
      </section>

      {/* =========================================================
          CYBERSECURITY DEVELOPMENT
          ========================================================= */}

      <section className="section">
        <div className="section-heading">
          <small>04 · CYBERSECURITY DEVELOPMENT</small>

          <h2>Learning, practising and building.</h2>

          <p>
            Shadrach continues to develop his cybersecurity expertise through
            practical learning, security exercises and continuous exploration
            of how digital systems can be protected from emerging threats.
          </p>
        </div>

        <div className="grid">
          <Card title="Ethical Hacking">
            <p>
              Developing practical understanding of how vulnerabilities are
              discovered, assessed and responsibly addressed.
            </p>
          </Card>

          <Card title="Web & Network Security">
            <p>
              Exploring the weaknesses that can affect web applications,
              networks, accounts and connected systems.
            </p>
          </Card>

          <Card title="Security Awareness">
            <p>
              Connecting technical security knowledge with the everyday
              decisions that determine whether people remain protected.
            </p>
          </Card>
        </div>
      </section>

      {/* =========================================================
          THE VISION
          ========================================================= */}

      <section className="section">
        <div className="callout">
          <small className="gold-label">05 · THE VISION</small>

          <h2>Build confidence, not fear.</h2>

          <p>
            Good cybersecurity education should help people recognize risk
            without making them afraid of the digital world.
          </p>

          <p>
            The objective is simple: understand the risk, recognize the
            warning signs, verify important requests and know what to do when
            something goes wrong.
          </p>

          <p>
            <strong>
              VERIFY BEFORE YOU TRUST.
            </strong>
          </p>
        </div>
      </section>

      {/* =========================================================
          CONTINUE LEARNING
          ========================================================= */}

      <section className="section narrow">
        <div className="result team-next">
          <small className="gold-label">06 · CONTINUE</small>

          <h2>Learn. Practise. Verify.</h2>

          <p>
            Explore the Knowledge Center for practical cybersecurity lessons,
            or use the platform's security tools and simulations to put the
            principles into practice.
          </p>

          <div className="team-actions">
            <Link href="/knowledge" className="button primary">
              Explore Knowledge Center →
            </Link>

            <Link href="/learn" className="button">
              Start Learning →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}