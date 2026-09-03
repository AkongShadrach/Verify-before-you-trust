"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type User = {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  role: string;
  created_at: string;
};

type RoleChange = {
  id: string;
  actor_id: string;
  target_user_id: string;
  old_role: string;
  new_role: string;
  created_at: string;
};

const roles = ["user", "consultant", "admin"] as const;

function labelFor(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default function AdminUsersPage() {
  const supabase = useMemo(() => createClient(), []);
  const [root, setRoot] = useState<boolean | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [changes, setChanges] = useState<RoleChange[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    setMessage("");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setRoot(false);
      setLoading(false);
      return;
    }

    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) {
      setRoot(false);
      setLoading(false);
      return;
    }

    const [{ data: userData, error: userError }, { data: changeData }] = await Promise.all([
      supabase.rpc("root_list_users"),
      supabase.rpc("root_list_role_changes"),
    ]);

    if (userError) {
      setMessage("We could not load administrator controls.");
      setLoading(false);
      return;
    }

    setRoot(true);
    setUsers((userData || []) as User[]);
    setChanges((changeData || []) as RoleChange[]);
    setLoading(false);
  }

  useEffect(() => {
    void load();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => void load());
    return () => subscription.unsubscribe();
  }, [supabase]);

  async function changeRole(targetUserId: string, newRole: string) {
    setSavingId(targetUserId);
    setMessage("");

    const { error } = await supabase.rpc("manage_admin_role", {
      target_user_id: targetUserId,
      new_role: newRole,
    });

    if (error) {
      setMessage(error.message.includes("root administrator")
        ? "The root administrator account is protected and cannot be changed."
        : "Could not change this user's role.");
      setSavingId(null);
      return;
    }

    setUsers((current) => current.map((item) => item.id === targetUserId ? { ...item, role: newRole } : item));
    setMessage("Role updated successfully.");
    setSavingId(null);
    void load();
  }

  if (loading) {
    return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading root administration…</div></section></main>;
  }

  if (root === false) {
    return (
      <main className="admin-statistics-page">
        <section className="admin-statistics-shell">
          <div className="admin-error">
            <span>ROOT ADMINISTRATION</span>
            <h1>Access restricted</h1>
            <p>This area is reserved for the protected root administrator.</p>
            <Link className="button primary" href="/admin/community">Back to Administration</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-statistics-page">
      <section className="admin-statistics-shell">
        <header className="admin-statistics-hero">
          <div className="admin-eyebrow">VERIFY BEFORE YOU TRUST</div>
          <h1>Root Administration</h1>
          <p>Manage administrator access, consultants and community authority from the protected root level.</p>
        </header>

        <div className="admin-statistics-notice">
          <strong>ROOT ADMINISTRATOR</strong>
          <span>Your root account is protected from demotion. Role changes are enforced server-side and recorded for accountability.</span>
        </div>

        {message && <div className="admin-error" style={{ marginBottom: "1.5rem" }}>{message}</div>}

        <section className="admin-stat-section">
          <div className="admin-section-heading">
            <span>01 — PEOPLE</span>
            <h2>Manage platform roles</h2>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            {users.map((item) => {
              const isRootAccount = item.id === users.find((candidate) => candidate.role === "admin" && candidate.username === "shadrachakong")?.id;
              return (
                <article className="admin-overview-card" key={item.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
                    <div>
                      <strong style={{ display: "block" }}>{item.display_name || item.username || "Community member"}{isRootAccount ? " · Root" : ""}</strong>
                      <small style={{ display: "block", marginTop: ".3rem" }}>@{item.username || "member"} · Joined {formatDate(item.created_at)}</small>
                    </div>
                    <select
                      value={item.role}
                      disabled={isRootAccount || savingId === item.id}
                      onChange={(event) => void changeRole(item.id, event.target.value)}
                      aria-label={`Role for ${item.display_name || item.username || "user"}`}
                    >
                      {roles.map((role) => <option key={role} value={role}>{labelFor(role)}</option>)}
                    </select>
                  </div>
                  <small style={{ display: "block", marginTop: ".7rem" }}>
                    {isRootAccount ? "Protected root administrator — cannot be demoted or changed." : "Role changes take effect immediately."}
                  </small>
                </article>
              );
            })}
          </div>
        </section>

        <section className="admin-stat-section">
          <div className="admin-section-heading">
            <span>02 — ACCOUNTABILITY</span>
            <h2>Recent role changes</h2>
          </div>
          {!changes.length ? (
            <div className="admin-overview-card"><strong>No role changes recorded yet.</strong><small>Future administrator and consultant changes will appear here.</small></div>
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              {changes.map((change) => (
                <article className="admin-overview-card" key={change.id}>
                  <strong>{labelFor(change.old_role)} → {labelFor(change.new_role)}</strong>
                  <small style={{ display: "block", marginTop: ".35rem" }}>{formatDate(change.created_at)}</small>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="admin-statistics-footer">
          <Link href="/admin/community">Community Moderation</Link>
          <Link href="/security-hub">Security Hub</Link>
          <button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh administration</button>
        </footer>
      </section>
    </main>
  );
}
