import Image from "next/image";
import Link from "next/link";
import "../legal.css";

const sections = [
  {
    title: "1. About these Terms",
    paragraphs: [
      "These Terms of Service govern your access to and use of CybaKong, including its website experience, learning materials, security guidance, assessments, simulations and other features made available through the application (the “Services”).",
      "CybaKong is operated by Verify Before You Trust Limited (“we”, “us” or “our”), a company registered in Nigeria.",
      "By accessing or using the Services, you agree to these Terms. If you do not agree, do not use CybaKong."
    ]
  },
  {
    title: "2. Eligibility and account access",
    paragraphs: [
      "You must be at least 18 years old to create or use a CybaKong account. By using the Services, you confirm that you meet this minimum age requirement and that you are legally able to accept these Terms.",
      "CybaKong accounts use the registration and sign-in options presented on the platform, including email-and-password authentication. Authentication services are provided through our configured service infrastructure, and availability may be affected by maintenance or events outside our control.",
      "You are responsible for protecting access to your CybaKong account and device. We will never ask you to provide your password, recovery code, private key, PIN or one-time password (OTP). Do not send these secrets to us or enter them into a CybaKong form."
    ]
  },
  {
    title: "3. Educational purpose and no guarantee",
    paragraphs: [
      "CybaKong provides cybersecurity education, awareness information, practical exercises and general security guidance. The Services are educational and informational; they are not a substitute for professional cybersecurity incident response, legal advice, financial advice, investment advice or law-enforcement assistance.",
      "Threat information, examples, automated checks, assessments and other content may be incomplete, delayed or inaccurate. A result or status shown by CybaKong is not a guarantee that a person, message, website, application, wallet, transaction, smart contract or digital asset is safe or unsafe.",
      "We do not guarantee that using CybaKong will prevent fraud, stop every attack, identify every malicious activity, recover lost cryptocurrency or protect you from all security incidents. You remain responsible for independently verifying important decisions and seeking qualified assistance when necessary."
    ]
  },
  {
    title: "4. Simulations, laboratories and responsible use",
    paragraphs: [
      "Simulations, scenarios, laboratories and challenges are intended for controlled learning and authorized practice. Unless a feature expressly states otherwise, you must not use them to access, probe, disrupt, exploit or interfere with real systems, accounts, networks, devices or data without the owner’s clear authorization.",
      "You must not use CybaKong to commit fraud, impersonate another person, distribute malware, phish users, harass or threaten others, evade security controls, infringe intellectual property, or facilitate unlawful activity.",
      "You must not upload or submit passwords, authentication codes, wallet recovery phrases, private keys, payment credentials or another person’s confidential information. You must have the rights and permissions necessary for any material you submit."
    ]
  },
  {
    title: "5. Third-party services",
    paragraphs: [
      "CybaKong may rely on third-party products and infrastructure to provide hosting, authentication, database, email delivery, payment processing and other platform functions. Those services are operated independently and are governed by their own terms and privacy notices. We are not responsible for third-party services, their availability, security, decisions, outages or changes.",
      "A reference to a third-party product or service does not imply sponsorship, partnership, certification or endorsement unless we expressly state otherwise in a written agreement."
    ]
  },
  {
    title: "6. Subscriptions and payments",
    paragraphs: [
      "CybaKong may offer optional paid subscriptions or premium features. The available plan, price, billing period and applicable conditions will be presented before you authorize a payment.",
      "Payments are processed through the payment provider presented at checkout and are subject to that provider’s terms and requirements. We may process transaction references, payment status and subscription details to administer your subscription.",
      "Never disclose your password, one-time password, payment PIN or other authentication secret to us or to anyone claiming to provide payment support. Subscription renewal, extension, auto-renewal settings, refunds and other remedies are governed by the conditions presented at purchase and applicable law."
    ]
  },
  {
    title: "7. Learning records, points and achievements",
    paragraphs: [
      "CybaKong may record learning progress, assessment results, activity, points, levels, badges or other achievements to operate the Services and show your progress.",
      "Unless a specific written offer expressly says otherwise, points, XP, levels, badges, rankings and achievements are virtual engagement indicators only. They have no cash value and are not cryptocurrency, money, property, an investment, or a promise of financial reward. We may correct scoring or display errors and adjust learning systems where reasonably necessary."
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
      "Unless otherwise stated, CybaKong’s software, design, branding, original text, learning materials, graphics and other content are owned by or licensed to Verify Before You Trust Limited and are protected by applicable intellectual property laws.",
      "You may access and use the Services for personal learning and other expressly authorized purposes. You must not copy, sell, commercially exploit, modify, redistribute or publicly republish protected materials except with our permission or where the law allows."
    ]
  },
  {
    title: "10. Privacy and personal information",
    paragraphs: [
      "Our CybaKong Privacy Policy explains how we collect, use, store and disclose personal information in connection with the Services. It forms part of the information governing your use of CybaKong and should be read alongside these Terms.",
      "The Privacy Policy is available at /privacy. Questions about privacy or these Terms may be sent to info@verifybeforeyoutrust.com. Do not include passwords, OTPs, recovery codes or private keys in support messages."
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
      "CybaKong is operated by Verify Before You Trust Limited. For questions about these Terms, contact info@verifybeforeyoutrust.com.",
      "For your security, never send authentication secrets, wallet passphrases, private keys or OTPs in a message to us."
    ]
  }
];

export const metadata = {
  title: "CybaKong Terms of Service",
  description: "Terms governing access to and use of CybaKong.",
};

export default function CyberTrustTermsPage() {
  return (
    <main className="ct-legal-shell">
      <header className="ct-legal-header">
        <Link href="/cybakong/dashboard" className="ct-legal-brand"><span className="ct-legal-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={40} height={40} priority /></span><span className="ct-legal-wordmark">Cyba<span>Kong</span></span></Link>
      </header>
      <section className="ct-legal-hero">
        <span className="ct-legal-eyebrow">CYBAKONG · LEGAL</span>
        <h1>Terms of <span>Service.</span></h1>
        <p>The rules for using CybaKong responsibly and understanding what the service does, and does not promise.</p>
        <div className="ct-legal-meta"><span>Effective date: 9 November 2026</span><span>Minimum age: 18+</span></div>
      </section>
       <section className="ct-legal-content">
        <div className="ct-legal-intro"><strong>Developed and operated by Verify Before You Trust Limited</strong><p>CybaKong is developed and operated by Verify Before You Trust Limited.<br />Registered in Nigeria · RC No. 9925172</p></div>
        {sections.map((section) => <article className="ct-legal-section" key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>)}
      </section>
      <footer className="ct-legal-footer"><span>CybaKong is developed and operated by Verify Before You Trust Limited.</span><span>Stop. Verify. Stay Safe.</span><span>Questions? <a href="mailto:info@verifybeforeyoutrust.com">info@verifybeforeyoutrust.com</a></span><span>© {new Date().getFullYear()} Verify Before You Trust Limited</span></footer>
    </main>
  );
}
