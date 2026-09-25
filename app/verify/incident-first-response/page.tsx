import Link from "next/link";
import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "STOP the activity that may be causing further harm",
    description:
      "Create a pause before the incident turns into a larger loss.",
    guidance:
      "Stop entering information, sending money, approving transactions, installing software or responding to suspicious instructions. Do not let the person who may have caused the problem continue directing your next action.",
  },
  {
    title: "Identify what actually happened",
    description:
      "Do not treat every unusual event as proof that you have been hacked.",
    guidance:
      "Ask what you clicked, entered, sent, approved, downloaded or installed. Separate a suspicious link that you only opened from a password you entered, an OTP you disclosed, a transaction you approved or software you installed. Match your response to the actual exposure.",
  },
  {
    title: "PRESERVE the evidence and original context",
    description:
      "Evidence can help you understand the incident and report it accurately.",
    guidance:
      "Where safe, preserve messages, emails, screenshots, URLs, phone numbers, usernames, transaction references, receipts, wallet addresses, transaction hashes, notifications and dates or times. Keep the original conversation where possible rather than relying only on a cropped screenshot.",
  },
  {
    title: "Protect sensitive information while preserving evidence",
    description:
      "Incident evidence should never become another source of exposure.",
    guidance:
      "Do not publicly post passwords, OTPs, PINs, recovery codes, recovery phrases, private keys, full card details or identity documents. If legitimate support needs evidence, use the organisation's official submission process and provide only what is appropriate.",
  },
  {
    title: "SECURE the affected account, device or financial service",
    description:
      "Once you understand the exposure, use the legitimate security controls available to you.",
    guidance:
      "Use the official application or website to change exposed credentials, review active sessions, remove unfamiliar devices, review recovery methods and secure affected financial channels. If the device itself may be compromised, consider using a trusted device for important account-security actions.",
  },
  {
    title: "REPORT through an independently verified channel",
    description:
      "Reporting is part of containment and recovery.",
    guidance:
      "Contact the relevant bank, payment provider, mobile network, platform, employer or service provider through its official website, application or previously trusted contact route. Do not use phone numbers, links or support accounts supplied by the suspected attacker.",
  },
  {
    title: "VERIFY the information before taking the next action",
    description:
      "During an incident, conflicting stories and fake helpers are common.",
    guidance:
      "Compare what people are telling you with official account activity, transaction records, security notifications, trusted applications and other independently verifiable evidence. Do not choose the most convincing explanation simply because it sounds technical or urgent.",
  },
  {
    title: "RECOVER and ESCALATE when the situation requires it",
    description:
      "Some incidents can be handled through normal account recovery; others need specialist or institutional help.",
    guidance:
      "Follow the affected service's official recovery process. Escalate when significant money, cryptocurrency, multiple accounts, identity information, business systems, sensitive data or a potentially infected device is involved, or when you cannot determine what happened. Never pay an unverified recovery agent.",
  },
];

const examples = [
  {
    title: "Example 1: You entered your bank password on a suspicious page",
    text:
      "Stop using the suspicious page and do not enter the OTP that follows. Open your bank's official app or independently verified website, change the exposed password, review account activity and contact the bank through its official channel if appropriate.",
  },
  {
    title: "Example 2: You gave someone an OTP",
    text:
      "Do not assume it was only a six-digit code. Determine what the OTP was intended to authorise, then access the legitimate service independently and review sessions, devices, password, recovery methods and transactions.",
  },
  {
    title: "Example 3: Your phone is lost",
    text:
      "Do not wait for someone to contact you. Use the manufacturer's official device-location or lock tools where available, contact your mobile provider, secure important accounts, review active sessions and preserve the device's IMEI and other relevant information.",
  },
  {
    title: "Example 4: Your WhatsApp account may have been taken over",
    text:
      "Use the official WhatsApp recovery and security process, review linked devices and remove unfamiliar ones. Warn important contacts if necessary, and never give anyone your WhatsApp verification code.",
  },
  {
    title: "Example 5: Your email may be compromised",
    text:
      "Secure the email account through the official provider, review sessions, devices, recovery methods and MFA, and check forwarding rules and filters. Then identify other accounts that depend on that email for recovery.",
  },
  {
    title: "Example 6: A suspicious APK was installed",
    text:
      "Do not assume uninstalling the application solves everything. Stop sensitive activity if appropriate, preserve useful evidence, review what permissions the app received, secure affected accounts and obtain qualified technical help if the device may be compromised.",
  },
  {
    title: "Example 7: You sent money to a scammer",
    text:
      "Do not send another payment because someone promises to recover the first one. Preserve the transaction reference, recipient information, amount, date, time and messages, then contact the financial institution or payment provider through its official fraud or dispute channel.",
  },
  {
    title: "Example 8: You sent money to the wrong person",
    text:
      "Do not automatically classify the incident as a scam or attempt a risky recovery yourself. Preserve the transaction details and contact the financial institution through its official channel to explain that the transfer was made to the wrong recipient and follow its legitimate recovery process.",
  },
  {
    title: "Example 9: Your crypto wallet shows a zero balance",
    text:
      "Do not immediately give your recovery phrase to someone offering to restore the wallet. Check the correct wallet account, network, address, blockchain record, token visibility, contract address and transaction history through trusted sources before concluding that the assets are gone.",
  },
  {
    title: "Example 10: Someone offers to recover your stolen crypto",
    text:
      "The person may know that you lost crypto, but that does not prove they are legitimate. Preserve the blockchain evidence, verify the organisation independently and never provide your recovery phrase, private key or other authentication secret.",
  },
  {
    title: "Example 11: A transaction failed but your account was debited",
    text:
      "Do not immediately repeat the transaction. Check your account, preserve the transaction reference and receipt, record the date and time, and contact the financial institution through its official channel to avoid creating a duplicate payment.",
  },
  {
    title: "Example 12: You only clicked a suspicious link",
    text:
      "Do not assume that clicking alone proves compromise. Determine what happened after the click: whether you entered credentials, downloaded a file, installed software, granted permission, connected a wallet or authorised a transaction. Then take the response appropriate to the actual exposure.",
  },
];

const finalQuestions = [
  "WHAT exactly happened?",
  "WHAT information, credential, device or money was exposed?",
  "WHAT should I stop doing right now?",
  "WHAT evidence can I safely preserve?",
  "WHICH official organisation or service should I contact?",
  "HOW can I independently verify what I am being told?",
  "WHAT other accounts, devices or services could be affected?",
  "DO I need specialist help or escalation?",
];

export default function IncidentFirstResponseVerification() {
  return (
    <main>
      <Hero
        eyebrow="INCIDENT RESPONSE VERIFICATION"
        title="Verify the next safest action when something goes wrong."
      >
        A security incident creates pressure to act quickly, but the safest
        response is usually deliberate. This guide turns the incident-response
        lesson into practical verification checks: stop further harm, preserve
        useful evidence, secure what you still control, report through
        legitimate channels, verify what you are being told, then recover and
        escalate when necessary.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Do not let panic choose your next action.</strong>

          <p>
            A suspicious link, wrong transfer, exposed password, lost phone,
            compromised account or crypto incident can create a second wave of
            mistakes if you act without understanding what happened.
          </p>

          <p>
            The core response sequence is:
            <strong> STOP → PRESERVE → SECURE → REPORT → VERIFY → RECOVER → ESCALATE</strong>.
          </p>

          <p>
            Not every incident needs every step, but the sequence provides a
            safe starting point when you are unsure what to do.
          </p>

          <Explain term="Should I immediately change everything?">
            Not necessarily. First stop the risky activity and understand what
            was exposed. Some actions, such as deleting messages, wiping a
            device or sending more money, can destroy evidence or create
            additional risk. Make deliberate security changes through official
            channels.
          </Explain>

          <Explain term="What if I am not sure whether I was actually hacked?">
            Do not let fear turn an unexplained technical problem into an
            assumption of compromise. Check official account activity,
            transaction records, device behaviour and service notifications.
            Respond to what you can establish rather than to the most alarming
            possibility.
          </Explain>

          <Explain term="Who should I trust after an incident?">
            Start with the affected organisation's official application,
            independently verified website or previously trusted contact
            channel. Do not automatically trust someone who finds you after the
            incident and offers recovery assistance.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>STRUCTURED VERIFICATION</small>
          <h2>Work through the incident-response checks.</h2>
          <p>
            Use these checks whenever something unusual happens and you are
            deciding what to do next.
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
          <h2>Recognize the safest next move in context.</h2>
          <p>
            The incident may look different, but the principle remains:
            understand the exposure before choosing the response.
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
          <strong>Use the eight-question Incident Test.</strong>
          {finalQuestions.map((question, index) => (
            <p key={question}>
              <strong>{index + 1}.</strong> {question}
            </p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHEN TO ESCALATE</small>
          <h2>Do not try to handle a serious incident alone.</h2>
          <p>
            Escalation may be appropriate when significant money, multiple
            accounts, identity information, cryptocurrency, business systems,
            sensitive data or a potentially infected device is involved, or
            when the situation remains unclear.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>Financial loss or unauthorised activity</h3>
            <p>
              Contact the relevant bank or payment provider immediately through
              its official fraud or dispute channel.
            </p>
          </article>
          <article className="card">
            <small>02</small>
            <h3>Compromised account</h3>
            <p>
              Secure the account, review sessions and recovery methods, and
              follow the service's official security process.
            </p>
          </article>
          <article className="card">
            <small>03</small>
            <h3>Potentially compromised device</h3>
            <p>
              Stop sensitive activity and consider qualified technical
              assistance rather than experimenting with unfamiliar cleanup
              instructions.
            </p>
          </article>
          <article className="card">
            <small>04</small>
            <h3>Crypto assets moved or exposed</h3>
            <p>
              Preserve wallet and transaction evidence and use independently
              verified wallet or service guidance.
            </p>
          </article>
          <article className="card">
            <small>05</small>
            <h3>Business or sensitive-data incident</h3>
            <p>
              Follow the organisation's incident process and involve the
              appropriate security, management or professional resources.
            </p>
          </article>
          <article className="card">
            <small>06</small>
            <h3>You cannot determine what happened</h3>
            <p>
              Do not guess. Preserve what you can and seek legitimate,
              independently verified assistance.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Watch for the second scam.</strong>
          <p>
            Victims can be targeted again by fake investigators, fake support
            accounts, fake cybersecurity experts and fake recovery services.
          </p>
          <p>
            Never give a helper your password, OTP, PIN, recovery code, recovery
            phrase or private key merely because they know about your incident.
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
            Return to <strong>First Response When Something Goes Wrong</strong>
            to practise realistic incident decisions, complete the assessment
            and continue through the security-improvement loop.
          </p>
          <Link
            className="button primary"
            href="/learn/first-response-when-something-goes-wrong"
          >
            Return to First Response When Something Goes Wrong →
          </Link>
        </div>
      </section>
    </main>
  );
}
