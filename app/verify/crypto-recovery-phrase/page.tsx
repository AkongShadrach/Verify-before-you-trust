import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Identify what the request is really asking for",
    description:
      "A request for a wallet recovery phrase is a request for the secret that can restore control of the wallet.",
    guidance:
      "Stop before typing, photographing, copying or reading the phrase to anyone. Do not treat a recovery phrase like an ordinary account detail. A legitimate wallet recovery process may require the phrase inside the wallet's official recovery flow, but an unsolicited person, message or website should never be allowed to define that process for you.",
  },
  {
    title: "Verify the wallet or service separately",
    description:
      "The person, support account or website asking for the phrase is not the evidence that the request is genuine.",
    guidance:
      "Leave the message, call or social-media conversation. Open the wallet's official application yourself or find its official documentation independently. Use only the recovery or support process published there. Never use a support link, phone number or website address supplied by an unexpected contact as your only proof.",
  },
  {
    title: "Check where the recovery phrase is being entered",
    description:
      "A recovery phrase should not be entered into an arbitrary website, form, chat, support ticket or online checker.",
    guidance:
      "Before entering a phrase, identify the exact wallet application or device you are using and confirm that the recovery action is part of its legitimate setup or recovery process. A page that says it is 'checking', 'validating', 'syncing' or 'unlocking' your wallet does not make the request trustworthy.",
  },
  {
    title: "Verify the storage of the phrase",
    description:
      "The phrase is a long-term security secret, so its storage deserves deliberate protection.",
    guidance:
      "Review where the phrase is stored and who could physically or digitally access it. Avoid storing the only copy in an ordinary screenshot, cloud note, email, chat or unprotected document. Keep backups protected from unauthorized access, damage and accidental loss. Never publish or send the phrase to test whether a wallet or service works.",
  },
  {
    title: "Verify every recovery instruction independently",
    description:
      "Attackers often create a fake problem first and then offer a fake recovery process.",
    guidance:
      "If a wallet appears disconnected, frozen, out of sync or unable to display an asset, do not assume the solution is to reveal the recovery phrase. Open the official wallet interface and documentation yourself. Follow the documented troubleshooting process and verify the network, account and application before taking an irreversible action.",
  },
  {
    title: "Treat support claims as unverified until proven",
    description:
      "A convincing support representative can still be an impersonator.",
    guidance:
      "Do not reveal a recovery phrase, private key, password, PIN or verification code because someone claims to be wallet support. End the unsolicited interaction and start from the wallet company's official website or application. If support truly needs information, use the official support workflow and provide only what it legitimately requests.",
  },
  {
    title: "If the phrase may be exposed, change the security situation",
    description:
      "Once a recovery phrase has been exposed, simply deleting the message or closing the website does not restore secrecy.",
    guidance:
      "If you believe the phrase was entered into an untrusted website, shared with another person or stored somewhere unauthorized people can access, treat it as exposed. Stop using the affected wallet for new security-sensitive activity and use the wallet's legitimate recovery and asset-migration procedures from an independently verified source. Never accept emergency recovery instructions from the person who may have obtained the phrase.",
  },
];

const examples = [
  {
    title: "Example 1: 'Wallet support' asks for your 12 words",
    text:
      "A social-media account with the wallet's logo says your wallet is under review and asks you to send your 12-word recovery phrase. Do not send it. Leave the conversation and open the wallet's official application or independently verified website to check whether any real support action is required.",
  },
  {
    title: "Example 2: A website says your wallet must be synchronized",
    text:
      "A link claims that your wallet is out of sync and asks you to enter your recovery phrase to restore access. Do not enter the phrase. Open the wallet yourself through its official application and check its documented recovery or troubleshooting process.",
  },
  {
    title: "Example 3: A friend says they can help recover a wallet",
    text:
      "Someone you know says they have fixed a wallet problem before and asks you to send the phrase privately. Familiarity does not change what the phrase can control. Do not share it. Use the wallet's official recovery process instead.",
  },
  {
    title: "Example 4: An 'airdrop verification' form requests the phrase",
    text:
      "You see an attractive token or airdrop opportunity and the claim page asks for your recovery phrase before you can receive it. Stop. A promotional opportunity is not a reason to disclose a wallet recovery secret. Verify the opportunity independently and use only the official wallet or project's documented process.",
  },
  {
    title: "Example 5: A troubleshooting video tells you to paste the phrase",
    text:
      "A video or post claims that pasting your recovery phrase into a website will repair a wallet or recover a missing token. Do not follow the instruction simply because the explanation looks technical. Verify the problem and the remedy through official wallet documentation.",
  },
  {
    title: "Example 6: Someone says the phrase is needed to 'check the balance'",
    text:
      "A person offers to check whether your wallet still contains funds and asks for the recovery phrase. They do not need your secret to establish whether a public blockchain address has activity. Do not disclose the phrase.",
  },
  {
    title: "Example 7: You stored the phrase in a cloud note",
    text:
      "You discover that the only copy of your recovery phrase is in an ordinary cloud note or email draft. Treat that storage location as a security concern. Review who or what can access it and move toward a properly protected backup arrangement without exposing the phrase to another online service.",
  },
  {
    title: "Example 8: You may have entered the phrase on a fake site",
    text:
      "You realize that a website you used for 'wallet recovery' may have been fraudulent. Do not return to the site for help. Preserve useful evidence, stop relying on the site's instructions and use independently verified wallet recovery and asset-protection procedures.",
  },
  {
    title: "Example 9: A hardware-wallet setup is asking for a phrase",
    text:
      "During a genuine wallet setup or recovery, a hardware wallet may legitimately use a recovery phrase as part of the device's recovery process. Verify that you are interacting with the genuine device and its official setup process. Never enter the phrase into a random website or disclose it to a person assisting you remotely.",
  },
];

const neverShare = [
  "Recovery phrases / seed phrases",
  "Private keys",
  "Wallet passwords or PINs",
  "One-time passwords or verification codes",
  "Backup codes",
  "Screenshots or photographs containing recovery secrets",
];

const finalQuestions = [
  "WHO is asking for the phrase?",
  "WHY do they claim they need it?",
  "WHERE are they asking you to enter or send it?",
  "HOW did you independently verify the wallet or service?",
  "IS the action part of the wallet's official recovery process?",
  "HAS the phrase already been exposed to an untrusted person, website or storage location?",
];

export default function CryptoRecoveryPhraseVerification() {
  return (
    <main>
      <Hero
        eyebrow="CRYPTO SECURITY VERIFICATION"
        title="Verify the recovery process. Never verify by surrendering the recovery secret."
      >
        A wallet recovery phrase is a high-value secret. This guide helps you
        distinguish a legitimate recovery process from fake support, phishing,
        troubleshooting scams and other requests designed to obtain control of
        a wallet. The safest verification method is to verify the wallet and
        recovery process independently—not to give the requester your phrase.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Your recovery phrase is not ordinary account information.</strong>

          <p>
            Anyone who obtains a wallet's recovery phrase may be able to restore
            access to the wallet and its assets, depending on the wallet design.
            Treat the phrase as a master secret.
          </p>

          <p>
            This guide does not ask you to enter, paste, upload or disclose a
            real recovery phrase. Do not use your real phrase in examples,
            screenshots, support chats or verification forms.
          </p>

          <Explain term="Can support ask for my recovery phrase?">
            Do not disclose your recovery phrase to a person who contacts you
            claiming to be support. Start from the wallet's official
            application or independently verified website and use the
            documented support or recovery process instead.
          </Explain>

          <Explain term="Can a recovery phrase ever be used legitimately?">
            A genuine wallet recovery or setup process can require the phrase
            when you are restoring a wallet through the legitimate wallet
            software or device. The important distinction is that you control
            the recovery process and independently verified the software or
            device. An unsolicited person or website should not be allowed to
            define the recovery process for you.
          </Explain>

          <Explain term="What if I already shared it?">
            Treat the phrase as potentially exposed. Do not return to the
            person or website that requested it for help. Use independently
            verified wallet documentation and legitimate recovery or asset
            protection procedures, and preserve useful evidence if a scam may
            have occurred.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>STRUCTURED VERIFICATION</small>

          <h2>Work through the recovery-phrase verification checks.</h2>

          <p>
            Use these checks whenever someone asks for your recovery phrase or
            when you are unsure whether a wallet recovery instruction is
            legitimate.
          </p>
        </div>

        <div className="grid">
          {checks.map((check, index) => (
            <article className="card" key={check.title}>
              <small>STEP {String(index + 1).padStart(2, "0")}</small>
              <h3>{check.title}</h3>
              <p>{check.description}</p>

              <Explain term="How do I verify it?">
                {check.guidance}
              </Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>SECRETS THAT STAY SECRET</small>

          <h2>Never use these as proof of identity.</h2>

          <p>
            If someone asks for one of these secrets, the request itself is a
            reason to stop and verify through an independent channel.
          </p>
        </div>

        <div className="grid">
          {neverShare.map((item, index) => (
            <article className="card" key={item}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <h3>{item}</h3>
              <p>
                Do not send it to a person, social-media account, chat, email
                address, website form or unexpected support contact.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>

          <h2>Recognize the recovery-phrase trap in context.</h2>

          <p>
            The wording may change, but the underlying request is often the
            same: create a problem, create urgency and make the victim reveal
            the secret that gives the attacker control.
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
          <strong>Use the six-question Recovery Phrase Test.</strong>

          {finalQuestions.map((question, index) => (
            <p key={question}>
              <strong>{index + 1}.</strong> {question}
            </p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>IF THE PHRASE MAY BE EXPOSED</small>

          <h2>Stop the scam from becoming a second incident.</h2>

          <p>
            If you may have revealed the phrase, focus on legitimate recovery
            and protection—not on negotiating with the person who requested it.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>Stop following the request</h3>
            <p>
              Do not continue the conversation or return to the suspicious
              website for instructions.
            </p>
          </article>

          <article className="card">
            <small>02</small>
            <h3>Preserve useful evidence</h3>
            <p>
              Keep relevant messages, URLs, wallet addresses, transaction
              references and timestamps where safe to do so.
            </p>
          </article>

          <article className="card">
            <small>03</small>
            <h3>Use official wallet procedures</h3>
            <p>
              Open the wallet through a verified official channel and follow
              legitimate recovery or asset-protection documentation.
            </p>
          </article>

          <article className="card">
            <small>04</small>
            <h3>Check asset activity</h3>
            <p>
              Review wallet activity and relevant transactions through trusted
              wallet or blockchain interfaces. Do not use a suspicious website
              as your source of truth.
            </p>
          </article>

          <article className="card">
            <small>05</small>
            <h3>Protect the remaining access</h3>
            <p>
              Review connected accounts, devices and other credentials that may
              also have been exposed. Change credentials where appropriate.
            </p>
          </article>

          <article className="card">
            <small>06</small>
            <h3>Get legitimate help if needed</h3>
            <p>
              Use the wallet provider's independently verified support route or
              an appropriate incident-reporting channel. Never pay an unknown
              person who promises to recover stolen crypto.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Do not confuse technical language with proof.</strong>

          <p>
            Words such as "synchronization," "validation," "RPC," "recovery,"
            "verification," "airdrop," "migration" or "security upgrade" can
            sound technical without proving that a request is legitimate.
          </p>

          <p>
            <strong>The requester's confidence is not evidence.</strong> The
            independently verified wallet, application, device or official
            support channel is what you use to establish whether the process is
            genuine.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
