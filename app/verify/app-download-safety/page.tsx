import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Identify exactly what you are installing",
    description:
      "Before checking whether software is safe, establish what the software is supposed to be.",
    guidance:
      "Write down the app name, developer or publisher, purpose and device it is intended for. If the sender describes it vaguely as a security tool, update, verification app or special version, pause until you can identify the actual software.",
  },
  {
    title: "Verify the source",
    description:
      "Where you obtained the software is one of the first things to check.",
    guidance:
      "Prefer the official app store, the software publisher's official website or another distribution channel explicitly linked by the legitimate organisation. If someone sends you an APK, executable or download link, leave the supplied route and find the official source yourself.",
  },
  {
    title: "Verify the publisher",
    description:
      "A copied name, logo or familiar-looking screen does not establish who made the software.",
    guidance:
      "Compare the developer or publisher shown in the official store or download page with the organisation's official website. Watch for misspellings, lookalike company names and publishers that do not make sense for the service.",
  },
  {
    title: "Verify the purpose",
    description:
      "A legitimate application should have a clear reason for existing and a clear reason for you to use it.",
    guidance:
      "Ask why you need the software, who told you to install it and whether the organisation actually requires it. If the reason came from an unexpected message, call or social-media account, verify that requirement through an independent official channel.",
  },
  {
    title: "Review permissions before granting access",
    description:
      "An application should not receive sensitive access merely because the installation screen asks for it.",
    guidance:
      "Review access to messages, contacts, files, camera, microphone, location, notifications, accessibility features and other sensitive functions. Ask whether each permission makes sense for the application's purpose. Deny unnecessary access where appropriate.",
  },
  {
    title: "Check whether the installation is expected",
    description:
      "Unexpected installation requests deserve more scrutiny than software you deliberately sought out.",
    guidance:
      "Ask whether you initiated the download. Be especially cautious when a person says you must install software immediately to receive money, complete a job interview, fix a bank problem, claim a grant, receive a delivery or prevent an account from being blocked.",
  },
  {
    title: "Check for requests to weaken security",
    description:
      "A request to bypass a security control changes the risk of the installation.",
    guidance:
      "Pause if the software tells you to disable antivirus protection, ignore browser warnings, enable unknown sources, turn off security settings or grant powerful accessibility or remote-control access. Verify the need through an official source before proceeding.",
  },
];

const examples = [
  {
    title: "Example 1: A bank APK arrives on WhatsApp",
    text:
      "A message says your bank has released a security update and attaches an APK. Do not install it because the message uses the bank's logo. Open the bank's official website or official app-store listing yourself and check whether the update exists and how the bank distributes it.",
  },
  {
    title: "Example 2: A job recruiter sends an interview-test APK",
    text:
      "A recruiter says you must install an APK before an interview. Verify the employer and recruitment process independently. Check the employer's official website for the vacancy and confirm whether the test or application is actually part of the process. An attractive job opportunity does not justify bypassing normal software checks.",
  },
  {
    title: "Example 3: A fake security update appears",
    text:
      "A pop-up says your phone is infected and tells you to install an urgent security application. Do not let the warning make the decision for you. Close the prompt if appropriate and check the device's official security and update settings yourself.",
  },
  {
    title: "Example 4: An app asks for unusual permissions",
    text:
      "A simple utility asks for access to messages, contacts, microphone, files and accessibility features. The permissions do not automatically prove the app is malicious, but the mismatch is a reason to pause. Check the publisher and purpose and do not grant access that you cannot justify.",
  },
  {
    title: "Example 5: Someone asks you to install remote-support software",
    text:
      "An unexpected caller says they are from your bank and need remote access to fix your account. Do not install the software or grant remote control. End the interaction and contact the bank through an official channel you find independently.",
  },
  {
    title: "Example 6: A government or grant application is sent by message",
    text:
      "A message says you must install an application to receive a government grant or intervention payment. Do not treat government branding as proof. Find the relevant government organisation's official website and verify the programme and application process there.",
  },
  {
    title: "Example 7: A delivery company sends an installation link",
    text:
      "A delivery message says an application is required to release a package. Instead of using the supplied link, find the delivery company through its official website and confirm whether the application exists and whether the message is genuine.",
  },
  {
    title: "Example 8: A cracked version promises free premium features",
    text:
      "A website offers a modified version of paid software for free. The promise of unlocked features is not evidence of safety. Use the legitimate publisher or an authorised distribution channel instead of installing a modified copy.",
  },
  {
    title: "Example 9: You already installed the suspicious app",
    text:
      "After installing an unexpected APK, you notice unusual permissions, pop-ups or account activity. Do not assume uninstalling it alone has solved the problem. Stop interacting with it, preserve useful evidence, review affected accounts and sessions, secure exposed credentials and use official recovery procedures.",
  },
];

const priorityItems = [
  "Banking and payment applications",
  "Messaging and communication applications",
  "Password managers and authentication applications",
  "Government or identity-related applications",
  "Remote-access and device-management software",
  "Applications requesting accessibility access",
  "Applications requesting messages, files or notification access",
  "Software received unexpectedly through WhatsApp, Telegram, email or social media",
  "Cracked, modified or unofficial versions of legitimate software",
  "Any installation accompanied by urgency, threats or promises of money",
];

export default function AppDownloadSafetyVerification() {
  return (
    <main>
      <Hero
        eyebrow="APP & SOFTWARE VERIFICATION"
        title="Verify the app before you give it access to your device."
      >
        An application can look familiar and still be unsafe. Before installing
        an app, APK, desktop program, browser extension, update or remote-access
        tool, verify where it came from, who published it, why you need it and
        what access it requests. Do not let a message, logo or urgent warning
        make the installation decision for you.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Software is part of your security boundary.</strong>

          <p>
            Your phone or computer may provide access to email, banking,
            payments, messaging, cloud storage, identity information and
            recovery methods. Software that is unsafe, unnecessary or given
            excessive permissions can create a path into those resources.
          </p>

          <p>
            The goal is not to distrust every application. The goal is to verify
            important software before giving it access.
          </p>

          <Explain term="Is every APK dangerous?">
            No. An APK is an Android application package, and there are
            legitimate situations where software is distributed outside a main
            app store. The important question is whether you can independently
            establish who published the APK, where it came from and why you
            need it. An unexpected APK from a message deserves additional
            scrutiny.
          </Explain>

          <Explain term="Is an official app store enough proof?">
            An official store is an important signal, but for sensitive
            applications you should still check the publisher, purpose and
            permissions. A familiar name or logo should not replace basic
            verification.
          </Explain>

          <Explain term="Are permissions proof that an app is malicious?">
            No. Legitimate applications sometimes need sensitive permissions.
            The useful question is whether the permission makes sense for the
            application's purpose and whether you actually need to grant it.
          </Explain>

          <Explain term="What if someone I trust sends me the software?">
            A trusted person can unknowingly forward an unsafe file, and a
            compromised account can send messages that appear to come from
            someone you know. Verify the software itself rather than relying
            only on the sender's identity.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>INSTALLATION VERIFICATION</small>

          <h2>Use these steps before you install.</h2>

          <p>
            These checks apply to mobile apps, APKs, desktop programs, browser
            extensions, updates, plugins and remote-access tools.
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
          <small>HIGH-PRIORITY SOFTWARE</small>

          <h2>Check these applications and installation situations especially carefully.</h2>

          <p>
            Start with software that can access money, identity information,
            communications, authentication or powerful device functions.
          </p>
        </div>

        <div className="grid">
          {priorityItems.map((item, index) => (
            <article className="card" key={item}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <h3>{item}</h3>
              <p>
                Ask who published it, where you got it, why you need it and what
                access it will receive before proceeding.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>

          <h2>Apply the verification habit to realistic situations.</h2>

          <p>
            The most dangerous installation decisions often happen when a
            person is rushed, frightened, offered a reward or given a convincing
            explanation.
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

      <section className="section">
        <div className="section-heading">
          <small>PERMISSION VERIFICATION</small>

          <h2>Do not approve access automatically.</h2>

          <p>
            Permission requests should be evaluated against the application's
            actual purpose.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>Messages and notifications</h3>
            <p>
              Ask whether the app genuinely needs to read messages or
              notifications. Be especially cautious when the application is
              unrelated to communication or authentication.
            </p>
          </article>

          <article className="card">
            <h3>Contacts and files</h3>
            <p>
              Consider whether the application's function requires access to
              your contacts, photos or documents. If not, do not grant broad
              access simply to make installation easier.
            </p>
          </article>

          <article className="card">
            <h3>Camera, microphone and location</h3>
            <p>
              Some applications genuinely need these capabilities. Check
              whether the requested access matches the feature you intend to
              use and whether it can be limited while the app is not in use.
            </p>
          </article>

          <article className="card">
            <h3>Accessibility access</h3>
            <p>
              Accessibility features can provide powerful interaction with a
              device. Legitimate accessibility tools may need them, but an
              unrelated app asking for this access deserves careful
              verification before approval.
            </p>
          </article>

          <article className="card">
            <h3>Remote control</h3>
            <p>
              Remote-access software can be legitimate, but unexpected requests
              to grant remote control should be independently verified before
              installation or use.
            </p>
          </article>

          <article className="card">
            <h3>Security settings</h3>
            <p>
              Treat requests to disable warnings, antivirus protection or other
              security controls as a reason to pause and verify the software's
              purpose through an official source.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Use the seven-question Software Verification Test.</strong>

          <p>
            <strong>1. WHO?</strong> Who developed or published the software?
          </p>

          <p>
            <strong>2. WHERE?</strong> Where did I get it?
          </p>

          <p>
            <strong>3. WHY?</strong> Why do I need it?
          </p>

          <p>
            <strong>4. WHAT?</strong> What access does it request?
          </p>

          <p>
            <strong>5. EXPECTED?</strong> Did I actually initiate this
            installation?
          </p>

          <p>
            <strong>6. INDEPENDENT?</strong> Can I confirm it through the
            organisation's official website, official app store or another
            trusted channel?
          </p>

          <p>
            <strong>7. SAFE TO PROCEED?</strong> Do the source, purpose,
            publisher and permissions support installation?
          </p>

          <p>
            If important answers are unclear, stop. Do not let urgency make the
            decision for you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHEN SOMETHING GOES WRONG</small>

          <h2>If you already installed something suspicious, change your response.</h2>

          <p>
            Do not keep using suspicious software while you investigate it, and
            do not assume that uninstalling it automatically reverses everything
            it may have accessed.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>Stop interacting with it</h3>
            <p>
              Do not enter passwords, OTPs, recovery codes, banking details or
              other secrets into suspicious software.
            </p>
          </article>

          <article className="card">
            <small>02</small>
            <h3>Preserve useful evidence</h3>
            <p>
              Keep relevant messages, file names, screenshots and account alerts
              where appropriate before making changes that could destroy useful
              evidence.
            </p>
          </article>

          <article className="card">
            <small>03</small>
            <h3>Review permissions</h3>
            <p>
              Check what access the application received and remove unnecessary
              access through trusted device settings where appropriate.
            </p>
          </article>

          <article className="card">
            <small>04</small>
            <h3>Check important accounts</h3>
            <p>
              Review banking, email, messaging and other important accounts for
              unusual activity and unfamiliar sessions.
            </p>
          </article>

          <article className="card">
            <small>05</small>
            <h3>Secure exposed credentials</h3>
            <p>
              Change credentials that may have been exposed and use official
              recovery and security controls rather than instructions from the
              suspicious software or its sender.
            </p>
          </article>

          <article className="card">
            <small>06</small>
            <h3>Continue monitoring</h3>
            <p>
              Keep checking affected accounts and the device after the immediate
              response. Some consequences may not appear immediately.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Do not let the installation problem become a second scam.</strong>

          <p>
            Someone may claim they can help remove the suspicious application
            and then ask for your password, verification code, recovery phrase,
            payment or remote access.
          </p>

          <p>
            Verify the supposed helper separately. Open the relevant
            organisation's official website or app yourself, use a phone number
            you already trust, or use another independently published contact
            channel.
          </p>

          <p>
            <strong>The person offering help is not the proof.</strong> The
            independently verified channel is what you use to establish whether
            the help is genuine.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>COMMON MISTAKES</small>

          <h2>Do not let these shortcuts replace verification.</h2>
        </div>

        <div className="grid">
          <article className="card">
            <h3>"It has the correct logo."</h3>
            <p>
              Logos, names and screenshots can be copied. Verify the publisher
              and source.
            </p>
          </article>

          <article className="card">
            <h3>"My friend sent it."</h3>
            <p>
              A trusted person can unknowingly forward a malicious file, and a
              compromised account can send messages that look familiar.
            </p>
          </article>

          <article className="card">
            <h3>"It is an official update."</h3>
            <p>
              Check for the update through the device, official app store or
              application's official update mechanism.
            </p>
          </article>

          <article className="card">
            <h3>"The opportunity is urgent."</h3>
            <p>
              A job, grant, payment or delivery deadline does not prove that the
              supplied application is legitimate.
            </p>
          </article>

          <article className="card">
            <h3>"The app needs permission, so I should allow it."</h3>
            <p>
              Permission requests should make sense for the application's
              purpose. Unnecessary access should not be granted automatically.
            </p>
          </article>

          <article className="card">
            <h3>"I deleted it, so everything is fixed."</h3>
            <p>
              If compromise is possible, review permissions, sessions,
              credentials and affected accounts as well.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REPEATABLE INSTALLATION CHECK</small>

          <h2>Use this routine whenever software asks for your trust.</h2>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>PAUSE</h3>
            <p>Do not install simply because someone says you must act now.</p>
          </article>

          <article className="card">
            <small>02</small>
            <h3>IDENTIFY</h3>
            <p>Know the exact application, publisher and purpose.</p>
          </article>

          <article className="card">
            <small>03</small>
            <h3>CHECK SOURCE</h3>
            <p>Find the official or independently verified distribution channel.</p>
          </article>

          <article className="card">
            <small>04</small>
            <h3>CHECK PUBLISHER</h3>
            <p>Compare developer details with the legitimate organisation.</p>
          </article>

          <article className="card">
            <small>05</small>
            <h3>CHECK PURPOSE</h3>
            <p>Verify why the software is needed and whether the request is genuine.</p>
          </article>

          <article className="card">
            <small>06</small>
            <h3>REVIEW ACCESS</h3>
            <p>Check permissions and security settings before granting access.</p>
          </article>

          <article className="card">
            <small>07</small>
            <h3>INSTALL</h3>
            <p>Proceed only when the evidence supports the installation.</p>
          </article>

          <article className="card">
            <small>08</small>
            <h3>REVIEW</h3>
            <p>After installation, review permissions and remove software you no longer need.</p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Build the habit: PAUSE → IDENTIFY → CHECK SOURCE → CHECK PUBLISHER → CHECK PURPOSE → REVIEW PERMISSIONS → INSTALL → REVIEW</strong>

          <p>
            A safe installation decision is not based on how professional the
            app looks. It is based on evidence you can verify independently.
          </p>

          <p>
            The goal is simple: know what you are installing before you give it
            access to your device, accounts, information or money.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Do not install first and investigate later.</strong>

          <p>
            Verify the source, publisher, purpose and permissions before giving
            software access to your device.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
