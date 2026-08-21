import { Hero, Card, Explain } from "@/components/ui";

const cryptoGuides = [
  {
    title: "Recovery phrase",
    summary: "Never share it with support, websites or agents.",
    guidance:
      "Your recovery phrase is the master recovery credential for many self-custody wallets. Anyone who obtains it may be able to control the assets associated with the wallet.",
    steps: [
      "Never send your recovery phrase to another person.",
      "Do not enter it into a website because someone told you to.",
      "Do not store it in screenshots, chats or ordinary cloud notes.",
      "If you believe it has been exposed, treat the wallet as compromised and follow a trusted wallet recovery process.",
    ],
  },

  {
    title: "Wrong address",
    summary:
      "Verify the asset, network, recipient and final address before signing.",
    guidance:
      "Blockchain transactions are generally irreversible. A transaction sent to the wrong address may not be recoverable.",
    steps: [
      "Compare the recipient address carefully.",
      "Confirm that you are using the correct network.",
      "Check the asset being sent.",
      "Review the final transaction details immediately before signing.",
    ],
  },

  {
    title: "Wrong amount",
    summary:
      "Check decimals, asset, amount and network fee.",
    guidance:
      "A misplaced decimal or incorrect amount can result in a much larger or smaller transaction than intended.",
    steps: [
      "Check the asset name and symbol.",
      "Check the exact amount.",
      "Check the network fee separately.",
      "Review the final transaction screen before signing.",
    ],
  },

  {
    title: "Wrong network",
    summary:
      "Confirm the sender, recipient and supported network.",
    guidance:
      "The same asset may exist across multiple blockchain networks. Sending through an unsupported network can create serious access or recovery problems.",
    steps: [
      "Confirm which network the recipient supports.",
      "Confirm which network your wallet is using.",
      "Do not assume that similar asset names mean the networks are interchangeable.",
      "When uncertain, verify using the official wallet, exchange or service documentation.",
    ],
  },

  {
    title: "Missing token",
    summary:
      "The asset may exist on-chain but not appear in the wallet interface.",
    guidance:
      "A token can sometimes be present on the blockchain while the wallet interface does not display it automatically.",
    steps: [
      "Verify the transaction on the relevant blockchain explorer.",
      "Confirm the wallet address.",
      "Confirm the network.",
      "If appropriate, use the legitimate token contract information to add or display the asset in the wallet.",
    ],
  },

  {
    title: "RPC / network issue",
    summary:
      "Incorrect network configuration can make a wallet interface appear wrong.",
    guidance:
      "A wallet interface depends on network configuration and RPC services to retrieve blockchain information. A configuration problem can make balances or transactions appear missing even when the underlying blockchain record is still present.",
    steps: [
      "Do not assume that a missing balance means the asset is gone.",
      "Verify the selected network.",
      "Check the transaction or address on a trusted blockchain explorer.",
      "Use official wallet documentation when correcting network configuration.",
    ],
  },

  {
    title: "Outdated wallet",
    summary:
      "Update only through the legitimate wallet distribution channel.",
    guidance:
      "An outdated wallet application can cause compatibility or display problems, but fake update pages are also commonly used to steal wallet credentials.",
    steps: [
      "Use the wallet's official website or legitimate app store.",
      "Do not install an update from an unsolicited message or unknown APK.",
      "Never provide your recovery phrase to complete an update.",
      "Back up important information according to the wallet's official guidance before making major changes.",
    ],
  },

  {
    title: "Fake support",
    summary:
      "Use legitimate support resources and never disclose recovery credentials.",
    guidance:
      "Scammers frequently impersonate wallet support agents and offer to recover missing assets or fix wallet problems.",
    steps: [
      "Use the wallet provider's official support channel.",
      "Never give support agents your recovery phrase or private key.",
      "Do not install remote-access software because an alleged support agent requests it.",
      "Be especially suspicious of anyone promising guaranteed recovery of lost crypto.",
    ],
  },
];

export default function Crypto() {
  return (
    <main>
      <Hero
        eyebrow="CRYPTO SECURITY CENTER"
        title="Protect the keys. Verify every transaction."
      >
        Practical wallet and Web3 guidance for common security, transaction
        and recovery problems.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <b>Before taking action with a crypto wallet</b>

          <p>
            Stop and verify the asset, network, address and transaction details
            before signing. Never give another person your recovery phrase or
            private key.
          </p>

          <p>
            If an asset appears to be missing, do not immediately assume it has
            been stolen. First verify the wallet address, network and
            blockchain record independently.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>CRYPTO SECURITY GUIDES</small>

          <h2>What problem are you facing?</h2>

          <p>
            Choose the situation closest to your problem and review the
            verification steps before making another transaction or changing
            your wallet configuration.
          </p>
        </div>

        <div className="grid">
          {cryptoGuides.map((guide) => (
            <Card
              title={guide.title}
              key={guide.title}
            >
              {guide.summary}

              <Explain term="Learn more">
                <p>{guide.guidance}</p>

                <strong>What should you check?</strong>

                <ul>
                  {guide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>

                <p>
                  <strong>VERIFY BEFORE YOU TRUST.</strong>{" "}
                  Use official documentation and independently verify the
                  blockchain record before taking a high-impact action.
                </p>
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Important crypto safety rule</strong>

          <p>
            No legitimate support process should require you to disclose your
            recovery phrase or private key. Treat anyone asking for either as
            highly suspicious.
          </p>

          <p>
            Blockchain transactions can be irreversible. When you are unsure,
            stop before signing or sending.
          </p>
        </div>
      </section>
    </main>
  );
}