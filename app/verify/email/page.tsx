import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Who sent the email?",
    description:
      "Check whether the sender address and identity are what you would reasonably expect.",
    guidance:
      "A familiar display name does not prove that an email came from the real person or organization. Look carefully at the actual sender address and be cautious about small spelling changes or unusual domains.",
  },
  {
    title: "Is the request unusual?",
    description:
      "Be careful when an email suddenly asks you to pay, disclose information, change account details or take an unusual action.",
    guidance:
      "Unexpected requests deserve independent verification, particularly when the requested action could affect money, accounts, identity or sensitive information.",
  },
  {
    title: "Is there urgency or pressure?",
    description:
      "Be cautious when the message demands immediate action, threatens consequences or offers a reward for acting quickly.",
    guidance:
      "Urgency can discourage careful verification. Pause and independently confirm important requests before acting.",
  },
  {
    title: "Does it contain a link?",
    description:
      "Treat unexpected links carefully, especially links asking you to sign in, make a payment or provide information.",
    guidance:
      "Do not assume a link is legitimate because the message contains familiar branding. Check the destination independently before entering credentials or other sensitive information.",
  },
  {
    title: "Is there an attachment?",
    description:
      "Be cautious with unexpected documents, applications, archives or other files attached to an email.",
    guidance:
      "Unexpected attachments can contain harmful content or may be designed to make you act before thinking. Confirm that the sender genuinely intended to send the file before opening it.",
  },
  {
    title: "Is money or account access involved?",
    description:
      "Verify payment instructions, beneficiary changes, invoices and login requests independently.",
    guidance:
      "An email should not be the only evidence supporting a high-impact financial or account decision. If it is a person you know, call a phone number you already have for them. If it is an organisation, find its official website or app yourself and use the contact details published there.",
  },
];

export default function EmailVerification() {
  return (
    <main>
      <Hero
        eyebrow="EMAIL VERIFICATION"
        title="Pause before you trust an email."
      >
        Emails can look professional and convincing while still being
        fraudulent. Before you click, open an attachment, sign in, pay money or
        disclose information, work through these checks.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>A professional-looking email is not proof of legitimacy.</strong>

          <p>
            Attackers can imitate companies, banks, employers, suppliers,
            delivery services and people you know. They may use familiar names,
            logos, documents and urgent language to make a request appear
            trustworthy.
          </p>

          <p>
            When an email asks you to take an important action, verify the
            request independently before acting.
          </p>

          <Explain term="What does “verify through another channel” mean?">
            Do not simply reply to the email to verify it. Use a contact method
            you already trust. If it is a person you know, call the phone
            number you already have for them or use another established contact
            method. If it is an organisation, find its official website or app
            yourself and use the contact information published there. Do not
            rely only on a new number, link or contact detail supplied by the
            email.
          </Explain>

          <Explain term="What should I never send by email?">
            Never send passwords, one-time passwords, PINs, recovery phrases,
            private keys or other authentication secrets in response to an
            unexpected request.
          </Explain>

          <Explain term="What if the sender looks familiar?">
            Check the actual sender address rather than relying only on the
            display name. For important requests, contact the person or
            organization through a trusted method you already know, such as a
            phone number you already have. For an organisation, you can also
            find its official website yourself and use the published contact
            information.
          </Explain>

          <Explain term="What if the email contains a link?">
            Do not rush to click it. If the link asks you to sign in, pay,
            download something or provide sensitive information, independently
            locate the legitimate website or contact the organization through
            a trusted channel. Do not use the link in the suspicious email as
            your verification method.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>EMAIL SAFETY CHECKS</small>

          <h2>Check the email before acting.</h2>

          <p>
            Work through the checks below. The greater the possible
            consequence, the more carefully the request should be verified.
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
          <strong>Before you act, check three things.</strong>

          <p>
            <strong>Sender:</strong> Is the message really from who it claims
            to be?
          </p>

          <p>
            <strong>Request:</strong> What exactly is the email asking you to
            do?
          </p>

          <p>
            <strong>Verification:</strong> If it is important, use a trusted
            phone number or other contact method you already know for the
            person. For an organisation, locate its official website or app
            yourself and use its published contact information.
          </p>

          <p>
            <strong>Consequence:</strong> What could happen if the request is
            fraudulent?
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Do not let an email create the urgency.</strong>

          <p>
            If money, credentials, identity, sensitive information or an
            irreversible action is involved, pause and verify using a trusted
            contact method you already know. Do not use only the contact details
            supplied by the email.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}