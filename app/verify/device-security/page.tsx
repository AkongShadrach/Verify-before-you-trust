import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Check the device lock",
    description:
      "Start with the control that protects the device when someone has physical access to it.",
    guidance:
      "Use a strong PIN, passcode, password or appropriate biometric protection. Make sure automatic screen locking is enabled. Avoid simple codes that another person could easily guess or observe. Remember that a biometric control still depends on the underlying device credential.",
  },
  {
    title: "Check updates from the official source",
    description:
      "A device that is not maintained can remain exposed to known security weaknesses.",
    guidance:
      "Open the device's official settings and check for operating-system and security updates. Update important applications through the official app store or the application's official update mechanism. Do not install an update supplied through an unexpected message or APK.",
  },
  {
    title: "Check every important app",
    description:
      "The name and icon of an application are not proof that it is genuine.",
    guidance:
      "Review applications you do not recognize, no longer need or installed outside normal channels. For important apps, compare the publisher with the developer's official website or official app-store listing. Be especially cautious with banking, payment, messaging, security and remote-access applications.",
  },
  {
    title: "Review permissions and access",
    description:
      "An application should not receive sensitive access simply because it asks for it.",
    guidance:
      "Open the device's official permission settings and review access to messages, contacts, files, camera, microphone, location and other sensitive functions. Ask whether each permission makes sense for the app's purpose. Remove unnecessary permissions where appropriate.",
  },
  {
    title: "Review accounts and recovery routes",
    description:
      "Your device may be the gateway into many other services.",
    guidance:
      "Identify important accounts signed in on the device, especially email, banking, payment, messaging, cloud storage and password-management accounts. Review unfamiliar sessions and recovery methods through the service's official website or app. Pay particular attention to the accounts that can reset other accounts.",
  },
  {
    title: "Check your lost-device plan",
    description:
      "The best time to prepare for a lost or stolen phone is before it happens.",
    guidance:
      "Confirm that you know how to locate or remotely lock the device, contact your mobile network provider, protect important accounts and review banking or payment activity. Store the official recovery routes somewhere you can access without the missing device.",
  },
  {
    title: "Verify unexpected device-related requests",
    description:
      "A device problem can create the perfect conditions for a fake support scam.",
    guidance:
      "If someone contacts you about your phone, SIM, account, application or security settings, do not use the contact details or links they supplied as your proof. Open the organisation's official website or app yourself, use a phone number you already trust, or contact the provider through an independently published channel.",
  },
];

const examples = [
  {
    title: "Example 1: A bank APK arrives on WhatsApp",
    text:
      "Someone sends you an APK and says your bank has released a security update that must be installed immediately. Do not install it simply because the file has the bank's name or logo. Open the bank's official website or app store listing yourself and check whether the update actually exists and how the bank distributes it.",
  },
  {
    title: "Example 2: Your phone suddenly loses mobile service",
    text:
      "Your phone unexpectedly loses service and you also begin receiving account-security alerts you did not request. The loss of service could have an ordinary network explanation, but the combination deserves investigation. Contact your mobile provider through its official channel and check important accounts through their official apps or websites.",
  },
  {
    title: "Example 3: A caller claims to be phone support",
    text:
      "A caller says your phone has been compromised and asks you to read out the verification code that just arrived. Do not disclose the code. End the call and contact the relevant service through a channel you find independently.",
  },
  {
    title: "Example 4: A lost phone is supposedly found",
    text:
      "Someone contacts you claiming to have found your stolen phone and asks for your password or verification code so they can unlock it for you. Treat the request as unverified. Use the manufacturer's official device-finding tools and contact your network provider or relevant service directly.",
  },
  {
    title: "Example 5: An app asks for unusual permissions",
    text:
      "A simple utility application asks for access to your messages, contacts, microphone and files. The permissions may not make sense for the function you need. Check the app's publisher and official documentation, then review the permissions through your device settings before deciding whether to install or keep it.",
  },
  {
    title: "Example 6: A browser warns about a website",
    text:
      "You open a familiar-looking banking or payment page and the browser displays a security warning. Do not dismiss the warning just because the page uses familiar branding. Close the page and open the organisation's official website or application yourself.",
  },
  {
    title: "Example 7: Someone asks for remote access",
    text:
      "An unexpected caller says they can fix your banking or account problem if you install a remote-access application. Do not grant remote control simply because the caller sounds professional. Verify the support request independently through the organisation's official channels.",
  },
  {
    title: "Example 8: An old phone is still signed in",
    text:
      "You discover that an old phone you no longer use may still have access to your email or cloud account. Open the service's official security settings, review signed-in devices or sessions and remove access that is no longer needed.",
  },
  {
    title: "Example 9: You installed a suspicious app",
    text:
      "After installing an unexpected APK, you notice unusual permissions, pop-ups or account activity. Do not assume that deleting the app alone has solved the problem. Preserve useful evidence, secure affected accounts, review sessions and contact the relevant service through official channels.",
  },
];

const priorityItems = [
  "Primary email and password-reset accounts",
  "Banking and payment applications",
  "Messaging applications used for financial or identity-related communication",
  "Password managers and authentication applications",
  "SIM and mobile-number access",
  "Cloud storage containing personal or business documents",
  "Applications with access to messages, files or accessibility features",
  "Remote-access or device-management applications",
  "Old devices that may still have active account sessions",
  "Any device that has recently received unexpected security prompts or suspicious software",
];

export default function DeviceSecurityVerification() {
  return (
    <main>
      <Hero
        eyebrow="DEVICE SECURITY VERIFICATION"
        title="Verify the device and the software you trust before giving them access."
      >
        Your phone, tablet or computer can provide access to email, banking,
        messaging, recovery methods, files and personal information. Device
        security is therefore more than installing updates. Check the device
        itself, the software on it, the permissions it has granted and the
        accounts connected to it. When something unusual happens, verify it
        through an independent official channel before you act.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>A secure account can still be exposed through an insecure device.</strong>

          <p>
            Device security is a chain of controls. A strong screen lock,
            current software, trusted applications, sensible permissions,
            protected accounts and a prepared lost-device response work
            together.
          </p>

          <p>
            The goal is not to make every device impossible to misuse. The goal
            is to reduce unnecessary access, recognize warning signs early and
            know what to verify when something changes.
          </p>

          <Explain term="What counts as a device-security issue?">
            Anything that can affect the trustworthiness, access or recovery of
            a phone, tablet or computer can become a device-security issue. This
            includes suspicious applications, unexpected permissions, outdated
            software, unfamiliar account sessions, stolen devices, SIM-related
            problems, unsafe websites and unverified support requests.
          </Explain>

          <Explain term="Why is the phone especially important?">
            A phone can receive verification codes, access banking and payment
            applications, hold messaging accounts and provide recovery access
            to other services. This makes the phone an important part of the
            security boundary around your digital life.
          </Explain>

          <Explain term="Does a locked phone mean it is secure?">
            A device lock is important, but it is only one layer. Security also
            depends on updates, application sources, permissions, account
            sessions, recovery methods, physical protection and what you do if
            the device is lost or compromised.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>DEVICE VERIFICATION</small>

          <h2>Use these steps to verify your device security.</h2>

          <p>
            Work through the checks when setting up a device, reviewing an
            existing phone or computer, installing important software or
            responding to something unusual.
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
          <small>PROTECT THE MOST IMPORTANT ACCESS</small>

          <h2>Check these connections first.</h2>

          <p>
            You do not need to inspect every setting at once. Start with the
            device functions and accounts that could cause the greatest harm if
            someone gained control.
          </p>
        </div>

        <div className="grid">
          {priorityItems.map((item, index) => (
            <article className="card" key={item}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <h3>{item}</h3>
              <p>
                Ask what access this provides, whether you still need it and
                what official control you would use if the device were lost or
                compromised.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>SOFTWARE VERIFICATION</small>

          <h2>Before you install an application, verify the source.</h2>

          <p>
            The safest answer to an unexpected installation request is not to
            install first and investigate later.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>WHO published it?</h3>
            <p>
              Compare the publisher or developer with the organisation's
              official website and the official app-store listing. A copied
              name or logo is not enough.
            </p>
          </article>

          <article className="card">
            <h3>WHERE did it come from?</h3>
            <p>
              Prefer official app stores or the developer's official
              distribution channel. Be cautious with APKs and installation
              files sent through messages, social media, email or unknown
              websites.
            </p>
          </article>

          <article className="card">
            <h3>WHY is it needed?</h3>
            <p>
              Identify the actual task the application is supposed to perform.
              If someone creates urgency but cannot explain the legitimate
              purpose, pause and verify independently.
            </p>
          </article>

          <article className="card">
            <h3>WHAT access does it request?</h3>
            <p>
              Review permissions and ask whether they make sense for the
              application's purpose. A simple utility should not automatically
              receive unrestricted access to unrelated sensitive information.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>

          <h2>Use the verification habit in situations that feel familiar.</h2>

          <p>
            A device-security decision often happens when someone is creating
            pressure. The familiar logo, urgent warning or confident caller is
            not the evidence you need.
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
          <strong>Use the seven-question Device Security Test.</strong>

          <p>
            <strong>1. LOCK:</strong> Is the device protected against
            unauthorized physical access?
          </p>

          <p>
            <strong>2. SOURCE:</strong> Did the software come from an official
            or independently verified source?
          </p>

          <p>
            <strong>3. PERMISSION:</strong> Does the access requested by the
            application make sense for its purpose?
          </p>

          <p>
            <strong>4. ACCOUNT:</strong> Which important accounts and recovery
            methods are connected to this device?
          </p>

          <p>
            <strong>5. SESSION:</strong> Are there unfamiliar signed-in
            devices, applications or account sessions?
          </p>

          <p>
            <strong>6. NETWORK:</strong> Is a website, network or support
            request asking you to install or approve something unexpected?
          </p>

          <p>
            <strong>7. RESPONSE:</strong> Do you know what you will do if the
            device is lost, stolen or compromised?
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>WHEN SOMETHING LOOKS WRONG</small>

          <h2>Verify first. Then decide whether to clean up or recover.</h2>

          <p>
            A suspicious app, unexpected account alert or lost phone should not
            automatically lead to panic. Start by identifying what happened and
            use official controls.
          </p>
        </div>

        <div className="grid">
          <article className="card">
            <h3>Unexpected application</h3>
            <p>
              Identify the application, preserve useful evidence if an incident
              may have occurred, review its permissions and account activity,
              then use trusted procedures to remove it or seek official
              support. Do not assume deletion alone has undone every possible
              effect.
            </p>
          </article>

          <article className="card">
            <h3>Unexpected account activity</h3>
            <p>
              Open the affected service's official app or website directly.
              Review recent activity, active sessions and recovery settings.
              Change exposed credentials where appropriate and do not use
              contact details supplied by a suspected attacker.
            </p>
          </article>

          <article className="card">
            <h3>Unexpected loss of mobile service</h3>
            <p>
              Check whether there is a normal network explanation, but if the
              loss is unexplained or appears alongside unusual account activity,
              contact your mobile provider through an official channel and
              review important accounts.
            </p>
          </article>

          <article className="card">
            <h3>Lost or stolen device</h3>
            <p>
              Use the manufacturer's official location or remote-lock tools,
              contact the network provider, secure important accounts and review
              financial activity. Preserve relevant information and report the
              incident through appropriate channels.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Do not let a device incident push you into a second scam.</strong>

          <p>
            A lost phone, suspicious application or account problem can make you
            vulnerable to someone who claims to be helping. They may ask for a
            password, verification code, recovery phrase, payment or remote
            access.
          </p>

          <p>
            Stop and verify the supposed helper separately. Open the
            organisation's official website or app yourself, use a phone number
            already known to you, or use another independently published contact
            channel.
          </p>

          <p>
            <strong>The person contacting you is not the proof.</strong> The
            independently verified channel is what you use to establish whether
            the request is genuine.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>AFTER LOSS OR THEFT</small>

          <h2>Use a prepared response instead of improvising.</h2>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>Locate or lock</h3>
            <p>
              Use the manufacturer's official device-finding or remote-lock
              service where available.
            </p>
          </article>

          <article className="card">
            <small>02</small>
            <h3>Protect the number</h3>
            <p>
              Contact your mobile network provider through an official channel
              and follow its procedure for a lost or stolen SIM or phone.
            </p>
          </article>

          <article className="card">
            <small>03</small>
            <h3>Secure the gateway accounts</h3>
            <p>
              Prioritise accounts that can reset other accounts, especially your
              primary email and other critical recovery routes.
            </p>
          </article>

          <article className="card">
            <small>04</small>
            <h3>Check financial activity</h3>
            <p>
              Review banking and payment accounts through their official
              applications or websites and report suspicious transactions
              through official channels.
            </p>
          </article>

          <article className="card">
            <small>05</small>
            <h3>Preserve evidence</h3>
            <p>
              Keep relevant messages, alerts, account references and other
              useful records before deleting or changing them unnecessarily.
            </p>
          </article>

          <article className="card">
            <small>06</small>
            <h3>Monitor afterwards</h3>
            <p>
              Continue checking affected accounts and recovery methods after the
              immediate response is complete.
            </p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Do not make these common mistakes.</strong>

          <p>
            <strong>"The logo looks right."</strong> A copied logo does not
            establish the identity of an application or support account.
          </p>

          <p>
            <strong>"They sent me the update."</strong> An unexpected APK or
            installation file should be independently verified before use.
          </p>

          <p>
            <strong>"The code arrived on my phone, so I can read it out."</strong>
            Verification codes are security controls. Do not disclose them to
            unexpected callers or messages.
          </p>

          <p>
            <strong>"I deleted the suspicious app, so I am safe."</strong>
            If compromise is possible, review accounts, sessions, permissions
            and credentials as well.
          </p>

          <p>
            <strong>"I lost network service, so it is definitely a SIM swap."</strong>
            There are ordinary explanations for service loss. Investigate the
            wider context rather than assuming a cause.
          </p>

          <p>
            <strong>"Support contacted me, so they must be legitimate."</strong>
            Verify support through a channel you find independently.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REPEATABLE DEVICE CHECK</small>

          <h2>Use this routine regularly.</h2>
        </div>

        <div className="grid">
          <article className="card">
            <small>01</small>
            <h3>LOCK</h3>
            <p>Confirm the device lock and automatic screen-lock settings.</p>
          </article>

          <article className="card">
            <small>02</small>
            <h3>UPDATE</h3>
            <p>Check operating-system and important app updates through official sources.</p>
          </article>

          <article className="card">
            <small>03</small>
            <h3>CHECK APPS</h3>
            <p>Review unfamiliar, unnecessary or unofficial applications.</p>
          </article>

          <article className="card">
            <small>04</small>
            <h3>REVIEW PERMISSIONS</h3>
            <p>Remove unnecessary sensitive access where appropriate.</p>
          </article>

          <article className="card">
            <small>05</small>
            <h3>REVIEW ACCOUNTS</h3>
            <p>Check important signed-in accounts, sessions and recovery routes.</p>
          </article>

          <article className="card">
            <small>06</small>
            <h3>PREPARE</h3>
            <p>Know how to respond if the device is lost, stolen or compromised.</p>
          </article>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Build the habit: LOCK → UPDATE → CHECK APPS → REVIEW PERMISSIONS → REVIEW ACCOUNTS → PREPARE → REPEAT</strong>

          <p>
            Protect the physical device. Keep its software current. Verify what
            you install. Review what applications can access. Check the
            accounts connected to the device. Prepare for loss or compromise.
            Then repeat the review.
          </p>

          <p>
            The objective is not to inspect every setting every day. It is to
            make device security a normal part of how you protect your digital
            life.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Your device is part of your security boundary.</strong>

          <p>
            Do not trust an application because it looks familiar, a caller
            because they sound convincing, or an installation request because it
            is urgent. Check the source, purpose, permissions and official
            channel before giving software or people access to your device.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
