import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const metamaskGuides = [
  {
    title: "Protect your Secret Recovery Phrase",
    summary:
      "Your Secret Recovery Phrase is the master key to a self-custody MetaMask wallet. Anyone who obtains it can potentially control the accounts derived from it.",
    steps: [
      <>
        Open <strong>MetaMask</strong> only through the official extension or
        mobile application.
      </>,
      <>
        Locate your wallet's <strong>Secret Recovery Phrase</strong> backup if
        you have not already secured it.
      </>,
      <>
        Write the phrase down carefully in the exact
        <strong> order</strong> in which MetaMask provides it.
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
        Never store the phrase in an ordinary email, screenshot, public note
        or internet-accessible document.
      </>,
      <>
        Never give the phrase to <strong>MetaMask Support or anyone else</strong>.
      </>,
    ],
    verify:
      "Confirm that you have a reliable backup of the correct Secret Recovery Phrase and that no untrusted person or online service has access to it.",
  },

  {
    title: "Never share your Secret Recovery Phrase",
    summary:
      "MetaMask will never need your Secret Recovery Phrase to troubleshoot an ordinary problem. Anyone requesting it is attempting to obtain control of your wallet.",
    steps: [
      <>
        Treat your <strong>Secret Recovery Phrase</strong> like the master key
        to your wallet.
      </>,
      <>
        Never enter it into a website because a pop-up or message tells you to
        <strong> verify your wallet</strong>.
      </>,
      <>
        Never send it through <strong>WhatsApp, Telegram, email or social
        media</strong>.
      </>,
      <>
        Never give it to someone claiming to be
        <strong> MetaMask Support</strong>.
      </>,
      <>
        Never enter it into a form supplied by an unknown person offering to
        recover your funds.
      </>,
      <>
        Only use the phrase when you are intentionally
        <strong> creating or restoring your own wallet</strong> through the
        legitimate MetaMask application.
      </>,
    ],
    verify:
      "If anyone has ever seen or received your Secret Recovery Phrase, treat the wallet as potentially compromised and follow the exposed-phrase response below.",
  },

  {
    title: "Use a strong MetaMask password",
    summary:
      "Your MetaMask password protects the local wallet installation on your device. It is important, but it is not a replacement for your Secret Recovery Phrase backup.",
    steps: [
      <>
        Open <strong>MetaMask</strong>.
      </>,
      <>
        Open the available <strong>Security & privacy</strong> or password
        settings.
      </>,
      <>
        Set a strong password that you do not reuse on another important
        account.
      </>,
      <>
        Avoid passwords based on easily guessed
        <strong> personal information</strong>.
      </>,
      <>
        Store the password securely if you use a password manager.
      </>,
      <>
        Never give the password to someone claiming to be
        <strong> MetaMask Support</strong>.
      </>,
      <>
        Remember that the password protects local access; the
        <strong> Secret Recovery Phrase</strong> remains fundamental to wallet
        recovery for traditional SRP-created wallets.
      </>,
    ],
    verify:
      "Lock MetaMask and unlock it again using your password or configured device authentication.",
  },

  {
    title: "Use biometric or device authentication when available",
    summary:
      "Where supported, MetaMask can use device authentication such as biometrics to make local wallet access more convenient without weakening your need to protect the recovery credentials.",
    steps: [
      <>
        Open <strong>MetaMask</strong> on your supported device.
      </>,
      <>
        Open <strong>Security & privacy</strong>.
      </>,
      <>
        Review the available <strong>biometric or device-unlock</strong>
        options.
      </>,
      <>
        Enable the feature if it is appropriate for your device.
      </>,
      <>
        Make sure your phone or computer itself has a strong
        <strong> screen lock</strong>.
      </>,
      <>
        Do not enable biometric access on a device that other people regularly
        use.
      </>,
    ],
    verify:
      "Lock MetaMask and confirm that the configured device authentication is required before wallet contents can be accessed.",
  },

  {
    title: "Use security alerts before connecting to websites",
    summary:
      "MetaMask provides security alerts and trust signals that can warn about malicious websites, addresses, tokens and potentially harmful activity.",
    steps: [
      <>
        Open <strong>MetaMask</strong>.
      </>,
      <>
        Review the available <strong>Security Alerts</strong> settings.
      </>,
      <>
        Keep security alerts enabled when the feature is available to you.
      </>,
      <>
        When connecting to a website, read the
        <strong> trust signal or warning</strong> shown by MetaMask.
      </>,
      <>
        Treat a <strong>Malicious</strong> warning as a serious reason to stop
        and investigate.
      </>,
      <>
        Remember that a missing <strong>Verified</strong> badge does not
        automatically mean a website is malicious.
      </>,
      <>
        Never ignore a warning simply because a person in a chat tells you
        that the site is safe.
      </>,
    ],
    verify:
      "Before connecting your wallet, confirm that you understand the security warning or trust signal displayed by MetaMask.",
  },

  {
    title: "Review connected websites and dapps",
    summary:
      "Connecting your wallet to a decentralized application gives that application permission to interact with your wallet in specific ways. Remove connections you no longer need.",
    steps: [
      <>
        Open <strong>MetaMask</strong>.
      </>,
      <>
        Find the section for <strong>connected sites</strong> or connected
        applications.
      </>,
      <>
        Review the websites and <strong>dapps</strong> connected to the wallet.
      </>,
      <>
        Identify applications you no longer use.
      </>,
      <>
        Disconnect unnecessary or unfamiliar sites.
      </>,
      <>
        Remember that disconnecting a site does not necessarily revoke every
        previously granted <strong>token approval</strong>.
      </>,
      <>
        Review token approvals separately when appropriate.
      </>,
    ],
    verify:
      "Confirm that the remaining connected websites are ones you recognize and intentionally use.",
  },

  {
    title: "Review and revoke token approvals",
    summary:
      "A token approval can allow a smart contract to spend specified tokens from your wallet. Old or unnecessary approvals can increase risk.",
    steps: [
      <>
        Identify the <strong>token approvals</strong> associated with your
        wallet.
      </>,
      <>
        Use a reputable blockchain explorer or approval-management tool that
        supports the network you are using.
      </>,
      <>
        Review the <strong>spender address</strong> and token associated with
        each approval.
      </>,
      <>
        Identify approvals you no longer need.
      </>,
      <>
        Revoke unnecessary approvals using a legitimate transaction.
      </>,
      <>
        Verify the <strong>network and transaction details</strong> before
        signing the revocation transaction.
      </>,
      <>
        Never sign a transaction merely because an unknown person tells you it
        is necessary to "secure" your wallet.
      </>,
    ],
    verify:
      "Confirm that unnecessary approvals have been revoked and that remaining approvals are associated with services you intentionally use.",
  },

  {
    title: "Verify every transaction before signing",
    summary:
      "A malicious website can ask your wallet to sign a transaction or message that does something very different from what you expected.",
    steps: [
      <>
        Stop before approving any <strong>transaction or signature</strong>.
      </>,
      <>
        Read the information MetaMask displays.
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
        <strong>Reject</strong> rather than guessing.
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
      "Crypto assets can exist on multiple networks. Sending through the wrong network or to an incompatible destination can create serious recovery problems.",
    steps: [
      <>
        Select the <strong>asset</strong> you intend to send.
      </>,
      <>
        Confirm the <strong>network</strong> you are currently using.
      </>,
      <>
        Confirm that the receiving wallet supports that exact network.
      </>,
      <>
        Copy the recipient address only from a
        <strong> trusted source</strong>.
      </>,
      <>
        Compare the beginning and ending characters of the address.
      </>,
      <>
        Check the <strong>amount</strong> carefully.
      </>,
      <>
        Confirm the transaction details in MetaMask before signing.
      </>,
      <>
        For a large transfer, consider sending a
        <strong>small test transaction</strong> first when practical.
      </>,
    ],
    verify:
      "Before signing, independently verify the recipient, asset, network and amount.",
  },

  {
    title: "Consider a hardware wallet for significant holdings",
    summary:
      "MetaMask recommends hardware wallets for long-term storage because the wallet's signing keys can remain isolated from an internet-connected computer.",
    steps: [
      <>
        Determine whether the value of your holdings justifies a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Purchase the device directly from the
        <strong> manufacturer's legitimate source</strong>.
      </>,
      <>
        Initialize the hardware wallet as a <strong>new wallet</strong> when
        setting it up.
      </>,
      <>
        Write down the hardware wallet's <strong>own recovery phrase</strong>
        according to the manufacturer's instructions.
      </>,
      <>
        Never enter an existing MetaMask Secret Recovery Phrase into a new
        hardware wallet simply to "make it safer."
      </>,
      <>
        Connect the hardware wallet to MetaMask using the official supported
        connection process.
      </>,
      <>
        Confirm transactions on the hardware device itself before approving
        them.
      </>,
    ],
    verify:
      "Confirm that the hardware wallet generates and protects its own recovery phrase and that transaction approvals require the physical device.",
  },

  {
    title: "Keep MetaMask and your device updated",
    summary:
      "Security updates can address vulnerabilities in MetaMask, browsers and operating systems.",
    steps: [
      <>
        Update <strong>MetaMask</strong> through its legitimate extension or
        mobile-app source.
      </>,
      <>
        Keep your <strong>browser</strong> updated if you use MetaMask
        Extension.
      </>,
      <>
        Keep your <strong>phone or computer operating system</strong> updated.
      </>,
      <>
        Avoid installing MetaMask from unofficial websites or links sent by
        strangers.
      </>,
      <>
        Remove suspicious browser extensions that could interfere with your
        wallet.
      </>,
      <>
        Restart the browser or device when necessary to complete legitimate
        security updates.
      </>,
    ],
    verify:
      "Confirm that MetaMask, your browser and your operating system are running current legitimate versions.",
  },

  {
    title: "Recognize fake MetaMask support",
    summary:
      "MetaMask warns that scammers frequently impersonate support staff and try to obtain Secret Recovery Phrases or private keys.",
    steps: [
      <>
        Remember that <strong>MetaMask does not have a phone support
        number</strong>.
      </>,
      <>
        Never respond to an unsolicited person claiming to be
        <strong> MetaMask Support</strong>.
      </>,
      <>
        Never give support personnel your <strong>Secret Recovery Phrase,
        private key or password</strong>.
      </>,
      <>
        Be suspicious of anyone asking you to send funds to a
        <strong> secure, recovery or verification wallet</strong>.
      </>,
      <>
        Do not click a "verify wallet" link sent through an unexpected email,
        social-media message or chat.
      </>,
      <>
        Open the official <strong>MetaMask Help Center</strong> yourself when
        you need assistance.
      </>,
    ],
    verify:
      "Before accepting help, independently open MetaMask's official support site rather than following a support link supplied by a stranger.",
  },

  {
    title: "Recover your wallet on a new device",
    summary:
      "A traditional MetaMask wallet can be restored using its Secret Recovery Phrase. The phrase must already be safely backed up before you need it.",
    steps: [
      <>
        Install <strong>MetaMask</strong> from its official source.
      </>,
      <>
        Choose the option to <strong>import or restore an existing
        wallet</strong>.
      </>,
      <>
        Enter your <strong>Secret Recovery Phrase</strong> only inside the
        legitimate MetaMask application.
      </>,
      <>
        Enter the words in the <strong>correct order</strong>.
      </>,
      <>
        Set a new strong <strong>MetaMask password</strong> for the new
        installation.
      </>,
      <>
        Check that your expected accounts and balances appear.
      </>,
      <>
        Remember that manually imported accounts may require their own
        <strong> private keys</strong> to be restored.
      </>,
    ],
    verify:
      "Confirm that the restored wallet addresses match the addresses you previously controlled before sending or receiving assets.",
  },

  {
    title: "If your Secret Recovery Phrase is exposed",
    summary:
      "An exposed Secret Recovery Phrase should be treated as a critical wallet compromise. Changing the MetaMask password does not make an exposed phrase safe again.",
    steps: [
      <>
        Stop using the compromised wallet for <strong>new deposits</strong>.
      </>,
      <>
        Do not enter the exposed phrase into another website or send it to
        anyone claiming to help.
      </>,
      <>
        Create a <strong>new wallet with a new Secret Recovery Phrase</strong>
        using a legitimate MetaMask installation.
      </>,
      <>
        For significant holdings, consider creating the new wallet using a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Independently verify the new wallet addresses.
      </>,
      <>
        Move remaining assets from the compromised wallet to the new wallet
        only after carefully verifying the destination.
      </>,
      <>
        Review and revoke <strong>token approvals</strong> associated with the
        compromised wallet where appropriate.
      </>,
      <>
        Never reuse the exposed <strong>Secret Recovery Phrase</strong>.
      </>,
    ],
    verify:
      "Confirm that valuable assets are controlled by a new wallet with a new recovery phrase and that the exposed phrase is no longer trusted.",
  },

  {
    title: "Secure your wallet after suspicious activity",
    summary:
      "If you signed something suspicious, connected to a malicious site or believe your wallet is compromised, treat the situation as urgent.",
    steps: [
      <>
        Stop signing <strong>transactions or messages</strong>.
      </>,
      <>
        Disconnect suspicious <strong>dapps and websites</strong>.
      </>,
      <>
        Review and revoke suspicious <strong>token approvals</strong>.
      </>,
      <>
        If the Secret Recovery Phrase may have been exposed, create a
        <strong> new wallet</strong>.
      </>,
      <>
        Move remaining assets to the new wallet after independently verifying
        every destination.
      </>,
      <>
        Check the blockchain using a trusted <strong>block explorer</strong>
        for unauthorized transactions.
      </>,
      <>
        Preserve relevant <strong>transaction hashes and wallet addresses</strong>
        if you need to investigate what happened.
      </>,
      <>
        Secure your <strong>device, browser and email account</strong> if they
        may have contributed to the compromise.
      </>,
      <>
        Contact MetaMask through its <strong>official support channel</strong>
        if you need help understanding the wallet or transaction.
      </>,
    ],
    verify:
      "Do not return valuable assets to a wallet whose Secret Recovery Phrase or private keys may have been exposed.",
  },
];

export default function MetaMaskSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR METAMASK WALLET"
        title="Protect the keys that control your crypto."
      >
        MetaMask is a self-custody wallet. That means you control the wallet
        and its recovery credentials. The most important security rule is
        simple: protect your Secret Recovery Phrase and never give it to
        anyone.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>This is not a normal account.</strong>

          <p>
            Unlike an exchange account, MetaMask does not have a central
            administrator who can simply reset your wallet for you. Your
            <strong> Secret Recovery Phrase</strong> is the foundation of a
            traditional MetaMask wallet.
          </p>

          <p>
            Anyone who controls that phrase can potentially control the
            accounts derived from it. MetaMask says it cannot recover an SRP
            for you if you lose it.
          </p>

          <Explain term="What should I never share?">
            Never share your Secret Recovery Phrase, private keys, MetaMask
            password or other wallet credentials. MetaMask says its support
            team will never ask for your Secret Recovery Phrase.
            </Explain>

          <Explain term="What if someone says my wallet needs verification?">
            Stop. Be suspicious of any website, message or person telling you
            to enter your Secret Recovery Phrase to verify, synchronize,
            unlock or secure your wallet. MetaMask warns that scammers commonly
            use fake support and phishing pages for exactly this purpose.
          </Explain>

          <Explain term="Does changing my password protect an exposed wallet?">
            No. If someone has your Secret Recovery Phrase or a private key,
            changing the local MetaMask password does not remove their control.
            The safer response is to create a new wallet with new credentials
            and move assets after carefully verifying the destination.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>METAMASK WALLET SECURITY</small>

          <h2>Protect the recovery phrase, then verify every interaction.</h2>

          <p>
            Work through these checks one at a time. With self-custody wallets,
            a single unsafe signature or exposed recovery credential can have
            consequences that cannot be reversed.
          </p>
        </div>

        <div className="grid">
          {metamaskGuides.map((guide) => (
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
    <strong>Metamask security is not a one-time task.</strong>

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