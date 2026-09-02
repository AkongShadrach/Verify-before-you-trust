import Link from "next/link";
import { PublicStats } from "@/components/PublicStats";
import {
  Building2,
  Compass,
  Link2,
  LockKeyhole,
  MessageCircleWarning,
  ShieldCheck,
  Siren,
  UserRoundCheck,
  WalletCards,
} from "lucide-react";

const actions = [
  {
    icon: MessageCircleWarning,
    title: "Suspicious message",
    href: "/analyzer",
  },
  {
    icon: Siren,
    title: "Something happened",
    href: "/emergency",
  },
  {
    icon: Link2,
    title: "Verify a link",
    href: "/link-checker",
  },
  {
    icon: ShieldCheck,
    title: "Check my security",
    href: "/assessment",
  },
  {
    icon: WalletCards,
    title: "Crypto problem",
    href: "/crypto/troubleshooting",
  },
  {
    icon: Building2,
    title: "Protect my business",
    href: "/business",
  },
  {
    icon: UserRoundCheck,
    title: "Need professional help",
    href: "/consultancy",
  },
  {
    icon: Compass,
    title: "I don't know where to start",
    href: "/verify",
  },
];

const features = [
  {
    title: "Verify This",
    description:
      "Have something suspicious in front of you? Get a guided way to assess it before you act.",
    href: "/verify",
    action: "Verify something →",
  },
  {
    title: "Scam Analyzer",
    description:
      "Examine suspicious messages, offers and situations for common warning signs before acting.",
    href: "/analyzer",
    action: "Analyze a scam →",
  },
  {
    title: "Simulation Lab",
    description:
      "Practice realistic cybersecurity decisions before you face them in real life.",
    href: "/simulations",
    action: "Try a simulation →",
  },
  {
    title: "Security Emergency Center",
    description:
      "Find the safest next steps when you think something has already gone wrong.",
    href: "/emergency",
    action: "Get emergency guidance →",
  },
  {
    title: "Security Health",
    description:
      "Check your security habits and identify the areas that need the most attention.",
    href: "/assessment",
    action: "Check my security →",
  },
  {
    title: "Knowledge Center",
    description:
      "Learn practical cybersecurity concepts, explained in simple and useful terms.",
    href: "/knowledge",
    action: "Start learning →",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <div className="eyebrow">
            CYBERSECURITY AWARENESS • GUIDANCE • RESPONSE
          </div>

          <h1>
            Something suspicious happened?
            <br />
            <span>Don&apos;t guess. Verify.</span>
          </h1>

          <p className="lead">
            Practical cybersecurity guidance for scams, compromised accounts,
            phones, payments, crypto, privacy and business security.
          </p>

          <div className="actions">
            <Link className="button primary" href="/verify">
              VERIFY THIS
            </Link>

            <Link className="button secondary" href="/assistant">
              ASK THE SECURITY ASSISTANT
            </Link>
          </div>

          <b className="principle">STOP. VERIFY. THEN TRUST.</b>
        </div>

        <div className="panel">
          <small>START HERE</small>

          <h2>What happened?</h2>

          <p>
            Choose the situation closest to yours. You do not need to know the
            cybersecurity term first.
          </p>

          <div className="action-grid">
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  className="action"
                  href={action.href}
                  key={action.title}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={20} strokeWidth={1.9} />
                  </span>

                  <b>{action.title}</b>

                  <em aria-hidden="true">→</em>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="trust">
        Practical · Beginner-friendly · Nigeria + Africa aware · Safety-first ·
        Human escalation
      </div>

      <section className="section">
        <div className="section-intro">
          <div>
            <div className="eyebrow">THE PLATFORM</div>

            <h2>From uncertainty to a safer next step.</h2>
          </div>

          <p>
            Understand the risk, explain it clearly, take a safer action, then
            practice and improve.
          </p>
        </div>

        <div className="grid">
          {features.map((feature) => (
            <Link
              className="card"
              href={feature.href}
              key={feature.title}
            >
              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <strong>{feature.action}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div
          className="card"
          style={{
            borderTop: "4px solid #0b4f71",
            background: "#f8fbfc",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: "3.5rem",
                height: "3.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "0.8rem",
                background: "#eef7f8",
                color: "#0b4f71",
                flexShrink: 0,
              }}
            >
              <LockKeyhole
                size={29}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <div style={{ flex: 1, minWidth: "240px" }}>
              <div className="eyebrow">PROTECT WHAT MATTERS</div>

              <h2 style={{ marginTop: "0.35rem" }}>
                Secure Your Accounts
              </h2>

              <p>
                Protect your banking, social media, email, crypto/Web3,
                password manager and cloud-storage accounts with practical,
                step-by-step guidance.
              </p>

              <div className="actions">
                <Link className="button primary" href="/secure-accounts">
                  SECURE MY ACCOUNTS →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PublicStats />

      <section className="dark">
        <div>
          <div className="eyebrow gold">THE RULE</div>

          <h2>Urgency is not proof.</h2>

          <p>
            When money, passwords, codes, recovery phrases or access are
            involved, slow down and verify through a trusted channel.
          </p>
        </div>

        <div className="rule">
          VERIFY
          <br />
          BEFORE
          <br />
          YOU TRUST.
        </div>
      </section>
    </main>
  );
}