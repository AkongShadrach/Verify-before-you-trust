import { Hero, Card, Explain } from "@/components/ui";

const checks = [
  {
    title: "Who owns the account?",
    description:
      "Identify the person, business, organisation or public figure the account claims to represent.",
    explanation:
      "A familiar name, profile photo, logo or biography does not prove that an account is authentic. Impersonators can copy public information and create convincing profiles.",
  },
  {
    title: "Is the profile authentic?",
    description:
      "Check whether the account's identity, history and other available information are consistent with a genuine profile.",
    explanation:
      "New accounts, unusual profile changes, copied content or inconsistent information can indicate that an account deserves additional verification.",
  },
  {
    title: "Could someone be impersonating them?",
    description:
      "Be cautious when an account suddenly contacts you while claiming to be someone you know, a company representative or a public figure.",
    explanation:
      "Impersonation can be used to request money, sensitive information, account access or other actions from people who trust the identity being presented.",
  },
  {
    title: "Is the request unusual?",
    description:
      "Pay attention when an account suddenly asks for money, personal information, account access, votes, codes or another unusual action.",
    explanation:
      "An unusual request should be independently verified even when it appears to come from someone familiar.",
  },
  {
    title: "Are they creating urgency?",
    description:
      "Be cautious when you are told to act immediately, keep the conversation secret or risk losing an opportunity if you wait.",
    explanation:
      "Pressure reduces the time available to verify who is actually behind the account and whether the request is genuine.",
  },
  {
    title: "Are they asking for money?",
    description:
      "Verify requests for transfers, donations, investments, purchases, loans or other payments independently before sending money.",
    explanation:
      "An impersonator can use a trusted person's identity to make a payment request appear legitimate. Confirm important requests through a channel you already know.",
  },
  {
    title: "Are they asking for a secret?",
    description:
      "Never send passwords, OTPs, PINs, recovery phrases, private keys or other authentication secrets through social media.",
    explanation:
      "These secrets can provide access to accounts, money or digital assets. A legitimate social-media conversation should not require you to surrender them.",
  },
  {
    title: "Are they sending a suspicious link?",
    description:
      "Treat links sent through social media carefully, especially links asking you to sign in, claim a reward, make a payment or download something.",
    explanation:
      "A link can lead to a fake login page, malicious download or fraudulent payment destination even when the message appears to come from a familiar account.",
  },
  {
    title: "Can you verify them another way?",
    description:
      "For important requests, use a contact method you already trust rather than using contact details supplied by the suspicious account.",
    explanation:
      "If it is someone you know, call the phone number you already have for them or use another established contact method. If it is an organisation, find its official website or app yourself and use the contact details published there. Do not treat a new number, link or contact detail supplied by the suspicious account as independent proof.",
  },
  {
    title: "What evidence should you preserve?",
    description:
      "Keep useful records such as the profile, username, messages, links, payment instructions, screenshots and other relevant information.",
    explanation:
      "Preserving evidence can help when an account needs to be reported or when a suspicious interaction becomes an incident.",
  },
];

export default function SocialMediaVerification() {
  return (
    <main>
      <Hero
        eyebrow="SOCIAL-MEDIA SAFETY CHECKS"
        title="Verify the account before you trust the request."
      >
        Work through these checks before sending money, sharing information,
        clicking links, signing in or giving someone access to an account.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>A familiar profile is not proof of identity.</strong>

          <p>
            Social-media scams can involve fake profiles, impersonation,
            compromised accounts, copied pages, fraudulent businesses and
            messages designed to create trust quickly.
          </p>

          <p>
            A profile photo, verification-looking badge, follower count,
            familiar name or message from an apparently known person does not
            automatically prove who is behind the account.
          </p>

          <Explain term="What does “verify through another channel” mean?">
            It means using a contact method you already trust instead of relying
            only on the social-media account. If it is someone you know, call the
            phone number you already have for them or use another established
            contact method. If it is an organisation, find its official website
            or app yourself and use the contact information published there.
            Do not use a new number, link or contact detail supplied only by the
            suspicious account as your proof.
          </Explain>

          <Explain term="What should I never share?">
            Never provide passwords, OTPs, PINs, recovery phrases, private
            keys, full bank-card details or other secrets that could give
            someone access to your accounts, identity or money.
          </Explain>

          <Explain term="What if the account belongs to someone I know?">
            Verify important or unusual requests outside the suspicious account.
            Call the person's phone number that you already have or use another
            contact method you already trust, and ask whether they actually
            made the request.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>SOCIAL-MEDIA VERIFICATION</small>

          <h2>Check the account before acting.</h2>

          <p>
            The more important the requested action, the more important
            independent verification becomes.
          </p>
        </div>

        <div className="grid">
          {checks.map((check) => (
            <Card title={check.title} key={check.title}>
              {check.description}

              <Explain term="Why this matters">
                {check.explanation}
              </Explain>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="result">
          <strong>Before trusting an important social-media request.</strong>

          <Explain term="1. Verify the identity">
            Confirm who is actually behind the account rather than relying
            only on the profile information presented to you.
          </Explain>

          <Explain term="2. Verify the request">
            Ask whether the requested action is genuinely expected and
            appropriate.
          </Explain>

          <Explain term="3. Verify independently">
            If it is a person you know, call the phone number you already have
            for them or use another established contact method. If it is an
            organisation, find its official website or app yourself and use
            the contact details published there.
          </Explain>

          <Explain term="4. Protect your secrets">
            Never give someone authentication secrets simply because they
            claim to be a friend, business, support agent or other trusted
            person.
          </Explain>

          <Explain term="5. Preserve evidence">
            Keep useful records if the interaction becomes suspicious or an
            incident occurs.
          </Explain>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Trust the person. Do not rely only on the profile.</strong>

          <p>
            Social-media accounts can be copied, impersonated or compromised.
            When money, credentials, identity or sensitive information is
            involved, verify the request using a contact method you already
            trust. For a person, this could be a phone number you already have;
            for an organisation, locate its official website or app yourself.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}