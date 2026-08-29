import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const phantomGuides = [
  {
    title: "Protect your Secret Recovery Phrase",
    summary:
      "Your Secret Recovery Phrase is a master credential for a recovery-phrase wallet. Anyone who obtains it can potentially control the wallet and its assets.",
    steps: [
      <>
        Open <strong>Phantom</strong> only through the official app or browser
        extension.
      </>,
      <>
        If your wallet uses a Secret Recovery Phrase, locate the
        <strong> recovery phrase backup</strong> option.
      </>,
      <>
        Write the phrase down carefully in the exact
        <strong> order</strong> provided by Phantom.
      </>,
      <>
        Store it in a <strong>secure offline location</strong> that only you
        can access.
      </>,
      <>
        Consider maintaining a second secure physical backup if losing the
        only copy would permanently affect access.
      </>,
      <>
        Never store the phrase in a screenshot, ordinary notes app, email or
        unsecured cloud storage.
      </>,
    ],
    verify:
      "Confirm that your recovery phrase is correctly backed up offline and that no untrusted person or service can access it.",
  },

  {
    title: "Never share your Secret Recovery Phrase or private key",
    summary:
      "Phantom Support cannot recover or replace your Secret Recovery Phrase or private keys. Anyone asking for them should be treated as suspicious.",
    steps: [
      <>
        Treat your <strong>Secret Recovery Phrase and private keys</strong> as
        confidential wallet credentials.
      </>,
      <>
        Never send them through <strong>WhatsApp, Telegram, email or social
        media</strong>.
      </>,
      <>
        Never enter them into a website because someone says you need to
        <strong> verify or synchronize your wallet</strong>.
      </>,
      <>
        Never give them to someone claiming to be
        <strong> Phantom Support</strong>.
      </>,
      <>
        Never send crypto to a supposed <strong>recovery or secure wallet</strong>
        because someone tells you to.
      </>,
      <>
        Remember that Phantom Support will never ask for your
        <strong> recovery phrase or private key</strong>.
      </>,
    ],
    verify:
      "If anyone has ever seen or received your recovery phrase or private key, treat the wallet as potentially compromised.",
  },

  {
    title: "Protect Google or Apple wallet credentials",
    summary:
      "Phantom can create wallets using Google or Apple accounts. In that setup, the security of the associated account becomes part of your wallet's security boundary.",
    steps: [
      <>
        Identify the <strong>Google or Apple account</strong> associated with
        your Phantom wallet.
      </>,
      <>
        Enable strong <strong>multi-factor authentication</strong> on that
        account where available.
      </>,
      <>
        Use a strong, unique <strong>account password</strong>.
      </>,
      <>
        Review the Google or Apple account's
        <strong> active devices and sessions</strong>.
      </>,
      <>
        Remove devices or sessions you do not recognize.
      </>,
      <>
        Keep the recovery methods for the Google or Apple account current and
        under your control.
      </>,
      <>
        Never give another person access to the account used to restore your
        Phantom wallet.
      </>,
    ],
    verify:
      "Confirm that the Google or Apple account used with Phantom is protected by strong authentication and contains no unfamiliar sessions.",
  },

  {
    title: "Set a strong Phantom password or PIN",
    summary:
      "Phantom may use a local password or PIN depending on how the wallet was created and which device you use.",
    steps: [
      <>
        Open <strong>Phantom</strong>.
      </>,
      <>
        Open <strong>Settings → Security & Privacy</strong>.
      </>,
      <>
        Review the available <strong>password, PIN or device-security</strong>
        options.
      </>,
      <>
        Use a password or PIN that another person cannot easily guess.
      </>,
      <>
        Avoid using your <strong>banking PIN, birthday or phone number</strong>
        as your wallet PIN.
      </>,
      <>
        Protect the underlying phone or computer with a strong
        <strong> screen lock</strong>.
      </>,
    ],
    verify:
      "Lock Phantom and confirm that your configured local authentication is required before the wallet can be accessed.",
  },

  {
    title: "Enable Auto-Lock",
    summary:
      "Auto-Lock reduces the time an unattended Phantom session remains accessible on your device.",
    steps: [
      <>
        Open <strong>Phantom</strong>.
      </>,
      <>
        Go to <strong>Settings → Security & Privacy</strong>.
      </>,
      <>
        Find <strong>Auto-Lock</strong>.
      </>,
      <>
        Choose an appropriate automatic-lock period.
      </>,
      <>
        Use a shorter period on devices that may be left unattended.
      </>,
      <>
        Make sure your underlying <strong>device screen lock</strong> is also
        enabled.
      </>,
    ],
    verify:
      "Leave Phantom inactive for the configured period and confirm that it locks as expected.",
  },

  {
    title: "Review connected apps",
    summary:
      "Connected applications can interact with your wallet. Phantom recommends disconnecting applications you do not recognize or no longer trust.",
    steps: [
      <>
        Open <strong>Phantom</strong>.
      </>,
      <>
        Select your <strong>profile avatar</strong>.
      </>,
      <>
        Go to <strong>Settings → Connected Apps</strong>.
      </>,
      <>
        Review every connected application.
      </>,
      <>
        Identify applications you no longer use.
      </>,
      <>
        Disconnect unfamiliar or unnecessary applications.
      </>,
      <>
        If you are unsure which connections are safe, consider
        <strong> disconnecting all</strong> and reconnecting only trusted
        applications later.
      </>,
    ],
    verify:
      "Confirm that every remaining connected application is one you recognize and intentionally use.",
  },

  {
    title: "Understand the difference between disconnecting and revoking",
    summary:
      "Disconnecting an application does not necessarily remove spending permissions that were already granted to it.",
    steps: [
      <>
        Review your <strong>Connected Apps</strong>.
      </>,
      <>
        Disconnect applications you no longer trust.
      </>,
      <>
        Separately review <strong>token approvals</strong>.
      </>,
      <>
        On Solana, use a trusted approval-revocation tool when appropriate.
      </>,
      <>
        On EVM networks, review smart-contract approvals using a trusted
        approval-management tool.
      </>,
      <>
        Revoke permissions you no longer need.
      </>,
      <>
        Verify the <strong>network, contract and transaction</strong> before
        signing a revocation transaction.
      </>,
    ],
    verify:
      "Confirm that both unwanted app connections and unnecessary token permissions have been addressed.",
  },

  {
    title: "Pay attention to transaction previews",
    summary:
      "Phantom simulates transactions and can flag suspicious activity. A warning should be treated as a reason to stop and investigate.",
    steps: [
      <>
        Start the transaction you intend to make.
      </>,
      <>
        Carefully read Phantom's <strong>transaction preview</strong>.
      </>,
      <>
        Check the <strong>recipient, asset and amount</strong>.
      </>,
      <>
        Review the network and any smart-contract interaction.
      </>,
      <>
        Pay attention to any <strong>security warning</strong>.
      </>,
      <>
        If Phantom says a dApp may be malicious, stop unless you completely
        understand why the warning appeared and independently trust the
        application.
      </>,
      <>
        If you do not understand what you are signing, choose
        <strong>Reject</strong>.
      </>,
    ],
    verify:
      "Only approve a transaction when you understand what Phantom is asking you to sign and can independently verify its purpose.",
  },

  {
    title: "Verify websites before connecting",
    summary:
      "Fake dApps, cloned project websites and phishing links can look convincing. Verify the application before connecting your wallet.",
    steps: [
      <>
        Do not trust a website simply because it appears in a
        <strong> search result, advertisement or social-media post</strong>.
      </>,
      <>
        Verify the project URL through an <strong>official project source</strong>.
      </>,
      <>
        Be especially cautious with links received through
        <strong> DMs, Telegram, Discord, X or email</strong>.
      </>,
      <>
        Compare the website domain carefully before connecting.
      </>,
      <>
        Check Phantom's <strong>security warning</strong> if one appears.
      </>,
      <>
        If the site asks for your Secret Recovery Phrase, stop immediately.
      </>,
    ],
    verify:
      "Confirm the domain through an independent trusted source before connecting Phantom.",
  },

  {
    title: "Treat unknown tokens and NFTs as suspicious",
    summary:
      "Unsolicited tokens and collectibles can be used to lure you toward malicious websites and transactions.",
    steps: [
      <>
        Do not click links contained in an <strong>unknown token or NFT</strong>.
      </>,
      <>
        Do not visit a website because an unsolicited token tells you to
        <strong> claim a reward</strong>.
      </>,
      <>
        Do not try to swap or sell an unfamiliar token simply because it
        appears valuable.
      </>,
      <>
        Open the token or collectible in Phantom.
      </>,
      <>
        Use <strong>Report as Spam</strong> where available.
      </>,
      <>
        Hide suspicious collectibles rather than interacting with their links.
      </>,
      <>
        Verify legitimate tokens through a trusted project source or
        blockchain explorer.
      </>,
    ],
    verify:
      "Confirm that you have not interacted with unknown tokens, NFT links or unsolicited claim pages.",
  },

  {
    title: "Verify token and contract addresses",
    summary:
      "Names and logos can be copied. The contract or mint address is a much more useful identifier when verifying a token.",
    steps: [
      <>
        Identify the token you intend to receive, swap or send.
      </>,
      <>
        Obtain its <strong>official contract or mint address</strong> from a
        trusted project source.
      </>,
      <>
        Compare the address with the one shown in Phantom or a trusted
        blockchain explorer.
      </>,
      <>
        Do not rely only on the <strong>token name, logo or ticker</strong>.
      </>,
      <>
        Confirm the <strong>network</strong> as well.
      </>,
      <>
        If the addresses do not match, stop the transaction.
      </>,
    ],
    verify:
      "Confirm that the token contract or mint address and network match the legitimate project information.",
  },

  {
    title: "Verify the network before sending assets",
    summary:
      "Phantom supports multiple networks. Verify that the receiving address and network are compatible before sending.",
    steps: [
      <>
        Select the <strong>asset</strong> you intend to send.
      </>,
      <>
        Confirm the <strong>network</strong>.
      </>,
      <>
        Confirm that the receiving wallet supports that exact network.
      </>,
      <>
        Copy the recipient address only from a <strong>trusted source</strong>.
      </>,
      <>
        Compare the beginning and ending characters of the destination
        address.
      </>,
      <>
        Confirm the <strong>amount</strong>.
      </>,
      <>
        Review Phantom's transaction preview before signing.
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
    title: "Use a hardware wallet for high-value assets",
    summary:
      "A hardware wallet can add another layer of protection by keeping private keys on a dedicated physical device.",
    steps: [
      <>
        Consider whether the value of your assets justifies a
        <strong> hardware wallet</strong>.
      </>,
      <>
        Purchase the device from the <strong>legitimate manufacturer</strong>.
      </>,
      <>
        Initialize it as a <strong>new wallet</strong>.
      </>,
      <>
        Record the hardware wallet's own <strong>recovery credentials</strong>
        securely offline.
      </>,
      <>
        Never enter an existing Phantom Secret Recovery Phrase into a new
        hardware wallet simply to make it safer.
      </>,
      <>
        Connect the hardware wallet through Phantom's
        <strong> supported integration</strong>.
      </>,
      <>
        Confirm important transactions directly on the
        <strong> hardware device</strong>.
      </>,
    ],
    verify:
      "Confirm that the hardware device controls its own keys and that important transaction approvals require the physical device.",
  },

  {
    title: "Recover a wallet carefully",
    summary:
      "Phantom supports different recovery methods depending on how the wallet was created. Using the wrong Google/Apple account or recovery phrase can produce a different wallet.",
    steps: [
      <>
        Install Phantom from its <strong>official source</strong>.
      </>,
      <>
        Identify how the original wallet was created:
        <strong> Google, Apple or Secret Recovery Phrase</strong>.
      </>,
      <>
        Use the <strong>same Google or Apple account</strong> if that was how
        the wallet was originally created.
      </>,
      <>
        If using a recovery phrase, enter the exact
        <strong> 12-word phrase</strong> in the correct order.
      </>,
      <>
        Check that the expected <strong>accounts and addresses</strong> appear.
      </>,
      <>
        If some accounts are missing, check whether they need to be
        <strong> added manually</strong>.
      </>,
      <>
        Do not assume an empty wallet means your funds disappeared.
      </>,
    ],
    verify:
      "Confirm that the restored wallet addresses match your previously used addresses before making any transaction.",
  },

  {
    title: "If your Secret Recovery Phrase is exposed",
    summary:
      "An exposed recovery phrase permanently compromises the wallet. Phantom recommends creating a new wallet and moving remaining assets.",
    steps: [
      <>
        Stop using the compromised wallet for <strong>new deposits</strong>.
      </>,
      <>
        Do not enter the exposed phrase into another website or send it to
        anyone claiming to help.
      </>,
      <>
        Create a <strong>brand-new Phantom wallet</strong>.
      </>,
      <>
        Back up the new recovery credentials securely before transferring
        anything.
      </>,
      <>
        Independently verify the <strong>new wallet address</strong>.
      </>,
      <>
        Move trusted remaining assets to the new wallet.
      </>,
      <>
        Review <strong>Connected Apps</strong> and token approvals associated
        with the old wallet.
      </>,
      <>
        Stop using the old wallet once your remaining assets are secure.
      </>,
    ],
    verify:
      "Confirm that valuable assets are controlled by a new wallet with new recovery credentials and that the exposed phrase is no longer trusted.",
  },

  {
    title: "Secure the wallet after a scam or drain",
    summary:
      "If your Phantom wallet has been drained or you approved a malicious transaction, act quickly to protect anything that remains.",
    steps: [
      <>
        Stop signing <strong>transactions</strong>.
      </>,
      <>
        Disconnect suspicious <strong>Connected Apps</strong>.
      </>,
      <>
        Review and revoke suspicious <strong>token approvals</strong>.
      </>,
      <>
        If the recovery phrase or private key may be compromised, create a
        <strong> new wallet</strong>.
      </>,
      <>
        Move remaining trusted assets to the new wallet.
      </>,
      <>
        Do not interact with suspicious <strong>tokens or NFTs</strong> that
        appeared unexpectedly.
      </>,
      <>
        Review the blockchain using a trusted
        <strong> block explorer</strong>.
      </>,
      <>
        Preserve relevant <strong>transaction hashes and addresses</strong>
        for reporting.
      </>,
      <>
        Report the scam through appropriate official channels.
      </>,
      <>
        Be extremely cautious of anyone promising to
        <strong> recover stolen crypto for a fee</strong>.
      </>,
    ],
    verify:
      "Do not return valuable assets to a wallet whose recovery credentials may have been exposed.",
  },
];

export default function PhantomSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR PHANTOM WALLET"
        title="Protect the wallet behind your digital assets."
      >
        Phantom is a self-custody wallet. You control the wallet and its
        credentials, so recovery-phrase protection, transaction verification,
        connected-app review and scam awareness are essential.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>This is a self-custody wallet.</strong>

          <p>
            Phantom does not control your private keys or assets. Depending on
            how the wallet was created, you may use a <strong>Secret Recovery
            Phrase</strong> or a Google/Apple account-based recovery method.
          </p>

          <p>
            Phantom's current security tools include transaction previews,
            malicious-activity warnings, spam detection, connected-app
            management and automatic locking.
          </p>

          <Explain term="What should I never share?">
            Never share your Secret Recovery Phrase, private key, Phantom PIN,
            password or other recovery credentials. Phantom Support will never
            ask for your recovery phrase or private key.
          </Explain>

          <Explain term="What if Phantom warns that a dApp may be malicious?">
            Stop and investigate. Phantom uses transaction simulation and can
            display warnings when it detects potentially malicious activity or
            cannot safely simulate what the transaction will do. Do not
            continue simply because someone tells you the warning is harmless.
          </Explain>

          <Explain term="Does disconnecting an app revoke its permissions?">
            No. Disconnecting an app and revoking token approvals are different
            actions. Phantom explicitly warns that spending permissions may
            remain after an app is disconnected.
          </Explain>

          <Explain term="What if my recovery phrase was exposed?">
            Treat the wallet as compromised. Phantom recommends creating a new
            wallet and moving remaining trusted assets rather than continuing
            to use the compromised wallet.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>PHANTOM WALLET SECURITY</small>

          <h2>Protect the credentials, then verify every interaction.</h2>

          <p>
            Work through these checks one at a time. With self-custody wallets,
            an unsafe signature, approval or exposed recovery credential can
            result in losses that cannot simply be reversed.
          </p>
        </div>

        <div className="grid">
          {phantomGuides.map((guide) => (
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
    <strong>Phantom security is not a one-time task.</strong>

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