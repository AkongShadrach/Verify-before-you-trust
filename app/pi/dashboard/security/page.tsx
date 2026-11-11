import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {
  BadgeCheck, CreditCard, Fingerprint, Globe, LockKeyhole,
  MessageSquareWarning, Network, ShieldAlert, Smartphone, Wallet,
  ArrowUpRight, GraduationCap, Zap,
} from "lucide-react";

const areas = [
  { number: "01", title: "Account Security", description: "Protect email, social media, work, banking, gaming and other online accounts with stronger sign-in and recovery habits.", Icon: LockKeyhole },
  { number: "02", title: "Device & Mobile Security", description: "Protect smartphones, computers, apps and browsers against malware, unsafe downloads, theft and unauthorised access.", Icon: Smartphone },
  { number: "03", title: "Scams, Phishing & Social Engineering", description: "Recognise phishing, romance scams, job scams, impersonation, fake support, malicious links and social engineering.", Icon: MessageSquareWarning },
  { number: "04", title: "Financial & Payment Security", description: "Protect bank transfers, cards, POS transactions, mobile money, online purchases and digital-asset payments.", Icon: CreditCard },
  { number: "05", title: "Privacy & Personal Data", description: "Protect personal information, photos, location, documents and the data collected by apps and websites.", Icon: Fingerprint },
  { number: "06", title: "Network & Internet Security", description: "Understand public Wi-Fi risks, home-router security, unsafe websites, DNS threats and suspicious network activity.", Icon: Network },
  { number: "07", title: "Crypto & Digital Asset Security", description: "Understand digital assets, wallet security, recovery phrases, transaction verification and Pi-specific threats without losing sight of broader financial safety.", Icon: Wallet },
  { number: "08", title: "Identity Protection", description: "Protect identity documents and personal identifiers; verify people, organisations, accounts and digital claims.", Icon: BadgeCheck },
  { number: "09", title: "Incident Response & Recovery", description: "Respond to hacked accounts, lost devices, fraud, data exposure and suspected compromise; preserve evidence and recover safely.", Icon: ShieldAlert },
  { number: "10", title: "Business & Organisation Security", description: "Protect business email, customer data, staff accounts, payment processes, shared devices and community organisations.", Icon: Globe },
];

export const metadata = {
  title: "CyberTrust Security Centre",
  description: "Practical cybersecurity guidance for everyday digital life, with dedicated coverage of Pi and cryptocurrency security.",
};

export default function PiSecurityCentrePage() {
  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>Security Centre</strong></div>
          <span className="ct-network-pill"><i /> PI NETWORK · TESTNET</span>
        </header>
        <div className="ct-dashboard-content" style={{ paddingBottom: "4rem" }}>
          <section style={{ padding: "clamp(2rem,5vw,4rem)", borderRadius: "1.5rem", background: "radial-gradient(circle at 85% 15%,rgba(83,198,189,.2),transparent 22rem),linear-gradient(135deg,#09283a,#0c4352)", border: "1px solid rgba(83,198,189,.22)" }}>
            <span className="ct-eyebrow">CYBERTRUST · PERSONAL & DIGITAL SECURITY</span>
            <h1 style={{ color: "#fff", fontSize: "clamp(2.3rem,5vw,4rem)", lineHeight: 1.05, maxWidth: "14ch", margin: "1rem 0" }}>Your digital security starts here.</h1>
            <p style={{ color: "#c0d7df", maxWidth: "48rem", fontSize: "1.05rem", lineHeight: 1.8 }}>A practical security space for protecting your accounts, devices, identity, money, privacy and digital life. Explore everyday cybersecurity threats, learn how to respond, and build safer habits. Pi Network and cryptocurrency security receive dedicated attention as part of this wider security journey.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem", marginTop: "1.5rem" }}>
              <Link href="/pi/dashboard/academy" className="ct-home-primary-action"><GraduationCap size={18}/> Learn security skills <ArrowUpRight size={17}/></Link>
              <Link href="/pi/dashboard/challenges" className="ct-home-secondary-action"><Zap size={17}/> Practise with challenges</Link>
            </div>
          </section>

          <section style={{ marginTop: "2.5rem" }}>
            <div style={{ marginBottom: "1.25rem" }}>
              <span className="ct-eyebrow">10 SECURITY DOMAINS</span>
              <h2 style={{ color: "var(--ct-text, #eaf2f8)", margin: ".45rem 0" }}>Explore your protection areas</h2>
              <p style={{ color: "var(--ct-muted, #a9bdcb)", maxWidth: "48rem", lineHeight: 1.7 }}>Explore the ten core areas covered by CyberTrust. Each area provides a clear direction for building practical security knowledge.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: "1rem" }}>
              {areas.map(({ number, title, description, Icon }) => (
                <Link href={`/pi/dashboard/security/${["account-security","device-mobile-security","scams-phishing-social-engineering","financial-payment-security","privacy-personal-data","network-internet-security","crypto-digital-asset-security","identity-protection","incident-response-recovery","business-organisation-security"][Number(number)-1]}`} key={number} style={{ minHeight: "190px", padding: "1.25rem", borderRadius: "1rem", border: "1px solid rgba(83,198,189,.18)", background: "linear-gradient(145deg,rgba(18,55,70,.92),rgba(9,31,45,.96))", textDecoration:"none", display:"block" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#63cfc4", fontWeight: 850, letterSpacing: ".12em", fontSize: ".75rem" }}>DOMAIN {number}</span>
                    <span style={{ width: "2.6rem", height: "2.6rem", display: "grid", placeItems: "center", borderRadius: ".75rem", color: "#75d9d0", background: "rgba(83,198,189,.12)" }}><Icon size={21}/></span>
                  </div>
                  <h3 style={{ color: "#f1f7fa", margin: "1rem 0 .5rem", fontSize: "1.08rem" }}>{title}</h3>
                  <p style={{ color: "#a9bdcb", lineHeight: 1.65, fontSize: ".9rem", margin: 0 }}>{description}</p>
                </Link>
              ))}
            </div>
          </section>

          <section style={{ marginTop: "2rem", padding: "1.5rem", borderRadius: "1rem", border: "1px solid rgba(232,184,91,.28)", background: "rgba(232,184,91,.06)" }}>
            <strong style={{ color: "#f0cb80" }}>A vital security rule</strong>
            <p style={{ color: "#c2d0d8", lineHeight: 1.7, margin: ".5rem 0 0" }}>Never share passwords, one-time codes, recovery phrases or private keys with anyone. CyberTrust will never ask you to disclose them. This applies to email, banking, social media, work accounts and crypto wallets, including Pi. Verify requests through trusted, independently accessed channels.</p>
          </section>
          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
        </div>
      </section>
    </main>
  );
}
