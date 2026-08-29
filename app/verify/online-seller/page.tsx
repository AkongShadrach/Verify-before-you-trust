import { Hero, Card, Explain } from "@/components/ui";

const checks = [
  {
    title: "Who is the seller?",
    description:
      "Identify the person, business, shop or organisation behind the listing and determine whether that identity can be independently verified.",
    explanation:
      "A seller can use a convincing name, logo, social-media profile or marketplace account without being the legitimate business they claim to represent.",
  },
  {
    title: "Can the seller be independently verified?",
    description:
      "Look for reliable information about the seller outside the message, advert or social-media account that introduced you to the product.",
    explanation:
      "Do not rely only on testimonials, followers, screenshots or information supplied by the seller. Independent verification makes impersonation and fabricated identities harder to trust.",
  },
  {
    title: "Is the price suspiciously low?",
    description:
      "Be cautious when an item is offered at a price that is dramatically lower than comparable legitimate sellers.",
    explanation:
      "An unusually low price can be used to create excitement and pressure buyers into paying before checking the seller or product.",
  },
  {
    title: "Are they creating urgency?",
    description:
      "Be careful when the seller says the offer will disappear immediately, another buyer is waiting or you must pay quickly.",
    explanation:
      "Urgency can prevent you from checking the seller, comparing prices or confirming payment details. A legitimate purchase should not require you to abandon reasonable verification.",
  },
  {
    title: "Where are they asking you to pay?",
    description:
      "Confirm the exact payment destination and be cautious when a seller asks you to move payment outside the normal marketplace or payment process.",
    explanation:
      "Moving a transaction away from a platform's normal protections can remove useful safeguards and make disputes or recovery more difficult.",
  },
  {
    title: "Does the beneficiary match the seller?",
    description:
      "Before paying, confirm that the payment recipient makes sense for the transaction and investigate unexplained differences.",
    explanation:
      "A seller may provide a personal account, another person's account or a different beneficiary and claim that it is normal. Unexpected payment destinations deserve independent verification.",
  },
  {
    title: "Is there a genuine delivery process?",
    description:
      "Understand how the product will be delivered, who is responsible for delivery and what happens if the item does not arrive.",
    explanation:
      "A clear delivery process gives you information you can verify. Vague promises, fabricated tracking details or repeated excuses can be warning signs.",
  },
  {
    title: "Is there a real return or refund process?",
    description:
      "Check the seller's return, replacement and refund terms before sending money.",
    explanation:
      "A professional-looking policy does not automatically mean the seller will honour it. Consider whether the seller can actually be contacted and held accountable.",
  },
  {
    title: "Are the reviews trustworthy?",
    description:
      "Treat reviews, testimonials, ratings and screenshots as information to investigate rather than automatic proof.",
    explanation:
      "Reviews can be copied, fabricated or manipulated. Look for consistent evidence across sources and be cautious when every review appears unusually positive.",
  },
  {
    title: "Are they asking for sensitive information?",
    description:
      "Never give an online seller passwords, OTPs, PINs, recovery phrases, private keys or unnecessary banking secrets.",
    explanation:
      "Buying a product should not require someone to obtain authentication secrets that could give them access to your accounts, money or digital assets.",
  },
  {
    title: "What evidence should you preserve?",
    description:
      "Keep useful records such as the listing, seller profile, messages, payment details, receipts, tracking information and screenshots.",
    explanation:
      "Preserving evidence can help when a transaction becomes disputed or suspicious. Avoid deleting useful records simply because the seller asks you to.",
  },
];

export default function OnlineSellerVerification() {
  return (
    <main>
      <Hero
        eyebrow="ONLINE SELLER SAFETY CHECKS"
        title="Verify the seller before paying."
      >
        Work through these checks before sending money, sharing personal
        information, downloading anything or meeting an unfamiliar seller.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>A product can be real while the seller is fake.</strong>

          <p>
            Online shopping scams can appear through social media, messaging
            apps, marketplaces, websites, advertisements and private
            referrals.
          </p>

          <p>
            A convincing product photo, professional-looking page, large
            number of followers, positive review or attractive price does not
            by itself prove that the seller is legitimate.
          </p>

          <Explain term="What should I never share?">
            Never provide passwords, OTPs, PINs, recovery phrases, private
            keys, full bank-card details or other authentication secrets to an
            online seller.
          </Explain>

          <Explain term="What if I have already paid?">
            Stop sending additional money until the situation has been
            independently verified. Preserve the seller's profile, messages,
            payment records, account details, receipts and other useful
            evidence. If your account or payment method may have been
            compromised, use the appropriate emergency or recovery pathway.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>ONLINE SELLER VERIFICATION</small>

          <h2>Check the seller before you pay.</h2>

          <p>
            The more unusual the seller, payment method, price or delivery
            arrangement, the more important independent verification becomes.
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
          <strong>Before you pay, verify these five things.</strong>

          <Explain term="1. Who are you buying from?">
            Confirm the seller's identity and business information using a
            trusted source rather than relying only on the advert or profile.
          </Explain>

          <Explain term="2. Where is your money going?">
            Confirm the beneficiary and payment destination before approving
            the transaction.
          </Explain>

          <Explain term="3. What are you actually getting?">
            Make sure the product, price, condition, quantity and delivery
            arrangements are clearly understood.
          </Explain>

          <Explain term="4. What happens if something goes wrong?">
            Check whether there is a genuine way to contact the seller and
            understand the return, replacement or refund process.
          </Explain>

          <Explain term="5. What evidence do you have?">
            Keep useful records of the listing, seller, conversation, payment,
            receipt and delivery information.
          </Explain>
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Never let a bargain turn off your verification.</strong>

          <p>
            A very low price, urgent offer, convincing profile, impressive
            reviews or professional-looking website can create confidence
            before a scammer asks for payment.
          </p>

          <p>
            When money or personal information is involved, slow down and
            verify independently.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}