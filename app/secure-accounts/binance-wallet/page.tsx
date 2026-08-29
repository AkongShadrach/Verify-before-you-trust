import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const binanceWalletGuides = [
  {
    title: "Understand which Binance Wallet you are using",
    summary:
      "Binance Wallet has different security models depending on whether you use the mobile wallet or the web wallet. Do not assume they work like a traditional seed-phrase wallet.",
    steps: [
      <>
        Open the <strong>Binance app</strong> and identify the Wallet section
        you are using.
      </>,
      <>
        If you are using the mobile Binance Wallet, understand that it uses
        <strong> multi-party computation (MPC)</strong>.
      </>,
      <>
        The mobile wallet does not use a traditional
        <strong> seed phrase</strong> during setup.
      </>,
      <>
        The wallet uses a <strong>recovery password and backup</strong> system
        to help restore access.
      </>,
      <>
        If you use the Binance Wallet web version, understand that it uses a
        different security architecture.
      </>,
    ],
    verify:
      "Confirm which Binance Wallet version you are using before following recovery or security instructions.",
  },

  {
    title: "Protect your Binance account first",
    summary:
      "Because Binance Wallet is integrated into the Binance ecosystem, protecting the Binance account used to access it is an important part of wallet security.",
    steps: [
      <>
        Protect your Binance account with a
        <strong> strong, unique password</strong>.
      </>,
      <>
        Enable a strong <strong>two-factor authentication</strong> method.
      </>,
      <>
        Review your Binance account's <strong>security settings</strong>.
      </>,
      <>
        Review devices and sessions that have access to the account.
      </>,
      <>
        Remove access you do not recognize.
      </>,
      <>
        Protect the email account associated with Binance with its own
        <strong> unique password and MFA</strong>.
      </>,
    ],
    verify:
      "Confirm that the Binance account and the email account connected to it are both protected before storing significant value in Binance Wallet.",
  },

  {
    title: "Create your wallet carefully",
    summary:
      "Wallet creation is a security event. Slow down and verify that you are using the genuine Binance application before creating or restoring a wallet.",
    steps: [
      <>
        Install or open Binance only through an
        <strong> official source</strong>.
      </>,
      <>
        Open the Binance Wallet section.
      </>,
      <>
        Follow the wallet creation process shown inside the official Binance
        application.
      </>,
      <>
        Read the recovery instructions carefully before continuing.
      </>,
      <>
        Create a strong <strong>recovery password</strong> where required.
      </>,
      <>
        Never use a password that you already use for another important
        account.
      </>,
    ],
    verify:
      "Confirm that you created the wallet inside the genuine Binance application and that your recovery information is under your control.",
  },

  {
    title: "Secure your wallet backup",
    summary:
      "The Binance Wallet mobile architecture uses backup information as part of its recovery process. Protect that recovery information as seriously as you would protect a private key.",
    steps: [
      <>
        Follow Binance's official wallet backup process.
      </>,
      <>
        Use a <strong>strong recovery password</strong>.
      </>,
      <>
        Complete the required cloud backup process if prompted.
      </>,
      <>
        Protect the <strong>Apple ID or Google account</strong> used for the
        associated cloud backup.
      </>,
      <>
        Enable strong authentication on that cloud account.
      </>,
      <>
        Never send your recovery password to another person.
      </>,
      <>
        Never enter recovery information into an unfamiliar website or form.
      </>,
    ],
    verify:
      "Confirm that the backup exists and that the accounts controlling the backup are themselves protected.",
  },

  {
    title: "Never expose wallet recovery information",
    summary:
      "A recovery credential is not something customer support, a trading group or a stranger should need from you.",
    steps: [
      <>
        Never send your <strong>recovery password</strong> to anyone.
      </>,
      <>
        Never provide wallet recovery information through
        <strong> WhatsApp, Telegram, Facebook, X or email</strong>.
      </>,
      <>
        Never type recovery information into a website because someone says
        your wallet is "frozen."
      </>,
      <>
        Never give recovery information to someone offering to "synchronize"
        or "validate" your wallet.
      </>,
      <>
        If someone asks for wallet secrets, <strong>stop</strong>.
      </>,
    ],
    verify:
      "Your wallet recovery information should remain under your direct control and should never be requested by a stranger.",
  },

  {
    title: "Turn on device protection",
    summary:
      "A wallet on an unlocked or compromised phone is exposed even when the wallet itself has strong security technology.",
    steps: [
      <>
        Use a strong <strong>screen lock</strong> on your phone.
      </>,
      <>
        Enable <strong>biometric authentication</strong> where supported.
      </>,
      <>
        Keep the operating system <strong>updated</strong>.
      </>,
      <>
        Install applications only from <strong>trusted official sources</strong>.
      </>,
      <>
        Remove suspicious applications or profiles.
      </>,
      <>
        Avoid lending an unlocked phone containing your wallet to another
        person.
      </>,
    ],
    verify:
      "Confirm that your phone requires authentication before someone can access the Binance app and wallet.",
  },

  {
    title: "Verify the network before sending",
    summary:
      "Sending an asset on the wrong blockchain network can cause loss of funds or create a recovery problem.",
    steps: [
      <>
        Select the asset you intend to send.
      </>,
      <>
        Confirm the <strong>receiving address</strong>.
      </>,
      <>
        Confirm the <strong>network</strong> supported by the recipient.
      </>,
      <>
        Make sure the sending and receiving networks are compatible.
      </>,
      <>
        Check whether the recipient requires a
        <strong> memo, tag or destination identifier</strong>.
      </>,
      <>
        Review the final transaction details before approving it.
      </>,
    ],
    verify:
      "Confirm the asset, address, network, amount and required memo or tag before signing the transaction.",
  },

  {
    title: "Verify the wallet address",
    summary:
      "A wallet address should never be trusted simply because it was copied from a message or social-media conversation.",
    steps: [
      <>
        Obtain the recipient address from a
        <strong> trusted source</strong>.
      </>,
      <>
        Compare the address carefully before sending.
      </>,
      <>
        Do not rely only on the first and last few characters.
      </>,
      <>
        Check the <strong>network</strong> as well as the address.
      </>,
      <>
        For a high-value transfer, perform a
        <strong> small test transaction</strong> when practical.
      </>,
      <>
        Confirm that the test transaction arrived before sending the larger
        amount.
      </>,
    ],
    verify:
      "Independently verify both the wallet address and network before transferring valuable assets.",
  },

  {
    title: "Understand transaction signing",
    summary:
      "A wallet transaction is an authorization. Do not approve a transaction merely because a website or message tells you to click Confirm.",
    steps: [
      <>
        Read the transaction details displayed by the wallet.
      </>,
      <>
        Identify the <strong>asset and amount</strong>.
      </>,
      <>
        Check the <strong>recipient or contract</strong> involved.
      </>,
      <>
        Check the <strong>network</strong>.
      </>,
      <>
        Ask yourself whether you intentionally started the transaction.
      </>,
      <>
        Reject the transaction if anything is unfamiliar.
      </>,
    ],
    verify:
      "Only approve transactions that you understand and intentionally initiated.",
  },

  {
    title: "Be careful when connecting to DApps",
    summary:
      "Connecting a wallet to a decentralized application can expose you to malicious websites and unsafe transaction requests.",
    steps: [
      <>
        Confirm the <strong>DApp's official domain</strong>.
      </>,
      <>
        Avoid links sent through unsolicited messages.
      </>,
      <>
        Check that the website uses the correct domain before connecting.
      </>,
      <>
        Review what the wallet is asking you to approve.
      </>,
      <>
        Do not connect your main wallet to an unfamiliar website merely to
        claim a reward.
      </>,
      <>
        Disconnect from DApps you no longer use.
      </>,
    ],
    verify:
      "Confirm that the DApp is legitimate and that you understand what the wallet connection allows.",
  },

  {
    title: "Treat token approvals seriously",
    summary:
      "Some smart-contract interactions can authorize a contract to move tokens on your behalf. An approval can therefore be more significant than an ordinary wallet connection.",
    steps: [
      <>
        Read the approval request before confirming it.
      </>,
      <>
        Identify the <strong>token</strong> involved.
      </>,
      <>
        Identify the <strong>contract or application</strong> receiving the
        approval.
      </>,
      <>
        Check whether the requested allowance is reasonable.
      </>,
      <>
        Avoid approving unlimited spending when a smaller allowance is
        sufficient.
      </>,
      <>
        Review and revoke unnecessary token approvals when appropriate.
      </>,
    ],
    verify:
      "Confirm that every active token approval is intentional and belongs to a service you still trust.",
  },

  {
    title: "Do not chase suspicious airdrops",
    summary:
      "Unexpected tokens or NFTs appearing in a wallet do not automatically mean you have won something or received a legitimate reward.",
    steps: [
      <>
        Do not click links included in the token's name, description or
        message.
      </>,
      <>
        Do not connect your wallet to a website simply because an unknown
        token appeared.
      </>,
      <>
        Do not sign a transaction to "unlock" an unexpected reward.
      </>,
      <>
        Do not enter your recovery information to claim an airdrop.
      </>,
      <>
        If you do not recognize the asset, <strong>leave it alone</strong>
        until you can independently verify it.
      </>,
    ],
    verify:
      "An unexpected token is not proof that you should interact with the website or contract associated with it.",
  },

  {
    title: "Verify tokens before swapping",
    summary:
      "A token's name and logo can be copied. Verify the actual token contract and network before swapping or interacting with it.",
    steps: [
      <>
        Confirm the <strong>token name and symbol</strong>.
      </>,
      <>
        Confirm the <strong>blockchain network</strong>.
      </>,
      <>
        Obtain the token's official <strong>contract address</strong> from a
        trusted source.
      </>,
      <>
        Compare the contract address with the one shown by the wallet or
        supported security information.
      </>,
      <>
        Be suspicious of tokens with similar names to popular assets.
      </>,
      <>
        Do not assume that a familiar logo means the token is genuine.
      </>,
    ],
    verify:
      "Confirm the network and contract address rather than relying on a token's name or logo.",
  },

  {
    title: "Protect against clipboard address replacement",
    summary:
      "Malware can sometimes replace a copied cryptocurrency address with an attacker's address. Always check the address after pasting.",
    steps: [
      <>
        Copy the intended recipient address.
      </>,
      <>
        Paste it into the Binance Wallet transaction screen.
      </>,
      <>
        Compare the <strong>pasted address</strong> with the original.
      </>,
      <>
        Do not assume the clipboard is trustworthy.
      </>,
      <>
        For valuable transfers, independently verify the destination again
        before signing.
      </>,
    ],
    verify:
      "Confirm that the address displayed by the wallet is the same address you intended to send to.",
  },

  {
    title: "Understand that blockchain transfers can be irreversible",
    summary:
      "There is usually no bank-style chargeback for a cryptocurrency transfer sent to the wrong address.",
    steps: [
      <>
        Stop before every significant transfer.
      </>,
      <>
        Verify the <strong>recipient</strong>.
      </>,
      <>
        Verify the <strong>asset</strong>.
      </>,
      <>
        Verify the <strong>network</strong>.
      </>,
      <>
        Verify the <strong>amount</strong>.
      </>,
      <>
        Verify any <strong>memo or tag</strong>.
      </>,
      <>
        Only then approve the transaction.
      </>,
    ],
    verify:
      "Treat every blockchain transfer as potentially irreversible and verify before signing.",
  },

  {
    title: "Know what to do if assets appear to disappear",
    summary:
      "A missing token does not automatically mean the funds were stolen. The wrong network, hidden token, unsupported display or an incorrect wallet view can make assets appear missing.",
    steps: [
      <>
        Do not immediately assume the assets are gone.
      </>,
      <>
        Check the <strong>transaction history</strong>.
      </>,
      <>
        Check the <strong>blockchain network</strong>.
      </>,
      <>
        Confirm that you are viewing the correct wallet address.
      </>,
      <>
        Check whether the token is simply <strong>hidden from the wallet
        display</strong>.
      </>,
      <>
        Use the relevant blockchain explorer to verify the on-chain balance.
      </>,
      <>
        Never give your recovery information to someone promising to recover
        the missing assets.
      </>,
    ],
    verify:
      "Confirm the actual on-chain transaction and balance before concluding that the wallet has lost the funds.",
  },

  {
    title: "Keep a separate wallet for risky activity",
    summary:
      "Using one wallet for long-term holdings and experimental DApps increases the consequences of a bad interaction.",
    steps: [
      <>
        Keep important long-term holdings in a
        <strong> dedicated wallet</strong>.
      </>,
      <>
        Use a separate wallet for unfamiliar or higher-risk DApps.
      </>,
      <>
        Fund the activity wallet only with what you are prepared to risk.
      </>,
      <>
        Do not connect your main savings wallet to every website you want to
        test.
      </>,
      <>
        Review and disconnect old DApp sessions regularly.
      </>,
    ],
    verify:
      "Confirm that your highest-value assets are separated from wallets used for experimental or higher-risk activity.",
  },

  {
    title: "Secure the wallet after suspicious activity",
    summary:
      "If you believe a wallet or connected application has been compromised, stop interacting with it until you understand what happened.",
    steps: [
      <>
        Stop signing transactions from the suspicious wallet.
      </>,
      <>
        Stop interacting with the suspicious DApp.
      </>,
      <>
        Move remaining assets to a <strong>new, trusted wallet</strong> when
        appropriate and when you understand the risk.
      </>,
      <>
        Review token approvals and revoke unsafe approvals where possible.
      </>,
      <>
        Review recent transactions on the relevant blockchain explorer.
      </>,
      <>
        Preserve transaction hashes, addresses and other evidence.
      </>,
      <>
        Never give your recovery information to a person claiming they can
        "recover" the wallet for you.
      </>,
    ],
    verify:
      "Do not continue using a wallet you believe is compromised until you have assessed the exposure and secured your assets.",
  },
];

export default function BinanceWalletSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR BINANCE WALLET"
        title="Self-custody means you must verify before you sign."
      >
        Binance Wallet uses different security technology depending on the
        version you use. This guide focuses on the practical habits that help
        protect your wallet, recovery information, transactions and
        interactions with Web3 applications.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            A Binance Wallet is not the same thing as your Binance exchange
            account.
          </strong>

          <p>
            Your Binance exchange account is a custodial account. Binance
            Wallet is designed for on-chain activity and gives you control over
            wallet assets according to its wallet security architecture.
          </p>

          <p>
            The current Binance mobile Wallet uses
            <strong> multi-party computation (MPC)</strong> rather than a
            traditional seed phrase. Its recovery process uses a recovery
            password and backup system. The web version uses a different
            security architecture.
          </p>

          <Explain term="What does self-custody mean?">
            Self-custody means that you have direct control over the
            credentials or key material used to authorize transactions. That
            control also means you have greater responsibility for protecting
            access and verifying every transaction.
          </Explain>

          <Explain term="What is MPC?">
            Multi-party computation is a security approach that divides
            sensitive key material into separate shares so that no single
            location holds the complete key. Binance currently uses MPC for
            its mobile Binance Wallet.
          </Explain>

          <Explain term="Does Binance Wallet use a seed phrase?">
            The current Binance mobile Wallet uses an MPC-based setup rather
            than a traditional seed phrase. Do not follow generic seed-phrase
            instructions blindly. Follow the recovery method shown by the
            specific Binance Wallet version you are using.
          </Explain>

          <Explain term="What should I never share?">
            Never share your password, recovery password, authentication codes,
            private keys or other wallet recovery credentials. Never enter
            sensitive recovery information into a website because someone
            claims your wallet is frozen, compromised or eligible for a reward.
          </Explain>

          <Explain term="Why did a token disappear from my wallet?">
            A token may appear missing because you are viewing the wrong
            network, the token is hidden, the asset is unsupported in the
            current display, or you are looking at a different wallet address.
            Check the blockchain and transaction history before assuming the
            asset was stolen.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>BINANCE WALLET SECURITY</small>

          <h2>Protect the wallet, the device and every transaction.</h2>

          <p>
            Work through these checks before putting significant value into a
            self-custody wallet or connecting it to Web3 applications.
          </p>
        </div>

        <div className="grid">
          {binanceWalletGuides.map((guide) => (
            <Card title={guide.title} key={guide.title}>
              <p>{guide.summary}</p>

              <Steps>
                <h4>
                  <strong>Step-by-step</strong>
                </h4>

                <ol>
                  {guide.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>

                <p>
                  <strong>VERIFY:</strong> {guide.verify}
                </p>
              </Steps>
            </Card>
          ))}
        </div>
      </section>

       <section className="section narrow closing-stack">
  <div className="callout">
    <strong>Something does not look right?</strong>

    <p>
      If you find an unfamiliar login, changed recovery information,
      unexpected security alerts or another sign that someone may have
      accessed your account, stop the normal security check and move to
      the recovery process.
    </p>

    <a className="button primary" href="/emergency">
      I think my account is compromised →
    </a>
  </div>

  <div className="result">
    <strong>Still need help?</strong>

    <p>
      If you have worked through the relevant settings and something
      still looks wrong, do not give your security secrets to someone
      promising to fix the account. Use the service's official support
      and recovery resources for service-specific account problems.
    </p>

    <p>
      For broader cybersecurity problems, you can also use the
      professional assistance pathway on this platform.
    </p>

    <a className="button secondary" href="/consultancy">
      Need Professional Help? →
    </a>
  </div>

  <div className="result">
    <strong>Binance Wallet security is not a one-time task.</strong>

    <p>
      Review important account settings periodically, especially after a
      password change, device change, suspicious message or unexpected
      login alert.
    </p>

    <p>
      <strong>VERIFY BEFORE YOU TRUST.</strong>
    </p>

    <a className="button secondary" href="/secure-accounts">
      ← Back to Secure Your Accounts
    </a>
  </div>
</section>
</main>
  );
}