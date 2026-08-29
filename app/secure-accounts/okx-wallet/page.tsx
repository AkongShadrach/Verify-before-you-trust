import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const okxWalletGuides = [
  {
    title: "Protect your wallet recovery method",
    summary:
      "OKX Wallet supports different wallet-management and recovery options. Identify the recovery method used by your wallet and protect the credentials that can restore access.",
    steps: [
      <>
        Open <strong>OKX Wallet</strong> only through the official application
        or browser extension.
      </>,
      <>
        Identify the <strong>recovery method</strong> used by your wallet.
      </>,
      <>
        If your wallet uses a <strong>seed phrase</strong>, secure the phrase
        in a private physical location.
      </>,
      <>
        If your wallet uses another supported recovery method, follow the
        instructions shown by the legitimate OKX Wallet application.
      </>,
      <>
        Keep recovery information away from
        <strong> unauthorised people</strong>.
      </>,
      <>
        Never store a seed phrase in an ordinary screenshot, email or
        unprotected cloud document.
      </>,
      <>
        Never give your <strong>seed phrase, private key or recovery
        credentials</strong> to another person.
      </>,
    ],
    verify:
      "Confirm that you know which recovery method your OKX Wallet uses and that the corresponding recovery credentials are safely protected.",
  },

  {
    title: "Never share your Seed Phrase or Private Key",
    summary:
      "For a traditional self-custody OKX Wallet, the seed phrase or private key can provide control over the wallet. Anyone who obtains it may be able to move the assets.",
    steps: [
      <>
        Treat your <strong>Seed Phrase</strong> and
        <strong> Private Key</strong> as highly sensitive credentials.
      </>,
      <>
        Never enter them into a website because a message tells you to
        <strong> verify, synchronize or unlock</strong> your wallet.
      </>,
      <>
        Never send them through <strong>WhatsApp, Telegram, email or social
        media</strong>.
      </>,
      <>
        Never give them to someone claiming to be
        <strong> OKX Support</strong>.
      </>,
      <>
        Never enter them into a form supplied by someone offering to
        <strong> recover your crypto</strong>.
      </>,
      <>
        Only enter recovery credentials when you intentionally restore your
        own wallet through the <strong>legitimate OKX Wallet
        application</strong>.
      </>,
    ],
    verify:
      "If anyone has ever obtained your Seed Phrase or Private Key, treat the wallet as potentially compromised and follow the exposed-credential response below.",
  },

  {
    title: "Use strong wallet authentication",
    summary:
      "A strong local security password or authentication method helps prevent another person with access to your device from opening or using your wallet.",
    steps: [
      <>
        Open <strong>OKX Wallet</strong>.
      </>,
      <>
        Open the wallet's <strong>Security</strong> settings.
      </>,
      <>
        Set a strong wallet password or available
        <strong> security credential</strong>.
      </>,
      <>
        Do not reuse an important password from another service.
      </>,
      <>
        Avoid passwords based on easily guessed
        <strong> personal information</strong>.
      </>,
      <>
        Never give your wallet password to someone claiming to be
        <strong> OKX Support</strong>.
      </>,
    ],
    verify:
      "Lock OKX Wallet and confirm that your configured authentication is required before protected wallet activity can be performed.",
  },

  {
    title: "Enable biometric or device authentication",
    summary:
      "Where supported, biometric or device authentication can add another barrier to unauthorized local access to your wallet.",
    steps: [
      <>
        Open <strong>OKX Wallet</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> settings.
      </>,
      <>
        Review the available <strong>biometric or device
        authentication</strong> options.
      </>,
      <>
        Enable the feature if it is supported by your device and wallet
        version.
      </>,
      <>
        Make sure your phone or computer itself has a strong
        <strong> screen lock</strong>.
      </>,
      <>
        Do not allow another person to register their biometric information
        on a device used for important wallet activity.
      </>,
    ],
    verify:
      "Lock OKX Wallet and confirm that the configured device authentication is required before protected wallet actions can be accessed.",
  },

  {
    title: "Review wallet activity regularly",
    summary:
      "Regularly checking your wallet activity can help you identify unauthorized transfers, swaps or contract interactions.",
    steps: [
      <>
        Open <strong>OKX Wallet</strong>.
      </>,
      <>
        Review recent <strong>transaction activity</strong>.
      </>,
      <>
        Look for transfers, swaps or contract interactions you do not
        recognize.
      </>,
      <>
        Check the <strong>asset, amount, destination and network</strong>.
      </>,
      <>
        Use the relevant blockchain explorer when you need to investigate a
        transaction.
      </>,
      <>
        Preserve suspicious <strong>transaction hashes and wallet
        addresses</strong> if further investigation is required.
      </>,
    ],
    verify:
      "Confirm that recent wallet activity consists only of transactions and interactions you intentionally performed.",
  },

  {
    title: "Review connected DApps",
    summary:
      "Connecting a wallet to a decentralized application allows the DApp to interact with your wallet in ways permitted by your approvals and signatures. Only connect to services you have independently verified.",
    steps: [
      <>
        Open <strong>OKX Wallet</strong>.
      </>,
      <>
        Review your <strong>connected DApps and websites</strong>.
      </>,
      <>
        Identify applications you <strong>no longer use</strong>.
      </>,
      <>
        Disconnect unnecessary or unfamiliar connections where supported.
      </>,
      <>
        Before connecting to a new DApp, verify its
        <strong> official domain</strong>.
      </>,
      <>
        Read the wallet connection request before approving it.
      </>,
      <>
        Never connect your wallet because someone says you must
        <strong> claim, verify, synchronize or unlock</strong> funds.
      </>,
    ],
    verify:
      "Confirm that every connected DApp is one you recognize and intentionally use.",
  },

  {
    title: "Review and revoke token approvals",
    summary:
      "Token approvals can allow smart contracts to spend specified tokens from your wallet. Old or unnecessary approvals can increase your exposure.",
    steps: [
      <>
        Identify the <strong>token approvals</strong> associated with your
        wallet.
      </>,
      <>
        Review the <strong>token and spender</strong> for each approval.
      </>,
      <>
        Identify approvals you no longer need.
      </>,
      <>
        Revoke unnecessary approvals using a
        <strong> legitimate blockchain transaction</strong>.
      </>,
      <>
        Check the <strong>network and transaction details</strong> before
        signing the revocation.
      </>,
      <>
        Never sign a transaction simply because someone says it is necessary
        to <strong>secure your wallet</strong>.
      </>,
    ],
    verify:
      "Confirm that unnecessary approvals have been revoked and that remaining approvals belong to DApps you intentionally use.",
  },

  {
    title: "Read OKX Wallet security warnings",
    summary:
      "Wallet warnings and risk indicators can help identify potentially dangerous DApps, addresses or transactions. A warning should be treated as a reason to stop and investigate.",
    steps: [
      <>
        Open <strong>OKX Wallet</strong>.
      </>,
      <>
        Pay attention to any <strong>risk warning or security alert</strong>
        displayed during a wallet interaction.
      </>,
      <>
        Read the warning before selecting <strong>Confirm</strong>.
      </>,
      <>
        Verify the <strong>address, token, contract and network</strong>.
      </>,
      <>
        If the warning indicates serious risk, stop the transaction.
      </>,
      <>
        Do not ignore a warning because someone in a chat says the transaction
        is safe.
      </>,
    ],
    verify:
      "Before continuing after a warning, confirm that you understand the risk and have independently verified the action.",
  },

  {
    title: "Verify every transaction before signing",
    summary:
      "A wallet signature can authorize a transfer, token approval or smart-contract interaction. Never sign something simply because a website tells you to.",
    steps: [
      <>
        Stop before approving any <strong>transaction or signature</strong>.
      </>,
      <>
        Read the information displayed by <strong>OKX Wallet</strong>.
      </>,
      <>
        Confirm the <strong>recipient address</strong>.
      </>,
      <>
        Confirm the <strong>asset and amount</strong>.
      </>,
      <>
        Confirm the <strong>network</strong>.
      </>,
      <>
        Review any token approval or contract interaction being requested.
      </>,
      <>
        If you do not understand what you are signing, choose
        <strong> Reject</strong> rather than guessing.
      </>,
      <>
        For high-value transactions, independently verify the destination
        address through a trusted channel.
      </>,
    ],
    verify:
      "Only sign after you can explain what the transaction does, where the assets are going and why the action is necessary.",
  },

  {
    title: "Verify the network before sending assets",
    summary:
      "The same asset can exist on multiple blockchain networks. Selecting the wrong network can create serious recovery problems.",
    steps: [
      <>
        Select the correct <strong>asset</strong>.
      </>,
      <>
        Confirm the <strong>network</strong> you are using.
      </>,
      <>
        Confirm that the receiving wallet or exchange supports that exact
        <strong> network</strong>.
      </>,
      <>
        Obtain the destination address from a
        <strong> trusted source</strong>.
      </>,
      <>
        Check the <strong>amount</strong>.
      </>,
      <>
        Confirm any required <strong>memo or tag</strong>.
      </>,
      <>
        Review the final transaction details before signing.
      </>,
      <>
        For a significant transfer, consider sending a
        <strong> small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before signing, independently verify the recipient, asset, network, amount and any required memo or tag.",
  },

  {
    title: "Check the address before sending",
    summary:
      "A crypto transaction sent to the wrong address may be impossible to reverse. Never assume an address is correct simply because it was copied from a familiar conversation.",
    steps: [
      <>
        Obtain the destination address from a
        <strong> trusted source</strong>.
      </>,
      <>
        Verify that the address belongs to the
        <strong> intended recipient</strong>.
      </>,
      <>
        Compare the address carefully before confirming the transaction.
      </>,
      <>
        Check the <strong>beginning and ending characters</strong> where
        appropriate.
      </>,
      <>
        Be especially careful when copying addresses from messages or social
        media.
      </>,
      <>
        For important transfers, independently confirm the address through a
        trusted communication channel.
      </>,
    ],
    verify:
      "Confirm that the destination address belongs to the person, exchange or wallet you actually intended to send to.",
  },

  {
    title: "Be careful with unlimited token approvals",
    summary:
      "Some DApps request permission to spend a large or unlimited amount of a token. Understand the permission before signing it.",
    steps: [
      <>
        Read the <strong>token approval request</strong>.
      </>,
      <>
        Identify the <strong>token</strong>.
      </>,
      <>
        Identify the <strong>spender or smart contract</strong>.
      </>,
      <>
        Check whether the requested allowance is reasonable for the action
        you are performing.
      </>,
      <>
        Prefer a limited allowance when practical and supported.
      </>,
      <>
        Review existing approvals periodically.
      </>,
      <>
        Revoke permissions you no longer need.
      </>,
    ],
    verify:
      "Confirm that the DApp has only the token-spending permission you intentionally granted.",
  },

  {
    title: "Consider a hardware wallet for significant holdings",
    summary:
      "A hardware wallet can keep signing credentials isolated from an internet-connected device and can provide an additional security layer for substantial long-term holdings.",
    steps: [
      <>
        Decide whether the value of your holdings justifies a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Purchase the device from the
        <strong> manufacturer's legitimate source</strong>.
      </>,
      <>
        Initialize it according to the manufacturer's instructions.
      </>,
      <>
        Secure the hardware wallet's <strong>own recovery phrase</strong>.
      </>,
      <>
        Never enter your existing OKX Wallet seed phrase into a hardware
        wallet simply because someone says it will make your funds safer.
      </>,
      <>
        Connect the hardware wallet using the
        <strong> official supported process</strong>.
      </>,
      <>
        Verify important transactions on the hardware device before
        approving them.
      </>,
    ],
    verify:
      "Confirm that the hardware wallet generates and protects its own recovery credentials and that important transactions require the physical device.",
  },

  {
    title: "Keep OKX Wallet and your device updated",
    summary:
      "Current legitimate software helps reduce exposure to known vulnerabilities and ensures you receive current security improvements.",
    steps: [
      <>
        Update <strong>OKX Wallet</strong> through its legitimate application
        or extension source.
      </>,
      <>
        Keep your <strong>phone or computer</strong> updated.
      </>,
      <>
        Keep your browser updated if you use the
        <strong> OKX Wallet extension</strong>.
      </>,
      <>
        Avoid installing wallet software from unofficial websites.
      </>,
      <>
        Remove suspicious applications or browser extensions you do not
        recognize.
      </>,
    ],
    verify:
      "Confirm that OKX Wallet, your browser and your operating system are running current legitimate versions.",
  },

  {
    title: "Recognize fake OKX Wallet support",
    summary:
      "Scammers may impersonate OKX employees, wallet support or community administrators and ask for wallet credentials or funds.",
    steps: [
      <>
        Be suspicious of unexpected messages claiming to be
        <strong> OKX Support</strong>.
      </>,
      <>
        Never provide your <strong>Seed Phrase, Private Key, password or
        recovery credentials</strong>.
      </>,
      <>
        Never send funds to a supposed
        <strong> verification or recovery wallet</strong>.
      </>,
      <>
        Never enter recovery credentials into a website supplied by a
        stranger.
      </>,
      <>
        Open the official <strong>OKX application or website</strong>
        yourself when checking a security message.
      </>,
      <>
        Use OKX's official support channel when you genuinely need
        assistance.
      </>,
    ],
    verify:
      "Before accepting help, independently verify the request through OKX's official support resources.",
  },

  {
    title: "Recover a traditional seed-phrase wallet",
    summary:
      "If your OKX Wallet uses a traditional seed phrase, the phrase is the recovery credential for that wallet. Protect it before you ever need to restore access.",
    steps: [
      <>
        Install <strong>OKX Wallet</strong> from the official source.
      </>,
      <>
        Choose the option to <strong>import or restore an existing
        wallet</strong>.
      </>,
      <>
        Enter the <strong>Seed Phrase</strong> only inside the legitimate
        OKX Wallet application.
      </>,
      <>
        Enter every word in the <strong>correct order</strong>.
      </>,
      <>
        Set the required <strong>wallet password</strong>.
      </>,
      <>
        Confirm that the expected <strong>wallet addresses and balances</strong>
        appear.
      </>,
      <>
        Never send the seed phrase to anyone claiming to help with recovery.
      </>,
    ],
    verify:
      "Confirm that the restored wallet address matches the address you previously controlled before sending or receiving significant assets.",
  },

  {
    title: "If your Seed Phrase or Private Key is exposed",
    summary:
      "Changing a wallet password does not make an exposed seed phrase or private key safe again. Treat exposed recovery credentials as a potential compromise.",
    steps: [
      <>
        Stop using the compromised wallet for
        <strong> new deposits</strong>.
      </>,
      <>
        Do not enter the exposed credentials into another website.
      </>,
      <>
        Create a <strong>new wallet with new recovery credentials</strong>.
      </>,
      <>
        For significant holdings, consider using a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Independently verify the new wallet addresses.
      </>,
      <>
        Move remaining assets to the new wallet after carefully verifying
        every destination.
      </>,
      <>
        Review and revoke suspicious <strong>token approvals</strong>.
      </>,
      <>
        Never reuse the exposed <strong>Seed Phrase or Private Key</strong>.
      </>,
    ],
    verify:
      "Confirm that valuable assets are controlled by a new wallet with new recovery credentials and that the exposed credentials are no longer trusted.",
  },

  {
    title: "Secure your wallet after suspicious activity",
    summary:
      "If you signed something suspicious, connected to a malicious DApp or notice an unauthorized transaction, stop normal activity and investigate before doing anything else.",
    steps: [
      <>
        Stop signing <strong>transactions or messages</strong>.
      </>,
      <>
        Disconnect suspicious <strong>DApps and websites</strong>.
      </>,
      <>
        Review and revoke suspicious <strong>token approvals</strong>.
      </>,
      <>
        Check the wallet using a trusted <strong>block explorer</strong>.
      </>,
      <>
        Preserve suspicious <strong>transaction hashes and wallet
        addresses</strong>.
      </>,
      <>
        Secure your <strong>device</strong> if it may have contributed to the
        compromise.
      </>,
      <>
        If a Seed Phrase or Private Key was exposed, create a
        <strong> new wallet</strong>.
      </>,
      <>
        Move remaining assets only after independently verifying every
        destination.
      </>,
      <>
        Contact OKX through its <strong>official support channels</strong>
        when you need service-specific assistance.
      </>,
    ],
    verify:
      "Do not return valuable assets to a wallet whose Seed Phrase or Private Key may have been exposed.",
  },
];

export default function OKXWalletSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR OKX WALLET"
        title="Protect the keys, approvals and transactions that control your crypto."
      >
        OKX Wallet is a self-custody Web3 wallet. Protect the recovery method
        that applies to your wallet, verify every DApp interaction and never
        sign a transaction or message you do not understand.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>First, know which OKX Wallet you use.</strong>

          <p>
            OKX Wallet supports different wallet and account-management
            options. The security and recovery process can therefore depend
            on the wallet type and setup you selected.
          </p>

          <p>
            If your wallet uses a traditional
            <strong> Seed Phrase</strong>, protect it as the master recovery
            credential. If your wallet uses another supported recovery method,
            follow the recovery process provided for that specific wallet.
          </p>

          <Explain term="What should I never share?">
            Never share your Seed Phrase, Private Key, wallet password or
            sensitive recovery credentials. Legitimate support should not need
            these secrets simply to help with an ordinary wallet problem.
          </Explain>

          <Explain term="What if someone says my wallet needs verification?">
            Stop. Be suspicious of any website, message or person telling you
            to enter your Seed Phrase or Private Key to verify, synchronize,
            unlock or secure your wallet.
          </Explain>

          <Explain term="Does changing my wallet password protect an exposed Seed Phrase?">
            No. If someone has your Seed Phrase or Private Key, changing a
            local wallet password does not remove their control. The safer
            response is to create a new wallet with new recovery credentials
            and move assets after carefully verifying the destination.
          </Explain>

          <Explain term="What is a token approval?">
            A token approval gives a smart contract permission to operate
            specified tokens from your wallet. Review approvals regularly and
            revoke permissions you no longer need.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>OKX WALLET SECURITY</small>

          <h2>Protect the recovery method, then verify every interaction.</h2>

          <p>
            Work through these checks one at a time. Your wallet may provide
            warnings and security tools, but the final decision to connect,
            approve or sign remains yours.
          </p>
        </div>

        <div className="grid">
          {okxWalletGuides.map((guide) => (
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
            If you discover an unfamiliar transaction, unexpected approval,
            suspicious DApp connection or another sign that your wallet may be
            compromised, stop normal activity and move to the recovery
            process.
          </p>

          <a className="button primary" href="/emergency">
            I think my wallet is compromised →
          </a>
        </div>

        <div className="result">
          <strong>Still need help?</strong>

          <p>
            Never give your Seed Phrase, Private Key, password or recovery
            credentials to someone promising to fix your wallet. Use OKX's
            official support resources for service-specific wallet problems.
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
          <strong>OKX Wallet security is not a one-time task.</strong>

          <p>
            Review your approvals, connected DApps and transaction activity
            regularly, especially after using a new Web3 service or receiving
            a suspicious message.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>

          <BackToSecureAccounts />
        </div>
      </section>
    </main>
  );
}