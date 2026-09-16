"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type UserRow = {
  id: string;
  username: string | null;
  display_name: string | null;
  role: "user" | "admin" | "consultant";
  account_status: "active" | "restricted" | "suspended";
  is_root: boolean;
};

type AuditEntry = {
  id: string;
  action: string;
  created_at: string;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function labelFor(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function ControlCard({
  href,
  number,
  title,
  description,
  detail,
}: {
  href: string;
  number: string;
  title: string;
  description: string;
  detail: string;
}) {
  return (
    <Link href={href} className="admin-overview-card" style={{ textDecoration: "none" }}>
      <span style={{ fontWeight: 800, letterSpacing: ".08em", fontSize: ".75rem" }}>{number}</span>
      <strong style={{ display: "block", marginTop: ".45rem" }}>{title}</strong>
      <small style={{ display: "block", marginTop: ".45rem" }}>{description}</small>
      <small style={{ display: "block", marginTop: ".75rem", fontWeight: 700 }}>{detail} →</small>
    </Link>
  );
}

export default function RootAdminDashboard() {
  const supabase = useMemo(() => createClient(), []);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [actions, setActions] = useState<AuditEntry[]>([]);
  const [roleChanges, setRoleChanges] = useState<AuditEntry[]>([]);
  const [statusChanges, setStatusChanges] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    setMessage("");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setAllowed(false);
      setLoading(false);
      return;
    }

    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) {
      setAllowed(false);
      setLoading(false);
      return;
    }

    const [userResult, actionResult, roleResult, statusResult] = await Promise.all([
      supabase.rpc("root_list_users"),
      supabase.rpc("root_list_moderation_actions"),
      supabase.rpc("root_list_role_changes"),
      supabase.rpc("root_list_account_status_changes"),
    ]);

    if (userResult.error || actionResult.error || roleResult.error || statusResult.error) {
      setMessage("Some administration data could not be loaded. Use the individual control areas for details.");
    }

    setUsers((userResult.data || []) as UserRow[]);
    setActions((actionResult.data || []) as AuditEntry[]);
    setRoleChanges((roleResult.data || []) as AuditEntry[]);
    setStatusChanges((statusResult.data || []) as AuditEntry[]);
    setAllowed(true);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, [supabase]);

  if (loading) {
    return (
      <main className="admin-statistics-page">
        <section className="admin-statistics-shell">
          <div className="admin-loading">Loading Root Admin Dashboard…</div>
        </section>
      </main>
    );
  }

  if (allowed === false) {
    return (
      <main className="admin-statistics-page">
        <section className="admin-statistics-shell">
          <div className="admin-error">
            <span>ROOT ADMIN</span>
            <h1>Access restricted</h1>
            <p>This control centre is available only to the protected Root Admin account.</p>
            <Link className="button primary" href="/security-hub">Back to Security Hub</Link>
          </div>
        </section>
      </main>
    );
  }

  const counts = users.reduce(
    (acc, item) => {
      acc[item.role] += 1;
      acc[item.account_status] += 1;
      return acc;
    },
    { user: 0, consultant: 0, admin: 0, active: 0, restricted: 0, suspended: 0 } as Record<string, number>,
  );

  const recentActions = actions.slice(0, 5);

  return (
    <main className="admin-statistics-page">
      <section className="admin-statistics-shell">
        <header className="admin-statistics-hero">
          <div className="admin-eyebrow">VERIFY BEFORE YOU TRUST</div>
          <h1>Root Admin Dashboard</h1>
          <p>The central control centre for platform access, community safety, accountability and security operations.</p>
        </header>

        <div className="admin-statistics-notice">
          <strong>ROOT ADMIN PROTECTED</strong>
          <span>This dashboard is backed by server-side Root Admin checks. The protected root account cannot be demoted or suspended through these controls.</span>
        </div>

        {message && <div className="admin-error" style={{ marginBottom: "1.5rem" }}>{message}</div>}

        <section className="admin-overview">
          <div className="admin-section-heading">
            <span>PLATFORM CONTROL</span>
            <h2>At a glance</h2>
          </div>

          <div className="admin-overview-grid">
            <div className="admin-overview-card"><span>Total accounts</span><strong>{users.length}</strong><small>accounts in the platform</small></div>
            <div className="admin-overview-card"><span>Administrators</span><strong>{counts.admin}</strong><small>platform administrators</small></div>
            <div className="admin-overview-card"><span>Consultants / Moderators</span><strong>{counts.consultant}</strong><small>moderation-capable accounts</small></div>
            <div className="admin-overview-card"><span>Restricted</span><strong>{counts.restricted}</strong><small>accounts with limited access</small></div>
            <div className="admin-overview-card"><span>Suspended</span><strong>{counts.suspended}</strong><small>accounts blocked from access</small></div>
            <div className="admin-overview-card"><span>Active</span><strong>{counts.active}</strong><small>accounts currently active</small></div>
          </div>
        </section>

        <section className="admin-stat-section">
          <div className="admin-section-heading">
            <span>01 — ADMINISTRATION</span>
            <h2>Control areas</h2>
          </div>

          <div className="admin-overview-grid">
            <ControlCard href="/admin/users" number="01A" title="Users & Access" description="Manage roles, account restrictions and protected administrator access." detail="Open Root Administration" />
            <ControlCard href="/admin/community" number="01B" title="Community Moderation" description="Review reports and moderate discussions and replies." detail="Open Moderation" />
            <ControlCard href="/admin/statistics" number="01C" title="Platform Statistics" description="Review aggregate security, learning, simulation and consultation activity." detail="Open Statistics" />
            <ControlCard href="/admin/incident-submissions" number="01D" title="Incident Reports" description="Review submitted scam and cyber-incident reports before publication." detail="Open Incident Review" />
            <ControlCard href="/security-hub" number="01E" title="Security Hub" description="Enter the user-facing security environment and its operational tools." detail="Open Security Hub" />
          </div>
        </section>

        <section className="admin-stat-section">
          <div className="admin-section-heading">
            <span>02 — ACCOUNTABILITY</span>
            <h2>Recent administrative activity</h2>
          </div>

          <div className="admin-overview-grid">
            <div className="admin-overview-card"><span>Moderation actions</span><strong>{actions.length}</strong><small>latest audit records available</small></div>
            <div className="admin-overview-card"><span>Role changes</span><strong>{roleChanges.length}</strong><small>latest role-change records</small></div>
            <div className="admin-overview-card"><span>Status changes</span><strong>{statusChanges.length}</strong><small>latest account-status records</small></div>
          </div>

          {recentActions.length > 0 && (
            <div style={{ display: "grid", gap: ".75rem", marginTop: "1rem" }}>
              {recentActions.map((entry) => (
                <article className="admin-overview-card" key={entry.id}>
                  <strong>{labelFor(entry.action)}</strong>
                  <small style={{ display: "block", marginTop: ".35rem" }}>{formatDate(entry.created_at)}</small>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="admin-statistics-footer">
          <Link href="/admin/users">Root Administration</Link>
          <Link href="/admin/community">Community Moderation</Link>
          <Link href="/admin/statistics">Platform Statistics</Link>
          <Link href="/admin/incident-submissions">Incident Review</Link>
          <Link href="/security-hub">Security Hub</Link>
          <button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh dashboard</button>
        </footer>
      </section>
    </main>
  );
}
