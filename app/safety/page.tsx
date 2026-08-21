import { Hero, Explain } from "@/components/ui";

const boundaries = [
  {
    title: "No hacking or retaliation",
    text: "We do not provide guidance for unauthorized access, hacking, retaliation, malware deployment or bypassing security controls.",
  },
  {
    title: "No unauthorized tracking",
    text: "We do not promise unauthorized phone tracking, subscriber-data access or private information about another person.",
  },
  {
    title: "No guaranteed recovery",
    text: "Security guidance cannot guarantee that stolen money, cryptocurrency, accounts or data can be recovered.",
  },
  {
    title: "No guaranteed safety verdict",
    text: "A tool result cannot guarantee that a URL, message, account, transaction or person is safe or legitimate.",
  },
  {
    title: "Never request authentication secrets",
    text: "VERIFY BEFORE YOU TRUST will never ask you to provide passwords, PINs, OTPs, recovery phrases, private keys or similar authentication secrets.",
  },
  {
    title: "Know when to escalate",
    text: "Some situations require the relevant bank, platform, service provider, qualified professional or appropriate authority. Do not take high-impact action based only on an automated or educational recommendation.",
  },
];

export default function Safety() {
  return (
    <main>
      <Hero
        eyebrow="SAFETY BOUNDARIES"
        title="Security guidance must not create a second problem."
      >
        Educational guidance is not law enforcement, a bank, an exchange, a
        guaranteed recovery service or a substitute for qualified professional
        advice.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Use the platform to make safer decisions.</strong>

          <p>
            VERIFY BEFORE YOU TRUST is designed to help people recognize risks,
            verify information and choose safer next steps.
          </p>

          <p>
            It should never encourage a user to create additional risk while
            trying to solve an existing problem.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>OUR SAFETY BOUNDARIES</small>

          <h2>What this platform will not promise.</h2>

          <p>
            These boundaries protect users from false certainty, unsafe
            instructions and unnecessary escalation.
          </p>
        </div>

        <div className="grid">
          {boundaries.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <Explain term="Why this matters">
                Cybersecurity decisions can affect money, identity, privacy,
                accounts and other people. When the consequences are
                significant, slow down and verify through an appropriate
                trusted source.
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Core safety principle</strong>

          <p>
            Never create a new security risk while trying to solve an existing
            one.
          </p>

          <p>
            <strong>STOP. VERIFY. THEN TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}