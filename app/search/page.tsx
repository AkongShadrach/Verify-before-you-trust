import SiteSearch from "@/components/SiteSearch";
import { Hero } from "@/components/ui";

export default function SearchPage() {
  return (
    <main>
      <Hero
        eyebrow="SEARCH"
        title="Find the security guidance you need."
      >
        Search the VERIFY BEFORE YOU TRUST Knowledge Center for practical
        cybersecurity lessons, concepts and guidance.
      </Hero>

      <SiteSearch />

      <section className="section narrow">
        <div className="callout">
          <strong>Search smarter. Verify what you find.</strong>

          <p>
            Search is a navigation tool—not a substitute for verification.
            When a real security decision involves money, passwords,
            authentication codes, recovery information or access, always
            verify through the appropriate trusted channel.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}