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
        .select("id,episode_number,slug,title,description,video_url,thumbnail_url")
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
        .vbt-episode-art{position:relative;aspect-ratio:16/9;display:flex;align-items:flex-end;padding:22px;background:radial-gradient(ellipse at 78% 18%,rgba(244,180,0,.22),transparent 34%),linear-gradient(135deg,#24352a 0%,#111916 58%,#20291f 100%);overflow:hidden}
        .vbt-episode-art:before,.vbt-episode-art:after{content:"";position:absolute;border:1px solid rgba(244,180,0,.18);border-radius:50%;width:240px;height:240px;right:-65px;top:-105px}
        .vbt-episode-art:after{width:175px;height:175px;right:-33px;top:-72px}
        .vbt-episode-number{position:absolute;top:17px;left:19px;font-size:.75rem;letter-spacing:.15em;font-weight:800;color:#f4b400}
        .vbt-episode-brand{position:relative;z-index:1;font-size:clamp(1.2rem,2.8vw,1.8rem);line-height:1.08;font-weight:900;letter-spacing:-.04em;color:#f8faf8;max-width:260px}
        .vbt-episode-brand span{color:#f4b400}
        .vbt-episode-play{position:absolute;right:20px;bottom:20px;width:48px;height:48px;display:grid;place-items:center;border-radius:50%;background:#f4b400;color:#111916;box-shadow:0 0 0 8px rgba(244,180,0,.13)}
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
              <div className="vbt-episode-art" style={episode.thumbnail_url ? { backgroundImage: "linear-gradient(180deg,rgba(12,16,14,.1),rgba(12,16,14,.88)),url('" + episode.thumbnail_url + "')", backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
                <span className="vbt-episode-number">EPISODE {String(episode.episode_number).padStart(2, "0")}</span>
                <div className="vbt-episode-brand">VERIFY BEFORE<br/><span>YOU TRUST.</span></div>
                <span className="vbt-episode-play" aria-hidden="true"><Play size={20} fill="currentColor"/></span>
              </div>
              <div className="vbt-episode-body">
                <div className="vbt-episode-category">CYBERSECURITY AWARENESS</div>
                <h3>{episode.title}</h3>
                <p>{episode.description}</p>
                <Link className="vbt-episode-link" href={"/watch?episode=" + encodeURIComponent(episode.slug)}><Tv2 size={17}/> Watch this episode <span aria-hidden="true">→</span></Link>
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
