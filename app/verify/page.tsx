"use client";

import { useState } from "react";
import { Hero, Card, Explain } from "@/components/ui";
import SecurityAreaCards from "@/components/SecurityAreaCards";

const items = [
  {
    title: "Suspicious link",
    description:
      "A website address, URL, QR code or link you are unsure about before opening, signing in, downloading or making a payment.",
    href: "/link-checker",
  },
  {
    title: "Phone or SMS",
    description:
      "A suspicious phone call, SMS or message involving urgency, identity, money, account access or an unusual request.",
    href: "/analyzer",
  },
  {
    title: "WhatsApp message",
    description:
      "Received a WhatsApp message or request you are unsure about? Take the message to the message analyzer before you respond.",
    href: "/analyzer",
  },
  {
    title: "Email",
    description:
      "Paste a suspicious email or email request into the message analyzer before clicking, replying, paying or sharing information.",
    href: "/analyzer",
  },
  {
    title: "Payment request",
    description:
      "Received a payment request as a message? Paste it into the message analyzer before approving, sending money or responding.",
    href: "/analyzer",
  },
  {
    title: "Bank or transfer request",
    description:
      "Received a bank-transfer instruction or changed payment detail in a message? Analyze the message before acting.",
    href: "/analyzer",
  },
  {
    title: "Job offer",
    description:
      "Received a recruitment or work-from-home message? Analyze the offer before paying, sharing documents or continuing the conversation.",
    href: "/analyzer",
  },
  {
    title: "Investment opportunity",
    description:
      "Received an investment or money-making message? Analyze the message before sending money or sharing sensitive information.",
    href: "/analyzer",
  },
  {
    title: "Online seller",
    description:
      "Received a seller's message or offer? Analyze the message before paying, sharing information or moving the conversation elsewhere.",
    href: "/analyzer",
  },
  {
    title: "Crypto request",
    description:
      "Received a crypto-related message, wallet request or transaction instruction? Analyze the message before sending or signing anything.",
    href: "/analyzer",
  },
  {
    title: "Social-media message",
    description:
      "Received a suspicious social-media message or request? Analyze it before responding, paying or sharing account information.",
    href: "/analyzer",
  },
];

const securityAreas = [
  {
    name: "Account Security",
    slug: "account-security",
    description:
      "Protect accounts, credentials, authentication methods, and recovery access.",
    guides: [
      {
        title: "Account Security Verification",
        description:
          "Review high-impact accounts, authentication, recovery methods, devices, sessions and security activity before trusting your account protection.",
        href: "/secure-accounts",
      },
    ],
  },
  {
    name: "Device & Mobile Security",
    slug: "device-mobile-security",
    description:
      "Protect phones, computers, apps, downloads, updates, and mobile access.",
    guides: [
      {
        title: "Device Security Verification",
        description:
          "Verify device locks, applications, permissions, accounts and active sessions to reduce exposure if your phone or computer is lost or accessed.",
        href: "/verify/device-security",
      },
      {
        title: "App & Software Verification",
        description:
          "Verify software sources, publishers, permissions and remote-access requests before installing or approving access.",
        href: "/verify/app-download-safety",
      },
    ],
  },
  {
    name: "Scam, Phishing & Social Engineering",
    slug: "scam-phishing-social-engineering",
    description:
      "Recognize manipulation, impersonation, phishing, and scam tactics.",
    guides: [
      {
        title: "WhatsApp Verification",
        description:
          "Verify WhatsApp identities, unusual requests, urgency, links and other suspicious conversations before acting.",
        href: "/verify/whatsapp",
      },
      {
        title: "Email Verification",
        description:
          "Verify email sender identity, unusual requests, links, attachments, urgency and other suspicious email signals.",
        href: "/verify/email",
      },
      {
        title: "Job Offer Verification",
        description:
          "Verify recruiters, organisations, payment requests, sensitive-information requests and unusual recruitment instructions.",
        href: "/verify/job-offer",
      },
      {
        title: "Investment Verification",
        description:
          "Verify the person or organisation behind an investment opportunity, its claims, platform and payment instructions.",
        href: "/verify/investment",
      },
      {
        title: "Online Seller Verification",
        description:
          "Verify sellers, listings, identities, prices, payment arrangements and delivery claims before paying.",
        href: "/verify/online-seller",
      },
      {
        title: "Social-Media Account Verification",
        description:
          "Verify account identity, impersonation risks, unusual requests and account information before trusting the profile.",
        href: "/verify/social-media",
      },
    ],
  },
  {
    name: "Financial & Payment Security",
    slug: "financial-payment-security",
    description:
      "Protect money, transfers, payments, banking activity, and payment evidence.",
    guides: [
      {
        title: "Payment Verification",
        description:
          "Verify beneficiaries, amounts, changed bank details, independent confirmation and payment evidence before acting.",
        href: "/verify/payment",
      },
      {
        title: "Bank Transfer Verification",
        description:
          "Verify the beneficiary, changed bank details, amount and payment instruction before approving a transfer.",
        href: "/verify/bank-transfer",
      },
      {
        title: "Payment Received Verification",
        description:
          "Verify the actual account transaction, status and amount before releasing goods, services or access based on a payment claim.",
        href: "/verify/payment-received",
      },
    ],
  },
  {
    name: "Privacy & Personal Data",
    slug: "privacy-personal-data",
    description:
      "Protect personal information, sensitive data, permissions, and privacy choices.",
    guides: [
      {
        title: "Personal Information Verification",
        description:
          "Verify why personal information is requested, who is requesting it, whether it is necessary and whether the channel is appropriate before sharing.",
        href: "/verify/personal-information",
      },
      {
        title: "Identity Information Verification",
        description:
          "Check identity-document requests for purpose, scope, recipient, channel and unnecessary exposure before sharing.",
        href: "/verify/identity-information",
      },
      {
        title: "Digital Exposure Verification",
        description:
          "Audit what personal information is publicly visible across social accounts, documents, images, listings, groups and search results.",
        href: "/verify/data-exposure",
      },
    ],
  },
  {
    name: "Network & Internet Security",
    slug: "network-internet-security",
    description:
      "Use networks, websites, Wi-Fi, and online connections safely.",
    guides: [],
  },
  {
    name: "Crypto & Digital Asset Security",
    slug: "crypto-digital-asset-security",
    description:
      "Protect wallets, recovery secrets, transactions, networks, and digital assets.",
    guides: [
      {
        title: "Protect Your Recovery Phrase",
        description:
          "Verify requests, support messages, websites and troubleshooting instructions involving wallet recovery phrases and other recovery secrets.",
        href: "/verify/crypto-recovery-phrase",
      },
      {
        title: "Verify a Crypto Transaction",
        description:
          "Check the asset, recipient, wallet address, network, amount, fees, approvals and final confirmation before signing or sending.",
        href: "/verify/crypto-transaction-verification",
      },
    ],
  },
  {
    name: "Identity Protection",
    slug: "identity-protection",
    description:
      "Protect identity information, documents, and identity-verification processes.",
    guides: [
      {
        title: "Verify a Person Separately",
        description:
          "Verify familiar identities independently when an unusual request could cause financial, account or other serious harm.",
        href: "/verify/person-separately",
      },
      {
        title: "Identity Information Verification",
        description:
          "Verify identity-document requests for purpose, scope, recipient, channel and unnecessary exposure before sharing.",
        href: "/verify/identity-information",
      },
    ],
  },
  {
    name: "Incident Response & Recovery",
    slug: "incident-response-recovery",
    description:
      "Respond to compromise, fraud, device loss, data exposure, and recovery needs.",
    guides: [
      {
        title: "First Response When Something Goes Wrong",
        description:
          "Respond safely when an account, device, payment, credential or other security situation may already have been compromised.",
        href: "/verify/incident-first-response",
      },
      {
        title: "Preserve Evidence and Report",
        description:
          "Record what happened, preserve useful evidence, protect sensitive information and report an incident appropriately.",
        href: "/verify/evidence-preservation",
      },
    ],
  },
  {
    name: "Business & Organization Security",
    slug: "business-organization-security",
    description:
      "Protect organizational accounts, access, devices, payments, data, and recovery.",
    guides: [
      {
        title: "Business Account Security",
        description:
          "Review business accounts, administrator access, MFA, recovery methods, sessions, connected applications, permissions and offboarding.",
        href: "/verify/business-account-security",
      },
      {
        title: "Business Payment Changes",
        description:
          "Verify changed supplier details, urgent payment requests, invoices, beneficiaries, wallet addresses, QR codes and other consequential business payment instructions.",
        href: "/verify/payment-fraud",
      },
    ],
  },
];

export default function Verify() {
  const [selectedSecurityArea, setSelectedSecurityArea] = useState("All areas");
  const totalGuides = securityAreas.reduce((total, area) => total + area.guides.length, 0);

  const handleSecurityAreaSelect = (name: string) => {
    setSelectedSecurityArea(name);
    const targetId =
      name === "All areas" ? "guided-verification-areas" : `security-area-${securityAreas.find((area) => area.name === name)?.slug ?? ""}`;
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="verify-page">
      <Hero
        eyebrow="VERIFY"
        title="Before you click. Before you pay. Before you trust."
      >
        Something suspicious happened and you are not sure what to do? Start
        here. You do not need to know the cybersecurity term for what you are
        seeing. Tell us what happened and we will help you find the safest
        next step.
      </Hero>

      <section className="section narrow verify-intro">
        <div className="verify-intro-card">
          <strong>Start with the situation. You do not need to know the cybersecurity jargon first.</strong>

          <p>
            Suspicious messages, fake websites, payment requests, account
            alerts and impersonation attempts do not always look dangerous.
            They may use familiar names, convincing logos, urgent language or
            professional-looking documents.
          </p>

          <p>
            Use Quick Verification when you have something specific in front
            of you that you want to analyze. Use Guided Verification when you
            want a structured method for verifying the wider situation.
          </p>

          <Explain term="What should I never share?">
            Never submit passwords, one-time passwords, recovery phrases,
            private keys, PINs, full bank-card details or other secrets that
            could give someone access to your accounts or money.
          </Explain>
        </div>
      </section>

      <section className="section verify-quick-section">
        <div className="section-heading">
          <small>QUICK VERIFICATION</small>

          <h2>Have something suspicious right now?</h2>

          <p>
            Choose what you received. Except for suspicious links, these
            options take you to the central message analyzer, where you can
            bring the suspicious message or request for analysis.
          </p>
        </div>

        <div className="grid verify-quick-grid">
          {items.map((item) => (
            <Card className="verify-quick-card" title={item.title} href={item.href} key={item.title}>
              {item.description}
            </Card>
          ))}
        </div>
      </section>

      <section className="section verify-guided-section" id="guided-verification-areas">
        <div className="section-heading">
          <small>GUIDED VERIFICATION</small>

          <h2>Verify a situation step by step</h2>

          <p>
            Browse the guided verification library using the same ten security
            areas used throughout the Knowledge Center. Each guide provides a
            structured method for applying verification to a real situation.
          </p>
        </div>

        <SecurityAreaCards
          items={securityAreas.map((area) => ({
            name: area.name,
            count: area.guides.length,
          }))}
          allCount={totalGuides}
          selected={selectedSecurityArea}
          onSelect={handleSecurityAreaSelect}
          className="knowledge-security-area-cards"
        />

        <small>
          {selectedSecurityArea === "All areas"
            ? `${totalGuides} guided verification guide${totalGuides === 1 ? "" : "s"} across the security areas.`
            : `${securityAreas.find((area) => area.name === selectedSecurityArea)?.guides.length ?? 0} guided verification guide${(securityAreas.find((area) => area.name === selectedSecurityArea)?.guides.length ?? 0) === 1 ? "" : "s"} in ${selectedSecurityArea}.`}
        </small>
      </section>

      {securityAreas.map((area) => (
        <section
          className="section"
          id={`security-area-${area.slug}`}
          key={area.slug}
        >
          <div className="section-heading">
            <small>SECURITY AREA</small>
            <h2>{area.name}</h2>
            <p>{area.description}</p>
          </div>

          {area.guides.length > 0 ? (
            <div className="grid">
              {area.guides.map((guide) => (
                <Card title={guide.title} href={guide.href} key={guide.title}>
                  {guide.description}
                </Card>
              ))}
            </div>
          ) : (
            <div className="result">
              <strong>No dedicated guided verification guide yet.</strong>
              <p>
                This security area is part of the platform's verification
                framework. Dedicated guided verification resources will appear
                here as this area is expanded.
              </p>
            </div>
          )}
        </section>
      ))}

      <section className="section narrow verify-journey-section">
        <div className="verify-journey-card">
          <strong>How Verify fits into the learning system.</strong>

          <p>
            The Verify library is open to everyone. A learner may arrive here
            from a lesson, while someone facing a real situation can come
            directly to the appropriate guide.
          </p>

          <p>
            The wider learning path connects the same ideas:
            <strong> Knowledge → Learn → Practice → Verify → Assess → Improve</strong>.
            The verification guides provide a practical bridge between
            understanding a security topic and applying it to a real decision.
          </p>

          <Explain term="Why are some areas empty?">
            The ten security areas are the shared taxonomy for the platform,
            matching the Knowledge Center. Not every area needs a dedicated
            guided verification page at the same time. The structure lets new
            guides be added to the correct area without changing the navigation
            model.
          </Explain>

          <Explain term="Can I use a guide without taking the lesson?">
            Yes. The guided verification pages are public resources. Learning
            modules link to the same guides so learners can apply what they
            have studied, but anyone can use a guide directly when they need
            it.
          </Explain>
        </div>
      </section>

      <section className="section narrow verify-results-section">
        <div className="verify-results-card">
          <strong>What a verification result should help you understand.</strong>

          <p>
            VERIFY BEFORE YOU TRUST is designed to help you move from
            uncertainty to a safer decision.
          </p>

          <Explain term="Why we think this">
            The result should explain the signals, behaviours or evidence that
            contributed to the assessment instead of simply giving you a
            warning without context.
          </Explain>

          <Explain term="Evidence and confidence">
            Where appropriate, the platform should distinguish between what it
            could verify, what it could not verify and how confident the
            assessment is. Automated guidance should never pretend to know
            something it cannot establish.
          </Explain>

          <Explain term="What you should do next">
            The most important part of a security warning is the action that
            follows it. Guidance should help you avoid unnecessary loss,
            protect your accounts or information, preserve useful evidence and
            choose an appropriate next step.
          </Explain>
        </div>
      </section>

      <section className="section narrow verify-final-section">
        <div className="verify-final-card">
          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            A familiar name, professional-looking message, convincing
            screenshot, urgent request or attractive offer is not proof that
            something is legitimate. When money, credentials, identity,
            sensitive information or an irreversible action is involved, slow
            down and verify before acting.
          </p>
        </div>
      </section>
    </main>
  );
}
