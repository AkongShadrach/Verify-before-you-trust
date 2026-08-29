import { Hero, Card, Explain } from "@/components/ui";

const emergencies = [
  {
    id: "scammed",
    title: "I think I've been scammed",
    description:
      "If money, personal information or account access may have been taken through deception, stop the interaction and begin preserving evidence before taking further action.",
  },
  {
    id: "account",
    title: "My account may be compromised",
    description:
      "If someone may have gained access to an account, treat the account as potentially compromised and secure it through its official recovery and security controls.",
  },
  {
    id: "email",
    title: "My email is compromised",
    description:
      "Email accounts are often connected to password resets, financial services and other important accounts. Securing the email account should therefore be a priority.",
  },
  {
    id: "whatsapp",
    title: "My WhatsApp is compromised",
    description:
      "If someone may have gained access to your WhatsApp account or linked device, secure the account through official recovery and warn contacts about possible impersonation.",
  },
  {
    id: "phone",
    title: "My phone is lost or stolen",
    description:
      "A lost phone can expose communication, authentication, financial and identity information. Begin with device protection and then secure important accounts.",
  },
  {
    id: "credentials",
    title: "OTP or password exposed",
    description:
      "If a password, OTP, PIN or other authentication information has been exposed, assume it may be compromised and act through the affected service's official security process.",
  },
  {
    id: "clicked",
    title: "I clicked a suspicious link",
    description:
      "Clicking a link does not automatically mean your device or account has been compromised. What matters next is what the link did and what information or action followed.",
  },
  {
    id: "crypto",
    title: "Crypto wallet concern",
    description:
      "Crypto transactions can be irreversible. Never give anyone your recovery phrase or private key, and independently verify addresses, networks and transaction records.",
  },
];

export default function Emergency() {
  return (
    <main>
      <Hero
        eyebrow="SECURITY EMERGENCY CENTER"
        title="When something has already gone wrong."
      >
        STOP → PRESERVE → SECURE → REPORT → VERIFY → RECOVER → ESCALATE.
      </Hero>

      {/* FIRST RESPONSE */}
      <section className="section narrow">
        <div className="result">
          <b>First rule: do not panic.</b>

          <p>
            A security incident can create fear and urgency. That is exactly
            when people are most likely to make another mistake. An attacker
            may pressure you to act immediately, while a legitimate recovery
            process may require you to slow down and establish what actually
            happened.
          </p>

          <p>
            Your first objective is not to solve everything immediately. Your
            first objective is to <strong>stop the situation from getting
            worse</strong>.
          </p>

          <p>
            Stop additional payments or transfers. Stop communicating with
            suspicious people. Do not provide more information simply because
            someone claims they are helping you. Preserve useful evidence
            before deleting messages, resetting devices or changing things you
            may later need to investigate.
          </p>

          <p>
            Then use an independently verified official channel to secure the
            affected account, payment method, device or service.
          </p>

          <Explain term="What does STOP → PRESERVE → SECURE → REPORT → VERIFY → RECOVER → ESCALATE mean?">
            <p>
              <strong>STOP</strong> means interrupt the activity that may be
              causing further loss. Do not continue a suspicious conversation,
              payment, login or transaction simply because someone says it is
              urgent.
            </p>

            <p>
              <strong>PRESERVE</strong> means keep useful evidence such as
              messages, email headers, transaction references, receipts,
              account notifications, usernames, phone numbers, URLs and
              screenshots where appropriate.
            </p>

            <p>
              <strong>SECURE</strong> means use the legitimate security
              controls of the affected service to reduce further access or
              damage.
            </p>

            <p>
              <strong>REPORT</strong> means notify the relevant bank, payment
              provider, platform, service provider or other appropriate
              authority through an independently verified channel.
            </p>

            <p>
              <strong>VERIFY</strong> means independently establish what
              actually happened and verify anyone offering assistance.
            </p>

            <p>
              <strong>RECOVER</strong> means restore account access, replace
              compromised credentials, recover devices or take other
              appropriate recovery steps.
            </p>

            <p>
              <strong>ESCALATE</strong> means seek professional, institutional
              or appropriate law-enforcement assistance when the situation
              involves significant financial loss, identity theft, serious
              compromise or circumstances that cannot safely be handled alone.
            </p>
          </Explain>
        </div>
      </section>

      {/* SITUATION SELECTOR */}
      <section className="section">
        <div className="section-heading">
          <small>CHOOSE YOUR SITUATION</small>

          <h2>What happened?</h2>

          <p>
            Choose the situation that comes closest to what you are
            experiencing. Start with the section that best matches the
            immediate problem; you can read the deeper explanations afterward.
          </p>
        </div>

        <div className="grid">
          {emergencies.map((emergency) => (
            <Card
              title={emergency.title}
              href={`#${emergency.id}`}
              key={emergency.id}
            >
              {emergency.description}
            </Card>
          ))}
        </div>
      </section>

      {/* SCAMMED */}
      <section className="section narrow" id="scammed">
        <div className="result">
          <small>EMERGENCY GUIDE</small>

          <h2>I think I've been scammed</h2>

          <p>
            A scam is not only a situation where money has already been lost.
            You may also have been deceived into revealing information,
            approving an action, installing software, sharing an account
            recovery code or communicating with someone who is impersonating
            another person or organisation.
          </p>

          <p>
            The first mistake to avoid is assuming that because the first
            transaction or interaction has ended, the danger has ended too.
            Scammers may continue contacting victims and may use information
            obtained during the first interaction to make the next deception
            more convincing.
          </p>

          <h3>What to do first</h3>

          <p>
            Stop communicating with the suspicious person or organisation.
            Do not send additional money to "unlock", "reverse", "verify" or
            "recover" an earlier payment unless the request has been
            independently verified through a legitimate channel.
          </p>

          <p>
            Preserve the evidence. Keep screenshots, transaction references,
            payment receipts, phone numbers, usernames, email addresses,
            website addresses and relevant messages.
          </p>

          <p>
            If money was involved, contact the bank, payment provider or
            financial institution using contact information obtained
            independently from its official website, application, card or
            statement.
          </p>

          <Explain term="Why scammers may contact you again">
            <p>
              Once someone knows that you have already suffered a loss, you
              may become a target for a second scam. Someone may claim to be a
              recovery specialist, investigator, lawyer, bank employee,
              government official or cybersecurity expert.
            </p>

            <p>
              The person may know real details about the original incident.
              That does not prove that they are legitimate. Information can be
              copied, shared or obtained from the original scam.
            </p>

            <p>
              Treat unexpected recovery offers with the same caution as the
              original incident. Verify the organisation independently before
              communicating further.
            </p>
          </Explain>

          <Explain term="What you should never do after being scammed">
            <p>
              Never give a supposed recovery agent your password, OTP, PIN,
              recovery phrase, private key or other authentication secret.
            </p>

            <p>
              Never install remote-access software simply because someone
              claims it is necessary to recover your money.
            </p>

            <p>
              Never assume that paying another fee guarantees recovery.
            </p>
          </Explain>
        </div>
      </section>

      {/* ACCOUNT */}
      <section className="section narrow" id="account">
        <div className="result">
          <small>ACCOUNT SECURITY</small>

          <h2>My account may be compromised</h2>

          <p>
            An account is potentially compromised when another person may have
            gained access to it or may be able to act as you. This can happen
            through stolen passwords, phishing, malware, exposed sessions,
            compromised recovery methods or social engineering.
          </p>

          <p>
            Do not focus only on whether the attacker changed your password.
            An attacker may already have created a session, changed recovery
            information, added another authentication method or changed
            settings that allow continued access.
          </p>

          <h3>What to check</h3>

          <p>
            Use a trusted device and access the service through its official
            application or a website address you obtained independently.
            Review active sessions, logged-in devices, recovery email
            addresses, phone numbers, authentication methods and recent
            security activity.
          </p>

          <p>
            Change the password if appropriate and unique it to that service.
            If the same password was used elsewhere, those other accounts
            should also be reviewed.
          </p>

          <Explain term="Why changing only the password may not be enough">
            <p>
              Account security is not always controlled by one password.
              Sessions, recovery methods, trusted devices, authentication
              applications and other account settings can influence who is
              able to access an account.
            </p>

            <p>
              That is why a proper response should include reviewing the
              account's security settings rather than assuming that changing
              one password automatically removes every possible form of
              access.
            </p>
          </Explain>
        </div>
      </section>

      {/* EMAIL */}
      <section className="section narrow" id="email">
        <div className="result">
          <small>HIGH-PRIORITY ACCOUNT</small>

          <h2>My email is compromised</h2>

          <p>
            Email deserves special attention because it is often connected to
            other accounts. Password-reset messages, security alerts,
            verification links and sensitive communications may all pass
            through the email account.
          </p>

          <p>
            If an attacker controls your email, they may attempt to reset
            passwords for other services or impersonate you when contacting
            people who trust your email address.
          </p>

          <h3>Secure the email account first</h3>

          <p>
            Access the account through the provider's official application or
            independently verified website. Review recent sign-ins, connected
            devices, recovery methods, forwarding rules, filters and unfamiliar
            applications or integrations.
          </p>

          <p>
            Change the password and strengthen authentication according to the
            provider's official security guidance. Then review important
            accounts that depend on that email address.
          </p>

          <Explain term="Why forwarding rules matter">
            <p>
              Email accounts can sometimes contain rules that automatically
              forward, hide or move messages. An attacker who creates such a
              rule may try to make security notifications less visible to the
              account owner.
            </p>

            <p>
              That is why checking only the inbox is not enough when an email
              account may have been compromised.
            </p>
          </Explain>
        </div>
      </section>

      {/* WHATSAPP */}
      <section className="section narrow" id="whatsapp">
        <div className="result">
          <small>MESSAGING SECURITY</small>

          <h2>My WhatsApp is compromised</h2>

          <p>
            A WhatsApp account can become a target for impersonation and
            account takeover. An attacker who gains access may attempt to
            contact your friends, family, customers or colleagues while
            pretending to be you.
          </p>

          <p>
            This makes the incident both a security problem and a trust
            problem. People who know you may believe the attacker because the
            message appears to come from your account.
          </p>

          <h3>What to do</h3>

          <p>
            Use WhatsApp's official recovery and account-security procedures.
            Review linked devices and remove devices you do not recognise.
            Warn important contacts through another communication channel if
            you believe someone may be impersonating you.
          </p>

          <p>
            Never give anyone a WhatsApp verification code simply because they
            claim to be helping you recover the account.
          </p>

          <Explain term="Why you should warn your contacts">
            <p>
              Your contacts may receive convincing requests for money,
              passwords, codes or other sensitive information from someone
              pretending to be you.
            </p>

            <p>
              A short warning through an independent communication channel can
              prevent the compromise from becoming a second incident affecting
              people around you.
            </p>
          </Explain>
        </div>
      </section>

      {/* PHONE */}
      <section className="section narrow" id="phone">
        <div className="result">
          <small>DEVICE SECURITY</small>

          <h2>My phone is lost or stolen</h2>

          <p>
            A lost phone is not simply a hardware problem. It may contain
            messages, photographs, email sessions, financial applications,
            authentication methods, documents, contacts and other sensitive
            information.
          </p>

          <p>
            The response should therefore focus on both the physical device
            and the digital accounts connected to it.
          </p>

          <h3>Start with device protection</h3>

          <p>
            Use the device manufacturer's official location, lock or erase
            tools where available. Contact your mobile network provider if
            appropriate and protect your SIM and mobile number.
          </p>

          <p>
            Then review important accounts that were accessible from the
            device. Pay particular attention to email, banking, payment,
            messaging and authentication applications.
          </p>

          <Explain term="Why the IMEI may matter">
            <p>
              The IMEI is an identifier associated with a mobile device. Keep
              your IMEI and other relevant device information in a safe place
              before a device is lost or stolen.
            </p>

            <p>
              If a device is stolen, the information may be useful when dealing
              with your network provider or making an appropriate report.
              Availability and usefulness of tracking or blocking procedures
              depend on the device, network and relevant authorities.
            </p>
          </Explain>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="section narrow" id="credentials">
        <div className="result">
          <small>CREDENTIAL EXPOSURE</small>

          <h2>OTP or password exposed</h2>

          <p>
            Treat an exposed authentication secret seriously. A password may
            remain useful to an attacker after the original conversation has
            ended, while an OTP may provide a temporary authorization that can
            be abused within the relevant service's security process.
          </p>

          <h3>If your password was exposed</h3>

          <p>
            Access the affected service through its official channel and
            change the password. If the same password was reused elsewhere,
            those accounts should also be reviewed and secured.
          </p>

          <h3>If an OTP was exposed</h3>

          <p>
            Do not assume that an OTP is harmless simply because it expires.
            An OTP can sometimes authorize a login, password reset, transaction
            or other security action depending on the service.
          </p>

          <p>
            Contact the affected service through its official security or
            support channel and explain what happened.
          </p>

          <Explain term="Secrets you should never provide">
            <p>
              Never provide passwords, PINs, one-time passwords, recovery
              phrases or private keys to someone who contacts you claiming to
              be support, security staff, a recovery specialist or an
              investigator.
            </p>

            <p>
              Legitimate support processes should be verified independently
              and should not require you to hand over the secret that protects
              your account.
            </p>
          </Explain>
        </div>
      </section>

      {/* CLICKED */}
      <section className="section narrow" id="clicked">
        <div className="result">
          <small>LINK INCIDENT</small>

          <h2>I clicked a suspicious link</h2>

          <p>
            Clicking a suspicious link does not automatically mean that your
            account or device has been compromised. The important question is
            what happened after the link was opened.
          </p>

          <p>
            You may have simply viewed a webpage. You may instead have entered
            a username and password, downloaded a file, installed software,
            granted permissions, approved a transaction or disclosed other
            information.
          </p>

          <h3>Ask what happened next</h3>

          <p>
            Did you enter a password? Did you enter an OTP? Did you download
            anything? Did you install an application? Did the website ask you
            to approve a transaction? Did you provide personal or financial
            information?
          </p>

          <p>
            The answers determine the appropriate response. Do not randomly
            reset every account or erase evidence before understanding the
            situation.
          </p>

          <Explain term="Why clicking and entering information are different">
            <p>
              Opening a webpage and giving information to that webpage are two
              different events. A suspicious page may attempt to persuade you
              to provide credentials, download something or perform another
              action.
            </p>

            <p>
              This distinction is important because the correct recovery
              response depends on what actually happened rather than simply on
              the fact that a link was opened.
            </p>
          </Explain>
        </div>
      </section>

      {/* CRYPTO */}
      <section className="section narrow" id="crypto">
        <div className="result">
          <small>CRYPTO SECURITY</small>

          <h2>Crypto wallet concern</h2>

          <p>
            Cryptocurrency incidents require particular care because many
            blockchain transactions cannot simply be reversed through a
            traditional bank dispute process.
          </p>

          <p>
            A wallet may also contain multiple assets, networks, tokens and
            transaction histories. A problem that looks like "my funds are
            gone" may sometimes involve the wrong network, an unsupported
            token display, an incorrect address or a transaction that needs to
            be examined on-chain.
          </p>

          <h3>The most important rule</h3>

          <p>
            <strong>Never give anyone your recovery phrase or private key.</strong>
          </p>

          <p>
            A person who asks for your recovery phrase in order to "recover",
            "synchronize", "validate", "upgrade" or "unlock" your wallet is
            asking for the information that can provide control of the wallet.
          </p>

          <h3>Verify before taking another transaction</h3>

          <p>
            Check the wallet address, network, transaction hash and destination
            independently. Do not send another transaction merely because
            someone says that the first transaction can be recovered by paying
            another fee.
          </p>

          <Explain term="Why a wallet may appear to be missing funds">
            <p>
              Not every apparent balance problem means that the assets have
              disappeared. The wallet application may be displaying the wrong
              network, may not automatically display a token, or may require
              the correct token contract information before an asset becomes
              visible.
            </p>

            <p>
              On-chain information should therefore be checked independently
              before concluding that funds have been permanently lost.
            </p>
          </Explain>
        </div>
      </section>

      {/* SECONDARY SAFETY GUIDE */}
      <section className="section narrow">
        <div className="result">
          <small>AFTER THE FIRST RESPONSE</small>

          <h2>Do not let the second incident become worse than the first.</h2>

          <p>
            People who have just experienced a security incident are often
            vulnerable to a second deception. You may be contacted by someone
            claiming to have detected the attack, recover your funds, trace
            the attacker or unlock your account.
          </p>

          <p>
            Some legitimate organisations may provide recovery or investigative
            assistance, but you should never trust an unsolicited person merely
            because they know details about your incident.
          </p>

          <p>
            Obtain the organisation's official contact information
            independently and verify that you are communicating with the real
            organisation.
          </p>

          <Explain term="What should I never share with someone helping me?">
            <p>
              Never share your password, PIN, OTP, recovery phrase, private
              key or other authentication secret merely because someone claims
              that it is necessary for recovery.
            </p>

            <p>
              You can describe what happened without giving away the secret
              that protects your account or wallet.
            </p>
          </Explain>

          <Explain term="When should I seek additional help?">
            <p>
              Consider escalating the situation when there is significant
              financial loss, suspected identity theft, continuing unauthorized
              access, threats, serious account compromise or a situation that
              you cannot safely resolve through the service's official
              recovery process.
            </p>

            <p>
              Preserve evidence and use independently verified contact
              channels when seeking assistance.
            </p>
          </Explain>
        </div>
      </section>

      {/* CONSULTANCY */}
      <section className="section narrow">
        <div className="result">
  <b>Need further help?</b>

  <p>
    If your situation is not covered here, or you need help
    understanding what to do next, use the consultancy channel for
    further guidance.
  </p>

  <p>
    You can explain the situation without providing passwords, OTPs,
    PINs, recovery phrases, private keys or other authentication
    secrets.
  </p>

  <p>
    <a href="/consultancy" className="button">
      Use the consultancy form →
    </a>
  </p>
</div>

        <p>
          <strong>VERIFY BEFORE YOU TRUST.</strong>
        </p>
      </section>
    </main>
  );
}