"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Hero, Card } from "@/components/ui";
import SiteSearch from "@/components/SiteSearch";
import { createClient } from "@/lib/browser-client";

const MASTER_SECURITY_AREAS = [
  "Account Security",
  "Device & Mobile Security",
  "Scam, Phishing & Social Engineering",
  "Financial & Payment Security",
  "Privacy & Personal Data",
  "Network & Internet Security",
  "Crypto & Digital Asset Security",
  "Identity Protection",
  "Incident Response & Recovery",
  "Business & Organization Security",
] as const;

type PathKey = "personal" | "business";
type Area = { id: string; name: string };
type Article = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  security_area_id: string | null;
  knowledge_path: PathKey | "both";
};

const PATH_COPY: Record<PathKey, {
  eyebrow: string;
  title: string;
  description: string;
  shortLabel: string;
}> = {
  personal: {
    eyebrow: "PERSONAL SECURITY PATH",
    title: "Learn how to protect your digital life.",
    description:
      "Practical lessons for accounts, devices, identity, money, privacy, scams, crypto, networks and incident recovery.",
    shortLabel: "Personal",
  },
  business: {
    eyebrow: "BUSINESS & ORGANIZATION PATH",
    title: "Learn security through a business lens.",
    description:
      "Practical lessons for teams and organizations, including access control, payment verification, employee security, recovery, backups and incident response.",
    shortLabel: "Business",
  },
};

export default function KnowledgePath() {
  const params = useParams<{ path: string }>();
  const pathKey = params.path === "business" ? "business" : "personal";
  const copy = PATH_COPY[pathKey];

  const supabase = useMemo(() => createClient(), []);
  const [areas, setAreas] = useState<Area[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArea, setSelectedArea] = useState("All areas");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadKnowledgePath() {
      const [{ data: areaData }, { data: articleData }] = await Promise.all([
        supabase
          .from("security_areas")
          .select("id, name")
          .eq("active", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("knowledge_articles")
          .select("id, slug, title, category, security_area_id, knowledge_path")
          .eq("published", true)
          .in("knowledge_path", pathKey === "business" ? ["business", "both"] : ["personal", "both"])
          .order("title", { ascending: true }),
      ]);

      setAreas((areaData ?? []) as Area[]);
      setArticles((articleData ?? []) as Article[]);
      setLoading(false);
    }

    void loadKnowledgePath();
  }, [pathKey, supabase]);

  const areaIdByName = useMemo(
    () => new Map(areas.map((area) => [area.name, area.id])),
    [areas],
  );

  const filteredArticles = useMemo(() => {
    if (selectedArea === "All areas") return articles;
    const areaId = areaIdByName.get(selectedArea);
    return articles.filter((article) => article.security_area_id === areaId);
  }, [articles, areaIdByName, selectedArea]);

  const areaCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const article of articles) {
      const area = areas.find((item) => item.id === article.security_area_id)?.name;
      if (area) counts.set(area, (counts.get(area) ?? 0) + 1);
    }
    return counts;
  }, [articles, areas]);

  const visibleSecurityAreas = MASTER_SECURITY_AREAS.filter(
    (area) =>
      pathKey === "business" || area !== "Business & Organization Security",
  );

  return (
    <main>
      <Hero eyebrow={copy.eyebrow} title={copy.title}>
        {copy.description}
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>{copy.shortLabel} learning path</strong>

          <p>
            This path uses the platform's shared 10 security areas so the
            learning structure stays consistent with assessment, simulations
            and the Security Hub.
          </p>

          <p>
            {pathKey === "business"
              ? "Business learning includes the shared foundational lessons plus organization-specific lessons built for teams and businesses."
              : "Personal learning focuses on everyday digital safety and excludes lessons that are specifically written for business and organizational operations."}
          </p>
        </div>
      </section>

      <SiteSearch
        label={`SEARCH THE ${pathKey === "business" ? "BUSINESS" : "PERSONAL"} KNOWLEDGE PATH`}
        placeholder="Search lessons, security topics and guidance..."
      />

      <section className="section">
        <div className="knowledge-path-switcher" aria-label="Knowledge path">
          <Link
            href="/knowledge/path/personal"
            className={`button ${pathKey === "personal" ? "primary" : "secondary"}`}
          >
            Personal Security
          </Link>
          <Link
            href="/knowledge/path/business"
            className={`button ${pathKey === "business" ? "primary" : "secondary"}`}
          >
            Business &amp; Organization
          </Link>
          <Link href="/knowledge" className="button secondary">
            ← All paths
          </Link>
        </div>

        <div className="section-heading">
          <small>10 SECURITY AREAS</small>
          <h2>Choose what you want to learn.</h2>
          <p>
            Every path uses the same security-area structure. The lessons
            change according to the path you selected.
          </p>
        </div>

        <div
          className="knowledge-area-filter"
          aria-label={`${copy.shortLabel} security area filter`}
        >
          <button
            type="button"
            className={`button assessment-area-button ${selectedArea === "All areas" ? "primary" : "secondary"}`}
            onClick={() => setSelectedArea("All areas")}
          >
            All areas
          </button>

          {visibleSecurityAreas.map((area) => (
            <button
              type="button"
              key={area}
              className={`button assessment-area-button ${selectedArea === area ? "primary" : "secondary"}`}
              onClick={() => setSelectedArea(area)}
            >
              {area}
              {areaCounts.has(area) && (
                <span className="knowledge-area-count">{areaCounts.get(area)}</span>
              )}
            </button>
          ))}
        </div>

        <small>
          {loading
            ? "Loading knowledge path..."
            : `${filteredArticles.length} published lesson${filteredArticles.length === 1 ? "" : "s"} in ${selectedArea}.`}
        </small>

        {pathKey === "business" && selectedArea === "All areas" && (
          <article className="card knowledge-business-feature-card">
            <div className="knowledge-path-number">01</div>
            <div className="knowledge-path-eyebrow">BUSINESS SECURITY CENTER</div>
            <h3>Business Security Essentials</h3>
            <p>
              Make security part of how your business operates. Get practical
              guidance on accounts, access, payments, information, devices,
              recovery and incident response.
            </p>
            <small>
              Practical business security guidance for teams, freelancers,
              organizations and growing businesses.
            </small>
            <Link className="card-link" href="/business">
              Open →
            </Link>
          </article>
        )}
        {!loading && filteredArticles.length > 0 && (
          <div className="grid" style={{ marginTop: "1rem" }}>
            {filteredArticles.map((article) => (
              <Card key={article.id} title={article.title} href={`/knowledge/${article.slug}`}>
                <p>{article.category ?? "Security guidance"}</p>
                {pathKey === "business" && article.knowledge_path === "business" && (
                  <small className="knowledge-business-badge">BUSINESS-SPECIFIC</small>
                )}
              </Card>
            ))}
          </div>
        )}

        {!loading && filteredArticles.length === 0 && (
          <div className="result" style={{ marginTop: "1rem" }}>
            <strong>No published lessons are currently mapped to this path and area.</strong>
            <p>
              The area is part of the shared platform taxonomy. Lessons can be
              added to this path without changing the overall structure.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
