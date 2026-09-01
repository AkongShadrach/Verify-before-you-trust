"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SearchResult = {
  slug: string;
  title: string;
  category: string | null;
  locale: string | null;
  excerpt: string;
};

export default function SiteSearch({
  label = "SEARCH VERIFY BEFORE YOU TRUST",
  placeholder = "Search lessons, security topics and guidance...",
}: {
  label?: string;
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function performSearch(value: string) {
    const trimmedValue = value.trim();

    if (trimmedValue.length < 2) {
      setResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `/api/search?q=${encodeURIComponent(trimmedValue)}`
      );

      if (!response.ok) {
        throw new Error(`Search request failed: ${response.status}`);
      }

      const data = await response.json();

      setResults(data.results ?? []);
      setSearched(true);
    } catch (error) {
      console.error("Search request failed:", error);
      setResults([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const value = query.trim();

    if (value.length < 2) {
      setResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }

    const timer = window.setTimeout(() => {
      performSearch(value);
    }, 350);

    return () => {
      window.clearTimeout(timer);
    };
  }, [query]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = query.trim();

    if (value.length < 2) {
      return;
    }

    performSearch(value);
  }

  function handleClear() {
    setQuery("");
    setResults([]);
    setSearched(false);
    setLoading(false);
  }

  return (
    <section
      className="site-search"
      aria-label="Search Verify Before You Trust"
    >
      <div className="site-search-inner">
        <label htmlFor="site-search-input" className="site-search-label">
          {label}
        </label>

        <form
          className="site-search-form"
          onSubmit={handleSubmit}
          role="search"
        >
          <div className="site-search-box">
            <span className="site-search-icon" aria-hidden="true">
              ⌕
            </span>

            <input
              id="site-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={placeholder}
              autoComplete="off"
              aria-label={label}
            />

            {query && (
              <button
                type="button"
                className="site-search-clear"
                onClick={handleClear}
                aria-label="Clear search"
              >
                ×
              </button>
            )}

            {loading && (
              <span className="site-search-status">
                Searching…
              </span>
            )}
          </div>

          <button
            type="submit"
            className="site-search-submit"
            disabled={loading || query.trim().length < 2}
          >
            Search
          </button>
        </form>

        {searched && !loading && (
          <div className="site-search-results">
            {results.length > 0 ? (
              <>
                <div className="site-search-results-heading">
                  {results.length}{" "}
                  {results.length === 1
                    ? "relevant lesson"
                    : "relevant lessons"}{" "}
                  found
                </div>

                <p className="site-search-results-note">
                  Results are ranked by relevance to your search.
                </p>

                <div className="site-search-result-list">
                  {results.map((result) => (
                    <Link
                      href={`/knowledge/${result.slug}`}
                      className="site-search-result"
                      key={result.slug}
                    >
                      <div className="site-search-result-title">
                        {result.title}
                      </div>

                      <div className="site-search-result-meta">
                        {result.category || "Knowledge"}
                        {result.locale ? ` · ${result.locale}` : ""}
                      </div>

                      {result.excerpt && <p>{result.excerpt}…</p>}

                      <span className="site-search-result-link">
                        Read lesson →
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="site-search-empty">
                <strong>No matching lessons found.</strong>

                <p>
                  Try another word or search for a security concept such as
                  phishing, MFA, passwords, payments or recovery.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}