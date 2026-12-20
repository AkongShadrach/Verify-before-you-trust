import Image from "next/image";
import Link from "next/link";
import "../legal.css";

const sections = [
  {
    title: "1. Who we are",
    paragraphs: [
      "CybaKong is a cybersecurity learning, awareness and practice platform developed and operated by Verify Before You Trust Limited, a company registered in Nigeria (RC No. 9925172). In this Privacy Policy, “we”, “us” and “our” refer to Verify Before You Trust Limited, and “you” means a person who visits or uses the public CybaKong service.",
      "This policy applies to the public CybaKong website and installed Progressive Web App (PWA), including the account, learning, assessment, simulation, security-tool, community and subscription features made available through those services. It does not automatically apply to separate products or services operated by other organisations."
    ]
  },
  {
    title: "2. Information we process",
    paragraphs: [
      "The information processed depends on the features you choose to use. It may include information you provide when creating or managing an account, such as your username, email address and any optional profile details requested by a feature.",
      "Account and security information may include account creation and update records, sign-in events, authentication status, session information and security-related events. Account authentication is provided through our configured authentication infrastructure. Do not share your password, one-time password (OTP), recovery codes or other sign-in secrets with anyone.",
      "Learning and platform activity may include lessons started or completed, assessment responses and results, simulation attempts, progress, XP, levels, streaks, achievements, competition participation and related activity records.",
      "If you use a security tool, clinic, support or contact feature, information you submit may include a URL, message, email text, description of an incident, business or personal security details, or other content you choose to provide. Please submit only information needed for the requested analysis or support.",
      "If you purchase a CybaKong subscription, we may process payment references, selected plan, amount, currency, payment status, subscription dates and related billing records. Payment card and payment credential details are handled by the payment provider; do not send card PINs, OTPs or other payment secrets to us.",
      "Technical and security information may be processed by our hosting, application, database and security infrastructure to deliver, protect and troubleshoot the service. This may include IP address, device or browser information, request metadata, diagnostic logs and security events. The precise information and retention periods depend on the feature and provider configuration."
    ]
  },
  {
    title: "3. Information you should never share",
    paragraphs: [
      "Never send us your account password, OTP, recovery code, payment PIN, card PIN, private key, seed phrase or other authentication secret. We do not need these secrets to provide cybersecurity education, investigate a reported issue or respond to a support request.",
      "When using a checker, assessment, simulation, clinic or contact form, avoid submitting real passwords, live session tokens, private account links, financial credentials or another person's confidential information. If you are reporting an incident, explain what happened without including secrets that could give someone access to an account, device or asset."
    ]
  },
  {
    title: "4. Account registration and sign-in",
    paragraphs: [
      "Public CybaKong accounts use the account registration and sign-in options presented on the public CybaKong service, including email-and-password authentication. We use account information to create and maintain your profile, authenticate access, preserve your session and protect the service against unauthorised use.",
      "Authentication credentials are handled through the configured authentication infrastructure. We do not ask you to disclose your password or OTP to our staff or through support messages. You are responsible for keeping your sign-in details confidential and signing out of devices you no longer control."
    ]
  },
  {
    title: "5. Why we use information",
    paragraphs: [
      "We use information to create and maintain accounts; provide the Learning Academy, assessments and simulations; record progress and achievements; operate security tools and clinic features; support community and competition functions; administer subscriptions and payments; respond to enquiries; maintain platform security; prevent abuse; troubleshoot errors; improve the service; and meet applicable legal obligations.",
      "We use information submitted to a feature for the purpose of providing that feature and related support. Please review the information you enter before submitting it, especially where it contains details about another person, an organisation or a suspected security incident."
    ]
  },
  {
    title: "6. Legal grounds for processing",
    paragraphs: [
      "Where required by applicable data-protection law, we process personal information on an appropriate lawful basis. Depending on the activity, this may include taking steps at your request or performing our agreement with you, our legitimate interests in operating and securing CybaKong, your consent where required, or compliance with a legal obligation.",
      "Where we rely on consent, you may withdraw it where permitted by law. Withdrawal does not affect processing that took place before withdrawal or processing that may continue on another lawful basis."
    ]
  },
  {
    title: "7. Cookies, PWA and session technologies",
    paragraphs: [
      "CybaKong uses necessary session and technical technologies to support sign-in, account security, application functionality and service delivery. The public PWA may also use device capabilities required for installation and app-like operation. These technologies do not mean that the application can access unrelated content on your device.",
      "If analytics, advertising or other non-essential tracking technologies are introduced, this policy will be updated and any notice or consent controls required by applicable law will be provided."
    ]
  },
  {
    title: "8. When we share information",
    paragraphs: [
      "We do not sell your personal information. We may make information available to service providers where reasonably necessary to host, operate, secure and maintain CybaKong, process payments, deliver service emails, provide support or meet legal obligations. We may also disclose information where necessary to protect users, investigate suspected misuse or establish or defend legal claims.",
      "Our configured service providers may include Supabase for database and authentication services, Vercel for hosting and deployment, Resend for email delivery and Paystack for payment processing. The provider involved depends on the feature being used and the current production configuration.",
      "Where a provider processes information on our behalf, we seek to use appropriate safeguards and limit processing to what is needed for the relevant service. Providers may also process information under their own terms and privacy notices."
    ]
  },
  {
    title: "9. International processing and transfers",
    paragraphs: [
      "CybaKong is available to users in different countries. Information may therefore be processed in Nigeria and in other countries where our infrastructure or service providers operate. The location of processing may vary by provider, service and configuration.",
      "Where personal information is transferred across borders, Verify Before You Trust Limited will take steps required by applicable data-protection law, which may include assessing the destination, using an approved transfer mechanism or contractual safeguards, and providing required notices."
    ]
  },
  {
    title: "10. Data retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary for the purposes described in this policy, including providing the service, maintaining account and learning records, administering subscriptions, protecting the platform, resolving disputes and meeting legal obligations.",
      "Retention periods may differ by data type and purpose. Technical logs may be retained according to the relevant infrastructure provider's configuration and retention controls. We review information that is no longer needed and, where appropriate and lawful, delete it or render it no longer identifiable."
    ]
  },
  {
    title: "11. Security",
    paragraphs: [
      "We use reasonable technical and organisational measures intended to protect personal information against accidental loss, unauthorised access, alteration, disclosure or misuse. Measures may include access restrictions, server-side authentication checks, database access controls, protected sessions and security maintenance.",
      "No internet-connected system can be guaranteed to be completely secure. You are responsible for protecting your account, device and network. If you believe your CybaKong account or personal information has been compromised, contact us promptly through the official contact channel."
    ]
  },
  {
    title: "12. Your privacy rights",
    paragraphs: [
      "Depending on the law that applies to you and the circumstances of the processing, you may have rights to request access to personal information, correction of inaccurate information, deletion, restriction of processing, objection to certain processing, portability where applicable, or withdrawal of consent.",
      "You may submit a privacy request using info@verifybeforeyoutrust.com. Please describe the request and provide enough information for us to identify the relevant account. We may need to verify your identity or ask for additional information before acting. Do not send your password, OTP, payment PIN, private key or recovery phrase as proof of identity.",
      "We will respond within the period required by applicable law. Some requests may be limited by legal exceptions, security needs or the rights of other people. You may also have the right to complain to the relevant data-protection authority."
    ]
  },
  {
    title: "13. Children and age requirement",
    paragraphs: [
      "CybaKong is intended only for people who are at least 18 years old. We do not knowingly offer CybaKong accounts to anyone under 18. If we become aware that an account holder is under 18, we may restrict or close the account and take appropriate steps regarding associated personal information, subject to applicable law.",
      "If you believe that a person under 18 has created an account or provided personal information, contact info@verifybeforeyoutrust.com."
    ]
  },
  {
    title: "14. Automated processing and learning recommendations",
    paragraphs: [
      "CybaKong may use account preferences, learning activity, assessment results and progress records to display learning progress, achievements, scores or recommendations. These functions are intended to support the learning experience.",
      "We do not currently describe these features as making solely automated decisions that produce legal or similarly significant effects about you. If that changes, we will update this policy and provide any notices or rights required by applicable law."
    ]
  },
  {
    title: "15. Third-party websites and services",
    paragraphs: [
      "CybaKong may contain links to third-party websites or services, including external websites that a user chooses to analyse or visit. Those services are not controlled by us and have their own privacy practices. A link or reference does not mean that we endorse the third party. Review the relevant third-party privacy notice before providing information to it."
    ]
  },
  {
    title: "16. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy as CybaKong's features, data practices or legal requirements change. We will publish the revised version on this page and update the effective date. Where required by law, we will provide additional notice or seek consent for material changes."
    ]
  },
  {
    title: "17. Contact and data protection enquiries",
    paragraphs: [
      "For privacy questions, requests to exercise your rights, or concerns about how public CybaKong handles personal information, contact info@verifybeforeyoutrust.com.",
      "Verify Before You Trust Limited has not appointed a Data Protection Officer as at the effective date of this policy. This contact address is the current channel for privacy enquiries; it should not be interpreted as identifying an appointed Data Protection Officer.",
      "You may also contact the relevant data-protection authority in your jurisdiction if you believe your rights have been infringed."
    ]
  }
];

export const metadata = {
  title: "CybaKong Privacy Policy",
  description: "How public CybaKong handles account, learning, security and subscription information.",
};

export default function CyberTrustPrivacyPage() {
  return (
    <main className="ct-legal-shell">
      <header className="ct-legal-header">
        <Link href="/cybakong/dashboard" className="ct-legal-brand"><span className="ct-legal-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={40} height={40} priority /></span><span className="ct-legal-wordmark">Cyba<span>Kong</span></span></Link>
      </header>
      <section className="ct-legal-hero">
        <span className="ct-legal-eyebrow">CYBAKONG · PUBLIC APP PRIVACY</span>
        <h1>Privacy <span>Policy.</span></h1>
        <p>How public CybaKong handles account, learning, security and subscription information, and the choices and rights available to you.</p>
        <div className="ct-legal-meta"><span>Effective date: 20 December 2026</span><span>For users aged 18+</span></div>
      </section>
      <section className="ct-legal-content">
        <div className="ct-legal-intro"><strong>Developed and operated by Verify Before You Trust Limited</strong><p>Public CybaKong is a product developed and operated by Verify Before You Trust Limited<br />Registered in Nigeria · RC No. 9925172<br />Privacy contact: <a href="mailto:info@verifybeforeyoutrust.com">info@verifybeforeyoutrust.com</a><br />Data Protection Officer: Not appointed as at the effective date of this policy.</p></div>
        {sections.map((section) => <article className="ct-legal-section" key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>)}
      </section>
      <footer className="ct-legal-footer"><span>Public CybaKong is developed and operated by Verify Before You Trust Limited.</span><span>Stop. Verify. Stay Safe.</span><span>Privacy enquiries: <a href="mailto:info@verifybeforeyoutrust.com">info@verifybeforeyoutrust.com</a></span><span>© {new Date().getFullYear()} Verify Before You Trust Limited</span></footer>
    </main>
  );
}
