import { Hero } from "@/components/ui";

export default function Book() {
  return (
    <main>
      <Hero
        eyebrow="THE BOOK"
        title="VERIFY BEFORE YOU TRUST"
      >
        A practical guide to protecting your money, identity, devices,
        accounts and digital life.
      </Hero>

      <section className="section two">
        <div>
          <h2>From page to practice.</h2>

          <p>
            The 120-chapter book provides the deeper knowledge behind the
            platform, helping readers understand real-world digital risks
            and turn cybersecurity principles into safer everyday habits.
          </p>

          <div className="flow">
            <span>Read</span>
            <b>→</b>
            <span>Understand</span>
            <b>→</b>
            <span>Practice</span>
            <b>→</b>
            <span>Check</span>
            <b>→</b>
            <span>Act</span>
          </div>
        </div>

        <div className="book-card">
          <h2>VERIFY BEFORE YOU TRUST</h2>

          <p>
            A Practical Guide to Protecting Your Money, Identity, Devices,
            Accounts and Digital Life.
          </p>
        </div>
      </section>
    </main>
  );
}