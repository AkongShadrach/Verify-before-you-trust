import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Service | Verify Before You Trust",
  description:
    "Terms governing Verify Before You Trust and its CyberTrust Pi ecosystem application.",
};

const sections = [
  {
    title: "1. About these terms",
    paragraphs: [
      "These Terms of Service explain the conditions for accessing and using Verify Before You Trust and its related CyberTrust application (together, the Services). The Services are operated by Verify Before You Trust Limited.",
      "By accessing or using the Services, you agree to these Terms. If you do not agree, please do not use the Services. Additional terms may apply to particular features, and applicable law may give you rights that these Terms cannot remove.",
    ],
  },
  {
    title: "2. Eligibility and accounts",
    paragraphs: [
      "You are responsible for providing accurate information where requested, complying with applicable age and legal requirements, and keeping your devices and account access secure.",
      "CyberTrust may use Pi Network SDK authentication for its Pi ecosystem experience. Your use of a Pi account, Pi Browser or Pi wallet is also subject to the applicable terms and policies of the relevant Pi Network services. We do not ask for or require your wallet passphrase, recovery phrase, private key or one-time password.",
    ],
  },
  {
    title: "3. Educational content and security guidance",
    paragraphs: [
      "Lessons, simulations, challenges, verification tools and cybersecurity guidance are provided for educational and informational purposes. They are not guarantees that a website, transaction, person, account or asset is safe.",
      "Threat intelligence, automated assessments and third-party information may be incomplete, delayed or inaccurate. You remain responsible for independently verifying important decisions. Nothing in the Services is a substitute for professional legal, financial, law-enforcement or incident-response advice tailored to your situation.",
    ],
  },
  {
    title: "4. Acceptable use",
    paragraphs: [
      "Use the Services lawfully and respectfully. You must not use learning tools, simulations or security features to attack systems, commit fraud, impersonate others, harass users, distribute malicious content, bypass security controls or access information without authorization.",
      "Do not submit another person's confidential information or any passwords, wallet recovery phrases, private keys, OTPs or other authentication secrets. We may restrict access or investigate suspected abuse when reasonably necessary to protect users and the Services.",
    ],
  },
  {
    title: "5. Pi Network and third-party services",
    paragraphs: [
      "CyberTrust is an independent cybersecurity education and safety application developed by Verify Before You Trust Limited. It is not an official Pi Network product and does not claim endorsement by Pi Network.",
      "Features relying on Pi Network or other third-party services depend on their availability and rules. We do not control their networks, wallets, identity systems, payment processing, outages or decisions.",
    ],
  },
  {
    title: "6. Premium features and Pi transactions",
    paragraphs: [
      "Some CyberTrust features may become available through payments in Pi. Any paid feature should display its price and relevant conditions before you authorize payment. A feature shown as planned or under development is not a current offer for purchase.",
      "Transactions may be subject to confirmation, technical checks and applicable network rules. Any refund or cancellation rights will depend on the transaction terms presented at purchase and applicable law. We will not request your wallet passphrase or private keys to resolve a payment issue.",
    ],
  },
  {
    title: "7. Challenges, achievements and communities",
    paragraphs: [
      "Points, badges, rankings and other in-app achievements are engagement features unless a particular activity expressly states otherwise. They are not cryptocurrency, cash or a promise of monetary value.",
      "We may moderate community activities, correct scoring errors and remove abusive or fraudulent participation to protect fair use.",
    ],
  },
  {
    title: "8. Intellectual property",
    paragraphs: [
      "The Services' original content, branding, software and educational materials are owned by or licensed to Verify Before You Trust Limited, subject to applicable third-party rights.",
      "You may use the Services for their intended personal or authorized organizational purposes. You may not reproduce, sell or redistribute protected materials without permission or another lawful basis.",
    ],
  },
  {
    title: "9. User submissions and privacy",
    paragraphs: [
      "You are responsible for information you submit and for having the necessary rights to share it. Please avoid uploading sensitive personal data unless it is necessary for a requested service.",
      "How personal information is handled is described in our Privacy Policy. Third-party platforms may process information under their own policies.",
    ],
  },
  {
    title: "10. Availability and changes",
    paragraphs: [
      "We aim to keep the Services available and useful, but features may change, be interrupted or be discontinued for maintenance, security, legal or operational reasons.",
      "We may update these Terms when the Services or applicable requirements change. We will take reasonable steps to communicate material updates. Continued use after updated Terms take effect may constitute acceptance where permitted by law.",
    ],
  },
  {
    title: "11. Disclaimers and liability",
    paragraphs: [
      "The Services are provided on an as-available basis. We do not guarantee uninterrupted operation, perfect threat detection, recovery of lost funds, or prevention of every scam or security incident.",
      "To the extent permitted by applicable law, Verify Before You Trust Limited is not responsible for losses caused by independent third-party services, unauthorized user actions or decisions made solely in reliance on general educational content. Nothing in these Terms excludes liability or consumer rights that cannot lawfully be excluded.",
    ],
  },
  {
    title: "12. Governing law and disputes",
    paragraphs: [
      "These Terms are intended to be interpreted under the laws of the Federal Republic of Nigeria, subject to mandatory protections that may apply in your jurisdiction.",
      "If you have a concern, please contact us through the official channels on our website so that we can try to resolve it before further steps are taken. Any dispute process remains subject to applicable law.",
    ],
  },
  {
    title: "13. Contact",
    paragraphs: [
      "For questions about these Terms or the Services, use the official contact channels provided on the Verify Before You Trust website. Never send account passwords, recovery phrases or private keys in a support request.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="terms-page">
      <Hero eyebrow="TERMS OF SERVICE" title="Clear rules. Safer experiences.">
        These terms explain how to use Verify Before You Trust and CyberTrust
        responsibly, and what to expect from our services.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Terms for Verify Before You Trust and CyberTrust</strong>
          <p>Effective date: November 8, 2026</p>
          <p>
            CyberTrust is an independent application operated by Verify Before
            You Trust Limited. We never ask for wallet recovery phrases or
            private keys.
          </p>
          <p>
            Read our <Link href="/privacy">Privacy Policy</Link> alongside these
            Terms.
          </p>
        </div>
      </section>

      <section className="section narrow" aria-label="Terms of Service sections">
        {sections.map((section) => (
          <article className="result" key={section.title} style={{ marginBottom: "1.25rem" }}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        ))}
      </section>
      <section className="section narrow">
        <div className="callout">
          <strong>Stop. Verify. Stay Safe.</strong>
          <p>
            If someone claims to represent us and requests your password, OTP,
            wallet recovery phrase or private key, do not share it.
          </p>
        </div>
      </section>
    </main>
  );
}
