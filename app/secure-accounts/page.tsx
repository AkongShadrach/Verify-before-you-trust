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

const cryptoExchanges = accountCategories.find(
  (category) => category.title === "Crypto accounts & wallets"
)?.items.slice(0, 7) ?? [];

const cryptoWallets = accountCategories.find(
  (category) => category.title === "Crypto accounts & wallets"
)?.items.slice(7) ?? [];

const universalChecks = [
  {
    title: "Strong, unique password",
    text:
      "Important accounts should not share the same password. A password manager can make unique passwords easier to manage.",
  },
  {
    title: "Multi-factor authentication",
    text:
      "Enable MFA where available and use a stronger method where the service supports one.",
  },
  {
    title: "Recovery methods",
    text:
      "Check that your recovery email, phone number, backup codes or other recovery methods are current and under your control.",
  },
  {
    title: "Devices and active sessions",
    text:
      "Review the devices and sessions connected to the account and investigate anything you do not recognize.",
  },
  {
    title: "Connected applications",
    text:
      "Review third-party applications and services that have access to the account and remove access you no longer need.",
  },
  {
    title: "Security alerts",
    text:
      "Enable appropriate login or security notifications so unusual activity is easier to notice.",
  },
];

function AccountItemList({ items }: { items: AccountItem[] }) {
  return (
    <ul>
      {items.map((item) => {
        const ItemIcon = item.icon;

        return (
          <li key={item.name}>
            <a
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
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function SecureAccounts() {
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

      <section className="section narrow">
        <div className="result">
          <strong>
            Start with the accounts that protect your other accounts.
          </strong>

          <p>
            Your email, phone and recovery accounts can sometimes be used to
            regain access to other services. Protect the accounts with the
            greatest impact first.
          </p>

          <p>
            Each guide is designed to help you understand what to check, change
            the appropriate setting and then verify that the protection is
            actually active.
          </p>

          <Explain term="What should I never share?">
            Never give anyone your password, OTP, PIN, recovery code, recovery
            phrase or private key. Legitimate support should not require these
            secrets.
          </Explain>

          <Explain term="Why do the instructions use step-by-step guidance?">
            Security settings can be confusing when you are told only what to
            enable. These guides are designed to show you where to look, what
            to change and what you should see after the change.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>ACCOUNT SECURITY LIBRARY</small>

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
                      strokeWidth={2}
                      aria-hidden="true"
                    />

                    <strong>{category.title}</strong>
                  </span>
                }
              >
                <p>{category.summary}</p>

                <Explain term="See accounts in this category">
                  {category.title === "Crypto accounts & wallets" ? (
                    <>
                      <div style={{ marginBottom: "1rem" }}>
                        <strong
                          style={{
                            display: "block",
                            marginBottom: "0.55rem",
                          }}
                        >
                          Crypto Exchanges
                        </strong>

                        <AccountItemList items={cryptoExchanges} />
                      </div>

                      <div
                        style={{
                          borderTop: "1px solid rgba(15, 23, 42, 0.12)",
                          paddingTop: "0.9rem",
                          marginTop: "0.5rem",
                        }}
                      >
                        <strong
                          style={{
                            display: "block",
                            marginBottom: "0.55rem",
                          }}
                        >
                          Crypto Wallets (Self-Custody)
                        </strong>

                        <AccountItemList items={cryptoWallets} />
                      </div>
                    </>
                  ) : (
                    <AccountItemList items={category.items} />
                  )}

                  <p>
                    <strong>VERIFY:</strong> Use the guide for the specific
                    service rather than assuming that security settings are
                    identical across platforms.
                  </p>
                </Explain>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <small>START WITH THESE CHECKS</small>

          <h2>Six things worth checking on important accounts.</h2>

          <p>
            These are general security checks. The detailed service guides
            explain how to find and change the relevant settings.
          </p>
        </div>

        <div className="grid">
          {universalChecks.map((check) => (
            <Card title={check.title} key={check.title}>
              {check.text}
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow compact-section">
        <div className="callout">
          <strong>Something already looks wrong?</strong>

          <p>
            If you discover an unfamiliar device, unexpected login, changed
            recovery information or other sign of possible compromise, do not
            treat it as an ordinary security check.
          </p>

          <a className="button primary" href="/emergency">
            I think my account is compromised →
          </a>
        </div>
      </section>

      <section className="section narrow compact-section">
        <div className="result">
          <strong>Keep your security journey connected.</strong>

          <p>
            Want to find out which areas need the most attention? Run the
            Security Assessment and use your results to decide what to secure
            first.
          </p>

          <a className="button secondary" href="/assessment">
            Run my Security Assessment →
          </a>
        </div>
      </section>

      <section className="section narrow compact-section">
        <div className="callout">
          <strong>Need help beyond the guide?</strong>

          <p>
            If you cannot safely resolve an account-security problem yourself,
            use the appropriate official support channel or request
            professional assistance. Never give your security secrets to
            someone offering to help.
          </p>

          <a className="button secondary" href="/consultancy">
            Request Professional Help →
          </a>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}