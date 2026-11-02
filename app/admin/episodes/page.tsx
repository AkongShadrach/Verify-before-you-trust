"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Link2, Plus, Save, Tv2 } from "lucide-react";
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
  published: boolean;
};
type Draft = Omit<Episode, "id"> & { id: string };

const blankDraft: Draft = {
  id: "",
  episode_number: 0,
  slug: "",
  title: "",
  description: "",
  video_url: "",
  embed_url: "",
  thumbnail_url: "",
  broadcast_date: "",
  published: true,
};

function extractUrl(value: string) {
  const iframeSrc = value.match(/<iframe[^>]+src=["']([^"']+)["']/i)?.[1];
  return (iframeSrc || value).trim();
}

function defaultEmbedUrl(value: string) {
  const candidate = extractUrl(value);
  try {
    const url = new URL(candidate);
    if (url.hostname.endsWith("enginespeak.com") && /\/session\/[^/]+\/watch$/.test(url.pathname)) {
      url.searchParams.set("embed", "1");
    }
    return url.toString();
  } catch {
    return candidate;
  }
}

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function AdminEpisodesPage() {
  const supabase = useMemo(() => createClient(), []);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [draft, setDraft] = useState<Draft>(blankDraft);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageError, setMessageError] = useState(false);

  async function load() {
    setLoading(true);
    setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAllowed(false); setLoading(false); return; }
    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) { setAllowed(false); setLoading(false); return; }
    const { data, error } = await supabase.from("tv_episodes")
      .select("id,episode_number,slug,title,description,video_url,embed_url,thumbnail_url,broadcast_date,published")
      .order("episode_number", { ascending: false });
    if (error) {
      setMessage("Could not load episodes. " + error.message);
      setMessageError(true);
    } else {
      setEpisodes((data || []) as Episode[]);
      setMessageError(false);
    }
    setAllowed(true);
    setLoading(false);
  }

  useEffect(() => { void load(); }, [supabase]);

  function startNew() {
    setDraft({ ...blankDraft, episode_number: Math.max(0, ...episodes.map((item) => item.episode_number)) + 1 });
    setMessage("");
  }

  function editEpisode(item: Episode) {
    setDraft({ ...item, embed_url: item.embed_url || defaultEmbedUrl(item.video_url), broadcast_date: item.broadcast_date || "", thumbnail_url: item.thumbnail_url || "" });
    setMessage("");
  }

  function setField<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function saveEpisode() {
    const candidate = extractUrl(draft.video_url);
    const embedCandidate = extractUrl(draft.embed_url || defaultEmbedUrl(candidate));
    let parsed: URL;
    try { parsed = new URL(candidate); } catch { setMessage("Paste a valid video URL before publishing."); setMessageError(true); return; }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      setMessage("The video link must start with https:// or http://.");
      setMessageError(true);
      return;
    }
    try {
      const embedParsed = new URL(embedCandidate);
      if (embedParsed.protocol !== "https:" && embedParsed.protocol !== "http:") throw new Error("Invalid protocol");
    } catch {
      setMessage("Paste a valid embed URL or iframe embed code.");
      setMessageError(true);
      return;
    }
    const number = draft.id ? draft.episode_number : Math.max(0, ...episodes.map((item) => item.episode_number)) + 1;
    const title = draft.title.trim() || "Episode " + String(number).padStart(2, "0") + " — VERIFY BEFORE YOU TRUST TV";
    const slug = draft.slug.trim() || slugify(title) + (draft.id ? "" : "-" + number);
    setSaving(true);
    setMessage("");
    const payload = {
      episode_number: number,
      slug,
      title,
      description: draft.description.trim() || "Watch this episode of VERIFY BEFORE YOU TRUST for practical cybersecurity awareness and safer digital decisions.",
      video_url: candidate,
      embed_url: embedCandidate,
      thumbnail_url: draft.thumbnail_url?.trim() || null,
      broadcast_date: draft.broadcast_date || null,
      published: draft.published,
      updated_at: new Date().toISOString(),
    };
    const result = draft.id
      ? await supabase.from("tv_episodes").update(payload).eq("id", draft.id)
      : await supabase.from("tv_episodes").insert(payload);
    setSaving(false);
    if (result.error) {
      setMessage("Could not save episode. " + result.error.message);
      setMessageError(true);
      return;
    }
    setMessage(draft.published ? "Episode saved and published. The website will show it automatically." : "Episode saved as a draft. It is not visible to visitors yet.");
    setMessageError(false);
    setDraft(blankDraft);
    await load();
  }

  async function togglePublished(item: Episode) {
    setSaving(true);
    setMessage("");
    const { error } = await supabase.from("tv_episodes").update({ published: !item.published, updated_at: new Date().toISOString() }).eq("id", item.id);
    setSaving(false);
    if (error) {
      setMessage("Could not update publication status. " + error.message);
      setMessageError(true);
      return;
    }
    setMessage(item.published ? "Episode unpublished; it has been hidden from the public website." : "Episode published; it will now appear on the public website.");
    setMessageError(false);
    await load();
  }

  if (loading) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading TV episode manager…</div></section></main>;
  if (allowed === false) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>TV EPISODES</span><h1>Access restricted</h1><p>This area is available only to the protected Root Admin account.</p><Link className="button primary" href="/admin">Back to Root Admin</Link></div></section></main>;

  return (
    <main className="admin-statistics-page">
      <section className="admin-statistics-shell">
        <header className="admin-statistics-hero">
          <Link href="/admin" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#f4b400", textDecoration: "none", fontWeight: 800, marginBottom: 18 }}><ArrowLeft size={17} /> Root Admin</Link>
          <div className="admin-eyebrow">VERIFY BEFORE YOU TRUST TV</div>
          <h1>TV Episode Manager</h1>
          <p>Paste your video link, then publish. Published episodes automatically appear on the homepage carousel and Watch page.</p>
        </header>
        <div className="admin-statistics-notice"><strong><Tv2 size={17} style={{ verticalAlign: "middle", marginRight: 8 }} />{episodes.length} EPISODE{episodes.length === 1 ? "" : "S"}</strong><span>Only the protected Root Admin can manage this library. Episode numbers are assigned automatically when you add a new video.</span></div>
        {message && <div role="status" className={messageError ? "admin-error" : "admin-statistics-notice"} style={{ margin: "0 0 1.25rem" }}>{message}</div>}
        <div className="tv-episode-admin-grid">
          <section className="admin-stat-section">
            <div className="admin-section-heading"><span>01 — PUBLISHING</span><h2>{draft.id ? "Edit episode" : "Add an episode"}</h2></div>
            <div className="admin-overview-card tv-episode-form">
              <label>Video link <span className="tv-required">Required</span><input type="text" value={draft.video_url} onChange={(event) => { const value = event.target.value; setField("video_url", value); setField("embed_url", defaultEmbedUrl(value)); }} placeholder="Paste the EngineSpeak watch link here" autoComplete="url" /></label>
              <p className="tv-help">Paste the normal video link. EngineSpeak watch links are automatically converted to its embeddable player URL.</p>
              <label>Embedded player URL / iframe code <span className="tv-required">Used on website</span><textarea rows={2} value={draft.embed_url || ""} onChange={(event) => setField("embed_url", event.target.value)} placeholder="Auto-filled from the video link; you can paste an embed URL or full iframe code" /></label>
              <p className="tv-help">This is the source used by the homepage and Watch page players. You can paste a direct embed URL or the full iframe code from your video host.</p>
              <label>Episode title <small>Optional</small><input value={draft.title} onChange={(event) => setField("title", event.target.value)} placeholder={"Episode " + String(draft.episode_number || episodes.length + 1).padStart(2, "0") + " — VERIFY BEFORE YOU TRUST TV"} /></label>
              <label>Description <small>Optional</small><textarea rows={3} value={draft.description} onChange={(event) => setField("description", event.target.value)} placeholder="A short summary for viewers" /></label>
              <label>Thumbnail image URL <small>Optional</small><input type="url" value={draft.thumbnail_url || ""} onChange={(event) => setField("thumbnail_url", event.target.value)} placeholder="https://… (optional)" /></label>
              <label>Broadcast date <small>Optional</small><input type="date" value={draft.broadcast_date || ""} onChange={(event) => setField("broadcast_date", event.target.value)} /></label>
              <label className="tv-publish-toggle"><input type="checkbox" checked={draft.published} onChange={(event) => setField("published", event.target.checked)} /><span>Publish immediately — show this episode on the website</span></label>
              <div className="tv-episode-actions">
                <button type="button" className="admin-refresh-button" disabled={saving} onClick={() => void saveEpisode()}><Save size={16} /> {saving ? "Saving…" : draft.id ? "Save episode changes" : "Publish episode"}</button>
                <button type="button" className="admin-archive-button" disabled={saving} onClick={startNew}><Plus size={16} /> New episode</button>
              </div>
            </div>
          </section>
          <section className="admin-stat-section">
            <div className="admin-section-heading"><span>02 — LIBRARY</span><h2>Existing episodes</h2></div>
            <div className="tv-episode-list">
              {episodes.map((item) => (
                <article className="admin-overview-card tv-episode-list-item" key={item.id}>
                  <div className="tv-episode-list-top"><span>EPISODE {String(item.episode_number).padStart(2, "0")}</span><span className={item.published ? "tv-status tv-status-live" : "tv-status"}>{item.published ? "PUBLISHED" : "DRAFT"}</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.video_url}</p><p><strong>Embed:</strong> {item.embed_url || defaultEmbedUrl(item.video_url)}</p>
                  <div className="tv-episode-list-actions">
                    <button type="button" className="admin-refresh-button" onClick={() => editEpisode(item)}><Link2 size={15} /> Edit / replace link</button>
                    <button type="button" className="admin-archive-button" disabled={saving} onClick={() => void togglePublished(item)}>{item.published ? "Unpublish" : "Publish"}</button>
                    {item.published && <Link className="admin-refresh-button" href="/watch" target="_blank">View Watch page ↗</Link>}
                  </div>
                </article>
              ))}
              {episodes.length === 0 && <div className="admin-overview-card">No episodes yet. Paste your first video link to begin.</div>}
            </div>
          </section>
        </div>
        <footer className="admin-statistics-footer"><Link href="/admin">Root Admin Dashboard</Link><Link href="/watch" target="_blank">Open public Watch page ↗</Link><button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh episodes</button></footer>
        <style jsx>{`
          .tv-episode-admin-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1.25rem;align-items:start}
          .tv-episode-form{display:grid;gap:1rem}.tv-episode-form label{display:grid;gap:.45rem;font-weight:800;color:#f5f3ed}.tv-episode-form label small{color:#bdc8c0;font-weight:500}.tv-required{display:inline-block;color:#f4b400;font-size:.75rem;text-transform:uppercase;letter-spacing:.08em}
          .tv-episode-form input:not([type=checkbox]),.tv-episode-form textarea{width:100%;box-sizing:border-box;min-width:0;font:inherit;border:1px solid #56605b;border-radius:10px;padding:12px;background:#fffdf8;color:#27241f;-webkit-text-fill-color:#27241f}.tv-episode-form textarea{resize:vertical}
          .tv-help{margin:0;color:#bdc8c0;font-size:.9rem;line-height:1.55}.tv-publish-toggle{display:flex!important;align-items:center;gap:.65rem}.tv-publish-toggle input{width:18px;height:18px;accent-color:#f4b400}.tv-episode-actions,.tv-episode-list-actions{display:flex;flex-wrap:wrap;gap:.65rem}.tv-episode-actions button,.tv-episode-list-actions button{display:inline-flex;align-items:center;justify-content:center;gap:.45rem}
          .tv-episode-list{display:grid;gap:.85rem}.tv-episode-list-item{min-width:0}.tv-episode-list-top{display:flex;justify-content:space-between;gap:10px;font-size:.75rem;letter-spacing:.08em;font-weight:900;color:#f4b400}.tv-episode-list-item h3{margin:.7rem 0;font-size:1.05rem;color:#f8faf8!important;-webkit-text-fill-color:#f8faf8!important;opacity:1!important;font-weight:800;text-shadow:0 2px 12px rgba(0,0,0,.3)}.tv-episode-list-item p{overflow-wrap:anywhere;color:#bdc8c0;font-size:.85rem;line-height:1.5}.tv-status{color:#ffc4c4;border:1px solid #9b4646;padding:4px 7px;border-radius:999px}.tv-status-live{color:#a6f4c5;border-color:#31835a}
          .tv-episode-list-actions a{text-decoration:none;text-align:center;display:inline-flex;align-items:center;justify-content:center}
          @media(max-width:900px){.tv-episode-admin-grid{grid-template-columns:minmax(0,1fr)}} 
        `}</style>
      </section>
    </main>
  );
}
