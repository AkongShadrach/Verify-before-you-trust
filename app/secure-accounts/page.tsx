"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Hero, Card, Explain } from "@/components/ui";
import type { LucideIcon } from "lucide-react";

import {
  Mail,
  MessageCircle,
  Users,
  Smartphone,
  WalletCards,
  Coins,
  KeyRound,
  Cloud,
  ShieldCheck,
  Landmark,
  SmartphoneNfc,
  CreditCard,
  Banknote,
  Bitcoin,
  Wallet,
  CircleDollarSign,
  Globe2,
  BadgeDollarSign,
  LockKeyhole,
  HardDrive,
  Database,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

type AccountItem = {
  name: string;
  href: string;
  icon: LucideIcon;
};

type AccountCategory = {
  title: string;
  icon: LucideIcon;
  summary: string;
  items: AccountItem[];
};

const accountCategories: AccountCategory[] = [
  {
    title: "Email accounts",
    icon: Mail,
    summary:
      "Secure the accounts that may be used to recover your other accounts.",
    items: [
      {
        name: "Gmail / Google Account",
        href: "/secure-accounts/google",
        icon: Mail,
      },
      {
        name: "Outlook / Microsoft Account",
        href: "/secure-accounts/outlook",
        icon: Mail,
      },
      {
        name: "Yahoo Mail",
        href: "/secure-accounts/yahoo",
        icon: Mail,
      },
      {
        name: "Proton Mail",
        href: "/secure-accounts/proton",
        icon: LockKeyhole,
      },
    ],
  },

  {
    title: "Messaging",
    icon: MessageCircle,
    summary:
      "Protect conversations, linked devices and account recovery methods.",
    items: [
      {
        name: "WhatsApp",
        href: "/secure-accounts/whatsapp",
        icon: MessageCircle,
      },
      {
        name: "Telegram",
        href: "/secure-accounts/telegram",
        icon: MessageCircle,
      },
      {
        name: "Signal",
        href: "/secure-accounts/signal",
        icon: LockKeyhole,
      },
    ],
  },

  {
    title: "Social media",
    icon: Users,
    summary:
      "Protect your account access and control how much personal information you expose.",
    items: [
      {
        name: "Facebook",
        href: "/secure-accounts/facebook",
        icon: Users,
      },
      {
        name: "Instagram",
        href: "/secure-accounts/instagram",
        icon: Users,
      },
      {
        name: "TikTok",
        href: "/secure-accounts/tiktok",
        icon: SmartphoneNfc,
      },
      {
        name: "X",
        href: "/secure-accounts/x",
        icon: Globe2,
      },
      {
        name: "LinkedIn",
        href: "/secure-accounts/linkedin",
        icon: Users,
      },
    ],
  },

  {
    title: "Phone & device accounts",
    icon: Smartphone,
    summary:
      "Protect the accounts that control access to your phones, computers and connected devices.",
    items: [
      {
        name: "Google Account",
        href: "/secure-accounts/google",
        icon: Smartphone,
      },
      {
        name: "Apple Account",
        href: "/secure-accounts/apple",
        icon: Smartphone,
      },
      {
        name: "Samsung Account",
        href: "/secure-accounts/samsung",
        icon: Smartphone,
      },
    ],
  },

  {
    title: "Banking & financial accounts",
    icon: WalletCards,
    summary:
      "Protect accounts used to access money and authorize financial transactions.",
    items: [
      {
        name: "Nigerian banking apps",
        href: "/secure-accounts/nigerian-banking",
        icon: Landmark,
      },
      {
        name: "USSD security",
        href: "/secure-accounts/ussd",
        icon: SmartphoneNfc,
      },
      {
        name: "PayPal",
        href: "/secure-accounts/paypal",
        icon: CreditCard,
      },
      {
        name: "Wise",
        href: "/secure-accounts/wise",
        icon: Globe2,
      },
      {
        name: "Payoneer",
        href: "/secure-accounts/payoneer",
        icon: CreditCard,
      },
      {
        name: "OPay",
        href: "/secure-accounts/opay",
        icon: WalletCards,
      },
      {
        name: "Moniepoint",
        href: "/secure-accounts/moniepoint",
        icon: Landmark,
      },
      {
        name: "Palmpay",
        href: "/secure-accounts/palmpay",
        icon: Landmark,
      },
      {
        name: "Kuda",
        href: "/secure-accounts/kuda",
        icon: Landmark,
      },
      {
        name: "Flutterwave",
        href: "/secure-accounts/flutterwave",
        icon: CircleDollarSign,
      },
      {
        name: "Paystack",
        href: "/secure-accounts/paystack",
        icon: CreditCard,
      },
      {
        name: "Remitly",
        href: "/secure-accounts/remitly",
        icon: Globe2,
      },
      {
        name: "Chipper Cash",
        href: "/secure-accounts/chipper-cash",
        icon: Banknote,
      },
      {
        name: "Raenest",
        href: "/secure-accounts/raenest",
        icon: Globe2,
      },
      {
        name: "Carbon",
        href: "/secure-accounts/carbon",
        icon: BadgeDollarSign,
      },
    ],
  },

  {
    title: "Crypto accounts & wallets",
    icon: Coins,
    summary:
      "Protect crypto exchange accounts and self-custody wallets without ever exposing your private credentials.",
    items: [
      {
        name: "Binance",
        href: "/secure-accounts/binance",
        icon: Bitcoin,
      },
      {
        name: "Coinbase",
        href: "/secure-accounts/coinbase",
        icon: Coins,
      },
      {
        name: "OKX",
        href: "/secure-accounts/okx",
        icon: Coins,
      },
      {
        name: "Bitget",
        href: "/secure-accounts/bitget",
        icon: Coins,
      },
      {
        name: "MEXC",
        href: "/secure-accounts/mexc",
        icon: Coins,
      },
      {
        name: "Gate.io",
        href: "/secure-accounts/gate",
        icon: Globe2,
      },
      {
        name: "Bybit",
        href: "/secure-accounts/bybit",
        icon: Coins,
      },
      {
        name: "MetaMask",
        href: "/secure-accounts/metamask",
        icon: Wallet,
      },
      {
        name: "Trust Wallet",
        href: "/secure-accounts/trust-wallet",
        icon: Wallet,
      },
      {
        name: "Phantom",
        href: "/secure-accounts/phantom",
        icon: Wallet,
      },
      {
        name: "Binance Wallet",
        href: "/secure-accounts/binance-wallet",
        icon: Wallet,
      },
      {
        name: "Bitget Wallet",
        href: "/secure-accounts/bitget-wallet",
        icon: Wallet,
      },
      {
        name: "OKX Wallet",
        href: "/secure-accounts/okx-wallet",
        icon: Wallet,
      },
    ],
  },

  {
    title: "Password managers",
    icon: KeyRound,
    summary:
      "Protect the service that may hold the keys to many of your other accounts.",
    items: [
      {
        name: "1Password",
        href: "/secure-accounts/1password",
        icon: KeyRound,
      },
      {
        name: "Bitwarden",
        href: "/secure-accounts/bitwarden",
        icon: KeyRound,
      },
      {
        name: "Proton Pass",
        href: "/secure-accounts/proton-pass",
        icon: LockKeyhole,
      },
    ],
  },

  {
    title: "Cloud storage",
    icon: Cloud,
    summary:
      "Protect documents, photographs, backups and other information stored online.",
    items: [
      {
        name: "Google Drive",
        href: "/secure-accounts/google-drive",
        icon: HardDrive,
      },
      {
        name: "iCloud",
        href: "/secure-accounts/icloud",
        icon: Cloud,
      },
      {
        name: "OneDrive",
        href: "/secure-accounts/onedrive",
        icon: Cloud,
      },
      {
        name: "Dropbox",
        href: "/secure-accounts/dropbox",
        icon: Database,
      },
    ],
  },
];

const universalChecks = [
  {
    number: "01",
    title: "Strong, unique passwords",
    keyIdea:
      "A password should protect one important account rather than several accounts at once.",
    text:
      "Important accounts should not share the same password. A password manager can make unique passwords easier to create and manage.",
    example:
      "Using one password for email, banking and social media means one compromised password can create several account problems.",
    action:
      "Create a unique password for important accounts and store it securely.",
    learnMoreHref: "/knowledge/password-security-explained",
    learnMoreLabel: "Learn more about password security",
  },

  {
    number: "02",
    title: "Multi-factor authentication",
    keyIdea:
      "A password is not the only layer that can protect an account.",
    text:
      "Enable MFA where available and use a stronger authentication method where the service supports one.",
    example:
      "If someone obtains your password, an additional authentication factor can provide another barrier to account access.",
    action:
      "Open the account's security settings and confirm that MFA is enabled and working.",
    learnMoreHref: "/knowledge/mfa-explained",
    learnMoreLabel: "Learn more about MFA",
  },

  {
    number: "03",
    title: "Recovery methods",
    keyIdea:
      "Account recovery can become another route into the account.",
    text:
      "Check that recovery email addresses, phone numbers, backup codes and other recovery methods are current and under your control.",
    example:
      "An old phone number or recovery email that you no longer control can create problems when you need to recover the account.",
    action:
      "Review every recovery method and remove or replace information you no longer control.",
    learnMoreHref: "/knowledge/account-recovery-explained",
    learnMoreLabel: "Learn more about recovery methods",
  },

  {
    number: "04",
    title: "Devices and active sessions",
    keyIdea:
      "Your account should not remain accessible from devices or sessions you do not recognize.",
    text:
      "Review the devices and sessions connected to the account and investigate anything unfamiliar.",
    example:
      "An unfamiliar browser session, phone or computer may indicate that someone else has accessed the account.",
    action:
      "Review active sessions regularly and sign out of devices or sessions you no longer trust.",
    learnMoreHref: "/knowledge/active-sessions-explained",
    learnMoreLabel: "Learn more about active sessions",
  },

  {
    number: "05",
    title: "Connected applications",
    keyIdea:
      "Third-party access can remain active even when you are no longer using the service.",
    text:
      "Review applications and services that have access to the account and remove permissions you no longer need.",
    example:
      "An old application may still have permission to read information or perform actions on your behalf.",
    action:
      "Review connected applications and revoke access that is unnecessary or unfamiliar.",
    learnMoreHref: "/knowledge/connected-apps-explained",
    learnMoreLabel: "Learn more about connected apps",
  },

  {
    number: "06",
    title: "Security alerts",
    keyIdea:
      "Early notification can give you an opportunity to respond before a problem becomes worse.",
    text:
      "Enable appropriate login and security notifications so unusual activity is easier to notice.",
    example:
      "A notification about a new login from an unfamiliar device may be the first indication that something needs investigation.",
    action:
      "Turn on relevant security alerts and pay attention to unexpected notifications.",
    learnMoreHref: "/knowledge/security-notifications-explained",
    learnMoreLabel: "Learn more about security notifications",
  },
];

function AccountItemList({ items }: { items: AccountItem[] }) {
  return (
    <ul
      style={{
        marginTop: "0.8rem",
        paddingLeft: "1.1rem",
      }}
    >
      {items.map((item) => {
        const ItemIcon = item.icon;

        return (
          <li
            key={item.name}
            style={{
              marginBottom: "0.6rem",
            }}
          >
            <Link
              href={item.href}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <ItemIcon
                size={17}
                strokeWidth={2}
                aria-hidden="true"
              />

              <strong>{item.name}</strong>

              <span aria-hidden="true">→</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function EducationalNumber({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "0.7rem",
        marginBottom: "0.5rem",
      }}
    >
      <span
        style={{
          color: "#d99a00",
          fontSize: "0.85rem",
          fontWeight: 800,
          letterSpacing: "0.08em",
        }}
      >
        {number}
      </span>

      <h3 style={{ margin: 0 }}>{children}</h3>
    </div>
  );
}

export default function SecureAccounts() {
  useEffect(() => {
    if (window.location.hash !== "#email-accounts") return;

    const openEmailGuides = () => {
      const details = document.getElementById(
        "email-accounts-guides",
      ) as HTMLDetailsElement | null;

      if (!details) return;

      details.open = true;

      const section = document.getElementById("email-accounts");
      if (!section) return;

      const headerOffset = 92;
      const top =
        section.getBoundingClientRect().top +
        window.scrollY -
        headerOffset;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });
    };

    const frame = window.requestAnimationFrame(openEmailGuides);

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const cryptoCategory = accountCategories.find(
    (category) => category.title === "Crypto accounts & wallets",
  );

  const cryptoExchanges = cryptoCategory?.items.slice(0, 7) ?? [];
  const cryptoWallets = cryptoCategory?.items.slice(7) ?? [];

  return (
    <main>
      <Hero
        eyebrow="SECURE YOUR ACCOUNTS"
        title="Choose the account. Follow the steps. Lock it down."
      >
        Practical, step-by-step security guidance for the accounts that matter
        most. You do not need to be a cybersecurity expert to follow the
        instructions.
      </Hero>

      {/* =====================================================
          BEFORE YOU BEGIN
          ===================================================== */}

      <section className="section narrow">
        <div className="result">
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.8rem",
            }}
          >
            <ShieldCheck
              size={25}
              strokeWidth={1.9}
              aria-hidden="true"
              style={{
                flexShrink: 0,
                marginTop: "0.15rem",
              }}
            />

            <div>
              <span
                style={{
                  display: "block",
                  marginBottom: "0.55rem",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: "#d99a00",
                }}
              >
                BEFORE YOU BEGIN
              </span>

              <strong>
                Secure the accounts that protect everything else.
              </strong>

              <p>
                Your email, phone and recovery accounts can sometimes be used
                to regain access to other services. Protect the accounts with
                the greatest impact first.
              </p>

              <p>
                The goal is not simply to turn on security settings. The goal
                is to understand what protects the account, make the
                appropriate changes and then verify that the protection is
                actually active.
              </p>
            </div>
          </div>

          <Explain term="What should I never share?">
            Never give anyone your password, OTP, PIN, recovery code, recovery
            phrase or private key. Legitimate support should not require these
            secrets.
          </Explain>

          <Explain term="Why verify after changing a setting?">
            A setting can appear to have been changed without giving you the
            protection you expected. Return to the account's security area and
            confirm that the feature is active.
          </Explain>
        </div>
      </section>

      {/* =====================================================
          01 — UNDERSTANDING ACCOUNT SECURITY
          ===================================================== */}

      <section className="section narrow">
        <div className="knowledge-section-heading">
          <small>01 · ACCOUNT SECURITY</small>

          <h2>What actually makes an account secure?</h2>

          <p>
            Account security is not one setting. It is a collection of
            protections that work together to reduce the chance of
            unauthorized access and limit the damage when something goes
            wrong.
          </p>
        </div>

        <article className="knowledge-lesson">
          <div className="lesson-principle">
            <span>SECURITY PRINCIPLE</span>

            <strong>
              Protect access, recovery, connected devices and permissions.
            </strong>

            <p>
              An account can have a strong password and still be exposed
              through weak recovery methods, an unfamiliar active session or
              unnecessary third-party access.
            </p>
          </div>

          <div className="lesson-example">
            <span className="lesson-example-label">EXAMPLE</span>

            <p>
              Your email account may not contain money directly, but if it can
              be used to reset your banking, social-media or other important
              accounts, protecting that email account becomes especially
              important.
            </p>
          </div>

          <div className="lesson-action">
            <span className="lesson-action-label">WHAT TO DO</span>

            <strong>Start with your highest-impact accounts.</strong>

            <p>
              Identify the accounts that control money, identity,
              communication, recovery or access to other services. Secure
              those first.
            </p>
          </div>
        </article>
      </section>

      {/* =====================================================
          02 — CORE SECURITY LAYERS
          ===================================================== */}

      <section className="section">
        <div className="section-heading">
          <small
            style={{
              display: "inline-block",
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            02 · CORE SECURITY LAYERS
          </small>

          <h2>Six protections worth checking.</h2>

          <p>
            Work through these one at a time. Understand the purpose of each
            protection, make the change and then verify the result.
          </p>
        </div>

        <div className="grid">
          {universalChecks.map((check) => (
            <article className="card" key={check.number}>
              <EducationalNumber number={check.number}>
                {check.title}
              </EducationalNumber>

              <div
                className="lesson-principle"
                style={{ marginTop: "1rem" }}
              >
                <span>KEY IDEA</span>

                <strong>{check.keyIdea}</strong>
              </div>

              <p>{check.text}</p>

              <div className="lesson-example">
                <span className="lesson-example-label">EXAMPLE</span>

                <p>{check.example}</p>
              </div>

              <div className="lesson-action">
                <span className="lesson-action-label">WHAT TO DO</span>

                <p>{check.action}</p>

                <Link
                  href={check.learnMoreHref}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    marginTop: "0.65rem",
                    fontWeight: 800,
                    textDecoration: "none",
                  }}
                >
                  {check.learnMoreLabel} →
                </Link>
              </div>

              <Explain term="Why this matters">
                These protections address different ways an account can be
                accessed, recovered, monitored or misused. Together they
                create a stronger security posture than relying on one setting
                alone.
              </Explain>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          03 — NEVER SHARE SECRETS
          ===================================================== */}

      <section className="section narrow">
        <div className="knowledge-section-heading">
          <small>03 · SECURITY SECRETS</small>

          <h2>Some information should stay under your control.</h2>

          <p>
            Account security also depends on knowing what information should
            never be handed to another person, even when the person claims to
            be helping you.
          </p>
        </div>

        <div className="lesson-alert lesson-alert-warning">
          <span className="lesson-alert-label">
            SECURITY WARNING
          </span>

          <strong>
            Never share passwords, OTPs, PINs, recovery codes, recovery
            phrases or private keys.
          </strong>

          <p>
            Someone who has one of these secrets may be able to access an
            account, approve an action or take control of assets.
          </p>

          <p>
            If someone asks you to reveal a security secret so they can
            “verify,” “unlock,” “restore” or “protect” your account, stop and
            verify the request through an independent official channel.
          </p>
        </div>

        <Explain term="What about customer support?">
          Legitimate support processes may ask you to confirm information
          through approved procedures, but your password, OTP, PIN, recovery
          phrase and private key should remain under your control.
        </Explain>
      </section>

      {/* =====================================================
          04 — COMPARISON
          ===================================================== */}

      <section className="section narrow">
        <div className="knowledge-section-heading">
          <small>04 · SEE THE DIFFERENCE</small>

          <h2>One account. Two very different security approaches.</h2>

          <p>
            Good security is easier to understand when you compare what
            happens when important protections are missing with what happens
            when they are properly maintained.
          </p>
        </div>

        <div className="lesson-comparison">
          <div className="lesson-comparison-card">
            <div className="lesson-comparison-label">
              WITHOUT PROTECTION
            </div>

            <div className="lesson-comparison-value">
              Reused password
            </div>

            <div className="lesson-comparison-value">
              Recovery information is outdated
            </div>

            <div className="lesson-comparison-value">
              Unknown sessions remain active
            </div>

            <div className="lesson-comparison-value">
              Unnecessary applications retain access
            </div>

            <div className="lesson-comparison-value">
              Security alerts are ignored
            </div>
          </div>

          <div className="lesson-comparison-card">
            <div className="lesson-comparison-label">
              WITH PROTECTION
            </div>

            <div className="lesson-comparison-value">
              Unique password
            </div>

            <div className="lesson-comparison-value">
              Recovery methods are current
            </div>

            <div className="lesson-comparison-value">
              Active sessions are reviewed
            </div>

            <div className="lesson-comparison-value">
              Unnecessary access is removed
            </div>

            <div className="lesson-comparison-value">
              Important security alerts are noticed
            </div>
          </div>
        </div>

        <div className="lesson-flow">
          <div className="lesson-flow-line">
            Understand → Change → Verify → Maintain
          </div>
        </div>
      </section>

      {/* =====================================================
          05 — ACCOUNT LIBRARY
          ===================================================== */}

      <section className="section">
        <div className="section-heading">
          <small>05 · ACCOUNT SECURITY LIBRARY</small>

          <h2>What do you want to secure?</h2>

          <p>
            Choose the type of account you want to protect. Detailed guides
            will walk you through the relevant security and privacy settings.
          </p>
        </div>

        <div className="grid">
          {accountCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <div
                key={category.title}
                id={
                  category.title === "Email accounts"
                    ? "email-accounts"
                    : undefined
                }
              >
                <Card
                key={category.title}
                title={
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.55rem",
                    }}
                  >
                    <CategoryIcon
                      size={24}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />

                    <span>{category.title}</span>
                  </span>
                }
              >
                <p>{category.summary}</p>

                <details
                  id={
                    category.title === "Email accounts"
                      ? "email-accounts-guides"
                      : undefined
                  }
                  className="explain"
                >
                  <summary>View available guides</summary>
                  <div>
                  {category.title === "Crypto accounts & wallets" ? (
                    <>
                      <div>
                        <strong>Crypto Exchanges</strong>

                        <AccountItemList items={cryptoExchanges} />
                      </div>

                      <div
                        style={{
                          borderTop:
                            "1px solid rgba(15, 23, 42, 0.12)",
                          paddingTop: "1rem",
                          marginTop: "1rem",
                        }}
                      >
                        <strong>
                          Crypto Wallets (Self-Custody)
                        </strong>

                        <AccountItemList items={cryptoWallets} />
                      </div>
                    </>
                  ) : (
                    <AccountItemList items={category.items} />
                  )}

                  <div
                    className="lesson-principle"
                    style={{
                      marginTop: "1rem",
                    }}
                  >
                    <span>VERIFY</span>

                    <strong>
                      Use the guide for the specific service.
                    </strong>

                    <p>
                      Security settings are not identical across platforms.
                      Follow the instructions for the service you are
                      actually using.
                    </p>
                  </div>
                </div>
                </details>
                </Card>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================
          06 — VERIFY THE RESULT
          ===================================================== */}

      <section className="section narrow">
        <div className="knowledge-section-heading">
          <small>06 · VERIFY THE RESULT</small>

          <h2>Don't stop after changing the setting.</h2>

          <p>
            A security change is only useful if the protection is actually
            active and the account remains under your control.
          </p>
        </div>

        <article className="knowledge-lesson">
          <div className="lesson-simple">
            <span className="lesson-simple-label">
              IN SIMPLE TERMS
            </span>

            <p>
              Don't assume that because you clicked a button, your account is
              now protected exactly as expected.
            </p>
          </div>

          <div className="lesson-action">
            <span className="lesson-action-label">WHAT TO DO</span>

            <strong>Verify the protection.</strong>

            <p>
              Return to the account's security settings. Confirm MFA, recovery
              information, active sessions, connected applications and
              security notifications where applicable.
            </p>
          </div>

          <div className="lesson-principle">
            <span>SECURITY PRINCIPLE</span>

            <strong>
              Don't trust the appearance of security. Verify the protection.
            </strong>

            <p>
              This is the same principle that guides everything on VERIFY
              BEFORE YOU TRUST.
            </p>
          </div>
        </article>
      </section>

      {/* =====================================================
          ACCOUNT COMPROMISE
          ===================================================== */}

      <section className="section narrow">
        <div
          className="callout"
          style={{
            borderLeft: "4px solid #d99a00",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.8rem",
            }}
          >
            <AlertTriangle
              size={25}
              strokeWidth={1.9}
              aria-hidden="true"
              style={{
                flexShrink: 0,
                marginTop: "0.15rem",
              }}
            />

            <div>
              <span
                style={{
                  display: "block",
                  marginBottom: "0.45rem",
                  color: "#d99a00",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                }}
              >
                SECURITY WARNING
              </span>

              <strong>Something already looks wrong?</strong>

              <p>
                If you discover an unfamiliar device, unexpected login,
                changed recovery information or another sign of possible
                compromise, do not treat it as an ordinary security check.
              </p>

              <Link
                className="button primary"
                href="/emergency"
              >
                I think my account is compromised →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          APPLY WHAT YOU LEARNED
          ===================================================== */}

      <section className="section narrow">
        <div className="knowledge-application-heading">
          <small>APPLY WHAT YOU LEARNED</small>

          <h2>
            Turn account security into a repeatable habit.
          </h2>

          <p>
            Security is not a one-time activity. Accounts change, devices
            change, applications are connected and recovery information can
            become outdated.
          </p>
        </div>

        <Explain term="How often should I review my accounts?">
          Review important accounts whenever something significant changes,
          such as getting a new phone, changing a recovery method, connecting a
          new application or noticing an unexpected security alert. Periodic
          reviews are also useful for high-impact accounts.
        </Explain>

        <Explain term="What if I am not sure what needs attention first?">
          Start with the accounts that could cause the greatest harm if
          compromised: accounts connected to money, identity, communication,
          recovery or other important services.
        </Explain>

        <div className="knowledge-final-rule">
          <span>THE VERIFY BEFORE YOU TRUST PRINCIPLE</span>

          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            A familiar service, professional-looking security page or
            reassuring message is not proof that an account or request is
            safe. Understand what you are being asked to do, verify the
            important details and then act.
          </p>
        </div>
      </section>

      {/* =====================================================
          ASSESSMENT
          ===================================================== */}

      <section className="section narrow">
        <div className="result">
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.8rem",
            }}
          >
            <CheckCircle2
              size={25}
              strokeWidth={1.9}
              aria-hidden="true"
              style={{
                flexShrink: 0,
                marginTop: "0.15rem",
              }}
            />

            <div>
              <strong>
                Not sure what needs attention first?
              </strong>

              <p>
                Use the Security Assessment to identify practical weaknesses
                and decide which areas of your digital security deserve
                priority.
              </p>

              <Link
                className="button secondary"
                href="/assessment"
              >
                Run my Security Assessment →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PROFESSIONAL HELP
          ===================================================== */}

      <section className="section narrow compact-section">
        <div className="callout">
          <strong>Need help beyond the guide?</strong>

          <p>
            If you cannot safely resolve an account-security problem yourself,
            use the appropriate official support channel or request
            professional assistance.
          </p>

          <p>
            Never give your passwords, OTPs, PINs, recovery phrases or private
            keys to someone simply because they claim they can help.
          </p>

          <Link
            className="button secondary"
            href="/consultancy"
          >
            Request Professional Help →
          </Link>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}