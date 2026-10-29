"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Play, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/browser-client";

type Episode = {
  id: string;
  episode_number: number;
  slug: string;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string | null;
  broadcast_date: string | null;
};

export default function WatchEpisodeLibrary() {
  const supabase = useMemo(() => createClient(), []);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      const { data, error: queryError } = await supabase
        .from("tv_episodes")
        .select("id,episode_number,slug,title,description,video_url,thumbnail_url,broadcast_date")
        .eq("published", true)
        .order("episode_number", { ascending: false });
      if (!active) return;
      if (queryError) setError("Episodes are temporarily unavailable. Please try again shortly.");
      else setEpisodes((data || []) as Episode[]);
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [supabase]);

  return (
    <section aria-label="Published TV episodes" style={{ marginTop: 38, display: "grid", gap: 22 }}>
      {loading && <div style={{ color: "#bdc8c0", padding: 24 }}>Loading episodes…</div>}
      {error && <div role="status" style={{ color: "#ffb4ab", padding: 24, border: "1px solid #793b36", borderRadius: 14 }}>{error}</div>}
      {!loading && !error && episodes.length === 0 && (
        <div style={{ color: "#bdc8c0", padding: 24, border: "1px solid rgba(244,180,0,.25)", borderRadius: 18 }}>New episodes will appear here when published.</div>
      )}
      {episodes.map((episode) => (
        <article key={episode.id} style={{ border: "1px solid rgba(244,180,0,.25)", borderRadius: 22, overflow: "hidden", background: "#171e19" }}>
          <div style={{ aspectRatio: "16/9", minHeight: 220, display: "grid", placeItems: "center", textAlign: "center", padding: 24, background: episode.thumbnail_url ? "linear-gradient(180deg,rgba(12,16,14,.15),rgba(12,16,14,.88)),url('" + episode.thumbnail_url + "') center/cover" : "radial-gradient(ellipse at 50% 30%,rgba(244,180,0,.18),transparent 42%),linear-gradient(135deg,#24352a,#111916)" }}>
            <div>
              <div style={{ width: 68, height: 68, borderRadius: "50%", background: "#f4b400", color: "#111916", display: "grid", placeItems: "center", margin: "0 auto 18px" }}><Play size={28} fill="currentColor" /></div>
              <div style={{ fontWeight: 900, fontSize: "clamp(1.2rem,3vw,2rem)" }}>EPISODE {String(episode.episode_number).padStart(2, "0")}</div>
              <div style={{ fontWeight: 800, color: "#f4b400", marginTop: 7 }}>{episode.title}</div>
              <a href={episode.video_url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 20, padding: "13px 20px", borderRadius: 999, background: "#f4b400", color: "#111916", fontWeight: 900, textDecoration: "none" }}><Play size={17} fill="currentColor" /> WATCH EPISODE <ExternalLink size={16} /></a>
            </div>
          </div>
          <div style={{ padding: "24px clamp(20px,4vw,36px)" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#f4b400", fontSize: ".75rem", letterSpacing: ".12em", fontWeight: 900 }}><ShieldCheck size={16} /> EPISODE {String(episode.episode_number).padStart(2, "0")}{episode.broadcast_date ? " · " + new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(episode.broadcast_date + "T12:00:00")) : ""}</div>
            <h2 style={{ fontSize: "clamp(1.4rem,3vw,2rem)", margin: "12px 0" }}>{episode.title}</h2>
            {episode.description && <p style={{ color: "#bdc8c0", lineHeight: 1.8, maxWidth: 780 }}>{episode.description}</p>}
          </div>
        </article>
      ))}
    </section>
  );
}
