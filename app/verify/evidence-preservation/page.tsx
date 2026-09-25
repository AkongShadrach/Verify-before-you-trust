import Link from "next/link";
import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Stop the risky activity first",
    description: "Do not continue interacting with the suspected attacker just to collect more evidence.",
    guidance:
      "Stop entering credentials, sending money, approving transactions, opening suspicious files or following recovery instructions. If an active threat requires immediate containment, secure the situation first and preserve whatever information can safely be retained.",
  },
  {
    title: "Record what actually happened",
    description: "Build your record from observations rather than assumptions.",
    guidance:
      "Write down what you clicked, entered, sent, approved, downloaded or noticed. Separate what you directly observed from what someone told you and what you merely suspect.",
  },
  {
    title: "Preserve the original context",
    description: "A screenshot alone may not contain enough information to understand the incident.",
    guidance:
      "Where safe, retain the original conversation, email thread, notification or account record. Note the sender, timing, exact request, URL, attachment and surrounding messages rather than relying only on a cropped screenshot.",
  },
  {
    title: "Build a timeline",
    description: "A simple sequence of events can make a confusing incident easier to understand.",
    guidance:
      "Record approximate dates and times for messages, clicks, credential entry, transactions, alerts and reports. Do not invent precision you do not have. A clear approximate timeline is better than false exactness.",
  },
  {
    title: "Preserve transaction and account records",
    description: "Financial and account incidents often depend on identifiers that may be needed later.",
    guidance:
      "Keep transaction references, receipts, account notifications, login alerts, device information and relevant security events. For crypto incidents, preserve wallet addresses, destination addresses, asset, amount, network and transaction hashes. Never include a recovery phrase or private key.",
  },
  {
    title: "Protect sensitive information while preserving evidence",
    description: "Evidence can itself contain credentials and personal information.",
    guidance:
      "Never publicly share passwords, OTPs, PINs, recovery codes, recovery phrases, private keys or full payment-card information. Use the legitimate submission process of the relevant organisation when sensitive evidence is genuinely required.",
  },
  {
    title: "Verify important claims independently",
    description: "A screenshot, receipt or message can be misleading or fabricated.",
    guidance:
      "Check important claims against the official account, application, transaction record or independently verified service. A screenshot of payment is not the same as verified payment. A message claiming to be support is not proof of identity.",
  },
  {
    title: "Preserve, report and escalate appropriately",
    description: "Evidence is useful when it reaches the right organisation through a trusted route.",
    guidance:
      "Report through the affected bank, platform, payment provider, mobile operator, employer, cryptocurrency service or appropriate authority using an independently verified channel. Escalate when significant money, crypto, sensitive data, multiple accounts or a potentially compromised device is involved.",
  },
];

const examples = [
  {
    title: "Example 1: A suspicious WhatsApp message",
    text:
      "Instead of deleting it immediately, preserve the original conversation where safe, record the sender, time, wording and link, and avoid interacting further. Do not forward the message to random people for investigation.",
  },
  {
    title: "Example 2: A fake payment screenshot",
    text:
      "Keep the screenshot and surrounding conversation if appropriate, but verify the payment in your own account. A screenshot is evidence of what someone displayed, not proof that money actually arrived.",
  },
  {
    title: "Example 3: An unexpected bank transfer",
    text:
      "Record the transaction reference, amount, date, time and relevant notifications. Then contact the bank through its official channel. Do not use a suspicious caller's explanation as your source of truth.",
  },
  {
    title: "Example 4: A crypto transaction you did not authorise",
    text:
      "Preserve the wallet address, destination address, asset, amount, network and transaction hash. Do not send another transaction to 'reverse' it and never provide your recovery phrase or private key.",
  },
  {
    title: "Example 5: You entered a password on a suspicious website",
    text:
      "Record the URL, approximate time and what happened. Do not revisit the site to collect more evidence. Secure the affected account through its official service and preserve the relevant security alerts.",
  },
  {
    title: "Example 6: A suspicious APK was installed",
    text:
      "Do not repeatedly open the application to investigate it. Preserve useful information about the app, permissions and installation, stop sensitive activity if appropriate, and seek legitimate technical assistance if the device may be compromised.",
  },
  {
    title: "Example 7: A suspicious email attachment",
    text:
      "Keep the original email and relevant metadata where practical, but do not repeatedly open the attachment or upload it to random analysis websites. Use an appropriate security or professional process if analysis is required.",
  },
  {
    title: "Example 8: An account-security alert",
    text:
      "Record the date, time, device information and action described by the alert. Do not automatically click the alert's link. Open the official service independently and verify the security event there.",
  },
  {
    title: "Example 9: Someone claims to be an investigator",
    text:
      "The person says they need your screenshots and OTP to investigate. Preserve the evidence yourself and verify the organisation independently. Never surrender authentication secrets merely because someone claims to be investigating.",
  },
  {
    title: "Example 10: You are tempted to factory-reset your phone",
    text:
      "If there is no immediate active threat requiring a wipe, pause before resetting. Consider what evidence may be lost and obtain appropriate guidance. If immediate containment is necessary, prioritise safety and document what you can first.",
  },
  {
    title: "Example 11: You sent money to a scammer",
    text:
      "Preserve transaction references, receipts, messages, numbers and timestamps. Do not pay another person who promises recovery. Contact the financial institution through its official fraud or dispute channel.",
  },
  {
    title: "Example 12: You only clicked a suspicious link",
    text:
      "Record the link and context if safe, then determine what happened after the click. Do not claim that the device was definitely compromised unless the evidence supports that conclusion.",
  },
];

const finalQuestions = [
  "WHAT happened, based on what I actually observed?",
  "WHEN did each important event happen?",
  "WHO or WHAT was involved?",
  "WHAT evidence can I preserve without creating another risk?",
  "HAVE I preserved the original context?",
  "HAVE I protected passwords, OTPs, PINs and recovery secrets?",
  "CAN I verify the important facts through an independent official source?",
  "WHO is the correct organisation to report this to?",
];

export default function EvidencePreservationVerification() {
  return (
    <main>
      <Hero
        eyebrow="EVIDENCE PRESERVATION VERIFICATION"
        title="Verify what happened before you delete, wipe or change the record."
      >
        Good incident records help you understand what happened, communicate
        accurately with a bank or service provider and support legitimate
        investigation. This guide helps you preserve useful information without
        exposing secrets, repeatedly interacting with an attacker or destroying
        important context.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Preserve evidence without preserving the threat.</strong>
          <p>
            The goal is not to collect everything. The goal is to keep the
            information that can establish what happened while stopping the
            activity that may cause further harm.
          </p>
          <p>
            <strong>STOP → PRESERVE → SECURE → REPORT → VERIFY → RECOVER → ESCALATE</strong>
          </p>

          <Explain term="Should I delete a suspicious message immediately?">
            Not always. If it is safe, preserve the original message and its
            context before deleting or reporting it. But do not continue
            interacting with the sender simply to collect evidence. Immediate
            containment takes priority when the interaction itself creates
            ongoing risk.
          </Explain>

          <Explain term="Is a screenshot enough?">
            A screenshot can be useful, but it may be incomplete or altered.
            Where practical, preserve the original conversation, email,
            notification or account record as well. Important claims should be
            independently verified through the appropriate official system.
          </Explain>

          <Explain term="Can I send evidence to someone online for help?">
            Only use a legitimate, independently verified process. Do not send
            passwords, OTPs, PINs, recovery codes, recovery phrases or private
            keys. An unsolicited person offering investigation or recovery is
            not trustworthy simply because they know details about your incident.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>STRUCTURED VERIFICATION</small>
          <h2>Work through the evidence-preservation checks.</h2>
          <p>
            Use these checks before deleting messages, wiping devices,
            disputing transactions or reporting a significant incident.
          </p>
        </div>
        <div className="grid">
          {checks.map((check, index) => (
            <article className="card" key={check.title}>
              <small>STEP {String(index + 1).padStart(2, "0")}</small>
              <h3>{check.title}</h3>
              <p>{check.description}</p>
              <Explain term="How do I verify it?">{check.guidance}</Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>
          <h2>Recognize what should be preserved in context.</h2>
          <p>
            The safest evidence process protects both the record and the
            person handling it.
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
          <strong>Use the eight-question Evidence Test.</strong>
          {finalQuestions.map((question, index) => (
            <p key={question}>
              <strong>{index + 1}.</strong> {question}
            </p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHAT A GOOD INCIDENT RECORD CONTAINS</small>
          <h2>Keep facts, context and actions together.</h2>
        </div>
        <div className="grid">
          {[
            "Incident description",
            "Date and approximate time",
            "Account or device involved",
            "What was observed",
            "What information was exposed",
            "Messages, alerts or screenshots preserved",
            "Transaction references or hashes",
            "Actions already taken",
            "Organisation contacted",
            "Current status and next step",
          ].map((item, index) => (
            <article className="card" key={item}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <h3>{item}</h3>
              <p>
                Record only what is relevant, accurate and safe to retain.
                Separate direct observations from assumptions.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Remember the rule.</strong>
          <p>
            Preserve useful information. Protect sensitive information. Verify
            important facts. Report through legitimate channels.
          </p>
          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <small>CONTINUE YOUR LEARNING PATH</small>
          <h2>Put this guidance into practice.</h2>
          <p>
            Return to <strong>Preserve Evidence and Report</strong> to practise
            evidence-preservation decisions, complete the assessment and
            continue through the security-improvement loop.
          </p>
          <Link
            className="button primary"
            href="/learn/preserve-evidence-and-report"
          >
            Return to Preserve Evidence and Report →
          </Link>
        </div>
      </section>
    </main>
  );
}
