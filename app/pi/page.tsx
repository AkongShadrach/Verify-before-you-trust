import "./pi.css";
import PiSdkProvider from "@/components/pi/PiSdkProvider";

export const metadata = {
  title: "Pi Cybersecurity | Verify Before You Trust",
  description:
    "Cybersecurity education and interactive digital safety for the Pi ecosystem.",
};

export default function PiHomePage() {
  return (
    <main className="section narrow pi-app-shell">
      <section className="form">
        <div className="eyebrow">PI ECOSYSTEM · TESTNET</div>
        <h1>Verify Before You Trust</h1>
        <p>
          Practical cybersecurity education and interactive protection for
          Pioneers and the wider cryptocurrency community.
        </p>

        <div className="pi-app-status-card">
          <strong>Pi integration workspace</strong>
          <p>
            We are preparing secure Pi sign-in and a dedicated set of
            cryptocurrency security learning experiences.
          </p>
          <PiSdkProvider />
        </div>

        <h2>What you will be able to do</h2>
        <ul>
          <li>Learn how to protect your Pi wallet and recovery phrase.</li>
          <li>Recognize fake Pi apps, phishing links and impersonation scams.</li>
          <li>Practise investigating cryptocurrency fraud through simulations.</li>
          <li>Access essential cybersecurity education free of charge.</li>
        </ul>

        <p className="pi-app-safety-note">
          Safety first: this application will never ask for your Pi wallet
          passphrase or private keys.
        </p>
      </section>
    </main>
  );
}
