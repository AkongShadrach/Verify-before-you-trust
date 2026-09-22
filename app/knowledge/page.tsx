"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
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

type Area = { id: string; name: string };
type Article = {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  security_area_id: string | null;
};

const knowledgePaths = [
  {
    number: "01",
    title: "Individual & Personal Security",
    description:
      "Practical cybersecurity knowledge for protecting your accounts, devices, identity, money, privacy and everyday digital life.",
    href: "/knowledge/individual-security",
    action: "Explore Individual & Personal Security →",
  },
  {
    number: "02",
    title: "Business & Organization",
    description:
      "Professional cybersecurity awareness for businesses, teams and organizations—from account protection and payment verification to access control, recovery and incident response.",
    href: "/business",
    action: "Explore Business & Organization →",
  },
];

export default function Knowledge() {
  const supabase = useMemo(() => createClient(), []);
  const [areas, setAreas] = useState<Area[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedArea, setSelectedArea] = useState("All areas");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadKnowledge() {
      const [{ data: areaData }, { data: articleData }] = await Promise.all([
        supabase
          .from("security_areas")
          .select("id, name")
          .eq("active", true)
          .order("sort_order", { ascending: true }),
        supabase
          .from("knowledge_articles")
          .select("id, slug, title, category, security_area_id")
          .eq("published", true)
          .order("title", { ascending: true }),
      ]);

      setAreas((areaData ?? []) as Area[]);
      setArticles((articleData ?? []) as Article[]);
      setLoading(false);
    }

    void loadKnowledge();
  }, [supabase]);

  const areaIdByName = useMemo(
    () => new Map(areas.map((area) => [area.name, area.id])),
    [areas],
  );

  const filteredArticles = useMemo(() => {
    if (selectedArea === "All areas") return articles;
    const areaId = areaIdByName.get(selectedArea);
    return articles.filter((article) => article.security_area_id === areaId);
  }, [articles, areaIdByName, selectedArea]);

  return (
    <main>
      <Hero
        eyebrow="KNOWLEDGE CENTER"
        title="Understand the Why. Not just the Warning."
      >
        Explore practical cybersecurity lessons designed to turn the
        principles of VERIFY BEFORE YOU TRUST into safer everyday decisions.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>
            Learn the principle. Understand the risk. Apply the habit.
          </strong>

          <p>
            The Knowledge Center now follows the same 10 security areas used
            by the Security Health Check and practical simulations.
          </p>

          <p>
            Choose an area first, then open the lessons connected to that
            security area. Topics and skills sit underneath each area so the
            learning path stays consistent across the platform.
          </p>
        </div>
      </section>

      <SiteSearch
        label="SEARCH THE KNOWLEDGE CENTER"
        placeholder="Search lessons, security topics and guidance..."
      />

      <section className="section">
        <div className="section-heading">
          <small>10 SECURITY AREAS</small>
          <h2>Start with the thing you want to protect.</h2>
          <p>
            These are the platform's shared security areas. The same structure
            is used across assessment, simulations and the Security Hub.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "0.6rem",
            flexWrap: "wrap",
            marginBottom: "1.5rem",
          }}
        >
          <button
            type="button"
            className={`button assessment-area-button ${selectedArea === "All areas" ? "primary" : "secondary"}`}
            onClick={() => setSelectedArea("All areas")}
          >
            All areas
          </button>

          {MASTER_SECURITY_AREAS.map((area) => (
            <button
              type="button"
              key={area}
              className={`button assessment-area-button ${selectedArea === area ? "primary" : "secondary"}`}
              onClick={() => setSelectedArea(area)}
            >
              {area}
            </button>
          ))}
        </div>

        <small>
          {loading
            ? "Loading knowledge areas..."
            : `${filteredArticles.length} published lesson${filteredArticles.length === 1 ? "" : "s"} in ${selectedArea}.`}
        </small>

        {!loading && filteredArticles.length > 0 && (
          <div className="grid" style={{ marginTop: "1rem" }}>
            {filteredArticles.map((article) => (
              <Card key={article.id} title={article.title} href={`/knowledge/${article.slug}`}>
                <p>{article.category ?? "Security guidance"}</p>
                <small>Open lesson →</small>
              </Card>
            ))}
          </div>
        )}

        {!loading && filteredArticles.length === 0 && (
          <div className="result" style={{ marginTop: "1rem" }}>
            <strong>No published lessons are currently mapped to this area.</strong>
            <p>
              The security area is part of the platform taxonomy, and new
              lessons can be added without changing the structure.
            </p>
          </div>
        )}
      </section>

      <section className="section">
        <div className="section-heading">
          <small>KNOWLEDGE PATHS</small>
          <h2>Explore guided learning paths.</h2>
          <p>
            You can also enter through the existing personal-security and
            business-security learning paths.
          </p>
        </div>

        <div className="grid">
          {knowledgePaths.map((path) => (
            <Card key={path.number} title={path.title} href={path.href}>
              <div className="knowledge-path-number">{path.number}</div>
              <p>{path.description}</p>
              <small>{path.action}</small>
            </Card>
          ))}
        </div>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Turn knowledge into a habit.</strong>

          <p>
            Reading about a threat is only the beginning. Practice the
            decision in a simulation, check your security habits, and use the
            appropriate tool when a real situation occurs.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}
