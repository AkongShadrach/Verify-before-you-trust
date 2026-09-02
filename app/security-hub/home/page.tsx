import Link from "next/link";
import { ArrowRight, Brain, ChevronDown, Target } from "lucide-react";
import SecurityHubViewSelector from "@/components/SecurityHubViewSelector";

const views = [
  {
    icon: Brain,
    title: "Assessment Health",
    description:
      "See what you know about cybersecurity, where your knowledge needs attention and the actions that can strengthen it.",
    href: "/security-hub/assessment",
    label: "View Assessment Health",
  },
  {
    icon: Target,
    title: "Practical Security Health",
    description:
      "See how you respond when faced with realistic security situations involving scams, payments, accounts, devices and more.",
    href: "/security-hub/practical",
    label: "View Practical Health",
  },
];

const exploreLinks = [
  { title: "Learning", href: "/learn" },
  { title: "Verify This", href: "/verify" },
  { title: "Scam Analyzer", href: "/analyzer" },
  { title: "Simulations", href: "/simulations" },
  { title: "Security Emergency", href: "/emergency" },
  { title: "Knowledge Center", href: "/knowledge" },
  { title: "Secure Your Accounts", href: "/secure-accounts" },
  { title: "Tools", href: "/tools" },
  { title: "Get Help", href: "/consultancy" },
];

export default function SecurityHubHome() {
  return (
    <main id="security-hub-top">
      <section
        className="section hero"
        style={{ paddingTop: "2.5rem", paddingBottom: "1.25rem" }}
      >
        <div className="eyebrow">SECURITY HUB</div>
        <h1>Your Security Hub.</h1>
        <p>
          Your personal security command centre. Choose whether you want to
          understand what you know or see how you respond in realistic
          security situations.
        </p>
      </section>

      <section
        className="section"
        style={{ paddingTop: "0.5rem", paddingBottom: "0.75rem" }}
      >
        <SecurityHubViewSelector active="home" />

        <div className="security-hub-view-grid">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <Link
                key={view.href}
                href={view.href}
                className="card security-hub-view-card"
              >
                <div className="security-hub-view-title">
                  <Icon size={23} strokeWidth={2.1} aria-hidden="true" />
                  <span>{view.title}</span>
                </div>
                <p>{view.description}</p>
                <span className="security-hub-view-link">
                  {view.label}
                  <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        className="section"
        style={{ paddingTop: "0.5rem", paddingBottom: "0.5rem" }}
      >
        <details className="security-explore">
          <summary>
            <span>Explore the Platform</span>
            <ChevronDown size={20} strokeWidth={2} aria-hidden="true" />
          </summary>
          <div className="security-explore-menu">
            {exploreLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="security-explore-link"
              >
                <span>{item.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </details>
      </section>

      <style>{`
        .security-hub-view-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .security-hub-view-card {
          display: block;
          text-decoration: none;
          color: inherit;
          border-top: 4px solid var(--gold);
          transition: transform 160ms ease, box-shadow 160ms ease;
        }
        .security-hub-view-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        .security-hub-view-title {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          color: var(--blue2);
          font-weight: 850;
        }
        .security-hub-view-card p {
          margin: 0.8rem 0 1rem;
          color: var(--muted);
        }
        .security-hub-view-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-weight: 850;
          color: var(--blue2);
        }
        .security-explore {
          margin-top: 0;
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
          .security-hub-view-grid,
          .security-explore-menu { grid-template-columns: 1fr; }
          .security-explore > summary { min-height: 3.25rem; padding: 0.9rem 1rem; }
        }
      `}</style>
    </main>
  );
}
