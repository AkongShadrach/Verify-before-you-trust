import GlobalSearch from "@/components/GlobalSearch";
import { Hero } from "@/components/ui";

export default function SearchPage() {
  return (
    <main>
      <Hero
        eyebrow="SEARCH"
        title="Find the security guidance you need."
      >
        Search the entire VERIFY BEFORE YOU TRUST website for lessons, concepts, security areas, verification guides, tools and practical scenarios.
      </Hero>

      <GlobalSearch />

      <section className="section narrow">
        <div className="callout">
          <strong>Search smarter. Verify what you find.</strong>

          <p>
            Search is a navigation tool. It is not a substitute for verification.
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