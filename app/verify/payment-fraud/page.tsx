import Link from "next/link";
import { Hero, Card, Explain } from "@/components/ui";

const checks = [
  {
    title: "Identify exactly what changed",
    text: "Before approving a business payment, write down the beneficiary, account or wallet, amount, purpose, invoice or reference and the specific detail that changed. A small change can create a completely different payment instruction.",
  },
  {
    title: "Pause the payment until the change is verified",
    text: "Do not approve a consequential payment simply because the request looks familiar or urgent. Put the payment on hold while the changed detail is independently confirmed.",
  },
  {
    title: "Verify the beneficiary independently",
    text: "Use contact information already stored in your business records, an established supplier relationship or another trusted channel. Do not use the phone number, email address or link supplied in the change request as the only proof.",
  },
  {
    title: "Verify the purpose and invoice",
    text: "Confirm what the payment is for, which invoice or purchase order it relates to and whether the amount is consistent with the underlying business transaction. A legitimate beneficiary can still be attached to an incorrect invoice or request.",
  },
  {
    title: "Verify the amount",
    text: "Compare the requested amount with the approved invoice, contract, purchase order or other authoritative business record. Treat an unexpected increase, duplicate payment or changed currency as a reason to stop and investigate.",
  },
  {
    title: "Verify unusual urgency or authority",
    text: "Pressure such as 'pay now', 'keep this confidential' or 'the CEO approved it' should not replace normal approval controls. Follow the organization's established authorization process even when the requester appears senior.",
  },
  {
    title: "Verify changed bank details through a known channel",
    text: "When a supplier says its bank account has changed, confirm the change with a contact method that existed before the request. Where appropriate, require a second person or established approval workflow to review the change.",
  },
  {
    title: "Verify crypto addresses and networks separately",
    text: "For cryptocurrency payments, verify the destination address, asset and network independently. A new wallet address sent in an email, WhatsApp message or invoice should be treated as a new instruction, not an automatic continuation of the old payment.",
  },
  {
    title: "Verify QR codes and payment links",
    text: "A QR code or payment link can direct funds to a destination you did not intend. Open the payment or wallet interface yourself where possible and inspect the beneficiary and amount before authorizing.",
  },
  {
    title: "Do not use screenshots as payment confirmation",
    text: "A screenshot can be edited, reused or taken before a transaction is actually completed. Confirm payment status through the business's own bank, payment account or other authoritative transaction record.",
  },
  {
    title: "Record verified changes",
    text: "Once a legitimate change has been confirmed, record who verified it, when it was verified, how it was verified and which account or beneficiary was confirmed. This creates an auditable trail and reduces repeated uncertainty.",
  },
  {
    title: "Know what to do when the details do not match",
    text: "If the supplier, beneficiary, amount, account, wallet address or approval trail cannot be confirmed, do not improvise. Escalate through the organization's established finance, management, bank or security process.",
  },
];

const examples = [
  {
    title: "The Supplier Bank-Account Change",
    situation: "A regular supplier emails that its bank account has changed and asks the business to use the new account for today's invoice.",
    action: "Pause the payment and call the supplier using a phone number already stored in the business records. Confirm the new account and document who confirmed it before approval.",
  },
  {
    title: "The Urgent CEO Payment",
    situation: "A message that appears to come from the CEO asks finance to pay a new beneficiary immediately and says the request must remain confidential.",
    action: "Do not rely on the message or title. Follow the normal payment-approval process and independently confirm the request with the executive or an established approval channel.",
  },
  {
    title: "The Changed Invoice",
    situation: "A supplier sends a revised invoice with a different bank account and a higher amount than the earlier invoice.",
    action: "Verify both changes separately against the supplier and the underlying purchase order or contract. Do not treat the revised document as proof of its own changes.",
  },
  {
    title: "The New Crypto Wallet Address",
    situation: "A contractor says its usual crypto wallet is unavailable and sends a replacement address through WhatsApp.",
    action: "Treat the address as a new payment instruction. Confirm the address, asset and network through a previously trusted contact route before sending.",
  },
  {
    title: "The QR Code on an Invoice",
    situation: "A new invoice contains a QR code for payment, but the business has never used QR payment with this supplier before.",
    action: "Do not scan and approve automatically. Verify the invoice and beneficiary independently, then inspect the final payment details before authorizing.",
  },
  {
    title: "The Payment Link",
    situation: "A vendor sends a link saying payment must be completed today or the service will be suspended.",
    action: "Do not use the link as the verification channel. Open the vendor's official website or account directly and confirm the invoice, payment status and beneficiary.",
  },
  {
    title: "The Payment Screenshot",
    situation: "A customer sends a screenshot claiming a transfer has already been made and asks the business to release goods.",
    action: "Check the business's own bank or payment account and transaction record. A screenshot supplied by the payer is not authoritative confirmation that funds arrived.",
  },
  {
    title: "The 'Test Payment' Request",
    situation: "Someone says the business should send a small test payment to confirm that a newly supplied account works.",
    action: "Do not use a test payment to bypass verification. First establish who controls the destination and why the change is legitimate through an independent channel.",
  },
  {
    title: "The Duplicate Payment Request",
    situation: "A supplier says its earlier invoice payment failed and asks the business to send the same amount again to a different account.",
    action: "Check the actual bank transaction record before sending anything else. Confirm whether the first payment settled, failed or is pending, then verify any new destination independently.",
  },
  {
    title: "The Last-Minute Beneficiary Change",
    situation: "Minutes before a scheduled transfer, a message says the beneficiary account has changed because the old account is 'under review'.",
    action: "Stop the transfer and use the previously known contact route to verify the change. Do not let the deadline override the organization's payment controls.",
  },
  {
    title: "The Confidential Payment Instruction",
    situation: "A senior-looking message says the payment is part of a sensitive business matter and normal approval should be skipped.",
    action: "Keep the normal approval process. Confidentiality does not remove the need to verify the beneficiary, purpose, amount and authorization.",
  },
  {
    title: "The Familiar Supplier, New Contact",
    situation: "The request comes from a familiar supplier name, but the sender address and phone number are different from the contacts stored by the business.",
    action: "Treat the new contact as unverified. Contact the supplier through an existing trusted channel before accepting any payment or account change.",
  },
];

const testQuestions = [
  "WHAT exactly changed: beneficiary, account, wallet, amount, invoice, payment link or approval instruction?",
  "WHO requested or approved the change?",
  "WHY is the change necessary, and does it match the underlying business transaction?",
  "WHERE did the new payment details come from?",
  "HOW did we independently verify the change?",
  "IS the beneficiary or destination confirmed through a previously trusted channel?",
  "DO the amount, currency and invoice match authoritative business records?",
  "HAS the required second-person or management approval been completed?",
  "ARE we relying on a screenshot, forwarded message, QR code or changed contact as proof?",
  "CAN we explain and record who verified the payment details before approval?",
];

export default function PaymentFraudVerification() {
  return (
    <main>
      <Hero
        eyebrow="BUSINESS PAYMENT VERIFICATION · MODULE 24"
        title="Verify the payment before you approve the change."
      >
        Payment fraud often begins with a detail that looks small: a new bank
        account, changed wallet address, revised invoice, new payment link or
        urgent request from someone who appears familiar. This guide helps you
        verify the changed detail independently before money leaves the
        organization.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            Use this sequence: PAUSE → IDENTIFY → VERIFY → CONFIRM → APPROVE → RECORD.
          </strong>
          <p>
            A familiar supplier, colleague, executive or conversation does not
            make a changed payment instruction automatically trustworthy. Treat
            the change as a new claim that needs fresh verification.
          </p>
          <p>
            The safest verification channel is one that existed before the
            suspicious or changed instruction. For example, a phone number in
            your business records, an established supplier contact or an
            independently verified official account.
          </p>
          <Explain term="What should never be used as proof by itself?">
            A logo, familiar name, email thread, forwarded message, payment
            screenshot, QR code, invoice attachment, caller ID or urgent
            instruction can be useful context, but none of these proves that
            the changed payment details are legitimate. Verify the underlying
            beneficiary, purpose, amount and authorization through an
            independent source.
          </Explain>
          <Explain term="What should I never share to verify a payment?">
            Never disclose passwords, OTPs, PINs, recovery codes, recovery
            phrases, private keys or other authentication secrets to a
            supplier, customer, colleague, executive or supposed bank/support
            agent as a condition for verifying a payment.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>01 · STRUCTURED VERIFICATION</small>
          <h2>Work through the payment-change checks.</h2>
          <p>
            Use these checks for bank transfers, supplier payments, executive
            requests, invoices, cryptocurrency payments and other consequential
            business transactions.
          </p>
        </div>
        <div className="grid">
          {checks.map((check, index) => (
            <Card title={check.title} key={check.title}>
              <p>{check.text}</p>
              <Explain term="Why does this matter?">
                The goal is to prevent a changed instruction from silently
                becoming an unauthorized payment. Verification should be
                independent of the message that introduced the change.
              </Explain>
              <small>CHECK {String(index + 1).padStart(2, "0")}</small>
            </Card>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>02 · REAL-WORLD EXAMPLES</small>
          <h2>Recognize payment-change traps in context.</h2>
          <p>
            These examples cover common business payment situations without
            requiring you to disclose real account numbers or payment secrets.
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
          <strong>The Payment Change Test</strong>
          <p>Before approving a changed payment instruction, ask:</p>
          <ol>
            {testQuestions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>
          <p>
            If one important answer cannot be established, pause the payment
            and escalate through the organization's established process.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>03 · WHEN SOMETHING DOES NOT MATCH</small>
          <h2>Stop without creating a second problem.</h2>
          <p>
            A mismatch is a reason to pause and verify, not a reason to send a
            small payment, click a recovery link or bypass approval controls.
          </p>
        </div>
        <div className="grid">
          <Card title="Hold the payment">
            Do not approve or release funds while a critical detail remains
            unexplained.
          </Card>
          <Card title="Use the established contact">
            Contact the supplier, customer or executive using a previously
            trusted phone number, address book entry or established business
            channel.
          </Card>
          <Card title="Check authoritative records">
            Review the actual bank, payment, accounting or transaction record
            rather than relying on screenshots or forwarded confirmations.
          </Card>
          <Card title="Escalate">
            Use the organization's finance, management, bank or security
            escalation process when the change cannot be independently
            established.
          </Card>
          <Card title="Preserve useful evidence">
            Keep relevant messages, invoices, transaction references and
            timestamps where safe to do so. Do not repeatedly engage with a
            suspicious sender just to collect more evidence.
          </Card>
          <Card title="Watch for recovery fraud">
            If money has already been sent, be cautious of anyone who promises
            to recover it for an upfront fee or asks for credentials or
            authentication codes.
          </Card>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <small>IF THE PAYMENT MAY ALREADY BE COMPROMISED</small>
          <h2>Move from verification to incident response.</h2>
          <p>
            If a payment was sent to the wrong beneficiary, an account was
            compromised or someone may have gained unauthorized access, stop
            further risky activity, preserve useful information and use the
            affected provider's official security or fraud-reporting process.
          </p>
          <Link className="button secondary" href="/verify/incident-first-response">
            Open First Response Guidance →
          </Link>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>VERIFY BEFORE YOU TRUST.</strong>
          <p>
            A changed payment detail is a new claim. Verify it independently
            before the money moves.
          </p>
          <Link className="button primary" href="/learn/verify-business-payments">
            Return to Module 24 →
          </Link>
        </div>
      </section>
    </main>
  );
}
