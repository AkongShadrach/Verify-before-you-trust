import Image from "next/image";
import Link from "next/link";
import "../legal.css";

const sections = [
  {
    title: "1. Who we are",
    paragraphs: [
      "CyberTrust is an independent cybersecurity education and safety application operated by Verify Before You Trust Limited (“we”, “us” or “our”), a company registered in Nigeria. In this Privacy Policy, “you” means a person who visits or uses CyberTrust.",
      "This policy explains how we handle personal information in connection with CyberTrust. It applies to the CyberTrust application and its related account, learning and security features, not automatically to every separate service operated under the Verify Before You Trust name.",
      "We are not an official Pi Network product and do not claim endorsement by Pi Network. Pi Network operates its own services and processes personal information under its own notices and terms."
    ]
  },
  {
    title: "2. Information we process",
    paragraphs: [
      "The information processed depends on the features you use and the stage of development of the Services. Based on the current CyberTrust account implementation, this may include:",
      "Pi account identity: your Pi user identifier (UID) and Pi username returned through the Pi authentication flow. CyberTrust does not ask you to provide your Pi wallet passphrase, recovery phrase or private key.",
      "Regional preferences: the country or territory you select, an optional state, province or region, and your preferred language. These are preferences you choose for content personalisation. They are not verified location data and do not prove where you are physically located.",
      "Account and session information: account creation, sign-in and update timestamps, onboarding completion information, and a session cookie used to maintain your signed-in state. The current CyberTrust session cookie is designed to be HTTP-only and has a limited validity period.",
      "Learning and activity information: where the relevant features are enabled, records such as XP, level, lessons started or completed, challenges attempted or completed, correct answers, streak information, achievements and recent activity. The precise records may evolve as features are implemented.",
      "Technical and security information: our hosting, application, database and security infrastructure may process technical information needed to deliver, protect and troubleshoot the Services, such as request metadata, device or browser details, IP address, error logs and security events. The exact fields and retention periods depend on the provider and configuration."
    ]
  },
  {
    title: "3. Information we do not ask you to provide",
    paragraphs: [
      "Never provide CyberTrust or anyone claiming to represent us with your Pi wallet passphrase, recovery phrase, seed phrase, private key, wallet PIN, password or one-time password (OTP). These secrets can give someone control over your account or assets.",
      "Do not submit another person’s confidential information or sensitive data unless a specific feature clearly requires it and you have a lawful basis to provide it. If you are reporting an incident, describe what happened without including authentication secrets."
    ]
  },
  {
    title: "4. How Pi authentication works",
    paragraphs: [
      "CyberTrust uses Pi Network authentication as its sign-in method. During sign-in, the application receives an authentication credential from the Pi authentication flow and sends it to our server for verification with the Pi Platform API. The server uses the verified Pi identity to create or update your CyberTrust account profile and establish a CyberTrust session.",
      "The current implementation is designed to verify the credential with Pi and maintain a separate, signed session cookie for CyberTrust. We do not intend to store your Pi access credential as a reusable account password or to collect your wallet passphrase or private key.",
      "Pi Network separately processes information when you use its authentication services. Please review Pi Network’s own privacy information for details about its processing."
    ]
  },
  {
    title: "5. Why we use information",
    paragraphs: [
      "We use personal information for purposes such as creating and maintaining your CyberTrust account; authenticating your sign-in; saving your selected regional and language preferences; providing lessons, activities and progress records; displaying achievements and account information; protecting the Services; preventing abuse; troubleshooting errors; communicating about service or privacy matters; and meeting legal obligations.",
      "We use regional preferences to help tailor examples and learning material. Your selected country or region does not restrict access to global cybersecurity content and is not treated as a verified physical location."
    ]
  },
  {
    title: "6. Legal grounds for processing",
    paragraphs: [
      "Where required by applicable data-protection law, we process personal information on an appropriate lawful basis. Depending on the activity, this may include taking steps at your request or performing our agreement with you, our legitimate interests in operating and securing CyberTrust, your consent where required, or compliance with a legal obligation.",
      "Where we rely on consent, you may withdraw it where permitted by law. Withdrawal does not affect processing that took place before withdrawal or processing that may continue on another lawful basis."
    ]
  },
  {
    title: "7. Cookies and session technologies",
    paragraphs: [
      "CyberTrust currently uses a session cookie to maintain your authenticated session. The cookie is designed to be HTTP-only, secure when served over HTTPS, and limited to a defined session lifetime. These characteristics help the application maintain sign-in state and reduce exposure of the session value to client-side scripts.",
      "The hosting or application infrastructure may also use strictly necessary technical mechanisms for security, routing or service delivery. If analytics, advertising or non-essential tracking technologies are introduced, this policy should be updated and any required notice or consent controls provided before those technologies are used."
    ]
  },
  {
    title: "8. When we share information",
    paragraphs: [
      "We do not sell personal information. We may make information available to service providers where reasonably necessary to host, operate, secure and maintain CyberTrust, or where disclosure is required to comply with law, protect users, investigate suspected misuse or establish or defend legal claims.",
      "The current application architecture uses Supabase for database services and Vercel for hosting and deployment. Pi Network provides the authentication and identity verification service. These providers may process information as necessary to provide their respective services, subject to their own terms and the arrangements applicable to our use of them.",
      "We do not authorise service providers to use personal information for their own unrelated purposes where they act as our processors. The providers, integrations and processing arrangements may change as the application develops; this policy should be updated when material changes occur."
    ]
  },
  {
    title: "9. International processing and transfers",
    paragraphs: [
      "CyberTrust is intended for users in different countries. Information may therefore be processed in Nigeria and in other countries where our infrastructure or service providers operate. The current Supabase project is hosted in the EU West (Ireland) region. The precise location and routing of all Vercel and Pi Network processing should be confirmed against the providers’ current documentation and our production configuration.",
      "Where personal information is transferred across borders, Verify Before You Trust Limited will take steps required by applicable data-protection law, which may include assessing the destination, using an approved transfer mechanism or contractual safeguards, and providing required notices. The availability of a provider service does not by itself establish that every transfer requirement has been satisfied."
    ]
  },
  {
    title: "10. Data retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including providing the Services, maintaining account and learning records, protecting the platform, resolving disputes and meeting legal obligations.",
      "Retention periods may differ by data type and purpose. For example, account and progress information may be retained while an account remains active and for a reasonable period afterward where needed for security, legal or operational reasons. Technical logs may be retained according to the relevant infrastructure provider’s configuration and retention controls.",
      "We will review information that is no longer needed and, where appropriate and lawful, delete it or render it no longer identifiable. Specific deletion workflows and retention periods should be documented as the production system and account-closure process are finalised."
    ]
  },
  {
    title: "11. Security",
    paragraphs: [
      "We use reasonable technical and organisational measures intended to protect personal information against accidental loss, unauthorised access, alteration, disclosure or misuse. Measures may include access restrictions, server-side authentication checks, protected session cookies, database access controls and security maintenance.",
      "No internet-connected system can be guaranteed to be completely secure. You are responsible for protecting your Pi account, device and network, and for signing out on devices you no longer control. If you believe your CyberTrust account or personal information has been compromised, contact us promptly."
    ]
  },
  {
    title: "12. Your privacy rights",
    paragraphs: [
      "Depending on the law that applies to you and the circumstances of the processing, you may have rights to request access to personal information, correction of inaccurate information, deletion, restriction of processing, objection to certain processing, portability where applicable, or withdrawal of consent.",
      "You may submit a privacy request using info@verifybeforeyoutrust.com. Please describe the request and provide enough information for us to identify the relevant account. We may need to verify your identity or ask for additional information before acting. Do not send your wallet passphrase, private key or OTP as proof of identity.",
      "We will respond within the period required by applicable law. Some requests may be limited by legal exceptions, security needs or the rights of other people. You may also have the right to complain to the relevant data-protection authority."
    ]
  },
  {
    title: "13. Children and age requirement",
    paragraphs: [
      "CyberTrust is intended only for people who are at least 18 years old. We do not knowingly offer CyberTrust accounts to anyone under 18. If we become aware that an account holder is under 18, we may restrict or close the account and take appropriate steps regarding associated personal information, subject to applicable law.",
      "If you believe that a person under 18 has created an account or provided personal information, contact info@verifybeforeyoutrust.com."
    ]
  },
  {
    title: "14. Automated processing and profiling",
    paragraphs: [
      "CyberTrust may use account preferences, learning activity, assessment results and progress records to display learning progress, achievements or recommendations. These functions are intended to support the learning experience.",
      "We do not currently describe these features as making solely automated decisions that produce legal or similarly significant effects about you. If that changes, we will update this policy and provide any notices or rights required by applicable law."
    ]
  },
  {
    title: "15. Third-party websites and services",
    paragraphs: [
      "CyberTrust may contain links to third-party websites or services. Those services are not controlled by us and have their own privacy practices. A link or reference does not mean that we endorse the third party. Review the relevant third-party privacy notice before providing information to it."
    ]
  },
  {
    title: "16. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy as CyberTrust’s features, data practices or legal requirements change. We will publish the revised version on this page and update the effective date. Where required by law, we will provide additional notice or seek consent for material changes."
    ]
  },
  {
    title: "17. Contact and data protection enquiries",
    paragraphs: [
      "For privacy questions, requests to exercise your rights, or concerns about how CyberTrust handles personal information, contact: info@verifybeforeyoutrust.com.",
      "Verify Before You Trust Limited has not appointed a Data Protection Officer at the date of this draft. This contact address is the current channel for privacy enquiries; it should not be interpreted as identifying an appointed DPO.",
      "You may also contact the relevant data-protection authority in your jurisdiction if you believe your rights have been infringed."
    ]
  }
];

export const metadata = {
  title: "CyberTrust Privacy Policy",
  description: "How CyberTrust handles personal information and account data.",
};

export default function CyberTrustPrivacyPage() {
  return (
    <main className="ct-legal-shell">
      <header className="ct-legal-header">\n        <Link href="/pi/dashboard/about" className="ct-legal-back">← Back to CyberTrust</Link>
        <Link href="/pi/dashboard/about" className="ct-legal-brand"><span className="ct-legal-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={40} height={40} priority /></span><span className="ct-legal-wordmark">Cyber<span>Trust</span></span></Link>
        <Link href="/pi/terms" className="ct-legal-switch">Terms of Service <span aria-hidden="true">→</span></Link>
      </header>
      <section className="ct-legal-hero">
        <span className="ct-legal-eyebrow">CYBERTRUST · PRIVACY</span>
        <h1>Privacy <span>Policy.</span></h1>
        <p>What information CyberTrust uses, why it is needed, and the choices and rights available to you.</p>
        <div className="ct-legal-meta"><span>Effective date: 9 November 2026</span><span>For users aged 18+</span></div>
      </section>
      <section className="ct-legal-notice" role="note">
        <strong>Draft for legal and data-protection review</strong>
        <p>This working draft reflects the current account architecture known to us. It must be checked against production logs, provider contracts, retention settings, consent flows and the final feature set before publication.</p>
      </section>
      <section className="ct-legal-content">
        <div className="ct-legal-intro"><strong>Developed and operated by Verify Before You Trust Limited</strong><p>CyberTrust is a product developed and operated by Verify Before You Trust Limited<br />Privacy contact: <a href="mailto:info@verifybeforeyoutrust.com">info@verifybeforeyoutrust.com</a><br />Data Protection Officer: Not appointed as at the date of this draft.</p></div>
        {sections.map((section) => <article className="ct-legal-section" key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>)}
      </section>
      <footer className="ct-legal-footer"><span>CyberTrust is developed and operated by Verify Before You Trust Limited.</span><span>Stop. Verify. Stay Safe.</span><span>Privacy enquiries: <a href="mailto:info@verifybeforeyoutrust.com">info@verifybeforeyoutrust.com</a></span><span>© {new Date().getFullYear()} Verify Before You Trust Limited</span></footer>
    </main>
  );
}
