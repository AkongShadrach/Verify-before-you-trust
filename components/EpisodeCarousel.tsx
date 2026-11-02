"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play, Tv2 } from "lucide-react";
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
};

export default function EpisodeCarousel() {
  const supabase = useMemo(() => createClient(), []);
  const trackRef = useRef<HTMLDivElement>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      const { data, error } = await supabase.from("tv_episodes")
        .select("id,episode_number,slug,title,description,video_url,embed_url,thumbnail_url")
        .eq("published", true)
        .order("episode_number", { ascending: false });
      if (!active) return;
      if (!error) setEpisodes((data || []) as Episode[]);
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [supabase]);

  const move = (direction: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * Math.max(300, trackRef.current.clientWidth * 0.78), behavior: "smooth" });
  };

  return (
    <section className="section vbt-episodes-section" aria-labelledby="vbt-episodes-heading">
      <style>{`
        .vbt-episodes-section{position:relative;overflow:hidden;background:linear-gradient(180deg,#111916 0%,#0c100e 100%);border-top:1px solid rgba(244,180,0,.22);border-bottom:1px solid rgba(244,180,0,.12)}
        .vbt-episodes-shell{max-width:1240px;margin:0 auto}
        .vbt-episodes-heading-row{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:28px}
        .vbt-episodes-kicker{font-size:.76rem;letter-spacing:.16em;font-weight:800;color:#f4b400}
        .vbt-episodes-heading-row h2{font-size:clamp(2rem,4vw,3.25rem);line-height:1.08;margin:10px 0 12px;color:#f8faf8}
        .vbt-episodes-heading-row p{max-width:660px;color:#b8c2bc;line-height:1.7;margin:0}
        .vbt-episodes-controls{display:flex;gap:10px;flex-shrink:0}
        .vbt-episodes-arrow{width:44px;height:44px;border-radius:50%;border:1px solid rgba(244,180,0,.45);background:#1a211d;color:#f4b400;display:grid;place-items:center;cursor:pointer;transition:background .2s,transform .2s}
        .vbt-episodes-arrow:hover{background:#2b342e;transform:translateY(-2px)}
        .vbt-episodes-track{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:4px 2px 18px;scrollbar-width:thin;scrollbar-color:#59634e transparent}
        .vbt-episodes-track::-webkit-scrollbar{height:6px}.vbt-episodes-track::-webkit-scrollbar-thumb{background:#59634e;border-radius:8px}
        .vbt-episode-card{flex:0 0 min(390px,82vw);scroll-snap-align:start;border:1px solid rgba(255,255,255,.1);border-radius:20px;overflow:hidden;background:#171e19;box-shadow:0 18px 50px rgba(0,0,0,.2)}
        .vbt-episode-player{display:flex;position:relative;align-items:center;justify-content:center;width:100%;aspect-ratio:16/9;border:0;background:radial-gradient(circle at 50% 45%,rgba(244,180,0,.18),transparent 42%),linear-gradient(135deg,#202b24,#080d0a);background-size:cover;background-position:center;text-decoration:none;color:#f4b400}.vbt-episode-play{display:grid;place-items:center;width:70px;height:70px;border:2px solid #f4b400;border-radius:50%;background:rgba(8,13,10,.78);box-shadow:0 0 35px rgba(244,180,0,.16)}.vbt-episode-play-label{position:absolute;bottom:16px;left:16px;right:16px;text-align:center;color:#f8faf8;font-size:.8rem;font-weight:800;letter-spacing:.08em;text-shadow:0 2px 8px #000}
        .vbt-episode-body{padding:21px 22px 23px}
        .vbt-episode-category{font-size:.68rem;letter-spacing:.13em;font-weight:800;color:#f4b400}
        .vbt-episode-body h3{font-size:1.2rem;line-height:1.35;color:#f8faf8;margin:9px 0}
        .vbt-episode-body p{font-size:.92rem;line-height:1.65;color:#b8c2bc;margin:0 0 18px}
        .vbt-episode-link{display:inline-flex;align-items:center;gap:9px;color:#f4b400;font-size:.86rem;font-weight:800;text-decoration:none}
        .vbt-episodes-footer{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:18px;color:#9eaaa2;font-size:.85rem}
        .vbt-episodes-all{color:#111916;background:#f4b400;border-radius:999px;padding:12px 17px;font-weight:900;text-decoration:none;white-space:nowrap}
        .vbt-episodes-empty{border:1px solid rgba(244,180,0,.2);border-radius:16px;padding:24px;color:#b8c2bc}
        @media(max-width:650px){.vbt-episodes-heading-row{align-items:flex-start;flex-direction:column}.vbt-episodes-controls{align-self:flex-end;margin-top:-8px}.vbt-episodes-footer{align-items:flex-start;flex-direction:column}.vbt-episode-card{flex-basis:84vw}}
      `}</style>
      <div className="vbt-episodes-shell">
        <div className="vbt-episodes-heading-row">
          <div>
            <div className="vbt-episodes-kicker">WATCH • LEARN • STAY SAFE</div>
            <h2 id="vbt-episodes-heading">VERIFY BEFORE YOU TRUST TV</h2>
            <p>Real-life digital risks, practical demonstrations, and lessons that help you make safer decisions online. Watch the episodes and share what you learn.</p>
          </div>
          <div className="vbt-episodes-controls" aria-label="Episode carousel controls">
            <button className="vbt-episodes-arrow" type="button" aria-label="Scroll episodes left" onClick={() => move(-1)}><ArrowLeft size={19}/></button>
            <button className="vbt-episodes-arrow" type="button" aria-label="Scroll episodes right" onClick={() => move(1)}><ArrowRight size={19}/></button>
          </div>
        </div>
        <div className="vbt-episodes-track" ref={trackRef} role="region" aria-label="Video episodes carousel" tabIndex={0}>
          {episodes.map((episode) => (
            <article className="vbt-episode-card" key={episode.id}>
              <a
                className="vbt-episode-player"
                href={episode.video_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"Play Episode " + episode.episode_number + ": " + episode.title + " on EngineSpeak"}
                style={{
                  aspectRatio: "16/9",
                  background: episode.thumbnail_url
                    ? "linear-gradient(rgba(8,13,10,.18),rgba(8,13,10,.62)),url(" + episode.thumbnail_url + ") center/cover"
                    : undefined
                }}
              >
                <span className="vbt-episode-play"><Play size={30} fill="currentColor" /></span>
                <span className="vbt-episode-play-label">PLAY EPISODE ↗</span>
              </a>
              <div className="vbt-episode-body">
                <div className="vbt-episode-category">CYBERSECURITY AWARENESS · EPISODE {String(episode.episode_number).padStart(2, "0")}</div>
                <h3>{episode.title}</h3>
                <p>{episode.description}</p>
                <Link className="vbt-episode-link" href={"/watch?episode=" + encodeURIComponent(episode.slug)}><Tv2 size={17}/> Watch on the Watch page <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
          {!loading && episodes.length === 0 && <div className="vbt-episodes-empty">New video episodes will appear here when published.</div>}
        </div>
        <div className="vbt-episodes-footer">
          <span>{loading ? "Loading published episodes…" : "Published episodes update here automatically."}</span>
          <Link className="vbt-episodes-all" href="/watch">VIEW ALL EPISODES →</Link>
        </div>
      </div>
    </section>
  );
}
