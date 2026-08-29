import { Hero, Card, Explain } from "@/components/ui";

const checks = [
  {
    title: "Is the asset/currency correct?",
    text:
      "Confirm that you are sending or receiving the exact coin or token you intended.",
  },
  {
    title: "Is the recipient wallet address correct?",
    text:
      "Compare the destination address carefully before signing. Do not rely only on a saved name or contact.",
  },
  {
    title: "Is the network correct?",
    text:
      "Confirm that the network you are using is the network supported by the recipient or destination.",
  },
  {
    title: "Is the amount correct?",
    text:
      "Check the exact amount, decimals and currency before approving the transaction.",
  },
  {
    title: "Is the network fee correct?",
    text:
      "Review the gas or network fee and make sure you have enough of the required asset to complete the transaction.",
  },
  {
    title: "Is the beneficiary correct?",
    text:
      "Confirm that the person, business or service receiving the funds is actually the intended recipient.",
  },
  {
    title: "Is the destination correct?",
    text:
      "Check that you are sending to the intended wallet, exchange, contract or other destination.",
  },
  {
    title: "Have you reviewed the final transaction?",
    text:
      "Read the final transaction details immediately before signing or sending. Do not rely on what you expected to see earlier.",
  },
  {
    title: "Is the transaction reversible?",
    text:
      "Many blockchain transactions cannot simply be reversed after confirmation. Treat every transaction as potentially irreversible.",
  },
  {
    title: "Is someone creating pressure?",
    text:
      "Urgency is a reason to pause and verify independently, especially when money or an irreversible transaction is involved.",
  },
];

export default function Crypto() {
  return (
    <main>
      <Hero
        eyebrow="CRYPTO TRANSACTION VERIFICATION"
        title="Verify before you send or sign."
      >
        Use this quick checklist before sending cryptocurrency, approving a
        transaction or interacting with a wallet.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Slow down before the final click.</strong>

          <p>
            Crypto transactions can be difficult or impossible to reverse.
            Before you sign or send, independently verify the details that
            matter.
          </p>

          <p>
            This page is intentionally focused on the transaction itself. If
            something has already gone wrong with your wallet, transaction,
            token, swap or exchange, use the troubleshooting center below.
          </p>

          <Explain term="What should I verify most carefully?">
            Pay particular attention to the asset, network, recipient address,
            amount and final transaction details. A small mistake in any of
            these can result in an unwanted transaction.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>BEFORE YOU SEND</small>

          <h2>Check the transaction details.</h2>

          <p>
            Work through every check before approving a high-impact crypto
            transaction.
          </p>
        </div>

        <div className="grid">
          {checks.map((check) => (
            <Card title={check.title} key={check.title}>
              {check.text}

              <Explain term="Why does this matter?">
                A transaction can produce consequences that are difficult to
                reverse. Verify the relevant information independently before
                taking the final action.
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Final transaction review</strong>

          <p>
            Before you press <strong>Send</strong>, <strong>Confirm</strong> or{" "}
            <strong>Sign</strong>, check:
          </p>

          <ul>
            <li>Asset ✓</li>
            <li>Recipient address ✓</li>
            <li>Network ✓</li>
            <li>Amount ✓</li>
            <li>Network fee ✓</li>
            <li>Beneficiary ✓</li>
            <li>Destination ✓</li>
            <li>Final transaction details ✓</li>
          </ul>

          <p>
            If anything does not match what you intended, <strong>stop</strong>{" "}
            before signing or sending.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Something went wrong with your crypto?</strong>

          <p>
            Wallet not showing a token? Transaction pending? Swap failing?
            Insufficient gas? Wrong network? Exchange order not going through?
            Need help understanding a crypto problem?
          </p>

          <a className="button primary" href="/crypto/troubleshooting">
            Open Crypto Troubleshooting →
          </a>

          <p>
  Still unsure after checking the transaction? Get guidance before making
  another high-impact crypto action.
</p>

<a className="button" href="/assistant">
  Get Human Assistance →
</a>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            Verify the asset, address, network, amount and final transaction
            details before you sign or send.
          </p>
        </div>
      </section>
    </main>
  );
}