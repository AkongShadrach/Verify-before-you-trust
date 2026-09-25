import Link from "next/link";
import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Identify the asset and transaction",
    description:
      "Before checking a transfer, establish exactly what you are about to send or approve.",
    guidance:
      "Confirm the asset or token, the purpose of the transaction and whether you are sending, receiving, swapping, approving or interacting with a contract. Do not let a message, screenshot or token name substitute for checking the actual transaction in the wallet.",
  },
  {
    title: "Verify the destination address",
    description:
      "A single wrong character or a substituted address can send assets somewhere you did not intend.",
    guidance:
      "Compare the full destination address with a trusted source. For a known recipient, use an address you already verified rather than copying an address from an unexpected message. Be especially careful when an address was changed at the last minute or supplied through WhatsApp, Telegram, email or social media.",
  },
  {
    title: "Verify the network or chain",
    description:
      "The correct address on the wrong network can still produce an unwanted result.",
    guidance:
      "Check the network selected in the wallet and confirm that it matches the intended recipient, asset and service. Do not assume that similar-looking network names are interchangeable. If a service gives network instructions, verify them from its official documentation or interface.",
  },
  {
    title: "Verify the amount and token",
    description:
      "Wallets may display different decimals, token symbols or fiat estimates that can make a transaction look different from what you intended.",
    guidance:
      "Check the actual token, quantity, decimals and displayed value before confirming. If someone tells you to send a different amount because of a supposed error, stop and verify the reason independently.",
  },
  {
    title: "Check gas, fees and total economic effect",
    description:
      "A transaction can be technically valid while costing more or doing more than you expected.",
    guidance:
      "Review the network fee, priority fee or other charges shown by the wallet. For swaps and contract interactions, consider the total amount leaving the wallet, not just the headline amount you expect to receive. Do not approve a transaction you cannot explain.",
  },
  {
    title: "Read the final wallet confirmation",
    description:
      "The final confirmation screen is your last practical checkpoint before an irreversible action.",
    guidance:
      "Pause and read the transaction details shown by the wallet immediately before signing or confirming. Check the recipient, asset, amount, network, fee and any warning. If the final screen does not match what you intended, cancel and investigate.",
  },
  {
    title: "Treat approvals, swaps and contract requests as transactions",
    description:
      "Not every dangerous action looks like a simple transfer.",
    guidance:
      "If a dApp asks you to approve a token, sign a message, swap assets or interact with a smart contract, identify what permission or action you are granting. Do not approve an unfamiliar request merely because it is described as verification, synchronization, claiming, migration or troubleshooting.",
  },
  {
    title: "Verify any changed instruction independently",
    description:
      "A last-minute change to an address, network or amount deserves a fresh verification.",
    guidance:
      "If the recipient, payment details, network or amount changes after you have already verified them, treat the change as a new request. Contact the intended recipient through a previously trusted channel or verify the service through its official interface before continuing.",
  },
];

const examples = [
  {
    title: "Example 1: A friend sends a new wallet address",
    text:
      "A friend says their old address is no longer working and sends a new one through WhatsApp. Do not send immediately. Contact the friend through a previously trusted channel and independently confirm the new address and network before using it.",
  },
  {
    title: "Example 2: The token amount looks different",
    text:
      "You intend to send 1,000 units, but the wallet shows a value that looks much larger or smaller than expected. Stop and check the token, decimals and actual quantity. Do not confirm until you can explain the difference.",
  },
  {
    title: "Example 3: A website says you must pay extra gas to unlock a transfer",
    text:
      "A site claims your transaction is frozen and asks you to send another payment to unlock it. Do not follow the site's instruction automatically. Open the wallet and independently verify the transaction status and any required network fee through trusted sources.",
  },
  {
    title: "Example 4: A P2P buyer changes the receiving address",
    text:
      "During a P2P transaction, the other party suddenly provides a different wallet address. Treat it as a new transaction instruction. Verify the new address and network through an established contact channel before sending anything.",
  },
  {
    title: "Example 5: A dApp asks for unlimited token approval",
    text:
      "A site asks you to approve a token before continuing. Do not treat the approval as harmless just because no funds are being sent immediately. Read what the wallet is asking you to approve and verify the dApp independently before signing.",
  },
  {
    title: "Example 6: A swap shows an unexpected result",
    text:
      "A swap preview shows a token output or fee that you did not expect. Stop before signing. Verify the token pair, network, amount, fees and transaction details. If the result cannot be explained, do not approve the swap.",
  },
  {
    title: "Example 7: Someone sends a screenshot as proof of payment",
    text:
      "A person sends a screenshot showing that a crypto payment was completed. A screenshot is not the same as independently verified transaction information. Check the transaction through a trusted wallet or blockchain interface and confirm the correct asset, amount, recipient and network.",
  },
  {
    title: "Example 8: A transaction is successful, but the recipient says they did not receive it",
    text:
      "A confirmed transaction does not automatically prove that the correct address, network or asset was used. Review the transaction hash and underlying details through a trusted source. Check the destination, token and network before deciding what happened.",
  },
  {
    title: "Example 9: A last-minute 'security upgrade' changes the network",
    text:
      "A message says you must switch networks before sending because of a security upgrade. Do not rely on the message as proof. Verify the requirement through the official wallet, exchange or project's independently verified documentation.",
  },
];

const finalQuestions = [
  "AM I sending or approving the correct asset?",
  "IS the destination address exactly the one I intended?",
  "IS the selected network correct?",
  "IS the amount and token denomination correct?",
  "DO I understand the fee and total economic effect?",
  "DOES the final wallet screen match what I intended?",
  "AM I being pressured to approve something I have not independently verified?",
];

export default function CryptoTransactionVerification() {
  return (
    <main>
      <Hero
        eyebrow="CRYPTO SECURITY VERIFICATION"
        title="Verify the transaction before you sign, send or approve."
      >
        Crypto transactions can be difficult or impossible to reverse after
        they are confirmed. This guide helps you verify the asset, destination,
        network, amount, fees and transaction action before committing. Never
        use a recovery phrase, private key or wallet password as a way to
        verify an ordinary transaction.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>A successful transaction is not proof that it was the correct transaction.</strong>

          <p>
            A blockchain can confirm exactly what you authorized without
            confirming that the address, asset, amount or network matched your
            intention. Your job is to verify the details before signing.
          </p>

          <p>
            This guide does not ask you to connect a wallet, enter a private
            key, disclose a recovery phrase or provide authentication codes.
          </p>

          <Explain term="Do I need my recovery phrase to verify a transaction?">
            No. Ordinary transaction verification should not require you to
            disclose a recovery phrase, seed phrase, private key, wallet
            password, PIN or authentication code. If someone asks for one,
            stop and verify the request independently.
          </Explain>

          <Explain term="What if I already sent the transaction?">
            Do not send another transaction just because someone says the first
            one failed, is frozen or needs to be repaired. Review the
            transaction through a trusted wallet or blockchain interface, record
            the transaction hash and verify the destination, asset and network
            before taking another action.
          </Explain>

          <Explain term="What if a recipient gives me a new address?">
            Treat the change as a new instruction. Verify the new address
            through a previously trusted channel or the recipient's
            independently verified official process before sending.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>STRUCTURED VERIFICATION</small>
          <h2>Work through the transaction verification checks.</h2>
          <p>
            Use these checks before sending crypto, approving a token,
            completing a swap or signing another consequential wallet action.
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
          <h2>Recognize transaction traps in context.</h2>
          <p>
            The wording may change, but the verification principle stays the
            same: pause, identify what matters, verify independently, then act.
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
          <strong>Use the final transaction test before you confirm.</strong>
          {finalQuestions.map((question, index) => (
            <p key={question}>
              <strong>{index + 1}.</strong> {question}
            </p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>IF SOMETHING DOES NOT MATCH</small>
          <h2>Stop before the transaction becomes irreversible.</h2>
          <p>
            A mismatch is a reason to pause, not a reason to improvise.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>Cancel or stop</h3>
            <p>Do not sign or send while a critical detail is unexplained.</p>
          </article>
          <article className="card">
            <small>02</small>
            <h3>Re-check the source</h3>
            <p>
              Open the official wallet, exchange or service yourself rather
              than relying on the message that supplied the instruction.
            </p>
          </article>
          <article className="card">
            <small>03</small>
            <h3>Verify through a separate channel</h3>
            <p>
              Confirm changed addresses, amounts or payment instructions using
              a previously trusted contact route.
            </p>
          </article>
          <article className="card">
            <small>04</small>
            <h3>Record what happened</h3>
            <p>
              Keep useful transaction hashes, addresses, timestamps and
              messages where safe to do so.
            </p>
          </article>
          <article className="card">
            <small>05</small>
            <h3>Do not pay to 'fix' a transaction</h3>
            <p>
              Treat requests for recovery fees, unlock fees or emergency
              payments as unverified until independently established.
            </p>
          </article>
          <article className="card">
            <small>06</small>
            <h3>Get legitimate help</h3>
            <p>
              Use the wallet, exchange or service's independently verified
              support route when professional assistance is necessary.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Remember the transaction habit.</strong>
          <p>
            <strong>PAUSE → IDENTIFY → VERIFY → REVIEW → SIGN</strong>
          </p>
          <p>
            Technical language such as "synchronization," "validation," "RPC,"
            "migration," "security upgrade" or "verification" does not prove
            that a transaction instruction is legitimate.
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
            Return to the <strong>Verify a Crypto Transaction</strong> learning
            module to practise realistic scenarios, complete the assessment
            and continue through the security-improvement loop.
          </p>
          <Link
            className="button primary"
            href="/learn/verify-a-crypto-transaction"
          >
            Return to Verify a Crypto Transaction →
          </Link>
        </div>
      </section>
    </main>
  );
}
