import Link from "next/link";
import { ArrowRight, Brain, Target } from "lucide-react";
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

      <section className="section" style={{ paddingTop: "0.5rem", paddingBottom: "0.75rem" }}>
        <SecurityHubViewSelector active="home" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "1rem",
          }}
          className="security-hub-view-grid"
        >
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <Link
                key={view.href}
                href={view.href}
                className="card"
                style={{
                  display: "block",
                  textDecoration: "none",
                  color: "inherit",
                  borderTop: "4px solid var(--gold)",
                  transition: "transform 160ms ease, box-shadow 160ms ease",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.7rem",
                    color: "var(--blue2)",
                    fontWeight: 850,
                  }}
                >
                  <Icon size={23} strokeWidth={2.1} aria-hidden="true" />
                  <span>{view.title}</span>
                </div>
                <p style={{ margin: "0.8rem 0 1rem", color: "var(--muted)" }}>
                  {view.description}
                </p>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    fontWeight: 850,
                    color: "var(--blue2)",
                  }}
                >
                  {view.label}
                  <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section" style={{ paddingTop: "0.5rem", paddingBottom: "0.5rem" }}>
        <details className="security-explore">
          <summary>
            <span>Explore the Platform</span>
            <span aria-hidden="true">⌄</span>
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
        .security-hub-view-grid a:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        @media (max-width: 700px) {
          .security-hub-view-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
