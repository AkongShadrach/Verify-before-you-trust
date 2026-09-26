import Link from "next/link";
import { Hero, Card, Explain } from "@/components/ui";

const checks = [
  {
    title: "Identify the highest-impact accounts",
    text: "List the accounts that can move money, access sensitive data, reset other accounts, change security settings, manage infrastructure or represent the organization publicly. Protect the accounts with the greatest potential business impact first.",
  },
  {
    title: "Use individual accounts instead of shared passwords",
    text: "Where the service supports it, give each person their own account. Shared credentials make it harder to know who acted, harder to remove one person's access and easier for a compromised credential to affect everyone.",
  },
  {
    title: "Verify MFA on important accounts",
    text: "Review the actual account security settings through the official service. Important accounts should have appropriate multi-factor authentication enabled where supported. Treat approval prompts and verification codes as security decisions, not as proof that a caller is genuine.",
  },
  {
    title: "Check recovery methods",
    text: "Review recovery email addresses, phone numbers, backup codes and other recovery routes. Remove methods the organization no longer controls and make sure recovery information is protected as carefully as the main login.",
  },
  {
    title: "Review active sessions and connected applications",
    text: "Look for old devices, unfamiliar sessions and applications that still have access. Do not assume that changing a password automatically removes every session or integration.",
  },
  {
    title: "Separate routine access from administrative access",
    text: "Where practical, avoid using a highly privileged administrator account for ordinary email, browsing or routine work. Limit powerful accounts to the people and tasks that actually require them.",
  },
  {
    title: "Apply least privilege",
    text: "Give each person or service only the access needed for the job. A person who only needs to read files should not automatically receive permission to delete, export, administer or change security settings.",
  },
  {
    title: "Verify role and offboarding changes",
    text: "When someone joins, changes role or leaves, verify what access they should have and remove access they no longer need. Do not assume one account change removes access everywhere.",
  },
  {
    title: "Verify unusual support or security requests independently",
    text: "A message claiming to be from Microsoft, Google, a bank, a hosting company, a payment provider or an IT technician is not proof of identity. Open the official service yourself or use a trusted contact route already known to the organization.",
  },
  {
    title: "Verify payment and beneficiary changes separately",
    text: "A changed supplier bank account, new beneficiary or urgent payment request should be confirmed through an established channel before approval. Do not use the contact details supplied in the change request as the only proof.",
  },
  {
    title: "Review who can publish or represent the organization",
    text: "Company social-media, website, domain and communication accounts can create reputational and financial harm when compromised. Limit publishing access and review administrators regularly.",
  },
  {
    title: "Test the recovery path without exposing secrets",
    text: "Know who is responsible for recovering each high-impact account and where the official recovery process is documented. Never send passwords, OTPs, PINs, backup codes or other secrets to someone who claims they need them to help.",
  },
];

const examples = [
  {
    title: "The Shared Business Password",
    situation: "A small business uses one shared password for its main email account because several staff members need access. A new staff member asks for the password too.",
    action: "Move toward individual accounts or controlled delegated access, enable appropriate authentication and stop expanding the shared credential.",
  },
  {
    title: "The Unexpected Business Administrator",
    situation: "A business discovers that an unfamiliar person has administrator access to an important cloud service.",
    action: "Do not assume the account is legitimate because it has an official-looking name. Preserve relevant account information, review the service's official administrator controls and independently verify who should have access.",
  },
  {
    title: "The Supplier Bank-Account Change",
    situation: "A supplier emails that its bank account has changed and asks the business to send today's payment to the new account.",
    action: "Pause the payment and confirm the change using a phone number or other contact method already stored in the business's records.",
  },
  {
    title: "The CEO Payment Request",
    situation: "A message that appears to come from a senior executive asks finance to make an urgent payment to a new beneficiary.",
    action: "Follow the organization's normal payment controls and independently confirm the request with the executive or an established approval channel.",
  },
  {
    title: "The Fake IT Support Call",
    situation: "Someone calls claiming to be the company's IT provider and says they need the administrator password and a verification code to fix a security problem.",
    action: "Do not disclose the secrets. End the call and contact the IT provider through a known official channel.",
  },
  {
    title: "The Former Employee Still Has Access",
    situation: "An employee leaves the organization, but their account still appears to have access to email, cloud files or a payment platform.",
    action: "Use the official administration controls to disable or remove access and review related sessions, delegated access and shared resources.",
  },
  {
    title: "The Unfamiliar Recovery Email",
    situation: "The recovery email address on an important business account has changed, but no one on the team recognizes the new address.",
    action: "Treat the change as a security event. Use the service's official account-security and recovery process and independently verify the responsible administrator.",
  },
  {
    title: "The New Cloud App Integration",
    situation: "A staff member is asked to connect an unfamiliar application to the company's cloud storage to make work easier.",
    action: "Verify the application, its publisher, requested permissions and legitimate business need before granting access. Use the least-permissive option available.",
  },
  {
    title: "The Social-Media Administrator Request",
    situation: "A person says they are helping the business with marketing and asks for the password to the company's social-media account.",
    action: "Do not share the password. Use the platform's official role or delegated-access controls where available and verify the person's role through an established business process.",
  },
  {
    title: "The Domain Renewal Message",
    situation: "An email says the company's domain expires today and provides a payment link.",
    action: "Do not pay through the message. Open the domain registrar's official website or account directly and check the actual renewal status there.",
  },
  {
    title: "The Emergency Security Upgrade",
    situation: "A message says the business must install a security tool immediately or its banking and accounting systems will stop working.",
    action: "Verify the claim through the software vendor, bank or IT provider using independently obtained official contact details before installing anything.",
  },
  {
    title: "The New Employee Needs Access",
    situation: "A new employee needs access to customer files and business email on their first day.",
    action: "Give only the access required for the role, use an individual account and enable the organization's normal authentication and access controls.",
  },
];

const testQuestions = [
  "Which business accounts could cause the greatest harm if compromised?",
  "Does each important user have an individual account rather than a shared password?",
  "Is appropriate MFA enabled on high-impact accounts?",
  "Are recovery methods current and controlled by the organization?",
  "Have active sessions and connected applications been reviewed?",
  "Are administrator privileges limited to people and tasks that need them?",
  "Is there a clear process for joiners, role changes and leavers?",
  "Are unusual support and payment requests independently verified?",
  "Can the organization recover each high-impact account through an official process without sharing secrets?",
  "Who is responsible for reviewing business-account access and security regularly?",
];

export default function BusinessAccountSecurityVerification() {
  return (
    <main>
      <Hero
        eyebrow="BUSINESS ACCOUNT SECURITY · VERIFICATION GUIDANCE"
        title="Verify the accounts that run your organization."
      >
        Business account security is not only about having strong passwords.
        Verify who has access, what each account can do, how it can be
        recovered and whether an unusual request is actually legitimate before
        it changes money, data, systems or public communications.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Use this sequence: IDENTIFY → VERIFY → LIMIT → REVIEW → RECOVER.</strong>
          <p>
            Start with the accounts that could cause the greatest business
            impact. Then verify the identity of people, applications and
            requests through established channels, limit access to what is
            necessary, review access regularly and make sure recovery routes
            are controlled by the organization.
          </p>
          <p>
            These controls are also reflected in established
            cybersecurity guidance for organizations: protect important
            accounts with strong authentication, avoid unnecessary shared
            credentials, remove access when roles change or people leave, and
            restrict privileged access.
          </p>
          <Explain term="What should never be shared?">
            <p>
              Never give a caller, colleague, vendor or supposed support agent
              a password, OTP, PIN, backup code, recovery phrase, private key
              or other authentication secret simply because they claim to need
              it for business-account support.
            </p>
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>01 · ACCOUNT VERIFICATION</small>
          <h2>Work through the control chain.</h2>
          <p>
            A business account should be verified as a system of access,
            authentication, recovery and permissions. It is more than a username
            and password.
          </p>
        </div>
        <div className="grid">
          {checks.map((check) => (
            <Card title={check.title} key={check.title}>
              {check.text}
              <Explain term="Why does this matter?">
                The goal is to prevent one compromised credential, session,
                application or administrator from creating unnecessary access
                to the organization's money, information or operations.
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>02 · REAL-WORLD BUSINESS EXAMPLES</small>
          <h2>Verify before approving or trusting.</h2>
          <p>
            These examples turn the account-security principles into decisions
            that a business owner, manager, finance officer or staff member may
            actually face.
          </p>
        </div>
        <div className="grid">
          {examples.map((example) => (
            <Card title={example.title} key={example.title}>
              <p><strong>Situation:</strong> {example.situation}</p>
              <p><strong>Safer verification:</strong> {example.action}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>High-impact account test</strong>
          <p>Before you consider an important business account protected, ask:</p>
          <ol>
            {testQuestions.map((question) => <li key={question}>{question}</li>)}
          </ol>
          <p>
            A “yes” should mean the control is actually configured and
            understood. Do not rely merely on someone believing it is in place.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Something unusual happened?</strong>
          <p>
            If a business account may already be compromised, stop unsafe
            activity, preserve useful evidence and use the service's official
            security or recovery process.
          </p>
          <Link className="button secondary" href="/verify/incident-first-response">
            Open First Response Guidance →
          </Link>
          <Link className="button primary" href="/learn/business-account-security">
            Return to Module 23 →
          </Link>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>VERIFY BEFORE YOU TRUST.</strong>
          <p>
            Familiarity, job title, company branding, an urgent request or
            administrator status is not proof by itself. Verify the access,
            identity and request through a trusted route before acting.
          </p>
        </div>
      </section>
    </main>
  );
}
