"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Result = {
  type: string;
  title: string;
  description: string;
  href: string;
  area?: string | null;
};

export default function GlobalSearch({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const value = query.trim();
    if (value.length < 2) {
      setResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/site-search?q=${encodeURIComponent(value)}`);
        const data = await response.json();
        setResults(data.results ?? []);
        setSearched(true);
      } catch {
        setResults([]);
        setSearched(true);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const groups = results.reduce<Record<string, Result[]>>((acc, result) => {
    (acc[result.type] ||= []).push(result);
    return acc;
  }, {});

  return (
    <section className={`global-search ${compact ? "global-search-compact" : ""}`} aria-label="Search the entire website">
      <div className="global-search-shell">
        <div className="global-search-heading">
          <small>SITE-WIDE SEARCH</small>
          <h2>Find anything across VERIFY BEFORE YOU TRUST.</h2>
          <p>Search lessons, concepts, security areas, verification guides, tools and practical scenarios.</p>
        </div>

        <form className="global-search-form" onSubmit={(event) => event.preventDefault()} role="search">
          <div className="global-search-input-wrap">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search any topic, concept, tool or security area..."
              autoComplete="off"
              aria-label="Search the entire website"
              autoFocus={!compact}
            />
            {loading && <span className="global-search-loading">Searching…</span>}
            {query && !loading && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>
            )}
          </div>
        </form>

        {searched && !loading && (
          <div className="global-search-results" aria-live="polite">
            {results.length ? (
              <>
                <div className="global-search-result-count">{results.length} relevant result{results.length === 1 ? "" : "s"}</div>
                {Object.entries(groups).map(([type, items]) => (
                  <section key={type} className="global-search-group">
                    <div className="global-search-group-label">{type}</div>
                    <div className="global-search-result-list">
                      {items.map((result) => (
                        <Link href={result.href} className="global-search-result" key={result.href}>
                          <div>
                            <strong>{result.title}</strong>
                            <small>{result.area || type}</small>
                          </div>
                          <p>{result.description}</p>
                          <span>Open →</span>
                        </Link>
                      ))}
                    </div>
                  </section>
                ))}
              </>
            ) : (
              <div className="global-search-empty">
                <strong>No matching resources found.</strong>
                <p>Try a broader concept such as phishing, OTP, payment, recovery, crypto, privacy or business security.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
