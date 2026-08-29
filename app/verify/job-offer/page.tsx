import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Who contacted you?",
    description:
      "Check who is offering the job and whether the recruiter or organisation can be independently verified.",
    guidance:
      "A recruiter can use a real company's name, logo or employee identity without actually representing that organisation. Look for independently verifiable contact and company information.",
  },
  {
    title: "Are they asking you for money?",
    description:
      "Be extremely cautious when a job opportunity requires you to pay registration, training, equipment, processing or other unexpected fees.",
    guidance:
      "Requests for money can be a major warning sign, especially when payment is required before you can receive the supposed job or continue the recruitment process.",
  },
  {
    title: "Are they asking for sensitive information?",
    description:
      "Be careful when a recruiter requests identity documents, banking information, passwords, OTPs or other sensitive details.",
    guidance:
      "Some legitimate recruitment processes require certain personal information, but you should understand why it is needed and verify who is collecting it before providing sensitive documents or financial information.",
  },
  {
    title: "Does the opportunity sound realistic?",
    description:
      "Be cautious about unusually high earnings, guaranteed income, effortless work or promises that seem too good to be true.",
    guidance:
      "Fraudulent job offers often use attractive financial promises to make people overlook missing details, unusual requirements or requests for money.",
  },
  {
    title: "Are they rushing you?",
    description:
      "Be cautious when you are told to accept immediately, pay quickly or keep the opportunity secret.",
    guidance:
      "Pressure can prevent you from checking the employer, recruiter, contract and payment requirements. A genuine opportunity should not require you to abandon reasonable verification.",
  },
  {
    title: "Where does the application lead?",
    description:
      "Check links, forms, downloads and websites associated with the recruitment process before entering information or downloading files.",
    guidance:
      "A fake recruitment process may use a convincing website or form to collect personal information, credentials or money. Verify the organisation independently before using unfamiliar application links.",
  },
];

export default function JobOfferVerification() {
  return (
    <main>
      <Hero
        eyebrow="JOB OFFER VERIFICATION"
        title="Verify the opportunity before you accept."
      >
        Fake job offers can appear through WhatsApp, email, social media,
        recruitment websites and personal referrals. Before sending documents,
        paying money, downloading files or accepting an offer, work through
        these checks.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>A job offer is not automatically genuine because it looks professional.</strong>

          <p>
            Scammers can imitate companies, recruiters and employment
            platforms. They may use logos, convincing job descriptions,
            contracts, interview messages and attractive salary promises.
          </p>

          <p>
            Before committing money, sensitive information or personal
            documents, independently verify the employer and the recruitment
            process.
          </p>

          <Explain term="Should I pay money to get a job?">
            Be very cautious when a supposed employer or recruiter asks you to
            pay money before you can receive or continue with a job. Understand
            exactly what the payment is for and independently verify the
            organisation before paying anything.
          </Explain>

          <Explain term="What personal information should I protect?">
            Never provide passwords, OTPs, PINs, recovery phrases or private
            keys. Be careful with identity documents, banking information and
            other sensitive personal information until you have verified who
            is requesting it and why.
          </Explain>

          <Explain term="What if the salary or opportunity looks extremely good?">
            Attractive pay is not proof that an offer is fraudulent, but
            unusually high or guaranteed earnings should make you slow down and
            verify the employer, role, recruitment process and payment
            requirements independently.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>JOB OFFER SAFETY CHECKS</small>

          <h2>Check the opportunity before accepting.</h2>

          <p>
            Work through the checks below before sending documents, paying
            money, downloading files or committing to the opportunity.
          </p>
        </div>

        <div className="grid">
          {checks.map((check) => (
            <article className="card" key={check.title}>
              <h3>{check.title}</h3>

              <p>{check.description}</p>

              <Explain term="Why this matters">
                {check.guidance}
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Before you accept, verify:</strong>

          <p>
            <strong>Employer:</strong> Does the organisation actually exist and
            can you independently confirm the opportunity?
          </p>

          <p>
            <strong>Recruiter:</strong> Is the person contacting you genuinely
            connected to the organisation?
          </p>

          <p>
            <strong>Payment:</strong> Are you being asked to send money before
            receiving the supposed benefit?
          </p>

          <p>
            <strong>Information:</strong> Are you being asked for sensitive
            documents or account information unnecessarily?
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Never pay or disclose sensitive information just because you
          want the opportunity.</strong>

          <p>
            If a job offer involves money, identity documents, account access,
            sensitive information or unusual urgency, slow down and verify the
            employer and recruitment process independently.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}