"use client";

import { useMemo, useState } from "react";
import { Hero, Card, Explain } from "@/components/ui";
import SiteSearch from "@/components/SiteSearch";


const MASTER_SECURITY_AREAS = [
  "Account Security",
  "Device & Mobile Security",
  "Scam, Phishing & Social Engineering",
  "Financial & Payment Security",
  "Privacy & Personal Data",
  "Network & Internet Security",
  "Crypto & Digital Asset Security",
  "Identity Protection",
  "Incident Response & Recovery",
  "Business & Organization Security",
] as const;

const topics = [
  {
    title: "Phishing & malicious links",
    area: "Scam, Phishing & Social Engineering",
    description:
      "Understand how attackers use messages, fake websites, urgency, impersonation and malicious links to manipulate people into revealing information or taking unsafe actions.",
    href: "/knowledge",
    action: "Learn how to verify suspicious messages and links.",
    explanation: (
      <>
        <p>
          Phishing is a form of deception in which someone tries to make you
          believe that a message, website, email, account notification or
          request is legitimate when it is not. The objective may be to steal
          passwords, one-time codes, payment information, identity information
          or access to an account.
        </p>

        <p>
          A phishing attempt does not always look obviously fake. Attackers may
          copy logos, names, language, colours and layouts from banks,
          technology companies, delivery services, employers or people you
          know. Some attacks are deliberately designed to create urgency so
          that you act before checking what you are being asked to do.
        </p>

        <p>
          The important habit is therefore not simply learning to spot a
          "strange-looking" message. Learn to verify the sender, destination,
          request and consequences independently before clicking a link,
          providing information or approving an action.
        </p>

        <p>
          <strong>Key habit:</strong> Never allow urgency, familiarity or a
          convincing appearance to replace independent verification.
        </p>
      </>
    ),
  },

  {
    title: "Payments & POS",
    area: "Financial & Payment Security",
    description:
      "Understand how payment fraud happens, why screenshots and verbal confirmations are not proof, and how to verify the final amount, beneficiary and actual transaction.",
    href: "/simulations",
    action: "Practice realistic payment and POS scenarios.",
    explanation: (
      <>
        <p>
          Payment security is about verifying what actually happened before
          you consider a transaction complete. A message saying that a
          transfer has been made is not the same thing as money actually
          arriving in the correct account.
        </p>

        <p>
          Screenshots, SMS messages, receipts and verbal confirmations can be
          misleading or manipulated. The safest approach is to verify the
          transaction through the official banking or payment system that
          actually processed it.
        </p>

        <p>
          With POS transactions, pay particular attention to the amount shown
          on the device before authorizing the transaction. Do not approve a
          transaction merely because someone tells you what amount they
          entered. Confirm the final amount yourself.
        </p>

        <p>
          You should also verify who is receiving the money, what the
          transaction is for and whether the transaction can be reversed if
          something goes wrong.
        </p>

        <p>
          <strong>Key habit:</strong> Verify the actual transaction, not merely
          the evidence someone presents to you.
        </p>
      </>
    ),
  },

  {
    title: "Accounts & identity",
    area: "Account Security",
    description:
      "Understand passwords, MFA, recovery methods, active sessions, authentication secrets and the steps involved when an account may have been compromised.",
    href: "/assessment",
    action: "Check the strength of your everyday account security.",
    explanation: (
      <>
        <p>
          Your online accounts often contain much more than a username and
          password. Email accounts, financial accounts and social platforms may
          contain personal information, recovery options, conversations,
          payment information and connections to other services.
        </p>

        <p>
          This means account security has several layers. A strong password
          is important, but it should be supported by appropriate multi-factor
          authentication, secure recovery methods, protected devices and
          regular review of active sessions.
        </p>

        <p>
          Recovery methods deserve particular attention because they can become
          an alternative route into an account. If an attacker controls a
          recovery email address, phone number or other recovery mechanism,
          changing the main password alone may not completely solve the
          problem.
        </p>

        <p>
          <strong>Key habit:</strong> Protect the account, the recovery
          mechanism and the devices used to access it—not just the password.
        </p>
      </>
    ),
  },

  {
    title: "WhatsApp & social engineering",
    area: "Scam, Phishing & Social Engineering",
    description:
      "Learn how impersonation, urgency, emotional pressure and trusted relationships can be used to manipulate people into sending money or revealing sensitive information.",
    href: "/simulations",
    action: "Practice recognizing impersonation and urgent requests.",
    explanation: (
      <>
        <p>
          Social engineering attacks target human decision-making rather than
          relying only on technical weaknesses. An attacker may pretend to be
          a relative, friend, colleague, customer, bank representative or
          another trusted person.
        </p>

        <p>
          A common pattern is urgency: "I need this immediately", "my phone is
          broken", "send this code", or "please transfer the money now." The
          pressure is intended to stop you from performing the verification
          that you would normally perform.
        </p>

        <p>
          A familiar profile picture, name or telephone number should not be
          treated as proof of identity. Accounts can be compromised,
          impersonated or manipulated.
        </p>

        <p>
          When a request involves money, authentication codes, passwords,
          account access or other sensitive information, verify the person's
          identity through a separate trusted channel.
        </p>

        <p>
          <strong>Key habit:</strong> Verify the person independently before
          trusting the request.
        </p>
      </>
    ),
  },

  {
    title: "Crypto security",
    area: "Crypto & Digital Asset Security",
    description:
      "Understand recovery phrases, wallet access, transaction addresses, networks, token visibility and the consequences of irreversible blockchain transactions.",
    href: "/crypto",
    action: "Work through common wallet and Web3 security problems.",
    explanation: (
      <>
        <p>
          Cryptocurrency security is different from ordinary account security
          because control of the wallet may depend on cryptographic keys or a
          recovery phrase. Whoever obtains the necessary secret may be able to
          control the associated assets.
        </p>

        <p>
          A recovery phrase should therefore be treated as a master secret.
          It should never be entered into a website, sent through a chat or
          given to someone claiming to be customer support.
        </p>

        <p>
          Transactions also require careful verification. Before sending an
          asset, check the destination address, asset, amount and network.
          Blockchain transactions can be difficult or impossible to reverse
          once confirmed.
        </p>

        <p>
          Some wallet problems are not necessarily evidence that funds have
          disappeared. Incorrect network configuration, unsupported tokens or
          wallet interface issues can sometimes make assets appear to be
          missing even though the blockchain record still exists.
        </p>

        <p>
          <strong>Key habit:</strong> Verify the secret, address, asset,
          network and transaction independently before committing an
          irreversible action.
        </p>
      </>
    ),
  },

  {
    title: "Business security",
    area: "Business & Organization Security",
    description:
      "Understand practical controls such as roles, least privilege, payment approvals, backups, account management and secure employee offboarding.",
    href: "/business",
    action: "Explore practical security controls for organisations.",
    explanation: (
      <>
        <p>
          Business cybersecurity is not only about buying security software.
          Many incidents occur because organisations have weak processes,
          excessive access privileges, poor payment controls or accounts that
          remain active after people leave.
        </p>

        <p>
          A strong business security system gives people only the access they
          need to perform their responsibilities. Sensitive actions such as
          payments, account changes and access to important systems should have
          appropriate approval and verification processes.
        </p>

        <p>
          Backups are also important because security incidents can involve
          data loss, ransomware, accidental deletion or compromised systems.
          A backup that has never been tested should not automatically be
          assumed to be reliable.
        </p>

        <p>
          Employee onboarding and offboarding are equally important. When
          someone's responsibilities change or their employment ends, their
          access should be reviewed and removed where appropriate.
        </p>

        <p>
          <strong>Key habit:</strong> Build security into the organisation's
          everyday processes rather than treating it as a separate technical
          activity.
        </p>
      </>
    ),
  },

  {
    title: "Emergency response",
    area: "Incident Response & Recovery",
    description:
      "Know what to do when something has already gone wrong, including scams, compromised accounts, exposed credentials, lost devices and suspicious transactions.",
    href: "/emergency",
    action: "Get first-response guidance for common incidents.",
    explanation: (
      <>
        <p>
          When an incident has already happened, the objective is not to solve
          everything immediately. The first objective is to prevent the
          situation from becoming worse.
        </p>

        <p>
          Stop the suspicious activity, preserve useful evidence and secure
          the affected account, device, payment method or service through its
          legitimate recovery and security controls.
        </p>

        <p>
          Be especially careful of secondary scams. Someone may contact you
          after the original incident and claim that they can recover your
          money, unlock your account or investigate the attacker. Never assume
          that someone is legitimate simply because they know details about the
          original incident.
        </p>

        <p>
          <strong>Key habit:</strong> STOP → PRESERVE → SECURE → REPORT →
          VERIFY → RECOVER → ESCALATE.
        </p>
      </>
    ),
  },

  {
    title: "Evidence & lawful reporting",
    area: "Incident Response & Recovery",
    description:
      "Learn how to preserve useful evidence and report incidents responsibly without hacking, threatening, doxxing or attempting unlawful tracking.",
    href: "/emergency",
    action: "Learn how to preserve information and respond responsibly.",
    explanation: (
      <>
        <p>
          When something goes wrong, useful evidence can help banks, service
          providers, platforms, investigators or other appropriate authorities
          understand what happened.
        </p>

        <p>
          Depending on the situation, useful information may include
          transaction references, receipts, messages, email information,
          usernames, telephone numbers, website addresses, timestamps and
          screenshots.
        </p>

        <p>
          Preserve information before deleting conversations, resetting a
          device or making changes that could remove useful evidence. At the
          same time, avoid taking matters into your own hands by hacking an
          account, threatening a suspected scammer, publishing someone's
          personal information or attempting unlawful tracking.
        </p>

        <p>
          <strong>Key habit:</strong> Preserve what you know, document what
          happened and use legitimate reporting and investigative channels.
        </p>
      </>
    ),
  },
];

export default function Learn() {
  const [selectedArea, setSelectedArea] = useState("All areas");
  const areaCounts = useMemo(
    () =>
      MASTER_SECURITY_AREAS.reduce<Record<string, number>>((counts, area) => {
        counts[area] = topics.filter((topic) => topic.area === area).length;
        return counts;
      }, {}),
    [],
  );

  const visibleTopics = useMemo(
    () =>
      selectedArea === "All areas"
        ? topics
        : topics.filter((topic) => topic.area === selectedArea),
    [selectedArea],
  );

  return (
    <main>
      <Hero
        eyebrow="LEARN"
        title="Learn the habit behind the tool."
      >
        The learning system turns real-world situations into plain-language
        lessons, practical explanations, checklists and practice.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Learn → Practice → Verify → Assess → Improve → Reassess</strong>

          <p>
            Cybersecurity is not only about knowing definitions. It is about
            understanding what is happening well enough to make a safer
            decision when something unexpected happens.
          </p>

          <p>
            That is why the VERIFY BEFORE YOU TRUST learning system does more
            than give short definitions. Each subject should help you
            understand the meaning of the concept, why it matters, how it
            appears in real life, what mistakes people commonly make and what
            verification habit can reduce the risk.
          </p>

          <p>
            Use these learning topics together with the Knowledge Center,
            practical tools, simulations, assessments and emergency guidance
            throughout the platform.
          </p>
        </div>
      </section>

            <SiteSearch
        label="SEARCH THE LEARNING CENTER"
        placeholder="Search lessons, topics and guidance..."
      />

      <section className="section">
        <div className="section-heading">
          <small>LEARNING CENTER</small>

          <h2>Choose a topic</h2>

          <p>
            Start with the area that is most relevant to the situation you
            want to understand or improve.
          </p>
        </div>

        <div className="learn-area-filter" aria-label="Learning security area filter">
          <button
            type="button"
            className={`learn-area-card learn-area-card-all ${selectedArea === "All areas" ? "selected" : ""}`}
            onClick={() => setSelectedArea("All areas")}
          >
            <span>All areas</span>
            <span className="learn-area-count">{topics.length}</span>
          </button>

          {MASTER_SECURITY_AREAS.map((area) => (
            <button
              type="button"
              key={area}
              className={`learn-area-card ${selectedArea === area ? "selected" : ""}`}
              onClick={() => setSelectedArea(area)}
            >
              <span>{area}</span>
              <span className="learn-area-count">{areaCounts[area]}</span>
            </button>
          ))}
        </div>

        <small>
          {visibleTopics.length} learning topic{visibleTopics.length === 1 ? "" : "s"} in {selectedArea}.
        </small>

        <div className="grid" style={{ marginTop: "1rem" }}>
          {visibleTopics.map((topic) => (
            <Card
              key={topic.title}
              title={topic.title}
              href={topic.href}
            >
              <small style={{ display: "block", marginBottom: "0.65rem", fontWeight: 800 }}>{topic.area}</small>

              {topic.description}

              <Explain term="What will I learn?">
                {topic.explanation}
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Do not stop at recognition.</strong>

          <p>
            Recognizing a suspicious message is useful, but understanding why
            it is suspicious is more powerful. The more you understand the
            underlying principle, the easier it becomes to recognize a new
            variation of the same threat.
          </p>

          <p>
            For example, a scammer may change the name, logo, telephone number,
            website or story. The surface details may change, but the
            underlying manipulation may remain the same: urgency, authority,
            fear, familiarity, reward or pressure designed to make you act
            without verification.
          </p>

          <p>
            Learn the principle rather than memorizing one particular scam.
            That is how cybersecurity knowledge becomes transferable to new
            situations.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Make the lesson practical.</strong>

          <p>
            After learning a concept, use the relevant simulation or security
            tool to practice it. When you encounter a real situation, apply
            the same verification habit before acting.
          </p>

          <p>
            If you encounter a situation that is not covered by the available
            lessons, do not guess when the decision could affect your money,
            identity, account access, device or sensitive information. Use the
            appropriate guidance or consultancy channel.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}