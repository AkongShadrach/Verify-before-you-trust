import Image from "next/image";
import Link from "next/link";
import "../legal.css";

const sections = [
  {
    title: "1. About these Terms",
    paragraphs: [
      "These Terms of Service govern your access to and use of CyberTrust, including its website experience, learning materials, security guidance, assessments, simulations and other features made available through the application (the “Services”).",
      "CyberTrust is operated by Verify Before You Trust Limited (“we”, “us” or “our”), a company registered in Nigeria. CyberTrust is an independent application for the Pi ecosystem and the wider cryptocurrency community. It is not an official Pi Network product and is not endorsed by Pi Network.",
      "By accessing or using the Services, you agree to these Terms. If you do not agree, do not use CyberTrust."
    ]
  },
  {
    title: "2. Eligibility and Pi account access",
    paragraphs: [
      "You must be at least 18 years old to create or use a CyberTrust account. By using the Services, you confirm that you meet this minimum age requirement and that you are legally able to accept these Terms.",
      "CyberTrust sign-in is designed to use Pi Network authentication. Your Pi identity and use of Pi Browser or other Pi services remain subject to Pi Network’s own terms, policies and technical requirements. We do not control Pi Network and cannot guarantee that its authentication services will always be available.",
      "You are responsible for protecting access to your Pi account and device. CyberTrust will never ask you to provide your Pi wallet passphrase, recovery phrase, private key, PIN or one-time password (OTP). Do not send these secrets to us or enter them into a CyberTrust form."
    ]
  },
  {
    title: "3. Educational purpose and no guarantee",
    paragraphs: [
      "CyberTrust provides cybersecurity education, awareness information, practical exercises and general security guidance. The Services are educational and informational; they are not a substitute for professional cybersecurity incident response, legal advice, financial advice, investment advice or law-enforcement assistance.",
      "Threat information, examples, automated checks, assessments and other content may be incomplete, delayed or inaccurate. A result or status shown by CyberTrust is not a guarantee that a person, message, website, application, wallet, transaction, smart contract or digital asset is safe or unsafe.",
      "We do not guarantee that using CyberTrust will prevent fraud, stop every attack, identify every malicious activity, recover lost cryptocurrency or protect you from all security incidents. You remain responsible for independently verifying important decisions and seeking qualified assistance when necessary."
    ]
  },
  {
    title: "4. Simulations, laboratories and responsible use",
    paragraphs: [
      "Simulations, scenarios, laboratories and challenges are intended for controlled learning and authorized practice. Unless a feature expressly states otherwise, you must not use them to access, probe, disrupt, exploit or interfere with real systems, accounts, networks, devices or data without the owner’s clear authorization.",
      "You must not use CyberTrust to commit fraud, impersonate another person, distribute malware, phish users, harass or threaten others, evade security controls, infringe intellectual property, or facilitate unlawful activity.",
      "You must not upload or submit passwords, authentication codes, wallet recovery phrases, private keys, payment credentials or another person’s confidential information. You must have the rights and permissions necessary for any material you submit."
    ]
  },
  {
    title: "5. Pi Network and third-party services",
    paragraphs: [
      "CyberTrust may rely on Pi Network authentication, Pi Browser and other third-party products or infrastructure. Those services are operated independently and are governed by their own terms and privacy notices. We are not responsible for third-party services, their availability, security, decisions, outages or changes.",
      "References to Pi Network, Pi, Pioneers or related services are descriptive only and do not imply sponsorship, partnership, certification or endorsement unless we expressly state otherwise in a written agreement."
    ]
  },
  {
    title: "6. Pi payments and future premium features",
    paragraphs: [
      "Optional premium features and Pi payments may be introduced in a future release. A feature described as planned, coming soon or under development is not a current offer to sell or provide that feature.",
      "If a paid feature becomes available, we will present the applicable price, scope and material conditions before you are asked to authorize a payment. Any transaction will also be subject to the applicable Pi Network and payment-flow requirements and the terms shown at the point of purchase.",
      "Never disclose your wallet passphrase or private key to us or to anyone claiming to provide payment support. Any refund, cancellation or remedy will be handled according to the transaction terms and applicable law."
    ]
  },
  {
    title: "7. Learning records, points and achievements",
    paragraphs: [
      "CyberTrust may record learning progress, assessment results, activity, points, levels, badges or other achievements to operate the Services and show your progress.",
      "Unless a specific written offer expressly says otherwise, points, XP, levels, badges, rankings and achievements are virtual engagement indicators only. They are not Pi, cryptocurrency, money, property, an investment, or a promise of financial reward. We may correct scoring or display errors and adjust learning systems where reasonably necessary."
    ]
  },
  {
    title: "8. User content and community features",
    paragraphs: [
      "If a feature allows you to submit content, you remain responsible for that content and confirm that you have the rights and permissions required to submit it. Do not submit unlawful, deceptive, abusive, defamatory, infringing or privacy-invasive material.",
      "Where you submit content for a feature, you grant us a limited, non-exclusive permission to host, store, reproduce and display that content only as reasonably necessary to operate, secure and improve that feature, subject to applicable law. You retain ownership of your content.",
      "Community, messaging, sharing or user-submission features may be introduced or changed over time. Where available, additional feature rules may apply. We may remove content or restrict access where reasonably necessary to protect users, comply with law or enforce these Terms."
    ]
  },
  {
    title: "9. Intellectual property",
    paragraphs: [
      "Unless otherwise stated, CyberTrust’s software, design, branding, original text, learning materials, graphics and other content are owned by or licensed to Verify Before You Trust Limited and are protected by applicable intellectual property laws.",
      "You may access and use the Services for personal learning and other expressly authorized purposes. You must not copy, sell, commercially exploit, modify, redistribute or publicly republish protected materials except with our permission or where the law allows."
    ]
  },
  {
    title: "10. Privacy and personal information",
    paragraphs: [
      "Our CyberTrust Privacy Policy explains how we collect, use, store and disclose personal information in connection with the Services. It forms part of the information governing your use of CyberTrust and should be read alongside these Terms.",
      "The Privacy Policy is available at /pi/privacy. Questions about privacy or these Terms may be sent to info@verifybeforeyoutrust.com. Do not include passwords, OTPs, wallet recovery phrases or private keys in support messages."
    ]
  },
  {
    title: "11. Availability, changes and suspension",
    paragraphs: [
      "We aim to maintain useful and secure Services, but we do not promise uninterrupted or error-free availability. Features may be modified, suspended or discontinued for maintenance, security, legal, technical or operational reasons.",
      "We may update these Terms when the Services or applicable requirements change. We will take reasonable steps to make material changes visible. The revised Terms will state their effective date. Where applicable law requires affirmative consent, we will seek it before applying the relevant change.",
      "We may suspend or restrict access where we reasonably believe that you have breached these Terms, created a security risk, misused the Services or where suspension is required by law. Where reasonably practicable, we will provide an explanation and an opportunity to address the issue."
    ]
  },
  {
    title: "12. Disclaimers and limitation of liability",
    paragraphs: [
      "To the extent permitted by law, the Services are provided on an “as available” and “as is” basis. We do not warrant that content will be complete, current, suitable for every purpose, or that the Services will identify or prevent every threat.",
      "To the extent permitted by applicable law, Verify Before You Trust Limited will not be liable for indirect, incidental, special or consequential loss, loss of profits, loss of data, loss of cryptocurrency or digital assets, or losses arising from third-party services or decisions made solely in reliance on general educational information.",
      "Nothing in these Terms excludes or limits liability, consumer rights or remedies that cannot lawfully be excluded or limited. Nothing in these Terms removes your responsibility to take reasonable steps to secure your own accounts, devices and digital assets."
    ]
  },
  {
    title: "13. Governing law and dispute resolution",
    paragraphs: [
      "These Terms are governed by the laws of the Federal Republic of Nigeria, without removing any mandatory consumer or data-protection rights that apply to you under the laws of your place of residence.",
      "If you have a concern or dispute, please contact us first at info@verifybeforeyoutrust.com so that we can try to resolve it. This does not prevent either party from exercising rights or remedies available under applicable law."
    ]
  },
  {
    title: "14. Contact",
    paragraphs: [
      "CyberTrust is operated by Verify Before You Trust Limited. For questions about these Terms, contact info@verifybeforeyoutrust.com.",
      "For your security, never send authentication secrets, wallet passphrases, private keys or OTPs in a message to us."
    ]
  }
];

export const metadata = {
  title: "CyberTrust Terms of Service",
  description: "Terms governing access to and use of CyberTrust.",
};

export default function CyberTrustTermsPage() {
  return (
    <main className="ct-legal-shell">
      <header className="ct-legal-header">\n        <Link href="/pi/dashboard/about" className="ct-legal-back">← Back to CyberTrust</Link>
        <Link href="/pi/dashboard/about" className="ct-legal-brand"><span className="ct-legal-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={40} height={40} priority /></span><span className="ct-legal-wordmark">Cyber<span>Trust</span></span></Link>
        <Link href="/pi/privacy" className="ct-legal-switch">Privacy Policy <span aria-hidden="true">→</span></Link>
      </header>
      <section className="ct-legal-hero">
        <span className="ct-legal-eyebrow">CYBERTRUST · LEGAL</span>
        <h1>Terms of <span>Service.</span></h1>
        <p>The rules for using CyberTrust responsibly and understanding what the service does—and does not—promise.</p>
        <div className="ct-legal-meta"><span>Effective date: 9 November 2026</span><span>Minimum age: 18+</span></div>
      </section>
      <section className="ct-legal-notice" role="note">
        <strong>Draft for legal review</strong>
        <p>This is a working draft prepared for product review. It should be reviewed by qualified Nigerian counsel and checked against the final production features before publication.</p>
      </section>
      <section className="ct-legal-content">
        <div className="ct-legal-intro"><strong>Developed and operated by Verify Before You Trust Limited</strong><p>CyberTrust is developed and operated by Verify Before You Trust Limited. It is an independent application and is not an official Pi Network product.</p></div>
        {sections.map((section) => <article className="ct-legal-section" key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>)}
      </section>
      <footer className="ct-legal-footer"><span>CyberTrust is developed and operated by Verify Before You Trust Limited.</span><span>Stop. Verify. Stay Safe.</span><span>Questions? <a href="mailto:info@verifybeforeyoutrust.com">info@verifybeforeyoutrust.com</a></span><span>© {new Date().getFullYear()} Verify Before You Trust Limited</span></footer>
    </main>
  );
}
