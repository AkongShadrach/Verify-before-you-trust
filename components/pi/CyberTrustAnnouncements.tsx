"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { Megaphone, Pin, Plus, RefreshCw, ShieldCheck, Pencil, Archive, ArchiveRestore } from "lucide-react";

type Announcement = {
  id: string; author_pi_uid: string; author_username: string; title: string; content: string;
  status: string; is_pinned: boolean; published_at: string; updated_at: string;
};

const dateLabel = (value: string) => new Intl.DateTimeFormat("en-NG", {
  dateStyle: "medium", timeStyle: "short"
}).format(new Date(value));

export default function CyberTrustAnnouncements() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [isModerator, setIsModerator] = useState(false);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/pi/community/announcements", { credentials: "same-origin", cache: "no-store" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Official announcements could not be loaded.");
      setItems(Array.isArray(data.announcements) ? data.announcements : []);
      setIsModerator(data.isModerator === true);
    } catch (err) { setError(err instanceof Error ? err.message : "Official announcements could not be loaded."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  function startEdit(item: Announcement) {
    setEditing(item.id); setTitle(item.title); setContent(item.content); setOpen(true); setNotice("");
  }
  function resetForm() { setEditing(null); setTitle(""); setContent(""); setOpen(false); }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy("save"); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/community/announcements", {
        method: editing ? "PATCH" : "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing ? { id: editing, action: "edit", title, content } : { title, content })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The announcement could not be saved.");
      resetForm(); setNotice(editing ? "Announcement updated." : "Official announcement published.");
      await load();
    } catch (err) { setError(err instanceof Error ? err.message : "The announcement could not be saved."); }
    finally { setBusy(""); }
  }

  async function action(item: Announcement, next: "pin" | "unpin" | "archive" | "restore") {
    if (busy) return;
    const prompts = { pin: "Pin this official announcement?", unpin: "Remove this announcement from the pinned position?", archive: "Archive this announcement? It will no longer appear in the public feed.", restore: "Restore this announcement to the public feed?" };
    if (!window.confirm(prompts[next])) return;
    setBusy(item.id); setError(""); setNotice("");
    try {
      const response = await fetch("/api/pi/community/announcements", {
        method: "PATCH", credentials: "same-origin",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: item.id, action: next })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The announcement could not be updated.");
      setNotice("Announcement updated."); await load();
    } catch (err) { setError(err instanceof Error ? err.message : "The announcement could not be updated."); }
    finally { setBusy(""); }
  }

  return <section className="ct-announcements" aria-labelledby="ct-announcements-heading">
    <div className="ct-announcements-head">
      <div><div className="ct-announcements-kicker"><Megaphone size={15}/> OFFICIAL COMMUNITY NOTICES</div><h2 id="ct-announcements-heading">Pioneer Announcements</h2><p>Updates and important notices from the CyberTrust community moderators.</p></div>
      <div className="ct-announcements-head-actions">
        <button type="button" className="ct-announcements-refresh" onClick={() => void load()} disabled={loading} aria-label="Refresh announcements"><RefreshCw size={15}/></button>
        {isModerator && <button type="button" className="ct-announcements-create" onClick={() => { setEditing(null); setTitle(""); setContent(""); setOpen(v => !v); }}><Plus size={16}/>{open && !editing ? "Close" : "Publish notice"}</button>}
      </div>
    </div>
    {error && <div className="ct-announcements-message error" role="alert">{error}</div>}
    {notice && <div className="ct-announcements-message success" role="status">{notice}</div>}
    {isModerator && open && <form className="ct-announcements-form" onSubmit={submit}>
      <strong>{editing ? "Edit official announcement" : "Publish an official announcement"}</strong>
      <label>Announcement title<input value={title} onChange={e => setTitle(e.target.value)} maxLength={180} minLength={5} required placeholder="Write a clear announcement title"/></label>
      <label>Announcement message<textarea value={content} onChange={e => setContent(e.target.value)} maxLength={8000} minLength={10} rows={5} required placeholder="Share the official update with the Pioneer Community."/></label>
      <div><button className="ct-announcements-create" disabled={busy === "save"}>{busy === "save" ? "Saving…" : editing ? "Save changes" : "Publish announcement"}</button><button type="button" className="ct-announcements-cancel" onClick={resetForm}>Cancel</button></div>
    </form>}
    {loading ? <div className="ct-announcements-empty">Loading official announcements…</div> :
      items.length === 0 ? <div className="ct-announcements-empty"><ShieldCheck size={22}/><span>No official announcements yet.</span></div> :
      <div className="ct-announcements-list">{items.map(item => <article className={"ct-announcement-card" + (item.is_pinned ? " pinned" : "")} key={item.id}>
        <div className="ct-announcement-meta"><span><ShieldCheck size={13}/> OFFICIAL CYBERTRUST NOTICE</span>{item.is_pinned && <b><Pin size={12}/> PINNED</b>}</div>
        <h3>{item.title}</h3><p>{item.content}</p>
        <div className="ct-announcement-byline">Posted by <strong>{item.author_username}</strong> · {dateLabel(item.published_at)}</div>
        {isModerator && <div className="ct-announcement-moderator-actions">
          {item.status === "published" && <><button onClick={() => startEdit(item)} disabled={!!busy}><Pencil size={13}/> Edit</button><button onClick={() => void action(item,item.is_pinned ? "unpin" : "pin")} disabled={!!busy}><Pin size={13}/>{item.is_pinned ? "Unpin" : "Pin"}</button><button onClick={() => void action(item,"archive")} disabled={!!busy}><Archive size={13}/> Archive</button></>}
          {item.status === "archived" && <button onClick={() => void action(item,"restore")} disabled={!!busy}><ArchiveRestore size={13}/> Restore</button>}
        </div>}
      </article>)}</div>}
    <style jsx>{`
      .ct-announcements{margin:1.3rem 0;padding:clamp(1rem,3vw,1.5rem);border:1px solid rgba(101,218,204,.25);border-radius:1.2rem;background:linear-gradient(145deg,rgba(10,48,59,.95),rgba(7,29,42,.97))}
      .ct-announcements-head{display:flex;align-items:center;justify-content:space-between;gap:1rem}.ct-announcements-kicker{display:flex;align-items:center;gap:.5rem;color:#69decf;font-size:.7rem;font-weight:950;letter-spacing:.13em}
      .ct-announcements-head h2{margin:.5rem 0;color:#effbfc;font-size:clamp(1.25rem,3vw,1.7rem)}.ct-announcements-head p{margin:0;color:#a9c3cb;font-size:.88rem;line-height:1.6}
      .ct-announcements-head-actions{display:flex;align-items:center;gap:.5rem}.ct-announcements-create,.ct-announcements-refresh,.ct-announcements-cancel,.ct-announcement-moderator-actions button{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;border:1px solid #367f79;border-radius:.65rem;background:#164b52;color:#aaf0e3;padding:.6rem .8rem;font-size:.75rem;font-weight:800;cursor:pointer;white-space:nowrap}
      .ct-announcements-refresh{padding:.65rem;background:#102f3c;border-color:#285361}.ct-announcements-cancel{background:transparent;border-color:#45616b;color:#b8cbd0;margin-left:.5rem}
      .ct-announcements-form{display:grid;gap:.8rem;margin:1rem 0;padding:1rem;border:1px solid #285361;border-radius:.8rem;background:#081f2b}.ct-announcements-form>strong{color:#e9f8f6}.ct-announcements-form label{display:grid;gap:.4rem;color:#bcd5d8;font-size:.8rem;font-weight:750}
      .ct-announcements-form input,.ct-announcements-form textarea{width:100%;box-sizing:border-box;border:1px solid #285361;border-radius:.6rem;background:#0b2937;color:#f0fbfa;padding:.75rem;font:inherit}.ct-announcements-form input:focus,.ct-announcements-form textarea:focus{outline:2px solid #64d9cb;outline-offset:2px}
      .ct-announcements-list{display:grid;gap:.7rem;margin-top:1rem}.ct-announcement-card{padding:1rem 1.1rem;border:1px solid rgba(117,181,195,.2);border-radius:.9rem;background:linear-gradient(145deg,rgba(16,55,69,.88),rgba(9,36,50,.95))}.ct-announcement-card.pinned{border-color:rgba(100,218,204,.55);box-shadow:inset 3px 0 #5bd7c7}
      .ct-announcement-meta{display:flex;justify-content:space-between;gap:.7rem;color:#76dacc;font-size:.65rem;font-weight:950;letter-spacing:.09em}.ct-announcement-meta span,.ct-announcement-meta b{display:flex;align-items:center;gap:.35rem}.ct-announcement-meta b{color:#f3d17a}
      .ct-announcement-card h3{margin:.7rem 0 .4rem;color:#f2fbfc;font-size:1.1rem}.ct-announcement-card>p{margin:0;color:#bdd1d6;line-height:1.75;font-size:.9rem;white-space:pre-wrap;overflow-wrap:anywhere}
      .ct-announcement-byline{margin-top:.8rem;color:#829fa9;font-size:.72rem}.ct-announcement-byline strong{color:#c9e8e4}.ct-announcement-moderator-actions{display:flex;gap:.45rem;flex-wrap:wrap;margin-top:.8rem;padding-top:.7rem;border-top:1px solid rgba(117,181,195,.16)}.ct-announcement-moderator-actions button{background:transparent;border-color:#315b66;color:#b9d8d9;padding:.45rem .65rem;font-size:.68rem}
      .ct-announcements-empty{display:flex;align-items:center;justify-content:center;gap:.6rem;padding:1.5rem;color:#9bb7bf;font-size:.85rem}.ct-announcements-message{margin-top:.8rem;padding:.7rem .8rem;border-radius:.6rem;font-size:.78rem}.ct-announcements-message.error{background:#451f2a;color:#ffc4cd}.ct-announcements-message.success{background:#123c37;color:#a4f0dc}
      @media(max-width:560px){.ct-announcements-head{align-items:flex-start;flex-direction:column}.ct-announcements-head-actions{width:100%;justify-content:flex-end}}
    `}</style>
  </section>;
}
