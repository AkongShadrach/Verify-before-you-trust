"use client";

import { useEffect, useState } from "react";

type Traffic = {
  visitors: number;
  pageviews: number;
  registered_members: number;
};

export default function AdminTrafficStats() {
  const [isStatsPage, setIsStatsPage] = useState(false);
  const [traffic, setTraffic] = useState<Traffic | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const onStatsPage = window.location.pathname === "/admin/statistics";
    setIsStatsPage(onStatsPage);
    if (!onStatsPage) return;

    let mounted = true;

    fetch(`/api/admin/statistics?ts=${Date.now()}`, { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "Unable to load visitor statistics.");
        }
        return result;
      })
      .then((result) => {
        if (mounted && result.statistics?.traffic) {
          setTraffic(result.statistics.traffic as Traffic);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : "Unable to load visitor statistics.");
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (!isStatsPage || (!traffic && !error)) return null;

  return (
    <section className="admin-statistics-page" style={{ paddingTop: 0 }}>
      <div className="admin-statistics-shell">
        {error ? (
          <div className="admin-error">
            <strong>Website traffic</strong>
            <span style={{ display: "block", marginTop: ".4rem" }}>{error}</span>
          </div>
        ) : traffic ? (
          <section className="admin-overview">
            <div className="admin-section-heading">
              <span>WEBSITE TRAFFIC</span>
              <h2>Visitors &amp; membership</h2>
            </div>

            <div className="admin-overview-grid">
              <div className="admin-overview-card">
                <span>Total website visitors</span>
                <strong>{traffic.visitors.toLocaleString()}</strong>
                <small>unique visitors recorded by Vercel Web Analytics</small>
              </div>

              <div className="admin-overview-card">
                <span>Page views</span>
                <strong>{traffic.pageviews.toLocaleString()}</strong>
                <small>pages viewed across the website</small>
              </div>

              <div className="admin-overview-card">
                <span>Registered members</span>
                <strong>{traffic.registered_members.toLocaleString()}</strong>
                <small>accounts that have joined the platform</small>
              </div>
            </div>

            <div className="admin-statistics-notice" style={{ marginTop: "1rem" }}>
              <strong>How to read this</strong>
              <span>
                Website visitors include people who visit without an account as well as signed-in visitors. Registered members are people who have created accounts; this is a membership count, not a second visitor count.
              </span>
            </div>
          </section>
        ) : null}
      </div>
    </section>
  );
}
