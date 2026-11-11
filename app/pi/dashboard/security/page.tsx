import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {
  BadgeCheck, CreditCard, Fingerprint, Globe, LockKeyhole,
  MessageSquareWarning, Network, ShieldAlert, Smartphone, Wallet,
  ArrowUpRight, GraduationCap, Zap,
} from "lucide-react";

const areas = [
  { number: "01", title: "Account Security", description: "Protect sign-in credentials, strengthen account access and recognise account takeover attempts.", Icon: LockKeyhole },
  { number: "02", title: "Device & Mobile Security", description: "Secure the phones, browsers and devices you use to access Pi and other digital services.", Icon: Smartphone },
  { number: "03", title: "Scams, Phishing & Social Engineering", description: "Spot impersonation, fake support, malicious links and pressure tactics before responding.", Icon: MessageSquareWarning },
  { number: "04", title: "Financial & Payment Security", description: "Recognise payment manipulation, fake transactions and requests that put your money at risk.", Icon: CreditCard },
  { number: "05", title: "Privacy & Personal Data", description: "Share less personal information and understand how to protect your digital footprint.", Icon: Fingerprint },
  { number: "06", title: "Network & Internet Security", description: "Use safer connections and identify suspicious websites, domains and network behaviour.", Icon: Network },
  { number: "07", title: "Crypto & Digital Asset Security", description: "Protect wallets, recovery phrases and transactions across Pi and the wider crypto ecosystem.", Icon: Wallet },
  { number: "08", title: "Identity Protection", description: "Reduce identity theft risks and verify people, organisations and digital identities.", Icon: BadgeCheck },
  { number: "09", title: "Incident Response & Recovery", description: "Know what to do, what evidence to preserve and how to respond when something goes wrong.", Icon: ShieldAlert },
  { number: "10", title: "Business & Organisation Security", description: "Understand practical controls for protecting teams, community groups and small businesses.", Icon: Globe },
];

export const metadata = {
  title: "CyberTrust Security Centre",
  description: "Pi ecosystem security guidance and protection pathways inside CyberTrust.",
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
            <span className="ct-eyebrow">CYBERTRUST · PI SECURITY WORKSPACE</span>
            <h1 style={{ color: "#fff", fontSize: "clamp(2.3rem,5vw,4rem)", lineHeight: 1.05, maxWidth: "14ch", margin: "1rem 0" }}>Your Pi security starts here.</h1>
            <p style={{ color: "#c0d7df", maxWidth: "48rem", fontSize: "1.05rem", lineHeight: 1.8 }}>A dedicated security space for Pioneers. Build safer habits around your Pi account, wallet, devices and the wider cryptocurrency ecosystem. Learn to verify before you trust.</p>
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
                <article key={number} style={{ minHeight: "190px", padding: "1.25rem", borderRadius: "1rem", border: "1px solid rgba(83,198,189,.18)", background: "linear-gradient(145deg,rgba(18,55,70,.92),rgba(9,31,45,.96))" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#63cfc4", fontWeight: 850, letterSpacing: ".12em", fontSize: ".75rem" }}>DOMAIN {number}</span>
                    <span style={{ width: "2.6rem", height: "2.6rem", display: "grid", placeItems: "center", borderRadius: ".75rem", color: "#75d9d0", background: "rgba(83,198,189,.12)" }}><Icon size={21}/></span>
                  </div>
                  <h3 style={{ color: "#f1f7fa", margin: "1rem 0 .5rem", fontSize: "1.08rem" }}>{title}</h3>
                  <p style={{ color: "#a9bdcb", lineHeight: 1.65, fontSize: ".9rem", margin: 0 }}>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section style={{ marginTop: "2rem", padding: "1.5rem", borderRadius: "1rem", border: "1px solid rgba(232,184,91,.28)", background: "rgba(232,184,91,.06)" }}>
            <strong style={{ color: "#f0cb80" }}>A vital Pi safety rule</strong>
            <p style={{ color: "#c2d0d8", lineHeight: 1.7, margin: ".5rem 0 0" }}>Never share your Pi wallet passphrase or private key with anyone. CyberTrust will never ask you to disclose them. Verify requests through trusted, independently accessed channels.</p>
          </section>
          <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
        </div>
      </section>
    </main>
  );
}
