"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type Application = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  location: string | null;
  role_interest: string;
  experience: string;
  linkedin_url: string | null;
  portfolio_url: string | null;
  motivation: string;
  availability: string | null;
  consent: boolean;
  status: string;
  reviewer_notes: string | null;
  created_at: string;
  updated_at: string;
  archived_at: string | null;
};

const statuses = [
  "Submitted",
  "Under Review",
  "Shortlisted",
  "Contacted",
  "Accepted",
  "Declined",
  "Withdrawn",
];

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function TeamApplicationReviewPage() {
  const supabase = useMemo(() => createClient(), []);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [status, setStatus] = useState("Submitted");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("All");
  const [archiving, setArchiving] = useState(false);

  async function load() {
    setLoading(true);
    setMessage("");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setAllowed(false);
      setLoading(false);
      return;
    }

    const { data: isRoot, error: rootError } =
      await supabase.rpc("is_root_admin");

    if (rootError || isRoot !== true) {
      setAllowed(false);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("team_applications")
      .select("*")
      .is("archived_at", null)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message || "Could not load team applications.");
      setLoading(false);
      return;
    }

    const rows = (data || []) as Application[];
    setApplications(rows);
    setAllowed(true);

    if (!selectedId && rows[0]) setSelectedId(rows[0].id);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, [supabase]);

  const selected =
    applications.find((application) => application.id === selectedId) || null;

  useEffect(() => {
    if (!selected) return;
    setStatus(selected.status);
    setNotes(selected.reviewer_notes || "");
  }, [selectedId, selected]);

  async function archiveSelected() {
    if (!selected) return;
    const confirmed = window.confirm("Archive this application? It will leave the active queue but remain stored for record-keeping.");
    if (!confirmed) return;
    setArchiving(true);
    setMessage("");
    const { error } = await supabase
      .from("team_applications")
      .update({ archived_at: new Date().toISOString() })
      .eq("id", selected.id);
    setArchiving(false);
    if (error) {
      setMessage("Could not archive the application.");
      return;
    }
    setSelectedId(null);
    setMessage("Application archived.");
    await load();
  }

  async function saveReview() {
    if (!selected) return;

    setSaving(true);
    setMessage("");

    const { error } = await supabase
      .from("team_applications")
      .update({
        status,
        reviewer_notes: notes.trim() || null,
      })
      .eq("id", selected.id);

    setSaving(false);

    if (error) {
      setMessage(error.message || "Could not save the application review.");
      return;
    }

    setMessage("Application review saved.");
    await load();
  }

  if (loading) {
    return (
      <main className="admin-statistics-page">
        <section className="admin-statistics-shell">
          <div className="admin-loading">Loading team applications…</div>
        </section>
      </main>
    );
  }

  if (allowed === false) {
    return (
      <main className="admin-statistics-page">
        <section className="admin-statistics-shell">
          <div className="admin-error">
            <span>TEAM APPLICATIONS</span>
            <h1>Access restricted</h1>
            <p>
              Team applications contain private applicant information and are
              available only to the protected Root Admin account.
            </p>
            <Link className="button primary" href="/security-hub">
              Back to Security Hub
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const pendingCount = applications.filter((item) =>
    ["Submitted", "Under Review", "Shortlisted", "Contacted"].includes(item.status)
  ).length;

  const filtered =
    filter === "All"
      ? applications
      : applications.filter((item) => item.status === filter);

  return (
    <main className="admin-statistics-page team-review-page">
      <section className="admin-statistics-shell team-review-shell">
        <header className="admin-statistics-hero">
          <div className="admin-eyebrow">TEAM RECRUITMENT</div>
          <h1>Team Application Review</h1>
          <p>
            Review people who have expressed interest in contributing to VERIFY
            BEFORE YOU TRUST.
          </p>
        </header>

        <div className="admin-statistics-notice">
          <strong>{pendingCount} ACTIVE APPLICATION{pendingCount === 1 ? "" : "S"}</strong>
          <span>
            Applications remain private and are not automatically added to the
            public team page.
          </span>
        </div>

        {message && (
          <div className="admin-error" style={{ marginBottom: "1.5rem" }}>
            {message}
          </div>
        )}

        <section className="admin-overview">
          <div className="admin-section-heading">
            <span>APPLICATION PIPELINE</span>
            <h2>At a glance</h2>
          </div>

          <div className="admin-overview-grid">
            {statuses.map((item) => (
              <button
                key={item}
                type="button"
                className="admin-overview-card"
                onClick={() => setFilter(item)}
                style={{
                  textAlign: "left",
                  border: filter === item ? "2px solid #d9aa20" : undefined,
                  cursor: "pointer",
                }}
              >
                <span>{item}</span>
                <strong>
                  {applications.filter((application) => application.status === item).length}
                </strong>
                <small>applications</small>
              </button>
            ))}
          </div>
        </section>

        <div className="team-review-toolbar">
          <div>
            <span>FILTER</span>
            <select value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option>All</option>
              {statuses.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <button type="button" onClick={() => void load()} className="admin-refresh-button">
            Refresh applications
          </button>
        </div>

        <div className="team-review-layout">
          <section className="admin-stat-section">
            <div className="admin-section-heading">
              <span>01 — QUEUE</span>
              <h2>Applicants</h2>
            </div>

            {!filtered.length ? (
              <div className="admin-overview-card">
                <strong>No applications found.</strong>
                <small>New submissions will appear here.</small>
              </div>
            ) : (
              <div className="team-application-list">
                {filtered.map((application) => (
                  <button
                    key={application.id}
                    type="button"
                    onClick={() => setSelectedId(application.id)}
                    className="admin-overview-card team-application-item"
                    style={{
                      textAlign: "left",
                      border:
                        application.id === selectedId
                          ? "2px solid #d9aa20"
                          : undefined,
                    }}
                  >
                    <span>{application.status}</span>
                    <strong>{application.full_name}</strong>
                    <small>{application.role_interest}</small>
                    <small>
                      {application.location || "Location not provided"} ·{" "}
                      {formatDate(application.created_at)}
                    </small>
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="admin-stat-section">
            <div className="admin-section-heading">
              <span>02 — APPLICANT DETAIL</span>
              <h2>{selected?.full_name || "Select an applicant"}</h2>
            </div>

            {!selected ? (
              <div className="admin-overview-card">
                <strong>Select an application</strong>
                <small>Choose an applicant from the queue.</small>
              </div>
            ) : (
              <>
                <article className="admin-overview-card team-applicant-detail">
                  <div><strong>Email</strong><a href={`mailto:${selected.email}`}>{selected.email}</a></div>
                  {selected.phone && <div><strong>Phone</strong><a href={`tel:${selected.phone}`}>{selected.phone}</a></div>}
                  <div><strong>Location</strong><p>{selected.location || "Not provided"}</p></div>
                  <div><strong>Area of interest</strong><p>{selected.role_interest}</p></div>
                  <div><strong>Availability</strong><p>{selected.availability || "Not provided"}</p></div>
                  <div><strong>Experience &amp; skills</strong><p>{selected.experience}</p></div>
                  <div><strong>Motivation</strong><p>{selected.motivation}</p></div>
                  {selected.linkedin_url && <div><strong>LinkedIn</strong><a href={selected.linkedin_url} target="_blank" rel="noopener noreferrer">{selected.linkedin_url}</a></div>}
                  {selected.portfolio_url && <div><strong>Portfolio / website</strong><a href={selected.portfolio_url} target="_blank" rel="noopener noreferrer">{selected.portfolio_url}</a></div>}
                  <div><strong>Application submitted</strong><p>{formatDate(selected.created_at)}</p></div>
                  <div><strong>Contact consent</strong><p>{selected.consent ? "Confirmed" : "Not confirmed"}</p></div>
                </article>

                <div className="admin-overview-card team-review-controls">
                  <label>
                    Application status
                    <select value={status} onChange={(event) => setStatus(event.target.value)}>
                      {statuses.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>

                  <label>
                    Reviewer notes
                    <textarea
                      rows={7}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="Record interview notes, follow-up actions, decisions or other internal review information."
                    />
                  </label>

                  <div className="review-action-row">
                    <button
                      type="button"
                      onClick={() => void saveReview()}
                      disabled={saving || archiving}
                      className="admin-refresh-button"
                    >
                    {saving ? "Saving…" : "Save Application Review"}
                    {saving ? "Saving…" : "Save Application Review"}
                    </button>
                    <button type="button" onClick={() => void archiveSelected()} disabled={saving || archiving} className="admin-archive-button">
                      {archiving ? "Archiving…" : "Archive Application"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>

        <footer className="admin-statistics-footer">
          <Link href="/admin">Root Admin Dashboard</Link>
          <Link href="/admin/incident-submissions">Incident Review</Link>
          <Link href="/admin/incidents">Incident Management</Link>
          <Link href="/join-our-team">Public Application Page</Link>
        </footer>

        <style jsx>{`
          .team-review-page,.team-review-shell{width:100%;min-width:0;max-width:100%;overflow-x:hidden}
          .team-review-toolbar{display:flex;justify-content:space-between;align-items:end;gap:1rem;margin:1rem 0 1.5rem;flex-wrap:wrap}
          .team-review-toolbar>div{display:grid;gap:.35rem}.team-review-toolbar span{font-size:.72rem;font-weight:900;letter-spacing:.08em}
          .team-review-toolbar select{min-width:220px;padding:10px;border:1px solid #cbc5b9;border-radius:10px;background:#fffdf8;color:#27241f;font:inherit}
          .team-review-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1.25rem;align-items:start}
          .team-review-layout>section{min-width:0}
          .team-application-list{display:grid;gap:.7rem}
          .team-application-item{width:100%;color:#f5f3ed!important}
          .team-application-item span{color:#d9aa20!important;font-weight:800}.team-application-item strong{display:block;color:#f5f3ed!important;margin-top:.35rem}.team-application-item small{display:block;color:#c9d0cc!important;margin-top:.35rem}
          .team-applicant-detail{display:grid;gap:.9rem;overflow-wrap:anywhere;color:#f5f3ed!important}
          .team-applicant-detail strong{display:block;color:#d9aa20!important;font-size:1rem;margin-bottom:.2rem}
          .team-applicant-detail p,.team-applicant-detail a{color:#f5f3ed!important;white-space:pre-wrap;line-height:1.65;margin:0;overflow-wrap:anywhere}
          .team-review-controls{margin-top:1rem;color:#f5f3ed!important}.team-review-controls label{display:grid;gap:.4rem;margin-top:1rem;font-weight:800}.team-review-controls label:first-child{margin-top:0}
          .team-review-controls select,.team-review-controls textarea{width:100%;box-sizing:border-box;font:inherit;border:1px solid #cbc5b9;border-radius:10px;padding:11px;background:#fffdf8;color:#27241f}
          .team-review-controls textarea{resize:vertical}.team-review-controls button{width:100%;margin-top:1rem}
          .review-action-row{display:grid;grid-template-columns:1fr 1fr;gap:.7rem;margin-top:1rem}
          .review-action-row .admin-refresh-button{margin-top:0}
          .admin-archive-button{appearance:none;border:1px solid #7b2f36;border-radius:10px;padding:11px;background:#17202d;color:#f5f3ed;font:inherit;font-weight:900;cursor:pointer}
          .admin-archive-button:disabled{opacity:.55;cursor:not-allowed}
          @media(max-width:600px){.review-action-row{grid-template-columns:1fr}}
          @media(max-width:800px){.team-review-layout{grid-template-columns:1fr}.team-review-shell{padding-left:15px!important;padding-right:15px!important}.team-review-toolbar select{min-width:180px}}
        `}
        </style>
      </section>
    </main>
  );
}
