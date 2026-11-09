"use client";

type PiUser = { uid: string; username: string };

type PiDashboardProps = {
  user: PiUser;
  onSignOut: () => void;
  busy?: boolean;
};

const dashboardAreas = [
  {
    number: "01",
    title: "Learning academy",
    description: "Build practical knowledge in Pi security, wallet protection and cryptocurrency safety.",
    status: "Learning modules coming next",
  },
  {
    number: "02",
    title: "Security challenges",
    description: "Test your ability to recognize phishing, impersonation and suspicious crypto activity.",
    status: "Challenges coming next",
  },
  {
    number: "03",
    title: "My progress",
    description: "Your completed lessons, challenge results, XP and achievements will be collected here.",
    status: "Progress tracking coming next",
  },
];

export default function PiDashboard({ user, onSignOut, busy = false }: PiDashboardProps) {
  return (
    <section className="cybertrust-dashboard">
      <div className="cybertrust-dashboard-heading">
        <div>
          <div className="cybertrust-eyebrow">YOUR CYBERTRUST SPACE</div>
          <h1>Welcome, <span>{user.username}</span></h1>
          <p>Your account is connected to Pi Network. Your cybersecurity journey starts here.</p>
        </div>
        <div className="cybertrust-account-card">
          <span className="cybertrust-account-label">PI NETWORK ACCOUNT</span>
          <strong>{user.username}</strong>
          <span className="cybertrust-account-status"><i /> Connected</span>
          <button className="pi-signin-button pi-signout-button" type="button" onClick={onSignOut} disabled={busy}>
            {busy ? "Please wait…" : "Sign out"}
          </button>
        </div>
      </div>

      <div className="cybertrust-dashboard-section">
        <div className="cybertrust-section-heading">
          <div className="cybertrust-eyebrow">YOUR SECURITY JOURNEY</div>
          <h2>Learn. Practise. Stay protected.</h2>
          <p>Your dashboard will grow as lessons, challenges and progress tracking are added.</p>
        </div>
        <div className="cybertrust-dashboard-grid">
          {dashboardAreas.map((area) => (
            <article className="cybertrust-dashboard-card" key={area.number}>
              <span className="cybertrust-dashboard-number">{area.number}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <span className="cybertrust-dashboard-status">{area.status}</span>
            </article>
          ))}
        </div>
      </div>
      <p className="cybertrust-dashboard-note">
        CyberTrust will never ask for your Pi wallet passphrase or private keys.
      </p>
    </section>
  );
}
