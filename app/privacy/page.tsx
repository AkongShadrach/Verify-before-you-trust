import { Hero, Explain } from "@/components/ui";

const sections = [
  {
    title: "1. Who we are",
    content: (
      <>
        <p>
          VERIFY BEFORE YOU TRUST is a globally accessible cybersecurity
          awareness, education and guidance platform.
        </p>

        <p>
          The platform exists to help people make safer digital decisions when
          pressure is real, information is uncertain and technical language is
          difficult to understand.
        </p>

        <p>
          Our approach includes practical situations encountered in Nigeria and
          across Africa while also addressing digital-security challenges that
          affect people around the world.
        </p>

        <p>
          The platform combines learning, verification tools, simulations,
          emergency guidance, incident organization and human consultancy. Its
          central principle is simple:
          <strong> when the consequences matter, verify before you trust.</strong>
        </p>
      </>
    ),
  },

  {
    title: "2. Information we collect",
    content: (
      <>
        <p>
          The information we collect depends on how you use the platform. We
          aim to collect information that is reasonably necessary for the
          relevant service or purpose.
        </p>

        <h3>Information you provide</h3>

        <p>
          This may include information you voluntarily provide when you:
        </p>

        <ul>
          <li>create or use an account;</li>
          <li>submit a consultation or contact request;</li>
          <li>request cybersecurity guidance;</li>
          <li>communicate with us;</li>
          <li>complete an assessment or other platform activity;</li>
          <li>submit information through forms or other features.</li>
        </ul>

        <p>
          Depending on the service, this information may include your name,
          email address, telephone number, service requested and information
          contained in your message or submission.
        </p>

        <h3>Technical information</h3>

        <p>
          When you use the website, certain technical information may be
          processed automatically by the website or its hosting, security and
          infrastructure services. This may include information such as browser
          type, device information, IP address, pages visited and technical
          event information.
        </p>

        <p>
          The precise information processed may depend on the features and
          third-party services active on the platform.
        </p>
      </>
    ),
  },

  {
    title: "3. Information you should never send us",
    content: (
      <>
        <div className="callout">
          <strong>Never send us authentication secrets.</strong>

          <p>
            VERIFY BEFORE YOU TRUST will never legitimately require you to
            submit your password, PIN, one-time password (OTP), recovery
            phrase, seed phrase, private key or similar authentication secret.
          </p>

          <p>
            If you are reporting a security incident, describe what happened
            without including information that could give another person access
            to your accounts, devices or assets.
          </p>
        </div>

        <p>
          If you accidentally submit sensitive authentication information,
          contact us as soon as possible so that we can take appropriate
          measures.
        </p>
      </>
    ),
  },

  {
    title: "4. Consultation and support requests",
    content: (
      <>
        <p>
          If you submit a consultation, support or service request, we may
          collect the information necessary to understand your request, contact
          you and provide or arrange the requested service.
        </p>

        <p>
          We may use information from a request to communicate with you about
          that request, provide relevant guidance, maintain appropriate
          business records and improve our services.
        </p>

        <p>
          Security incidents can contain sensitive information. Please provide
          only information that is necessary to explain the issue.
        </p>
      </>
    ),
  },

  {
    title: "5. Link Checker",
    content: (
      <>
        <p>
          Our Link Checker may allow you to submit a URL for security-oriented
          analysis or guidance.
        </p>

        <p>
          Based on the current platform design, submitted URLs are not
          currently saved to the application's Supabase database as a
          user-accessible history.
        </p>

        <p>
          Technical systems involved in operating, securing or troubleshooting
          the service may nevertheless process limited technical information
          associated with a request.
        </p>

        <Explain term="Important">
          Never submit a password-protected private link, authentication token,
          session token or other secret as part of a URL you submit for
          checking.
        </Explain>
      </>
    ),
  },

  {
    title: "6. How we use information",
    content: (
      <>
        <p>Information may be used to:</p>

        <ul>
          <li>provide and operate the website and its services;</li>
          <li>respond to enquiries and service requests;</li>
          <li>provide cybersecurity awareness and guidance;</li>
          <li>maintain website security and prevent abuse;</li>
          <li>troubleshoot technical problems;</li>
          <li>improve the platform and user experience;</li>
          <li>communicate important service information;</li>
          <li>meet applicable legal or regulatory obligations.</li>
        </ul>

        <p>
          We do not intend to collect personal information simply because it is
          available. Our objective is to give collected information a clear and
          legitimate purpose.
        </p>
      </>
    ),
  },

  {
    title: "7. Legal basis for processing",
    content: (
      <>
        <p>
          Where applicable, personal information is processed on a lawful basis
          recognized by the privacy and data-protection laws that apply to the
          relevant processing activity.
        </p>

        <p>
          Depending on the circumstances, this may include consent, taking
          steps at your request, providing a service, pursuing legitimate
          interests, complying with a legal obligation or another lawful basis
          permitted by applicable law.
        </p>

        <p>
          Where processing is based on consent, you may have the right to
          withdraw that consent, subject to applicable legal limitations.
        </p>
      </>
    ),
  },

  {
    title: "8. How we protect information",
    content: (
      <>
        <p>
          We use reasonable technical and organizational measures intended to
          protect personal information against unauthorized access, loss,
          misuse, alteration or disclosure.
        </p>

        <p>These measures may include:</p>

        <ul>
          <li>access controls;</li>
          <li>secure application architecture;</li>
          <li>appropriate authentication controls;</li>
          <li>database security controls;</li>
          <li>Row Level Security where applicable;</li>
          <li>limited access based on operational need;</li>
          <li>security maintenance and monitoring.</li>
        </ul>

        <p>
          No internet-connected system can be guaranteed to be completely
          secure. We therefore also encourage users to maintain strong security
          practices on their own devices and accounts.
        </p>
      </>
    ),
  },

  {
    title: "9. When information may be shared",
    content: (
      <>
        <p>
          We do not sell your personal information.
        </p>

        <p>
          Information may be disclosed or made available where reasonably
          necessary to operate the platform, provide requested services,
          protect the website, comply with legal obligations or respond to
          lawful requests.
        </p>

        <p>
          Where third-party service providers process information on our
          behalf, we aim to use appropriate contractual, technical and
          organizational safeguards.
        </p>
      </>
    ),
  },

  {
    title: "10. Third-party services",
    content: (
      <>
        <p>
          Parts of the platform may rely on third-party technology providers
          for services such as hosting, databases, authentication, email
          delivery, security, analytics or other infrastructure.
        </p>

        <p>
          These providers may process information as necessary to provide their
          services to us. Their processing may also be governed by their own
          privacy policies and applicable contractual obligations.
        </p>

        <p>
          The specific providers used by the production platform may change as
          the website develops.
        </p>
      </>
    ),
  },

  {
    title: "11. Data retention",
    content: (
      <>
        <p>
          We retain personal information only for as long as reasonably
          necessary for the purpose for which it was collected, to provide
          services, maintain appropriate records, resolve disputes, protect the
          platform or comply with legal obligations.
        </p>

        <p>
          Retention periods may differ depending on the type of information and
          the reason it was collected.
        </p>

        <p>
          Where information is no longer required and there is no lawful reason
          to retain it, we aim to securely delete or anonymize it.
        </p>
      </>
    ),
  },

  {
    title: "12. Your privacy rights",
    content: (
      <>
        <p>
          Depending on applicable law and the circumstances of the processing,
          you may have rights concerning your personal information.
        </p>

        <p>These may include the right to:</p>

        <ul>
          <li>know how your information is being processed;</li>
          <li>request access to personal information we hold about you;</li>
          <li>request correction of inaccurate information;</li>
          <li>request deletion where applicable;</li>
          <li>object to certain processing;</li>
          <li>request restriction of processing where applicable;</li>
          <li>withdraw consent where processing is based on consent;</li>
          <li>exercise other rights provided by applicable law.</li>
        </ul>

        <p>
          Some rights are subject to legal exceptions and conditions.
        </p>
      </>
    ),
  },

  {
    title: "13. Cookies and similar technologies",
    content: (
      <>
        <p>
          The website may use cookies or similar technologies that are
          necessary for functionality, security, preferences or other legitimate
          purposes.
        </p>

        <p>
          Where non-essential cookies or similar technologies are introduced,
          we will provide appropriate information and choices where required by
          applicable law.
        </p>

        <p>
          You can also manage certain cookie settings through your browser or
          device.
        </p>
      </>
    ),
  },

  {
    title: "14. Children's privacy",
    content: (
      <>
        <p>
          Our services are not designed to encourage children to provide
          sensitive personal information.
        </p>

        <p>
          If you believe that a child has provided personal information to us in
          circumstances where this should not have occurred, please contact us
          so that we can review the situation and take appropriate action.
        </p>
      </>
    ),
  },

  {
    title: "15. International processing",
    content: (
      <>
        <p>
          Because VERIFY BEFORE YOU TRUST is globally accessible, some
          technology providers used by the platform may process or store
          information outside Nigeria or outside the country in which you are
          located.
        </p>

        <p>
          Where applicable, we will take reasonable steps to ensure that
          international transfers and related processing are handled in
          accordance with applicable data-protection requirements.
        </p>
      </>
    ),
  },

  {
    title: "16. Changes to this Privacy Policy",
    content: (
      <>
        <p>
          We may update this Privacy Policy as the platform, services,
          technology or applicable legal requirements change.
        </p>

        <p>
          When we make material changes, we will take reasonable steps to make
          the updated policy noticeable on the website.
        </p>

        <p>
          The effective date shown below indicates when the current version took
          effect.
        </p>
      </>
    ),
  },

  {
    title: "17. Contact us about privacy",
    content: (
      <>
        <p>
          If you have a privacy question, want to exercise an applicable
          privacy right or believe that your personal information has been
          mishandled, please contact us through the official contact channel
          provided on the website.
        </p>

        <div className="result">
          <strong>Privacy enquiries</strong>

          <p>
            VERIFY BEFORE YOU TRUST
            <br />
            Please use the official contact channel provided on the website for
            privacy-related requests.
          </p>
        </div>
      </>
    ),
  },
];

export default function Privacy() {
  return (
    <main className="privacy-page">
      <Hero
        eyebrow="PRIVACY"
        title="Your information deserves protection."
      >
        We collect information responsibly, protect what we collect and avoid
        asking you for information that could put you at greater risk.
      </Hero>

      <section className="section narrow privacy-intro">
        <div className="result privacy-intro-card">
          <strong>Privacy is part of security.</strong>

          <p>
            This Privacy Policy explains how VERIFY BEFORE YOU TRUST handles
            personal information when you visit or use our website and related
            services.
          </p>

          <p>
            We believe privacy should be understandable, practical and built
            into the platform from the beginning.
          </p>

          <p className="privacy-effective-date">
            <strong>Effective date:</strong> August 30, 2026
          </p>
        </div>
      </section>

      <section className="section privacy-sections">
        <div className="section-heading privacy-heading">
          <small>YOUR PRIVACY</small>

          <h2>What you should know about your information.</h2>

          <p>
            The sections below explain what information may be processed, why
            it may be used and the choices available to you.
          </p>
        </div>

        <div className="privacy-grid">
          {sections.map((section, index) => (
            <article
              className={`privacy-card ${
                index === 2 ? "privacy-card-important" : ""
              }`}
              key={section.title}
            >
              <div className="privacy-card-heading">
                <span className="privacy-section-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{section.title.replace(/^\d+\.\s*/, "")}</h3>
              </div>

              <div className="privacy-card-content">
                {section.content}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow privacy-final">
        <div className="callout privacy-final-callout">
          <strong>Never share what should remain secret.</strong>

          <p>
            We will never legitimately ask you to give us your password, PIN,
            OTP, recovery phrase, seed phrase or private key.
          </p>

          <p>
            If someone claiming to represent VERIFY BEFORE YOU TRUST asks for
            one of these secrets, stop and verify through an independent
            trusted channel.
          </p>

          <p>
            <strong>STOP. VERIFY. THEN TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}