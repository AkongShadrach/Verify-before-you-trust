import {
  Hero,
  Card,
  Explain,
  Steps,
  BackToSecureAccounts,
} from "@/components/ui";

const signalGuides = [
  {
    title: "Set a strong Signal PIN",
    summary:
      "Your Signal PIN helps protect your profile and other account information and can also support Registration Lock.",
    steps: [
      <>
        Open <strong>Signal</strong>.
      </>,
      <>
        Tap your <strong>profile icon</strong> to open Settings.
      </>,
      <>
        Open <strong>Account</strong>.
      </>,
      <>
        Select <strong>Change your PIN</strong> if you already have a PIN, or
        follow Signal's setup instructions if you are creating one.
      </>,
      <>
        Create a strong <strong>Signal PIN</strong> that you can remember or
        store securely.
      </>,
      <>
        Do not use a PIN that another person can easily guess.
      </>,
      <>
        Never share your <strong>Signal PIN</strong> with another person.
      </>,
    ],
    verify:
      "Confirm that your Signal PIN is active and that you know where it is securely stored.",
  },

  {
    title: "Enable Registration Lock",
    summary:
      "Registration Lock adds your Signal PIN as an additional requirement when your phone number is registered again on another device.",
    steps: [
      <>
        Open <strong>Signal</strong>.
      </>,
      <>
        Tap your <strong>profile icon</strong>.
      </>,
      <>
        Open <strong>Account</strong>.
      </>,
      <>
        Find <strong>Registration Lock</strong>.
      </>,
      <>
        Enable <strong>Registration Lock</strong>.
      </>,
      <>
        Confirm the setting when Signal asks you to do so.
      </>,
      <>
        Make sure you remember your <strong>Signal PIN</strong>, because Signal
        cannot reset it for you.
      </>,
    ],
    verify:
      "Return to Account settings and confirm that Registration Lock is enabled.",
  },

  {
    title: "Turn on Signal Screen Lock",
    summary:
      "Signal's Screen Lock uses your phone's PIN, passphrase or biometric authentication to help prevent someone with physical access to your device from opening Signal.",
    steps: [
      <>
        Make sure your phone has a secure <strong>screen lock</strong> enabled.
      </>,
      <>
        Open <strong>Signal</strong>.
      </>,
      <>
        Tap your <strong>profile icon</strong>.
      </>,
      <>
        Open <strong>Privacy</strong>.
      </>,
      <>
        Find <strong>Screen Lock</strong>.
      </>,
      <>
        Turn on <strong>Screen Lock</strong>.
      </>,
      <>
        Set an appropriate <strong>Screen Lock Timeout</strong>.
      </>,
      <>
        If you use Android, learn how to manually lock Signal when you leave
        the app.
      </>,
    ],
    verify:
      "Leave Signal and return to it after the timeout. Confirm that Signal requires your device authentication before showing your conversations.",
  },

  {
    title: "Hide Signal previews and screen content",
    summary:
      "Screen Security can reduce the amount of Signal content displayed in the app switcher and can help prevent screenshots on your own device.",
    steps: [
      <>
        Open <strong>Signal</strong>.
      </>,
      <>
        Tap your <strong>profile icon</strong>.
      </>,
      <>
        Open <strong>Privacy</strong>.
      </>,
      <>
        On Android, find <strong>Screen Security</strong>.
      </>,
      <>
        On iOS, look for <strong>Hide Screen in App Switcher</strong>.
      </>,
      <>
        Enable the available <strong>screen privacy</strong> option.
      </>,
      <>
        Test the app switcher to confirm that Signal content is no longer
        displayed in the way you intended to prevent.
      </>,
    ],
    verify:
      "Open your device's app switcher and confirm that your Signal conversations are protected from casual viewing.",
  },

  {
    title: "Review linked devices",
    summary:
      "Signal can be linked to desktop and other supported devices. Remove anything you do not recognize.",
    steps: [
      <>
        Open <strong>Signal</strong> on your phone.
      </>,
      <>
        Tap your <strong>profile icon</strong>.
      </>,
      <>
        Open <strong>Linked devices</strong>.
      </>,
      <>
        Review every device currently connected to your Signal account.
      </>,
      <>
        Check the device names and last-used information where shown.
      </>,
      <>
        If you recognize a device and still use it, you can leave it linked.
      </>,
      <>
        If you do not recognize a device, select it and choose
        <strong> Unlink</strong>.
      </>,
      <>
        When in doubt, remove an unfamiliar linked device rather than leaving
        it connected.
      </>,
    ],
    verify:
      "Review Linked devices again and confirm that every remaining device is one you recognize and control.",
  },

  {
    title: "Verify a contact's safety number",
    summary:
      "A Signal safety number helps you verify the security of a specific one-to-one conversation. It is especially useful for sensitive communication.",
    steps: [
      <>
        Open the <strong>Signal conversation</strong> with the person you want
        to verify.
      </>,
      <>
        Tap the <strong>chat header</strong> or open the chat settings.
      </>,
      <>
        Select <strong>View Safety Number</strong>.
      </>,
      <>
        Compare the safety number with your contact using a trusted method.
      </>,
      <>
        For particularly sensitive communication, compare it
        <strong> in person</strong> or scan the contact's QR code when
        appropriate.
      </>,
      <>
        If the numbers match, select <strong>Mark as Verified</strong>.
      </>,
      <>
        If the safety number changes later, investigate the change before
        assuming that nothing has happened.
      </>,
    ],
    verify:
      "A verified conversation should show the verification indicator in the chat header, and you should understand why any later safety-number change occurred.",
  },

  {
    title: "Pay attention to safety number changes",
    summary:
      "Signal normally alerts you when a contact's safety number changes. An unexpected or repeated change deserves verification.",
    steps: [
      <>
        Read the <strong>safety number change</strong> notification instead of
        dismissing it automatically.
      </>,
      <>
        Consider whether the contact recently changed phones or reinstalled
        Signal.
      </>,
      <>
        For sensitive conversations, contact the person through a
        <strong> trusted channel</strong>.
      </>,
      <>
        Open the conversation and select <strong>View Safety Number</strong>.
      </>,
      <>
        Compare the new safety number with the contact using a trusted method.
      </>,
      <>
        If it matches, choose <strong>Mark as Verified</strong>.
      </>,
      <>
        If the change is unexpected or cannot be verified, pause sensitive
        communication until you confirm the person's identity.
      </>,
    ],
    verify:
      "Confirm that you understand the reason for the safety-number change before continuing sensitive communication.",
  },

  {
    title: "Use disappearing messages when appropriate",
    summary:
      "Disappearing Messages can reduce how long message history remains on your devices, but they should not be treated as a guarantee that the recipient cannot preserve a copy.",
    steps: [
      <>
        Open the <strong>Signal conversation</strong> where you want to use
        disappearing messages.
      </>,
      <>
        Open the <strong>chat settings</strong>.
      </>,
      <>
        Select <strong>Disappearing Messages</strong>.
      </>,
      <>
        Choose an appropriate timer.
      </>,
      <>
        For a default setting, open <strong>Settings → Privacy → Default timer
        for new chats</strong>.
      </>,
      <>
        Remember that disappearing messages can be changed by participants
        depending on the conversation.
      </>,
      <>
        Do not assume that disappearing messages prevent someone from
        photographing or otherwise preserving information before it disappears.
      </>,
    ],
    verify:
      "Confirm that the conversation displays the disappearing-message timer and that you understand what the feature does and does not protect against.",
  },

  {
    title: "Control who can find or contact you",
    summary:
      "Signal provides privacy controls for phone-number visibility and discovery, helping you decide how easily other people can connect your phone number to your Signal account.",
    steps: [
      <>
        Open <strong>Signal</strong>.
      </>,
      <>
        Tap your <strong>profile icon</strong>.
      </>,
      <>
        Open <strong>Privacy</strong>.
      </>,
      <>
        Review the available <strong>Phone Number</strong> privacy settings.
      </>,
      <>
        Decide who should be able to see your phone number.
      </>,
      <>
        Review who can find you using your phone number.
      </>,
      <>
        If you use a <strong>Signal username</strong>, remember that people
        may still contact you through that identifier.
      </>,
    ],
    verify:
      "Review the Phone Number privacy settings again and confirm that the selected visibility and discovery options match your intentions.",
  },

  {
    title: "Block and report suspicious contacts",
    summary:
      "Use Signal's blocking and spam-reporting controls when an unknown person sends suspicious messages or tries to manipulate you.",
    steps: [
      <>
        Do not respond to an unexpected request for
        <strong> codes, passwords, money or sensitive information</strong>.
      </>,
      <>
        Open the suspicious <strong>message request or conversation</strong>.
      </>,
      <>
        Use Signal's available <strong>Report Spam</strong> option when
        appropriate.
      </>,
      <>
        Choose <strong>Block</strong> if you do not want the person to contact
        you again.
      </>,
      <>
        Do not click suspicious links or scan unexpected
        <strong> QR codes</strong>.
      </>,
      <>
        Remember that Signal does not verify people's identities simply
        because they use a particular profile name or photograph.
      </>,
    ],
    verify:
      "Confirm that suspicious contacts have been blocked or reported and that you have not shared security information with them.",
  },

  {
    title: "Protect your Signal verification code",
    summary:
      "The SMS or phone verification code used during registration is a security credential and must never be given to another person.",
    steps: [
      <>
        When registering Signal, enter your <strong>phone number</strong>
        yourself.
      </>,
      <>
        Wait for the official <strong>Signal verification code</strong>.
      </>,
      <>
        Enter the code only in the legitimate Signal registration process.
      </>,
      <>
        Never send the code to someone who contacts you by phone, SMS, email
        or another messaging service.
      </>,
      <>
        If someone asks for your code, stop communicating with them and
        consider the possibility of an <strong>account takeover attempt</strong>.
      </>,
      <>
        Review <strong>Linked devices</strong> and
        <strong> Registration Lock</strong> if you suspect someone attempted to
        register your number.
      </>,
    ],
    verify:
      "Confirm that you have not shared your Signal verification code with anyone and that no unauthorized device is linked to your account.",
  },

  {
    title: "Keep Signal and your device updated",
    summary:
      "Security features depend on current software. Keep Signal and your phone's operating system updated.",
    steps: [
      <>
        Open your device's <strong>app store</strong>.
      </>,
      <>
        Check whether an update is available for <strong>Signal</strong>.
      </>,
      <>
        Install the latest legitimate Signal update.
      </>,
      <>
        Open your phone's <strong>system update</strong> settings.
      </>,
      <>
        Install available security and operating-system updates from the
        legitimate device manufacturer.
      </>,
      <>
        Avoid installing Signal from unofficial sources.
      </>,
    ],
    verify:
      "Confirm that Signal is running the current legitimate version available for your device and that your operating system is up to date.",
  },

  {
    title: "Secure Signal after a lost or stolen phone",
    summary:
      "If your phone is lost or stolen, protect the account and replace the device as soon as you regain access to your phone number.",
    steps: [
      <>
        Contact your mobile provider and secure your
        <strong> phone number and SIM</strong>.
      </>,
      <>
        If you regain access to your phone number on a replacement device,
        install the latest <strong>Signal</strong> app.
      </>,
      <>
        Register Signal on the replacement phone using your
        <strong> phone number</strong>.
      </>,
      <>
        Understand that registering the new phone will stop new messaging and
        calling on the old phone.
      </>,
      <>
        Set or confirm your <strong>Signal PIN</strong>.
      </>,
      <>
        Enable <strong>Registration Lock</strong>.
      </>,
      <>
        Review <strong>Linked devices</strong> and remove anything unfamiliar.
      </>,
      <>
        Enable <strong>Screen Lock</strong> and protect the replacement phone
        with a strong device lock.
      </>,
    ],
    verify:
      "Confirm that the old phone can no longer receive new Signal messages or calls and that your replacement device is the active account device.",
  },

  {
    title: "Secure your account after suspicious activity",
    summary:
      "If you discover an unfamiliar linked device, unexpected registration activity or another warning sign, treat the account as potentially compromised.",
    steps: [
      <>
        Stop sharing <strong>codes, PINs or sensitive information</strong>.
      </>,
      <>
        Open Signal <strong>Settings → Account</strong>.
      </>,
      <>
        Confirm your <strong>Signal PIN</strong>.
      </>,
      <>
        Confirm that <strong>Registration Lock</strong> is enabled.
      </>,
      <>
        Review <strong>Linked devices</strong> and remove unfamiliar devices.
      </>,
      <>
        Review important conversations for unexpected
        <strong> safety-number changes</strong>.
      </>,
      <>
        Secure your <strong>phone number and SIM</strong> if you suspect
        unauthorized registration.
      </>,
      <>
        Update <strong>Signal</strong> and your phone's operating system.
      </>,
      <>
        If you cannot safely regain control, use Signal's official support
        guidance rather than giving your codes or PIN to someone offering to
        help.
      </>,
    ],
    verify:
      "Do not return to normal account use until you have reviewed your linked devices, registration protection and phone-number security.",
  },
];

export default function SignalSecurity() {
  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR SIGNAL ACCOUNT"
        title="Protect your conversations, identity and devices."
      >
        Signal protects messages with end-to-end encryption, but your account
        and devices still need protection. Secure your registration, linked
        devices, app access and sensitive conversations.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Start with registration security.</strong>

          <p>
            Signal uses your phone number during registration, so protecting
            your number, <strong>Signal PIN</strong> and
            <strong> Registration Lock</strong> is an important part of
            protecting the account.
          </p>

          <p>
            Your messages are stored on your devices. Signal does not keep a
            copy of your conversation history on its servers, so protecting
            your devices is also essential.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your Signal verification code, Signal PIN,
            recovery key or payment information. Signal says it will not ask
            you for these secrets through a chat or call.
          </Explain>

          <Explain term="Is my Signal PIN the same as my phone PIN?">
            No. Your Signal PIN is different from your phone's screen-lock
            PIN. Signal's PIN helps protect your Signal account information and
            can also be used for Registration Lock.
          </Explain>

          <Explain term="Does a disappearing message guarantee privacy?">
            No. Disappearing Messages remove messages from your devices after
            the timer expires, but a recipient can still preserve information
            before it disappears, for example by photographing the screen.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>SIGNAL ACCOUNT SECURITY</small>

          <h2>Protect registration, devices and conversations.</h2>

          <p>
            Work through these checks one at a time. After each important
            change, use the VERIFY section to confirm that the protection is
            actually active.
          </p>
        </div>

        <div className="grid">
          {signalGuides.map((guide) => (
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
    <strong>Signal security is not a one-time task.</strong>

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