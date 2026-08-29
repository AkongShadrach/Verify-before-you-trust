import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const bitgetWalletGuides = [
  {
    title: "Protect your Seed Phrase or wallet recovery method",
    summary:
      "Bitget Wallet supports different wallet types. A traditional seed-phrase wallet uses a mnemonic phrase as the foundation of recovery, while Bitget also provides MPC and social-login wallet options.",
    steps: [
      <>
        Identify whether your <strong>Bitget Wallet</strong> is a
        seed-phrase wallet, MPC wallet or social-login wallet.
      </>,
      <>
        If you use a seed-phrase wallet, locate the wallet's
        <strong> backup and recovery</strong> section.
      </>,
      <>
        Write the seed phrase down carefully in the exact
        <strong> order</strong> shown by Bitget Wallet.
      </>,
      <>
        Keep the backup in a <strong>secure physical location</strong> that
        only you can access.
      </>,
      <>
        Consider keeping more than one secure physical backup if losing the
        only copy would put your wallet at risk.
      </>,
      <>
        Never store the phrase as an ordinary screenshot or leave it in an
        unprotected cloud document.
      </>,
      <>
        Never give the phrase to <strong>Bitget Wallet Support or anyone
        else</strong>.
      </>,
    ],
    verify:
      "Confirm that you know which Bitget Wallet recovery model you use and that your recovery method is safely backed up and inaccessible to untrusted people.",
  },

  {
    title: "Never share your Seed Phrase or Private Key",
    summary:
      "For a traditional Bitget Wallet, the seed phrase and private keys can control the wallet. Anyone who obtains them may be able to move the assets.",
    steps: [
      <>
        Treat your <strong>Seed Phrase</strong> and
        <strong> Private Key</strong> as the master credentials for the
        wallet.
      </>,
      <>
        Never enter them into a website because a message tells you to
        <strong> verify your wallet</strong>.
      </>,
      <>
        Never send them through <strong>WhatsApp, Telegram, email or social
        media</strong>.
      </>,
      <>
        Never give them to someone claiming to be
        <strong> Bitget Wallet Support</strong>.
      </>,
      <>
        Never enter them into a form supplied by an unknown person offering to
        recover your funds.
      </>,
      <>
        Only use recovery credentials when you are intentionally
        <strong> creating or restoring your own wallet</strong> through the
        legitimate Bitget Wallet application.
      </>,
    ],
    verify:
      "If anyone has ever seen or received your Seed Phrase or Private Key, treat the wallet as potentially compromised and follow the exposed-credential response below.",
  },

  {
    title: "Use a strong wallet password",
    summary:
      "Bitget Wallet uses password or authentication protections for wallet activity. A strong local security credential adds another barrier against unauthorized access to the device.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        Open the wallet's <strong>Security</strong> settings.
      </>,
      <>
        Set a strong password or wallet security credential where supported.
      </>,
      <>
        Do not reuse a password that protects another important account.
      </>,
      <>
        Avoid passwords based on easily guessed
        <strong> personal information</strong>.
      </>,
      <>
        Never give your wallet password to someone claiming to be
        <strong> Bitget Wallet Support</strong>.
      </>,
    ],
    verify:
      "Lock Bitget Wallet and confirm that your configured authentication is required before sensitive wallet activity can be performed.",
  },

  {
    title: "Enable biometric authentication",
    summary:
      "Bitget Wallet supports biometric protection such as facial or fingerprint verification on supported devices.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        Open your profile and then <strong>Settings</strong>.
      </>,
      <>
        Open the wallet's <strong>Security</strong> settings.
      </>,
      <>
        Find <strong>Biometric Payment</strong> or the available biometric
        security option.
      </>,
      <>
        Enable fingerprint or facial authentication where supported.
      </>,
      <>
        Make sure the phone itself has a strong
        <strong> screen lock</strong>.
      </>,
      <>
        Do not enable biometric wallet access on a device that other people
        regularly use.
      </>,
    ],
    verify:
      "Lock Bitget Wallet and confirm that the configured biometric authentication is required before protected wallet actions can be performed.",
  },

  {
    title: "Enable Google Authenticator where available",
    summary:
      "Bitget Wallet provides Google Authenticator as an additional security option for supported wallet configurations.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        Open your profile and then <strong>Settings</strong>.
      </>,
      <>
        Find the <strong>Google Authenticator</strong> security option.
      </>,
      <>
        Follow the setup instructions displayed by the legitimate Bitget
        Wallet application.
      </>,
      <>
        Store the authenticator setup or recovery information
        <strong> securely</strong> if Bitget provides it.
      </>,
      <>
        Never give a current authenticator code to another person.
      </>,
    ],
    verify:
      "Confirm that Google Authenticator is enabled and that the authenticator account is under your control.",
  },

  {
    title: "Review transaction records regularly",
    summary:
      "Regular transaction reviews can help you notice unauthorized transfers, approvals or other activity before the problem becomes larger.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        Review your recent <strong>transaction records</strong>.
      </>,
      <>
        Look for transfers, swaps or interactions you do not recognize.
      </>,
      <>
        Check the <strong>asset, amount, destination and network</strong> of
        suspicious activity.
      </>,
      <>
        Use the relevant blockchain explorer to investigate transactions when
        necessary.
      </>,
      <>
        Preserve suspicious <strong>transaction hashes and addresses</strong>
        if you need to investigate further.
      </>,
    ],
    verify:
      "Confirm that the recent wallet activity consists only of transactions and interactions you intentionally performed.",
  },

  {
    title: "Use Bitget Wallet's security warnings",
    summary:
      "Bitget Wallet uses security screening and risk alerts to identify potentially dangerous tokens, addresses and DApps. A warning should be treated as a reason to stop and investigate.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        When a security warning appears, read it before continuing.
      </>,
      <>
        Check the <strong>token, contract, address and network</strong>
        involved.
      </>,
      <>
        Treat a warning about a malicious or risky DApp as a serious reason
        to stop.
      </>,
      <>
        Do not ignore a warning because someone in a chat tells you that the
        transaction is safe.
      </>,
      <>
        Independently verify the website or DApp before continuing.
      </>,
    ],
    verify:
      "Before proceeding after a warning, confirm that you understand the risk and have independently verified the activity.",
  },

  {
    title: "Review connected DApps",
    summary:
      "Bitget Wallet checks DApps and can display risk alerts, but no automated security system can identify every malicious website or contract.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        Review the DApps and websites connected to the wallet.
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
        Read the wallet connection and transaction request carefully.
      </>,
      <>
        Never connect your wallet simply because someone says you must
        <strong> claim, verify or unlock</strong> funds.
      </>,
    ],
    verify:
      "Confirm that every connected DApp is one you recognize and intentionally use.",
  },

  {
    title: "Review and revoke token approvals",
    summary:
      "Bitget Wallet provides an Approvals tool that lets users review authorization records and revoke unnecessary permissions.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        Go to <strong>Wallet → … → Approvals</strong> where the feature is
        available.
      </>,
      <>
        Review the <strong>token and spender</strong> associated with each
        approval.
      </>,
      <>
        Identify approvals you no longer need.
      </>,
      <>
        Choose <strong>Revoke</strong> or edit the allowance where
        appropriate.
      </>,
      <>
        Review the network and transaction details before signing the
        revocation.
      </>,
      <>
        Never approve a revocation or security transaction that you did not
        intentionally initiate.
      </>,
    ],
    verify:
      "Confirm that unnecessary approvals have been revoked and that remaining approvals belong to DApps you intentionally trust.",
  },

  {
    title: "Verify every transaction before signing",
    summary:
      "A wallet signature can authorize a transaction, token approval or other interaction. Read what Bitget Wallet is asking you to sign before approving it.",
    steps: [
      <>
        Stop before approving any <strong>transaction or signature</strong>.
      </>,
      <>
        Read the information displayed by Bitget Wallet.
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
    title: "Avoid unlimited token allowances",
    summary:
      "When a DApp asks for token approval, an unlimited allowance can give a contract broader spending permission than you actually need.",
    steps: [
      <>
        Read the <strong>approval request</strong> before signing.
      </>,
      <>
        Identify the <strong>token</strong> being approved.
      </>,
      <>
        Identify the <strong>spender or contract</strong>.
      </>,
      <>
        Check whether the requested allowance is reasonable.
      </>,
      <>
        Prefer a limited allowance when the DApp does not require unlimited
        spending permission.
      </>,
      <>
        Review existing approvals periodically.
      </>,
      <>
        Revoke permissions that you no longer need.
      </>,
    ],
    verify:
      "Confirm that the DApp has only the permission you intended to grant.",
  },

  {
    title: "Verify the network before sending assets",
    summary:
      "Crypto assets can exist on multiple networks. Sending through the wrong network can create serious recovery problems.",
    steps: [
      <>
        Select the <strong>asset</strong> you intend to send.
      </>,
      <>
        Confirm the <strong>network</strong> you are using.
      </>,
      <>
        Confirm that the receiving wallet or exchange supports that exact
        network.
      </>,
      <>
        Copy the recipient address only from a
        <strong> trusted source</strong>.
      </>,
      <>
        Check the <strong>amount</strong> carefully.
      </>,
      <>
        Confirm any required <strong>memo or tag</strong>.
      </>,
      <>
        Review the final transaction details before signing.
      </>,
      <>
        For a large transfer, consider sending a
        <strong> small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before signing, independently verify the recipient, asset, network, amount and any required memo or tag.",
  },

  {
    title: "Consider a hardware wallet for significant holdings",
    summary:
      "For substantial long-term holdings, separating signing keys from an internet-connected device can reduce exposure to some online threats.",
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
        Initialize the hardware wallet as a <strong>new wallet</strong>
        according to the manufacturer's instructions.
      </>,
      <>
        Secure the hardware wallet's <strong>own recovery phrase</strong>.
      </>,
      <>
        Never enter an existing Bitget Wallet seed phrase into a hardware
        wallet simply because someone says it will make the wallet safer.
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
    title: "Keep Bitget Wallet and your device updated",
    summary:
      "Bitget Wallet recommends using the latest application version so you receive current security patches and features.",
    steps: [
      <>
        Open <strong>Bitget Wallet</strong>.
      </>,
      <>
        Open your profile and then <strong>Settings</strong>.
      </>,
      <>
        Open <strong>About Bitget Wallet</strong>.
      </>,
      <>
        Check whether a newer legitimate version is available.
      </>,
      <>
        Install updates only through the
        <strong> official Bitget Wallet source</strong>.
      </>,
      <>
        Keep your <strong>phone, computer and browser</strong> updated as
        well.
      </>,
      <>
        Remove suspicious applications or browser extensions.
      </>,
    ],
    verify:
      "Confirm that Bitget Wallet and the device you use to access it are running current legitimate software.",
  },

  {
    title: "Protect against fake Bitget Wallet support",
    summary:
      "Scammers can impersonate Bitget Wallet staff, partners or community administrators and use the Bitget name to request funds or wallet credentials.",
    steps: [
      <>
        Be suspicious of unexpected messages claiming to be
        <strong> Bitget Wallet Support</strong>.
      </>,
      <>
        Never provide your <strong>seed phrase, private key, password or
        sensitive recovery information</strong>.
      </>,
      <>
        Never send funds to a supposed <strong>verification, recovery or
        secure wallet</strong>.
      </>,
      <>
        Do not trust an "official partner" claim simply because someone uses
        Bitget Wallet branding.
      </>,
      <>
        Do not follow wallet-recovery links supplied by strangers.
      </>,
      <>
        Open the official <strong>Bitget Wallet website or app</strong>
        yourself when checking a claim.
      </>,
    ],
    verify:
      "Before accepting help or acting on a security message, independently verify it through Bitget Wallet's official channels.",
  },

  {
    title: "Recover a traditional seed-phrase wallet",
    summary:
      "If you use a traditional Bitget Wallet seed-phrase wallet, the seed phrase is the recovery credential. Protect it before you need to restore the wallet.",
    steps: [
      <>
        Install <strong>Bitget Wallet</strong> from the official source.
      </>,
      <>
        Choose the option to <strong>import or restore</strong> an existing
        wallet.
      </>,
      <>
        Enter the wallet's <strong>Seed Phrase</strong> only inside the
        legitimate Bitget Wallet application.
      </>,
      <>
        Enter every word in the <strong>correct order</strong>.
      </>,
      <>
        Set a strong wallet password or security credential.
      </>,
      <>
        Confirm that the expected <strong>wallet address and balances</strong>
        appear.
      </>,
      <>
        Never send the seed phrase to anyone who claims to be helping with
        the recovery.
      </>,
    ],
    verify:
      "Confirm that the restored wallet address matches the address you previously controlled before sending or receiving significant assets.",
  },

  {
    title: "If your Seed Phrase or Private Key is exposed",
    summary:
      "Changing a local wallet password does not make an exposed seed phrase or private key safe again. Treat exposed credentials as a potential wallet compromise.",
    steps: [
      <>
        Stop using the compromised wallet for
        <strong> new deposits</strong>.
      </>,
      <>
        Do not enter the exposed credentials into another website.
      </>,
      <>
        Create a <strong>new wallet with new recovery credentials</strong>
        using a legitimate Bitget Wallet installation.
      </>,
      <>
        For significant holdings, consider using a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Independently verify the new wallet addresses.
      </>,
      <>
        Move remaining assets from the compromised wallet to the new wallet
        after carefully verifying every destination.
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
      "If you signed something suspicious, connected to a malicious DApp or notice an unauthorized transaction, stop normal activity and investigate first.",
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
        Check the blockchain using a trusted
        <strong> block explorer</strong>.
      </>,
      <>
        Preserve suspicious <strong>transaction hashes and wallet
        addresses</strong>.
      </>,
      <>
        Secure your <strong>device and Bitget Wallet account</strong> if
        either may have been involved.
      </>,
      <>
        If the Seed Phrase or Private Key may have been exposed, create a
        <strong> new wallet</strong>.
      </>,
      <>
        Move remaining assets only after independently verifying every
        destination.
      </>,
      <>
        Contact Bitget Wallet through its
        <strong> official support channels</strong> when you need
        service-specific assistance.
      </>,
    ],
    verify:
      "Do not return valuable assets to a wallet whose Seed Phrase or Private Key may have been exposed.",
  },
];

export default function BitgetWalletSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR BITGET WALLET"
        title="Protect the keys, approvals and transactions that control your crypto."
      >
        Bitget Wallet is a self-custody Web3 wallet with multiple wallet
        security options. Protect the recovery method that applies to your
        wallet, verify every DApp interaction and never sign something you do
        not understand.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>First, know which Bitget Wallet you use.</strong>

          <p>
            Bitget Wallet supports different wallet models, including
            traditional <strong>seed-phrase wallets</strong> and
            <strong> keyless/MPC or social-login options</strong>. The
            recovery process is therefore not identical for every Bitget
            Wallet.
          </p>

          <p>
            If you use a traditional seed-phrase wallet, your Seed Phrase is
            the foundation of recovery. If you use an MPC or social-login
            wallet, follow the recovery method provided for that specific
            wallet.
          </p>

          <Explain term="What should I never share?">
            Never share your Seed Phrase, Private Key, wallet password or
            sensitive recovery credentials. Bitget Wallet will not need your
            secret wallet credentials simply to provide ordinary support.
          </Explain>

          <Explain term="What if someone says my wallet needs verification?">
            Stop. Be suspicious of any website, message or person telling you
            to enter your Seed Phrase or Private Key to verify, synchronize,
            unlock or secure your wallet. Bitget Wallet specifically warns
            users about impersonation and requests for private keys, seed
            phrases and signing approvals.
          </Explain>

          <Explain term="Does changing my wallet password protect an exposed Seed Phrase?">
            No. If someone has your Seed Phrase or Private Key, changing the
            local wallet password does not remove their ability to control the
            wallet. Create a new wallet with new recovery credentials and move
            assets after carefully verifying the destination.
          </Explain>

          <Explain term="What is a token approval?">
            A token approval allows a DApp or smart contract to operate
            specified tokens from your wallet within the permission you grant.
            Review approvals regularly and revoke permissions you no longer
            need.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>BITGET WALLET SECURITY</small>

          <h2>Protect the recovery method, then verify every interaction.</h2>

          <p>
            Work through these checks one at a time. Your wallet can warn you
            about risky activity, but the final decision to connect, approve
            or sign remains yours.
          </p>
        </div>

        <div className="grid">
          {bitgetWalletGuides.map((guide) => (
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
            credentials to someone promising to fix your wallet. Use Bitget
            Wallet's official support resources for service-specific problems.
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
          <strong>Bitget Wallet security is not a one-time task.</strong>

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