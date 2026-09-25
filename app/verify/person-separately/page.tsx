import { Hero, Explain } from "@/components/ui";

const checks = [
  {
    title: "Recognize the identity being presented",
    description:
      "Start by identifying who the person claims to be and what makes the identity look familiar.",
    guidance:
      "Write down the claim: a relative, friend, colleague, bank employee, support agent, supplier, manager or other trusted person. Notice the name, number, profile, voice or account being presented, but do not treat those features as proof. Familiarity tells you who the person claims to be, not who is actually controlling the channel.",
  },
  {
    title: "Identify exactly what they want",
    description:
      "An identity claim becomes more important when it is attached to a consequential request.",
    guidance:
      "Identify whether they want money, a password, OTP, recovery code, identity document, personal information, payment change, account access, installation or another action. The more consequential the request, the stronger your independent verification should be.",
  },
  {
    title: "Leave the requesting channel",
    description:
      "The channel that created the request should not be the only channel you use to verify it.",
    guidance:
      "Do not verify a WhatsApp message by replying to the same WhatsApp account. Do not verify a caller by asking the caller whether they are genuine. Do not verify a support link by opening the link it supplied. Move to a phone number, website, app, workplace channel or other contact route you trusted before the request arrived.",
  },
  {
    title: "Verify the person independently",
    description:
      "Use a source that the suspected impersonator does not control.",
    guidance:
      "Call the person using a number already saved in your contacts. Contact a relative through another established route. For a company or bank, open the official website or app yourself and use its published contact method. For a colleague, use an established workplace channel. Do not take the verification number or link from the suspicious message.",
  },
  {
    title: "Verify the specific request",
    description:
      "Even a genuine person's account can be compromised, so identity alone is not enough.",
    guidance:
      "Ask the independently contacted person whether they actually made this request, what they want you to do and whether the details are correct. A real person may have a compromised account, so confirm the exact action, payment destination, amount or information being requested.",
  },
  {
    title: "Check the pressure and consequence",
    description:
      "Urgency does not prove fraud, but it should increase your care.",
    guidance:
      "Notice demands for immediate action, secrecy, unusual payment methods, authentication codes or instructions to avoid contacting anyone else. Ask what could happen if you are wrong. The greater the potential loss, the less acceptable it is to rely on appearance alone.",
  },
  {
    title: "Act only after the verification supports the action",
    description:
      "If you cannot independently verify both the person and the request, pause.",
    guidance:
      "Do not send a small amount just to test the request. Do not reveal one code 'just this once.' Do not click a link because the account looks familiar. Do not install an application because the caller sounds convincing. If verification fails, stop and use an official recovery or reporting route when appropriate.",
  },
];

const examples = [
  {
    title: "Example 1: A relative suddenly uses a new number",
    text:
      "A WhatsApp message says: 'It is me. I lost my phone. Please send me ₦80,000 urgently.' The profile photograph looks correct and the person mentions a recent family event. Do not use the new number to verify itself. Call the old number if available, contact another family member through a previously trusted channel, or use another established way to confirm the request before sending money.",
  },
  {
    title: "Example 2: A familiar account asks for money",
    text:
      "A friend's existing account suddenly asks for a transfer, gift card, cryptocurrency or another form of value. The account may genuinely belong to your friend, but it could also be compromised. Contact your friend through a separate channel you already trust and confirm the exact request before acting.",
  },
  {
    title: "Example 3: A bank caller asks for an OTP",
    text:
      "A caller says there is a problem with your account and asks for the OTP just sent to your phone. Do not read the code to the caller. End the call and contact the bank using the official app, website or a phone number you already trust. The OTP helps authenticate an account action; it does not prove that the caller is a bank employee.",
  },
  {
    title: "Example 4: A fake support account",
    text:
      "A social-media account claims to be customer support and asks for your password or recovery code to fix an account problem. Do not provide the secret. Open the service yourself and use its official support or account-security process. Verify the organisation independently instead of relying on the account that contacted you.",
  },
  {
    title: "Example 5: A family emergency message",
    text:
      "A message appears to come from a relative who says they are stranded and cannot answer a call. They demand immediate payment and ask you not to tell anyone. Treat the urgency as a reason to verify, not a reason to skip verification. Contact the relative using a number you already had or reach another trusted family member.",
  },
  {
    title: "Example 6: A manager requests an urgent payment",
    text:
      "A message from a manager appears to request an urgent payment or purchase. The name and profile picture are correct. Do not approve a consequential business action from the message alone. Use an established workplace channel, known phone number or existing approval process to confirm the request.",
  },
  {
    title: "Example 7: A known supplier changes bank details",
    text:
      "A familiar supplier sends a message saying future payments must go to a new account. Do not verify the change by replying to that same message. Call the supplier using contact information already stored in your records and confirm the new payment details before changing the beneficiary.",
  },
  {
    title: "Example 8: The impersonator knows personal details",
    text:
      "Someone claims to be a relative and knows your workplace, hometown, family member's name or recent activity. Those details can make the conversation convincing, but they are not proof of identity. Ask how the request can be independently verified and use a trusted channel that existed before the contact.",
  },
];

const highRiskRequests = [
  "Money transfers or urgent payments",
  "Changes to bank or payment details",
  "Passwords, PINs, OTPs or recovery codes",
  "Identity documents or sensitive personal information",
  "Requests to install an application",
  "Requests for remote access to a device or account",
  "Cryptocurrency or gift-card payments",
  "Account or beneficiary changes",
  "Requests to keep the matter secret",
  "Instructions that prevent you from contacting anyone else",
];

export default function PersonSeparatelyVerification() {
  return (
    <main>
      <Hero
        eyebrow="PERSON VERIFICATION"
        title="Verify the person separately before you act on the request."
      >
        A familiar name, profile photo, phone number, voice or account can still
        be fake or compromised. When a person you know or an organisation you
        trust makes an unusual request, leave the requesting channel and confirm
        both the person's identity and the specific request through a separate
        trusted channel.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Do not let the request choose the verification method.</strong>

          <p>
            If the message says, "Call this number to confirm," calling that
            number is not independent verification. If a caller says, "Read the
            code back so I know it is you," the caller is controlling the
            verification conversation.
          </p>

          <p>
            Independent verification means moving outside the channel that
            created the request and using contact information or a trusted route
            you already had, or one you find independently.
          </p>

          <Explain term="What does 'verify separately' mean?">
            It means using a different trusted channel to confirm the person
            and the request. Examples include calling a relative using a number
            already saved in your phone, contacting a company through its
            official website, opening a bank's official app yourself or using an
            established workplace communication route.
          </Explain>

          <Explain term="Why verify the request if I already verified the person?">
            A genuine person's account can be compromised. The person may be
            real while the person controlling the account is not. Confirm the
            exact request, payment details, amount, destination or information
            being requested, not just the person's identity.
          </Explain>

          <Explain term="What if it really is an emergency?">
            Independent verification does not mean ignoring an emergency. It
            means using another trusted route to confirm what is happening and
            then taking the appropriate action. A genuine emergency can survive
            a short verification step; a scam often depends on preventing one.
          </Explain>

          <Explain term="Can a familiar voice, video or profile photo prove identity?">
            No. They can be useful clues, but they should not be treated as
            sufficient proof for a high-consequence request. Match the strength
            of your verification to the consequence of being wrong.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>SEPARATE VERIFICATION</small>
          <h2>Use this process when a familiar identity makes an unusual request.</h2>
          <p>
            The objective is not to distrust everyone. It is to prevent someone
            from borrowing a trusted identity to make you act.
          </p>
        </div>

        <div className="grid">
          {checks.map((check, index) => (
            <article className="card" key={check.title}>
              <small>STEP {String(index + 1).padStart(2, "0")}</small>
              <h3>{check.title}</h3>
              <p>{check.description}</p>
              <Explain term="What should I do?">{check.guidance}</Explain>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>REAL-WORLD EXAMPLES</small>
          <h2>Practise breaking the impersonator's control of the conversation.</h2>
          <p>
            In each example, the safest move is to separate the verification
            from the channel that created the request.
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
          <small>HIGH-CONSEQUENCE REQUESTS</small>
          <h2>Slow down when the request can cause serious harm.</h2>
          <p>
            These requests deserve independent verification before you act.
          </p>
        </div>

        <div className="grid">
          {highRiskRequests.map((item) => (
            <article className="card" key={item}>
              <h3>{item}</h3>
              <p>
                Do not rely on the identity presented in the requesting
                conversation alone. Verify through an appropriate independent
                channel first.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>The five-question separate-verification test:</strong>

          <p>
            <strong>1. WHO?</strong> Who does this person claim to be?
          </p>
          <p>
            <strong>2. WHAT?</strong> What exactly are they asking me to do?
          </p>
          <p>
            <strong>3. SEPARATE?</strong> Have I left the channel that made the
            request?
          </p>
          <p>
            <strong>4. CONFIRM?</strong> Did I independently confirm both the
            person and the specific request?
          </p>
          <p>
            <strong>5. CONSEQUENCE?</strong> What happens if I am wrong?
          </p>

          <p>
            If a consequential request cannot pass this test, pause before
            acting.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>If you already acted, move quickly.</strong>

          <p>
            If you sent money, contact your bank or payment provider through
            its official channel. If you shared an OTP, password or recovery
            information, secure the affected account through its official
            security process. If sensitive information was shared, document
            what happened and consider which accounts or services could be
            affected.
          </p>

          <p>
            Preserve relevant messages, numbers, usernames, URLs, transaction
            references and timestamps before deleting evidence unnecessarily.
          </p>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Familiarity is recognition, not proof.</strong>

          <p>
            A familiar identity can be copied. A familiar account can be
            compromised. A familiar voice can be imitated. When the request
            matters, separate the verification from the request.
          </p>

          <p>
            <strong>PAUSE → IDENTIFY → SEPARATE → VERIFY → CONFIRM → ACT</strong>
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
