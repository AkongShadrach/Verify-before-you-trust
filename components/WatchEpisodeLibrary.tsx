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
  embed_url: string | null;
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
        .select("id,episode_number,slug,title,description,video_url,embed_url,thumbnail_url,broadcast_date")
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
    <section aria-label="Published TV episodes" style={{ marginTop: 38, display: "grid", gap: 28 }}>
      <style>{`.vbt-watch-episode-title{color:#f8faf8!important;-webkit-text-fill-color:#f8faf8!important;opacity:1!important;text-shadow:0 2px 14px rgba(0,0,0,.25)!important}`}</style>
      {loading && <div style={{ color: "#bdc8c0", padding: 24 }}>Loading episodes…</div>}
      {error && <div role="status" style={{ color: "#ffb4ab", padding: 24, border: "1px solid #793b36", borderRadius: 14 }}>{error}</div>}
      {!loading && !error && episodes.length === 0 && (
        <div style={{ color: "#bdc8c0", padding: 24, border: "1px solid rgba(244,180,0,.25)", borderRadius: 18 }}>New episodes will appear here when published.</div>
      )}
      {episodes.map((episode) => (
        <article key={episode.id} style={{ border: "1px solid rgba(244,180,0,.25)", borderRadius: 22, overflow: "hidden", background: "#171e19" }}>
          <a
            href={episode.video_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"Watch Episode " + episode.episode_number + ": " + episode.title + " on EngineSpeak"}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              aspectRatio: "16/9",
              overflow: "hidden",
              textDecoration: "none",
              color: "#f4b400",
              background: episode.thumbnail_url
                ? "linear-gradient(rgba(8,13,10,.2),rgba(8,13,10,.62)),url(" + episode.thumbnail_url + ") center/cover"
                : "radial-gradient(circle at 50% 45%,rgba(244,180,0,.18),transparent 42%),linear-gradient(135deg,#202b24,#080d0a)"
            }}
          >
            <span style={{ display: "grid", placeItems: "center", width: 76, height: 76, border: "2px solid #f4b400", borderRadius: "50%", background: "rgba(8,13,10,.78)", boxShadow: "0 0 35px rgba(244,180,0,.16)" }}>
              <Play size={32} fill="currentColor" />
            </span>
            <span style={{ position: "absolute", bottom: 18, left: 16, right: 16, textAlign: "center", color: "#f8faf8", fontSize: ".82rem", fontWeight: 900, letterSpacing: ".08em", textShadow: "0 2px 8px #000" }}>PLAY EPISODE ON ENGINESPEAK ↗</span>
          </a>
          <div style={{ padding: "24px clamp(20px,4vw,36px)" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#f4b400", fontSize: ".75rem", letterSpacing: ".12em", fontWeight: 900 }}><ShieldCheck size={16} /> EPISODE {String(episode.episode_number).padStart(2, "0")}{episode.broadcast_date ? " · " + new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(episode.broadcast_date + "T12:00:00")) : ""}</div>
            <h2 className="vbt-watch-episode-title" style={{ fontSize: "clamp(1.4rem,3vw,2rem)", margin: "12px 0", color: "#f8faf8", WebkitTextFillColor: "#f8faf8", lineHeight: 1.35, fontWeight: 800, opacity: 1 }}>{episode.title}</h2>
            {episode.description && <p style={{ color: "#bdc8c0", lineHeight: 1.8, maxWidth: 780 }}>{episode.description}</p>}
            <a href={episode.video_url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 8, color: "#f4b400", fontWeight: 800, textDecoration: "none" }}>Having trouble playing? Open video host <ExternalLink size={15} /></a>
          </div>
        </article>
      ))}
    </section>
  );
}
