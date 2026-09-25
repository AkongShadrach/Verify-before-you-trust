import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Identify exactly what they want",
    description:
      "Do not treat every request for 'your ID' as the same request.",
    guidance:
      "Ask whether they want your name, phone number, address, NIN, BVN, date of birth, identity document, selfie, signature or another detail. Then ask whether they need the whole item or only a specific field. The more information a request exposes, the more carefully it should be checked.",
  },
  {
    title: "Find out why it is needed",
    description:
      "A request can sound official without having a clear or legitimate purpose.",
    guidance:
      "Ask what service, transaction or legal requirement the information supports. A genuine organisation should be able to explain the purpose in a way that makes sense for the service. If the explanation is vague, changes when questioned or does not match the service, pause before sharing.",
  },
  {
    title: "Verify who is asking",
    description:
      "A logo, staff name, caller ID or profile picture is not independent proof of identity.",
    guidance:
      "Leave the conversation that delivered the request. Open the organisation's official website or app yourself, or use a phone number you already had before the request. Ask the organisation whether the person, account or request is genuine and what information is actually required.",
  },
  {
    title: "Apply the minimum-information test",
    description:
      "A legitimate purpose does not automatically justify collecting every available detail.",
    guidance:
      "Ask: 'What is the minimum information needed to complete this legitimate purpose?' If a name and phone number are enough, do not volunteer a full identity document. If an identity document is genuinely required, ask whether a specific page, field or approved verification method is sufficient.",
  },
  {
    title: "Separate identity data from authentication secrets",
    description:
      "Your identity information and your account secrets are not interchangeable.",
    guidance:
      "Never give a password, PIN, one-time verification code, card PIN, security answer or wallet recovery phrase to someone who says they need it to verify your identity. Those items are used to authenticate or protect access. Use the service's official verification process instead.",
  },
  {
    title: "Check the channel before uploading anything",
    description:
      "A real organisation can still be impersonated through WhatsApp, SMS, email or social media.",
    guidance:
      "Do not upload an identity document simply because a message contains an official-looking logo or link. Open the organisation's official website or app yourself and navigate to the service. Check the domain, account and upload destination before submitting anything.",
  },
  {
    title: "Check what happens to the information",
    description:
      "The risk does not end when the information leaves your phone.",
    guidance:
      "Where appropriate, ask who will receive the information, what it will be used for, whether it will be shared with another party and how long it will be retained. For important requests, look for the organisation's privacy information and use an established service channel.",
  },
  {
    title: "Stop when the request cannot be verified",
    description:
      "You do not have to complete a questionable identity request just because someone says it is urgent.",
    guidance:
      "If you cannot independently verify the requester, purpose and required information, do not send the sensitive information yet. A delay is safer than giving an unknown person a complete identity package that may be difficult to recover once copied.",
  },
];

const examples = [
  {
    title: "Example 1: 'Send your NIN to qualify for this giveaway'",
    text:
      "A WhatsApp message says you have won a giveaway and asks for your NIN, phone number, date of birth and bank details. Do not start by sending the information. Find the organisation's official website independently and check whether the promotion exists. If it is genuine, confirm what information is actually required and use the organisation's legitimate channel. NIMC specifically warns against fake social accounts and unauthorised portals collecting NIN or BVN information.",
  },
  {
    title: "Example 2: A bank caller asks for an OTP",
    text:
      "A caller claims to be helping you resolve an account problem and asks for the one-time code just sent to your phone. The code is an authentication secret, not ordinary identity information. Do not read it out. End the call and contact the bank through its official app, website or a phone number you already trust.",
  },
  {
    title: "Example 3: A company asks for a full ID through ordinary chat",
    text:
      "A company you want to do business with asks you to send a full identity document through a personal WhatsApp account. The company may have a legitimate reason to verify identity, but the request still needs checking. Verify the company independently, ask why the document is needed, who will receive it and whether the company has an official secure upload or verification process.",
  },
  {
    title: "Example 4: 'Support' asks for your password and recovery code",
    text:
      "A social-media account claiming to be support says your account will be suspended unless you provide your password and recovery code. Do not provide either. Open the service yourself, check your account security notifications and use the platform's official support process. A person who needs your password or recovery secret is asking for information that can enable account access, not merely identity verification.",
  },
  {
    title: "Example 5: A form asks for far more than the service needs",
    text:
      "You are registering for a simple service and the form asks for your full home address, date of birth, NIN, identity document, bank details and several account credentials. Do not assume every field is necessary because it appears on the form. Ask which fields are required, why they are required and whether the service can be completed with less information.",
  },
  {
    title: "Example 6: Someone sends a new number claiming to be a relative",
    text:
      "A person using a new WhatsApp number says they are a family member and asks for your ID details to help with a registration. Familiarity is not proof. Contact the relative using the old number or another channel you already trust. Do not use the new number to verify itself.",
  },
  {
    title: "Example 7: An employer or service provider genuinely needs identification",
    text:
      "Not every identity request is a scam. An organisation may legitimately need identification for a service. The safe response is not automatic refusal. Verify the organisation, understand the purpose, confirm the exact information required and submit it through an official channel. A legitimate request can still be handled safely and deliberately.",
  },
];

const documentChecks = [
  {
    title: "Use the official service",
    text:
      "Prefer the organisation's official website, app, office or established customer-service channel. Do not let an unexpected message choose the upload destination for you.",
  },
  {
    title: "Confirm the exact document",
    text:
      "Ask whether the full document is required or whether an approved alternative or limited set of details is sufficient.",
  },
  {
    title: "Check the recipient",
    text:
      "Know which organisation or authorised party will receive the document. Do not send it to an unexplained personal account merely because the person claims to work there.",
  },
  {
    title: "Avoid unnecessary copies",
    text:
      "Do not keep sending the same ID to multiple people or services when one verified submission is enough. Each additional copy creates another exposure point.",
  },
  {
    title: "Consider protective markings",
    text:
      "Where appropriate and accepted by the recipient, a visible watermark such as the purpose and intended recipient can help discourage reuse of a document. Do not add markings that make an official document invalid or interfere with a required verification process.",
  },
];

export default function IdentityInformationVerification() {
  return (
    <main>
      <Hero
        eyebrow="IDENTITY INFORMATION VERIFICATION"
        title="Verify the identity request before you share your documents or details."
      >
        Identity information can be necessary for legitimate services, but a
        request for your name, NIN, identity document, date of birth or other
        personal details is not automatically proof that the requester is
        genuine or that every requested detail is necessary. Verify the
        requester, understand the purpose and share only what is reasonably
        required.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Identity verification should verify you, not expose more of you than necessary.</strong>

          <p>
            Your identity information can connect different parts of your life.
            A single detail may look harmless on its own, but a collection of
            names, phone numbers, dates of birth, addresses, identity
            documents and other records can create a much more complete picture
            of you.
          </p>

          <p>
            The Nigeria Data Protection Commission's data-protection framework
            includes purpose limitation and data minimisation. In practical
            terms, a request should have a clear purpose and the information
            collected should be appropriate for that purpose rather than simply
            collecting everything available.
          </p>

          <Explain term="Is every identity request dangerous?">
            No. Banks, employers, government services, telecoms, schools,
            healthcare providers and other organisations may legitimately need
            identity information. The safety habit is to verify the requester,
            understand the purpose, confirm what is actually required and use
            the proper channel.
          </Explain>

          <Explain term="Why is NIN especially important to protect?">
            NIMC describes the NIN as a unique identifier used to establish or
            verify identity and says it should be closely guarded rather than
            disclosed to everyone. That does not mean you can never provide it.
            It means you should understand who is requesting it, why it is
            needed and whether the request is through an authorised channel.
          </Explain>

          <Explain term="Is an ID document the same as a password?">
            No. An identity document establishes or supports identity, while a
            password, PIN or one-time code is used to authenticate access. A
            legitimate identity-verification process may require an ID
            document, but that does not give the requester a reason to ask for
            your password, PIN, OTP or recovery phrase.
          </Explain>

          <Explain term="What if the organisation really needs my ID?">
            Verify the organisation independently, ask what the document is
            needed for, confirm the exact information required and use the
            organisation's official submission or verification channel. Do not
            let an unexpected caller or social-media account decide where you
            upload the document.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>THE IDENTITY REQUEST CHECK</small>
          <h2>Use these steps before sharing.</h2>
          <p>
            Apply the sequence whenever someone asks for identity information,
            whether the request arrives in person, by phone, WhatsApp, SMS,
            email, social media or a web form.
          </p>
        </div>

        <div className="grid">
          {checks.map((check, index) => (
            <article className="card" key={check.title}>
              <small>STEP {String(index + 1).padStart(2, "0")}</small>
              <h3>{check.title}</h3>
              <p>{check.description}</p>
              <Explain term="What should I do?">
                {check.guidance}
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>IDENTITY DOCUMENTS</small>
          <h2>When someone asks for a copy of your ID.</h2>
          <p>
            A document can contain more information than the requester needs.
            Treat the document itself as sensitive data and verify the complete
            submission process.
          </p>
        </div>

        <div className="grid">
          {documentChecks.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Think about the information hidden inside a document.</strong>

          <p>
            A full identity document may reveal your name, photograph, date of
            birth, document number, signature, address or other information.
            The exact contents depend on the document. That is why the question
            is not simply, "Can I send my ID?" The better question is, "Who
            needs it, for what verified purpose, through which trusted channel,
            and do they genuinely need all of it?"
          </p>

          <p>
            If the answer to those questions is unclear, stop and verify before
            uploading or sending the document.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>
          <h2>See how the same rule works in different situations.</h2>
          <p>
            The correct response is not always "never share." It is "verify
            first, minimise the information, and use the right channel."
          </p>
        </div>

        <div className="grid">
          {examples.map((example) => (
            <article className="card" key={example.title}>
              <h3>{example.title}</h3>
              <p>{example.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>The five-question identity test</strong>

          <p>
            <strong>1. WHO?</strong> Do I know who is requesting this
            information, and did I verify that identity independently?
          </p>

          <p>
            <strong>2. WHY?</strong> Is there a clear and legitimate reason for
            the request?
          </p>

          <p>
            <strong>3. WHAT?</strong> What exact information is being requested,
            and does every part of it have a clear purpose?
          </p>

          <p>
            <strong>4. WHERE?</strong> Am I submitting it through the
            organisation's official or otherwise appropriate channel?
          </p>

          <p>
            <strong>5. LESS?</strong> Could the same legitimate purpose be
            completed with less information or a safer verification method?
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WARNING SIGNS</small>
          <h2>Stop when identity verification starts looking like data collection.</h2>
          <p>
            One warning sign does not prove fraud, but several together should
            trigger a pause and independent verification.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>Urgency</h3>
            <p>
              "Send it now or you will lose the opportunity." Pressure reduces
              the chance that you will question the request.
            </p>
          </article>

          <article className="card">
            <h3>Unexplained quantity</h3>
            <p>
              The requester wants multiple identity details without explaining
              why each one is necessary.
            </p>
          </article>

          <article className="card">
            <h3>Unusual channel</h3>
            <p>
              A supposed official request arrives through a personal account,
              newly created social profile or unexpected messaging contact.
            </p>
          </article>

          <article className="card">
            <h3>Secrets mixed into identity checks</h3>
            <p>
              The request moves from identity details to passwords, PINs, OTPs,
              card security codes or recovery phrases.
            </p>
          </article>

          <article className="card">
            <h3>Payment plus identity data</h3>
            <p>
              You are asked to pay a fee and provide sensitive identity
              information through an unverified account or portal.
            </p>
          </article>

          <article className="card">
            <h3>Resistance to questions</h3>
            <p>
              The requester becomes evasive, angry or threatening when you ask
              why the information is required or how it will be handled.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>If you have already shared too much</strong>

          <p>
            Do not panic and do not give the same person even more information
            in an attempt to "fix" the situation. First identify exactly what
            was shared, when it was shared, who received it and through which
            channel.
          </p>

          <p>
            If account credentials or authentication secrets were exposed,
            secure the affected account through its official service. If
            financial information was involved, contact the financial
            institution through an official channel and monitor the relevant
            account. Preserve messages, numbers, URLs, receipts and other
            evidence that may help explain what happened.
          </p>

          <p>
            For identity-document or identity-number exposure, be cautious
            about follow-up calls or messages that use the information you
            already disclosed to sound more convincing. An attacker may use
            genuine details to create a false sense of legitimacy.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Use the habit: PAUSE → IDENTIFY → QUESTION → VERIFY → MINIMISE → SHARE.</strong>

          <p>
            You do not need to reject every request for identity information.
            You need to make the decision deliberately. Verify the requester,
            understand the purpose, limit the information and use the proper
            channel.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
