import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const trustWalletGuides = [
  {
    title: "Back up your Secret Phrase",
    summary:
      "Trust Wallet is self-custody. Your Secret Phrase or private keys are what give you control over the wallet and its assets.",
    steps: [
      <>
        Open <strong>Trust Wallet</strong> only through the official mobile app
        or browser extension.
      </>,
      <>
        Open the wallet you want to protect.
      </>,
      <>
        Locate the wallet's <strong>Secret Phrase</strong> backup option.
      </>,
      <>
        Write the phrase down carefully in the exact
        <strong> order</strong> provided by Trust Wallet.
      </>,
      <>
        Store the backup in a <strong>secure physical location</strong> that
        only you can access.
      </>,
      <>
        Consider keeping a second secure physical backup if losing the only
        copy would permanently affect access.
      </>,
      <>
        Never store your Secret Phrase in an ordinary email, public note,
        screenshot or unsecured cloud document.
      </>,
    ],
    verify:
      "Confirm that your Secret Phrase is backed up correctly and that no untrusted person or service can access it.",
  },

  {
    title: "Never share your Secret Phrase or private key",
    summary:
      "Trust Wallet cannot protect you if another person obtains the credentials that control your self-custody wallet.",
    steps: [
      <>
        Treat your <strong>Secret Phrase and private keys</strong> as
        confidential wallet credentials.
      </>,
      <>
        Never send them through <strong>WhatsApp, Telegram, email or social
        media</strong>.
      </>,
      <>
        Never enter them into a website because someone tells you to
        <strong> verify or synchronize your wallet</strong>.
      </>,
      <>
        Never give them to someone claiming to be
        <strong> Trust Wallet Support</strong>.
      </>,
      <>
        Never enter your Secret Phrase into a form supplied by an unknown
        person offering to recover your funds.
      </>,
      <>
        Only use your recovery credentials when you intentionally restore your
        own wallet through the legitimate Trust Wallet application.
      </>,
    ],
    verify:
      "If another person has ever seen or received your Secret Phrase or private key, treat the wallet as potentially compromised.",
  },

  {
    title: "Set a strong wallet password or device lock",
    summary:
      "Your local wallet password or device authentication protects access to the wallet installation, while your Secret Phrase remains the critical recovery credential.",
    steps: [
      <>
        Open <strong>Trust Wallet</strong>.
      </>,
      <>
        Open the available <strong>Security</strong> settings.
      </>,
      <>
        Set a strong <strong>wallet password or passcode</strong> where your
        version of Trust Wallet provides one.
      </>,
      <>
        Avoid using a password or PIN that another person can easily guess.
      </>,
      <>
        Protect your phone or computer with a strong
        <strong> device screen lock</strong>.
      </>,
      <>
        Enable supported <strong>biometric authentication</strong> if
        appropriate for your device.
      </>,
      <>
        Never give your wallet password to someone claiming to provide
        technical support.
      </>,
    ],
    verify:
      "Lock Trust Wallet and confirm that the configured authentication is required before the wallet can be accessed.",
  },

  {
    title: "Use encrypted cloud backup carefully",
    summary:
      "Trust Wallet provides encrypted cloud backup options for supported wallets. Use the feature only if you understand what is being backed up and how the recovery protection works.",
    steps: [
      <>
        Open <strong>Trust Wallet</strong>.
      </>,
      <>
        Review the available <strong>cloud backup</strong> or wallet-backup
        settings.
      </>,
      <>
        Read the recovery instructions before enabling the feature.
      </>,
      <>
        Make sure the <strong>Apple or Google account</strong> used for the
        backup is itself strongly protected.
      </>,
      <>
        Enable <strong>multi-factor authentication</strong> on that platform
        account where available.
      </>,
      <>
        Never share the backup password or recovery information with another
        person.
      </>,
      <>
        Keep an independent secure backup of your recovery information where
        Trust Wallet's instructions require one.
      </>,
    ],
    verify:
      "Confirm that you understand how your encrypted backup is protected and that the account controlling the backup is secure.",
  },

  {
    title: "Keep Trust Wallet updated",
    summary:
      "Updates can provide security improvements and protect against vulnerabilities in the wallet and connected software.",
    steps: [
      <>
        Check the official <strong>App Store or Google Play</strong> for Trust
        Wallet updates.
      </>,
      <>
        If you use the browser extension, update it through the
        <strong> official browser extension source</strong>.
      </>,
      <>
        Keep your phone, browser and operating system updated.
      </>,
      <>
        Do not install Trust Wallet from an unofficial website or an unexpected
        link.
      </>,
      <>
        Remove suspicious browser extensions or applications that could
        interfere with your wallet.
      </>,
    ],
    verify:
      "Confirm that Trust Wallet and your underlying device or browser are running current legitimate versions.",
  },

  {
    title: "Use Trust Wallet Security Scanner",
    summary:
      "Trust Wallet provides security warnings and scanning features that can help identify potentially risky transactions, addresses and dApp interactions.",
    steps: [
      <>
        Open <strong>Trust Wallet</strong>.
      </>,
      <>
        Start the transaction or dApp interaction you want to review.
      </>,
      <>
        Read the available <strong>Security Scanner or risk warning</strong>.
      </>,
      <>
        Pay attention to warnings involving suspicious addresses,
        <strong> malicious contracts or risky approvals</strong>.
      </>,
      <>
        If Trust Wallet presents a serious warning, stop rather than
        automatically approving the transaction.
      </>,
      <>
        Independently verify the destination and purpose of the transaction.
      </>,
      <>
        Remember that a security warning system is a helpful signal, not a
        substitute for your own verification.
      </>,
    ],
    verify:
      "Before signing, confirm that you understand the warning and can independently verify the transaction or dApp.",
  },

  {
    title: "Review and revoke token approvals",
    summary:
      "Trust Wallet now provides built-in approval management so you can review and revoke token permissions without relying on an external approval website.",
    steps: [
      <>
        Open the latest version of <strong>Trust Wallet</strong>.
      </>,
      <>
        Open the <strong>Assets</strong> section.
      </>,
      <>
        Select the <strong>Approvals</strong> tab.
      </>,
      <>
        Review the active token approvals displayed.
      </>,
      <>
        Check which <strong>dApp or contract</strong> has access to each token.
      </>,
      <>
        Look for approvals you no longer need or that Trust Wallet flags as
        risky.
      </>,
      <>
        Select <strong>Revoke</strong> for an approval you no longer trust.
      </>,
      <>
        Review and approve the blockchain transaction required to revoke the
        permission.
      </>,
    ],
    verify:
      "Return to Approvals and confirm that unnecessary permissions have been removed.",
  },

  {
    title: "Review connected dApps",
    summary:
      "Connecting a wallet to a dApp creates an active relationship that should be reviewed and disconnected when no longer needed.",
    steps: [
      <>
        Open <strong>Trust Wallet</strong>.
      </>,
      <>
        Review your connected <strong>dApps or WalletConnect sessions</strong>.
      </>,
      <>
        Identify services you no longer use.
      </>,
      <>
        Disconnect unnecessary sessions.
      </>,
      <>
        Verify the <strong>dApp URL</strong> before reconnecting to it later.
      </>,
      <>
        Remember that disconnecting a dApp does not necessarily revoke token
        approvals that were previously granted.
      </>,
      <>
        Review the <strong>Approvals</strong> section separately.
      </>,
    ],
    verify:
      "Confirm that remaining dApp connections are ones you recognize and intentionally use.",
  },

  {
    title: "Verify every transaction before signing",
    summary:
      "A dApp may request a transaction, approval or signature that does something very different from what you expected.",
    steps: [
      <>
        Stop before approving any <strong>transaction or signature</strong>.
      </>,
      <>
        Read the information displayed by <strong>Trust Wallet</strong>.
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
        Review any token approval or smart-contract interaction being
        requested.
      </>,
      <>
        If you do not understand what the transaction does, select
        <strong> Reject</strong>.
      </>,
      <>
        For a large transaction, independently verify the destination before
        signing.
      </>,
    ],
    verify:
      "Only sign after you can explain what the transaction does, where the assets are going and why the action is necessary.",
  },

  {
    title: "Verify the network before sending crypto",
    summary:
      "The same asset can exist on different blockchain networks. Selecting the wrong network can cause serious transfer problems.",
    steps: [
      <>
        Select the <strong>asset</strong> you intend to send.
      </>,
      <>
        Confirm the <strong>network</strong> currently selected.
      </>,
      <>
        Confirm that the receiving wallet supports that exact network.
      </>,
      <>
        Copy the destination address only from a
        <strong> trusted source</strong>.
      </>,
      <>
        Compare the beginning and ending characters of the destination
        address.
      </>,
      <>
        Check the <strong>amount</strong> carefully.
      </>,
      <>
        Review the transaction details inside Trust Wallet before confirming.
      </>,
      <>
        For a high-value transfer, consider a
        <strong> small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before signing, independently verify the recipient, asset, network and amount.",
  },

  {
    title: "Use a hardware wallet for significant holdings",
    summary:
      "A hardware wallet can provide another layer of protection by keeping signing keys isolated from an internet-connected computer.",
    steps: [
      <>
        Consider whether your holdings justify a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Purchase the device through the
        <strong> manufacturer's legitimate source</strong>.
      </>,
      <>
        Initialize it as a <strong>new wallet</strong> according to the
        manufacturer's instructions.
      </>,
      <>
        Securely record the hardware wallet's
        <strong> own recovery phrase</strong>.
      </>,
      <>
        Never enter your existing Trust Wallet Secret Phrase into a new
        hardware wallet simply to make it "safer."
      </>,
      <>
        Connect the hardware wallet to Trust Wallet using its official
        supported connection process.
      </>,
      <>
        Confirm important transactions on the hardware device itself.
      </>,
    ],
    verify:
      "Confirm that the hardware wallet has its own recovery credentials and that important transaction approvals require the physical device.",
  },

  {
    title: "Recognize fake Trust Wallet support",
    summary:
      "Self-custody scams frequently rely on fake support agents who ask for recovery phrases, private keys or transfers to supposed recovery wallets.",
    steps: [
      <>
        Never give your <strong>Secret Phrase or private key</strong> to
        someone claiming to be Trust Wallet Support.
      </>,
      <>
        Be suspicious of unsolicited messages offering to
        <strong> recover, unlock or validate your wallet</strong>.
      </>,
      <>
        Never send crypto to a supposed <strong>secure or recovery wallet</strong>
        because someone tells you to.
      </>,
      <>
        Do not enter your recovery phrase into a website sent by an unknown
        person.
      </>,
      <>
        Do not install <strong>remote-access software</strong> because a
        stranger claims to be helping with Trust Wallet.
      </>,
      <>
        Open Trust Wallet's official support resources yourself when help is
        required.
      </>,
    ],
    verify:
      "Before accepting support, independently open Trust Wallet's official support site rather than following a link supplied by a stranger.",
  },

  {
    title: "Restore your wallet on a new device",
    summary:
      "A self-custody wallet can be restored when you have securely preserved the correct recovery credentials.",
    steps: [
      <>
        Install <strong>Trust Wallet</strong> from its official source.
      </>,
      <>
        Choose the option to <strong>restore or import an existing wallet</strong>.
      </>,
      <>
        Enter your <strong>Secret Phrase</strong> only inside the legitimate
        Trust Wallet application.
      </>,
      <>
        Enter the words in the <strong>correct order</strong>.
      </>,
      <>
        Set a new strong <strong>wallet password</strong> if Trust Wallet
        asks you to create one.
      </>,
      <>
        Confirm that your expected <strong>wallet addresses</strong> appear.
      </>,
      <>
        Check your expected balances before making any transaction.
      </>,
    ],
    verify:
      "Confirm that the restored wallet addresses match the addresses you previously controlled before sending or receiving assets.",
  },

  {
    title: "If your Secret Phrase is exposed",
    summary:
      "An exposed Secret Phrase should be treated as a critical wallet compromise. Changing the local password does not make the exposed phrase safe again.",
    steps: [
      <>
        Stop using the compromised wallet for <strong>new deposits</strong>.
      </>,
      <>
        Do not enter the exposed phrase into another website or send it to
        anyone claiming to help.
      </>,
      <>
        Create a <strong>new wallet with a new Secret Phrase</strong>.
      </>,
      <>
        For significant holdings, consider using a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Independently verify the new wallet's addresses.
      </>,
      <>
        Move remaining assets to the new wallet after carefully verifying the
        destination.
      </>,
      <>
        Review and revoke suspicious <strong>token approvals</strong> on the
        old wallet.
      </>,
      <>
        Never reuse the exposed <strong>Secret Phrase</strong>.
      </>,
    ],
    verify:
      "Confirm that valuable assets are controlled by a new wallet with a new recovery phrase and that the exposed phrase is no longer trusted.",
  },

  {
    title: "Secure your wallet after suspicious activity",
    summary:
      "If you signed something suspicious, connected to a malicious dApp or noticed unauthorized transactions, treat the wallet as potentially compromised.",
    steps: [
      <>
        Stop signing <strong>transactions or messages</strong>.
      </>,
      <>
        Disconnect suspicious <strong>dApps and WalletConnect sessions</strong>.
      </>,
      <>
        Review the <strong>Approvals</strong> section.
      </>,
      <>
        Revoke suspicious or unnecessary <strong>token approvals</strong>.
      </>,
      <>
        If the Secret Phrase may have been exposed, create a
        <strong> new wallet</strong>.
      </>,
      <>
        Move remaining assets to the new wallet only after independently
        verifying every destination.
      </>,
      <>
        Review the blockchain using a trusted
        <strong> block explorer</strong>.
      </>,
      <>
        Preserve relevant <strong>transaction hashes and wallet addresses</strong>
        for investigation.
      </>,
      <>
        Secure the <strong>device, browser and accounts</strong> used to access
        the wallet.
      </>,
      <>
        Contact Trust Wallet through its <strong>official support channel</strong>
        if you need assistance understanding the wallet or transaction.
      </>,
    ],
    verify:
      "Do not return valuable assets to a wallet whose Secret Phrase or private keys may have been exposed.",
  },
];

export default function TrustWalletSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR TRUST WALLET"
        title="Protect the wallet that puts you in control."
      >
        Trust Wallet is a self-custody wallet. You control the recovery
        credentials and private keys, so protecting them, verifying what you
        sign and reviewing dApp permissions are central to protecting your
        crypto.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>This is a self-custody wallet.</strong>

          <p>
            Trust Wallet does not control your private keys or Secret Phrase.
            That means you are responsible for protecting the credentials that
            control your assets.
          </p>

          <p>
            Trust Wallet currently provides additional security features such
            as <strong>Security Scanner</strong>, encrypted cloud backups,
            hardware-wallet support and built-in token-approval management.
          </p>

          <Explain term="What should I never share?">
            Never share your Trust Wallet Secret Phrase, private key, wallet
            password or other recovery credentials. Treat them as the keys to
            your crypto.
          </Explain>

          <Explain term="What if someone says my wallet needs verification?">
            Stop. Be suspicious of any person or website asking you to enter
            your Secret Phrase to verify, synchronize, unlock or protect your
            wallet. Never send crypto to a supposed recovery or security
            wallet.
          </Explain>

          <Explain term="Does disconnecting a dApp revoke its token approval?">
            Not necessarily. Disconnecting a dApp and revoking a token
            approval are different actions. Trust Wallet now provides an
            Approvals section where supported so you can review and revoke
            permissions directly.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>TRUST WALLET SECURITY</small>

          <h2>Protect the recovery phrase, then verify every interaction.</h2>

          <p>
            Work through these checks one at a time. With self-custody wallets,
            a single exposed recovery credential or unsafe transaction can
            have consequences that may not be reversible.
          </p>
        </div>

        <div className="grid">
          {trustWalletGuides.map((guide) => (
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
    <strong>Trustwallet is not a one-time task.</strong>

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