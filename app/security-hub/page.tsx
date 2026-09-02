import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Brain,
  ChevronDown,
  CreditCard,
  FlaskConical,
  FolderLock,
  GlobeLock,
  LockKeyhole,
  MessageCircle,
  SearchCheck,
  Shield,
  ShieldCheck,
  Siren,
  Smartphone,
  Target,
  WalletCards,
} from "lucide-react";

const healthViews = [
  {
    icon: Brain,
    title: "Assessment Health",
    description:
      "View your Security Health Check score, category breakdown, improvement areas and assessment progress.",
    href: "/security-hub/assessment",
    label: "View Assessment Health",
  },
  {
    icon: Target,
    title: "Practical Security Health",
    description:
      "View how you responded to realistic security situations involving scams, payments, accounts, devices and more.",
    href: "/security-hub/practical",
    label: "View Practical Health",
  },
];

const tools = [
  {
    icon: LockKeyhole,
    title: "Secure Your Accounts",
    description:
      "Protect your banking, crypto, social media, email, password managers, cloud storage and other important accounts.",
    href: "/secure-accounts",
    label: "Secure my accounts",
    featured: true,
  },
  {
    icon: ShieldCheck,
    title: "Knowledge",
    description:
      "Build your understanding of cybersecurity through practical, easy-to-follow guidance.",
    href: "/knowledge",
    label: "Explore knowledge",
  },
  {
    icon: ShieldCheck,
    title: "Security Health Check",
    description:
      "Review your security habits and get a practical snapshot of areas that may need attention.",
    href: "/assessment",
    label: "Check my security",
  },
  {
    icon: SearchCheck,
    title: "Analyze a Suspicious Message",
    description:
      "Paste a suspicious message and check for pressure, credential requests, impersonation and other warning signs.",
    href: "/analyzer",
    label: "Analyze message",
  },
  {
    icon: FlaskConical,
    title: "Practice Security Simulations",
    description:
      "Train with realistic situations involving payments, fake bank representatives, screenshots and crypto requests.",
    href: "/simulations",
    label: "Start simulation",
  },
  {
    icon: Siren,
    title: "Security Emergency",
    description:
      "Something already happened? Follow a structured response path to preserve evidence, secure accounts and recover safely.",
    href: "/emergency",
    label: "Get emergency guidance",
  },
  {
    icon: Bot,
    title: "Verify Security Assistant",
    description:
      "Not sure which tool to use? Start here and follow a structured path based on what happened.",
    href: "/assistant",
    label: "Open assistant",
  },
  {
    icon: MessageCircle,
    title: "Get Human Assistance",
    description:
      "For situations that need context, review or professional assistance, send a consultation request.",
    href: "/consultancy",
    label: "Request assistance",
  },
];

const incident = {
  icon: Siren,
  title: "Incidents",
  status: "No saved incidents yet",
  description:
    "Your security incident records will appear here when the incident-tracking system is connected.",
  href: "/emergency",
  label: "Emergency guidance",
};

const exploreLinks = [
  { title: "Learning", href: "/learn" },
  { title: "Verify This", href: "/verify" },
  { title: "Scam Analyzer", href: "/analyzer" },
  { title: "Simulations", href: "/simulations" },
  { title: "Security Emergency", href: "/emergency" },
  { title: "Security Health", href: "/security-hub/assessment" },
  { title: "Practical Security Health", href: "/security-hub/practical" },
  { title: "Knowledge Center", href: "/knowledge" },
  { title: "Secure Your Accounts", href: "/secure-accounts" },
  { title: "Tools", href: "/tools" },
  { title: "Get Help", href: "/consultancy" },
];

export default function SecurityHub() {
  return (
    <main id="security-hub-top">
      <section
        className="section hero"
        style={{ paddingTop: "2.5rem", paddingBottom: "1.25rem" }}
      >
        <div className="eyebrow">SECURITY HUB</div>
        <h1>Your Security Hub.</h1>
        <p>
          Your personal security command centre. Access your security health,
          practical tools, guidance, simulations, emergency support and more.
        </p>
      </section>

      <section className="section" style={{ paddingTop: "0.5rem" }}>
        <div className="section-heading">
          <div>
            <div className="eyebrow">SECURITY HEALTH</div>
            <h2>Your security results</h2>
            <p>
              Your assessment and practical results have their own dedicated
              pages so the main Hub stays focused on your complete security workspace.
            </p>
          </div>
        </div>

        <div className="security-health-grid">
          {healthViews.map((view) => {
            const Icon = view.icon;
            return (
              <Link key={view.href} href={view.href} className="card security-health-card">
                <div className="security-health-title">
                  <Icon size={23} strokeWidth={2.1} aria-hidden="true" />
                  <span>{view.title}</span>
                </div>
                <p>{view.description}</p>
                <span className="security-health-link">
                  {view.label}
                  <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section" style={{ paddingTop: "0.75rem" }}>
        <div className="section-heading">
          <div>
            <div className="eyebrow">INCIDENT TRACKING</div>
            <h2>Track your security incidents below.</h2>
            <p>
              Security incident records will appear here as the incident-tracking
              system is finalized and connected to your Security Hub.
            </p>
          </div>
        </div>

        <Link
          className="card"
          href={incident.href}
          style={{ display: "block", borderTop: "4px solid #0b4f71", textDecoration: "none", color: "inherit" }}
        >
          <div style={{ width: "3rem", height: "3rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.7rem", background: "#eef7f8", color: "#0b4f71", marginBottom: "1rem" }}>
            <incident.icon size={25} strokeWidth={1.8} aria-hidden="true" />
          </div>
          <h3>{incident.title}</h3>
          <strong style={{ display: "block", marginBottom: "0.75rem", color: "#0b4f71" }}>{incident.status}</strong>
          <p>{incident.description}</p>
          <span className="button">{incident.label} →</span>
        </Link>
      </section>

      <section className="section">
        <div className="card" style={{ borderTop: "4px solid #0b4f71", background: "#f8fbfc" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
            <div style={{ width: "3.5rem", height: "3.5rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.8rem", background: "#eef7f8", color: "#0b4f71", flexShrink: 0 }}>
              <LockKeyhole size={29} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div style={{ flex: 1, minWidth: "240px" }}>
              <div className="eyebrow">PROTECT WHAT MATTERS</div>
              <h2 style={{ marginTop: "0.35rem" }}>Secure Your Accounts</h2>
              <p>
                Work through practical, step-by-step security guidance for the
                accounts and services you use every day — including banking,
                crypto and Web3, password managers and cloud storage.
              </p>
              <div className="actions">
                <Link className="button primary" href="/secure-accounts">Secure my accounts →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">START HERE</div>
            <h2>What do you need right now?</h2>
            <p>Choose the tool that best matches what you are trying to understand, prevent or resolve.</p>
          </div>
        </div>

        <div className="grid">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                className="card security-tool-card"
                href={tool.href}
                key={tool.href}
                style={{ position: "relative", borderTop: tool.featured ? "4px solid #0b4f71" : undefined, textDecoration: "none", color: "inherit" }}
              >
                {tool.featured && (
                  <div style={{ position: "absolute", top: "0.9rem", right: "0.9rem", padding: "0.3rem 0.55rem", borderRadius: "999px", background: "#eef7f8", color: "#0b4f71", border: "1px solid #b9dfe3", fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.04em" }}>
                    START HERE
                  </div>
                )}
                <div style={{ width: "3rem", height: "3rem", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "0.7rem", background: tool.featured ? "#eef7f8" : "#f4f7f8", color: "#0b4f71", marginBottom: "1rem" }}>
                  <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <span className="button">{tool.label} →</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section two">
        <div className="card">
          <div className="eyebrow">A SIMPLE RULE</div>
          <h2>Pause before you act.</h2>
          <p>
            When something feels urgent, unusual or confusing, stop and verify
            before sending money, sharing information, entering credentials or
            approving a request.
          </p>
          <strong>VERIFY BEFORE YOU TRUST.</strong>
        </div>

        <div className="card">
          <div className="eyebrow">NEED MORE HELP?</div>
          <h2>Use the right level of support.</h2>
          <p>
            Start with the self-service tools when you can. If something has
            already gone wrong or the situation needs human review, use the
            emergency or consultancy options.
          </p>
          <div className="actions">
            <Link className="button" href="/emergency">Emergency help</Link>
            <Link className="button primary" href="/consultancy">Human assistance</Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "0.5rem" }}>
        <details className="security-explore">
          <summary>
            <span>Explore the Platform</span>
            <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
          </summary>
          <div className="security-explore-menu">
            {exploreLinks.map((item) => (
              <Link key={item.href} href={item.href} className="security-explore-link">
                <span>{item.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </details>
      </section>

      <style>{`
        .security-health-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .security-health-card {
          display: block;
          text-decoration: none;
          color: inherit;
          border-top: 4px solid var(--gold);
          transition: transform 160ms ease, box-shadow 160ms ease;
        }
        .security-health-card:hover,
        .security-tool-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        .security-health-title {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          color: var(--blue2);
          font-weight: 850;
        }
        .security-health-card p {
          margin: 0.8rem 0 1rem;
          color: var(--muted);
        }
        .security-health-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-weight: 850;
          color: var(--blue2);
        }
        .security-explore {
          border-radius: 0.75rem;
          overflow: hidden;
        }
        .security-explore > summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          cursor: pointer;
          list-style: none;
          padding: 0.9rem 1.1rem;
          background: #0b4f71;
          color: #fff;
          font-weight: 800;
          border-radius: 0.75rem;
        }
        .security-explore > summary::-webkit-details-marker { display: none; }
        .security-explore > summary:hover { background: #083d58; }
        .security-explore-menu {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.6rem;
          padding: 0.8rem;
          background: #fff;
          border: 1px solid #d9e2e7;
          border-top: 0;
          border-radius: 0 0 0.75rem 0.75rem;
        }
        .security-explore-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          min-height: 3rem;
          padding: 0.75rem 0.85rem;
          border: 1px solid #d9e2e7;
          border-radius: 0.55rem;
          background: #f8fbfc;
          color: #123247;
          text-decoration: none;
          font-weight: 700;
        }
        .security-explore-link:hover {
          border-color: #0b4f71;
          background: #eef7fb;
        }
        @media (max-width: 700px) {
          .security-health-grid,
          .security-explore-menu { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
