import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Check your own account",
    description:
      "Open the bank or payment account that is supposed to receive the money.",
    guidance:
      "Look at the actual balance, transaction history or incoming-payment record. Do not use the payer's screenshot as the main proof that the money arrived.",
  },
  {
    title: "Find the actual transaction",
    description:
      "Look for a completed incoming transaction that matches the payment you are expecting.",
    guidance:
      "Check the sender, amount, date and transaction reference where available. A message saying 'payment successful' is not the same thing as a completed transaction in your own account.",
  },
  {
    title: "Check the amount",
    description:
      "Make sure the amount actually received matches what you were expecting.",
    guidance:
      "If someone says they sent ₦50,000 but your account shows no ₦50,000 transaction, do not release the goods or service because of a screenshot or verbal claim.",
  },
  {
    title: "Check the transaction status",
    description:
      "Make sure the money is actually completed or available, not merely pending or reversed.",
    guidance:
      "Some payment systems can show transactions that are pending, failed, reversed or otherwise not finally settled. Follow the status shown by your own financial service.",
  },
  {
    title: "Use the official notification carefully",
    description:
      "A bank or payment-service notification can support your check, but the authoritative record should still be your own account.",
    guidance:
      "Open the official banking or payment app yourself when possible. Do not click an unexpected link just because it claims to show a payment confirmation.",
  },
  {
    title: "Keep evidence when something is disputed",
    description:
      "Preserve useful records if the payment is missing, disputed or suspicious.",
    guidance:
      "Keep the relevant messages, screenshot, invoice, transaction reference and your own account record. Do not delete useful evidence while trying to resolve the problem.",
  },
];

const examples = [
  {
    title: "Example 1: The ₦100,000 screenshot",
    text:
      "A customer sends a screenshot showing a ₦100,000 transfer and asks you to release a phone immediately. You check your own bank account and there is no matching ₦100,000 transaction. The screenshot is not proof of receipt. You do not release the phone until the payment is actually confirmed in your own account.",
  },
  {
    title: "Example 2: The payment is pending",
    text:
      "A customer shows you a transfer notification, but your account shows the transaction as pending or does not show a completed credit. Do not treat the customer's notification as final proof. Follow the status in your own account or contact your bank through its official channel.",
  },
  {
    title: "Example 3: The amount is different",
    text:
      "Someone says they paid ₦75,000, but your account shows ₦7,500. Do not assume the remaining amount will arrive later because the payer says there was a banking problem. Treat the amount actually recorded in your account as the amount received and resolve the difference before completing the transaction.",
  },
  {
    title: "Example 4: A fake bank alert",
    text:
      "You receive a message that looks like a bank alert, but the sender is not your bank's official notification channel. Do not rely on the message. Open your banking app yourself and check the transaction history.",
  },
];

export default function PaymentReceivedVerification() {
  return (
    <main>
      <Hero
        eyebrow="PAYMENT RECEIPT VERIFICATION"
        title="Verify that the money actually arrived."
      >
        A screenshot, SMS, WhatsApp message or verbal claim can say that a
        payment was made. The safest confirmation is the transaction record in
        the account that is supposed to receive the money.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your account is the source of truth for a payment you are receiving.</strong>

          <p>
            If someone says they have paid you, check your own bank or payment
            account before releasing goods, providing a service, handing over
            an item or treating the debt as settled.
          </p>

          <p>
            Do not let urgency, a convincing screenshot, a familiar logo or a
            message that looks like a bank alert replace the actual transaction
            record.
          </p>

          <Explain term="What counts as proof that I received the money?">
            Look for the actual incoming transaction in your own bank or
            payment account. Check the amount, sender or reference where
            available, date and transaction status. A screenshot supplied by
            the payer is supporting evidence at most. It is not the same as
            confirmation in your own account.
          </Explain>

          <Explain term="What if the person shows me a bank alert?">
            Thank them, then check your own account. If the money is not
            reflected there, do not treat the alert as proof that you received
            the funds. If necessary, contact your bank or payment provider
            through its official app, website or published support channel.
          </Explain>

          <Explain term="What if the money is pending?">
            Treat a pending transaction as pending. Do not assume that it has
            completed simply because the payer says it has. Follow the status
            shown by your own financial service and wait for the transaction to
            be completed before treating the payment as received.
          </Explain>

          <Explain term="Can a screenshot be useful at all?">
            Yes. Keep it if a payment later needs to be investigated, but use
            it as evidence to compare against the actual transaction record,
            not as the final confirmation that the money arrived.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PAYMENT RECEIPT CHECK</small>

          <h2>Follow these steps before you release anything.</h2>

          <p>
            Use this process whenever someone says they have paid you,
            especially when the payment is urgent or the evidence comes from
            the payer.
          </p>
        </div>

        <div className="grid">
          {checks.map((check, index) => (
            <article className="card" key={check.title}>
              <small>STEP {String(index + 1).padStart(2, "0")}</small>
              <h3>{check.title}</h3>
              <p>{check.description}</p>

              <Explain term="What should I do?">
                {check.guidance}
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>

          <h2>What this looks like in practice.</h2>

          <p>
            The same verification habit works whether you are selling online,
            running a shop, providing a service or receiving a personal
            transfer.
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
          <strong>Before you say “payment received,” confirm:</strong>

          <p>
            <strong>1. Your account:</strong> Did you check the bank or payment
            account that should receive the money?
          </p>

          <p>
            <strong>2. Transaction:</strong> Is there an actual incoming
            transaction?
          </p>

          <p>
            <strong>3. Amount:</strong> Does the amount match what you expected?
          </p>

          <p>
            <strong>4. Status:</strong> Is the transaction completed or
            available rather than pending, failed or reversed?
          </p>

          <p>
            <strong>5. Evidence:</strong> If there is a dispute, have you kept
            the relevant messages, screenshots and transaction records?
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Do not release the goods because of a screenshot.</strong>

          <p>
            If your own account does not show the payment, stop and verify
            through your bank or payment provider's official channel. The
            pressure to release something quickly is not proof that the money
            arrived.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
