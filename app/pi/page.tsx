import "./pi.css";
import PiSdkProvider from "@/components/pi/PiSdkProvider";

export const metadata = {
  title: "CyberTrust | Stop. Verify. Stay Safe.",
  description:
    "Learn cybersecurity, detect scams, protect your digital assets, and test your skills through interactive challenges and real-world simulations.",
};

const learningAreas = [
  {
    number: "01",
    title: "Pi & wallet protection",
    description: "Understand wallet safety, recovery phrase protection and common account threats.",
  },
  {
    number: "02",
    title: "Scam detection",
    description: "Recognize phishing, fake apps, impersonation and suspicious payment requests.",
  },
  {
    number: "03",
    title: "Crypto investigations",
    description: "Build practical skills for checking transactions and investigating fraud indicators.",
  },
];

export default function PiHomePage() {
  return (
    <main className="cybertrust-shell">
      <header className="cybertrust-topbar">
        <a className="cybertrust-brand" href="/pi" aria-label="CyberTrust home">
          <span className="cybertrust-brand-mark">C</span>
          <span>Cyber<span>Trust</span></span>
        </a>
        <span className="cybertrust-network-label"><i /> PI NETWORK · TESTNET</span>
      </header>

      <section className="cybertrust-hero">
        <div className="cybertrust-eyebrow">DIGITAL SAFETY STARTS HERE</div>
        <h1>Stop. Verify.<br /><span>Stay Safe.</span></h1>
        <p className="cybertrust-intro">
          Build the knowledge and confidence to protect your Pi assets, recognize
          cryptocurrency scams and make safer decisions online.
        </p>
        <div className="cybertrust-sdk-panel">
          <div>
            <strong>Pi Network connection</strong>
            <p>Preparing the secure Pi sign-in experience.</p>
          </div>
          <PiSdkProvider />
        </div>
        <p className="cybertrust-note">
          CyberTrust will never ask for your Pi wallet passphrase or private keys.
        </p>
      </section>

      <section className="cybertrust-learning">
        <div className="cybertrust-section-heading">
          <div className="cybertrust-eyebrow">YOUR SECURITY JOURNEY</div>
          <h2>Knowledge that protects you.</h2>
          <p>Practical learning for Pioneers and the wider cryptocurrency community.</p>
        </div>
        <div className="cybertrust-learning-grid">
          {learningAreas.map((area) => (
            <article className="cybertrust-learning-card" key={area.number}>
              <span>{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="cybertrust-footer">
        <span>CyberTrust</span>
        <span>A digital safety initiative by Verify Before You Trust Ltd.</span>
      </footer>
    </main>
  );
}
