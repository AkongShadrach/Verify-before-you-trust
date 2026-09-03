"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type UserRow = {
  id: string; username: string | null; display_name: string | null; avatar_url: string | null;
  role: "user" | "admin" | "consultant"; created_at: string; is_root: boolean;
};
type RoleChange = { id: string; actor_id: string; target_user_id: string; old_role: string; new_role: string; created_at: string };
type ModerationAction = { id: string; actor_id: string; actor_display_name: string | null; actor_username: string | null; topic_id: string | null; reply_id: string | null; report_id: string | null; action: string; previous_status: string | null; new_status: string | null; reason: string | null; created_at: string };
const roles = ["user", "consultant", "admin"] as const;
function formatDate(value: string) { return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)); }
function labelFor(value: string) { return value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()); }

export default function RootAdministrationPage() {
  const supabase = useMemo(() => createClient(), []);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [changes, setChanges] = useState<RoleChange[]>([]);
  const [actions, setActions] = useState<ModerationAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true); setMessage("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAllowed(false); setLoading(false); return; }
    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) { setAllowed(false); setLoading(false); return; }
    const [{ data: userData, error: userError }, { data: changeData, error: changeError }, { data: actionData, error: actionError }] = await Promise.all([
      supabase.rpc("root_list_users"), supabase.rpc("root_list_role_changes"), supabase.rpc("root_list_moderation_actions"),
    ]);
    if (userError || changeError || actionError) { setMessage("We could not load root administration data."); setLoading(false); return; }
    setUsers((userData || []) as UserRow[]); setChanges((changeData || []) as RoleChange[]); setActions((actionData || []) as ModerationAction[]); setAllowed(true); setLoading(false);
  }
  useEffect(() => { void load(); }, [supabase]);
  async function changeRole(target: UserRow, newRole: string) {
    if (target.is_root || newRole === target.role) return;
    const confirmed = window.confirm(`Change ${target.display_name || target.username || "this account"} from ${target.role} to ${newRole}?`);
    if (!confirmed) return;
    setBusyId(target.id); setMessage("");
    const { error } = await supabase.rpc("manage_admin_role", { target_user_id: target.id, new_role: newRole });
    setBusyId(null); if (error) { setMessage(error.message || "Could not change this account role."); return; }
    setMessage("Account role updated successfully."); await load();
  }
  if (loading) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading root administration…</div></section></main>;
  if (allowed === false) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>ROOT ADMINISTRATION</span><h1>Access restricted</h1><p>Only the protected Root Admin account can manage platform roles.</p><Link className="button primary" href="/security-hub">Back to Security Hub</Link></div></section></main>;
  const counts = users.reduce((acc, item) => { acc[item.role] += 1; return acc; }, { user: 0, consultant: 0, admin: 0 } as Record<string, number>);
  return <main className="admin-statistics-page"><section className="admin-statistics-shell">
    <header className="admin-statistics-hero"><div className="admin-eyebrow">VERIFY BEFORE YOU TRUST</div><h1>Root Administration</h1><p>The highest administrative control layer for platform roles and accountability.</p></header>
    <div className="admin-statistics-notice"><strong>ROOT ADMIN PROTECTED</strong><span>Your Root Admin account cannot be demoted or changed through the role-management system.</span></div>
    {message && <div className="admin-error" style={{ marginBottom: "1.5rem" }}>{message}</div>}
    <section className="admin-stat-section"><div className="admin-section-heading"><span>01 — ROLE OVERVIEW</span><h2>Platform access</h2></div><div className="admin-overview-grid"><article className="admin-overview-card"><strong>{counts.admin}</strong><small>Administrators</small></article><article className="admin-overview-card"><strong>{counts.consultant}</strong><small>Consultants / Moderators</small></article><article className="admin-overview-card"><strong>{counts.user}</strong><small>Standard users</small></article></div></section>
    <section className="admin-stat-section"><div className="admin-section-heading"><span>02 — ACCOUNT ROLES</span><h2>Manage platform access</h2></div><div style={{ display: "grid", gap: "1rem" }}>{users.map((item) => <article className="admin-overview-card" key={item.id}><div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}><div><strong>{item.display_name || item.username || "Unnamed account"}</strong><small style={{ display: "block", marginTop: ".3rem" }}>{item.username ? `@${item.username}` : "No username"} · Joined {formatDate(item.created_at)}</small>{item.is_root && <small style={{ display: "block", marginTop: ".35rem" }}>Protected Root Admin</small>}</div><select value={item.role} disabled={item.is_root || busyId === item.id} onChange={(event) => void changeRole(item, event.target.value)} aria-label={`Role for ${item.display_name || item.username || "account"}`}>{roles.map((role) => <option key={role} value={role}>{role === "consultant" ? "Consultant / Moderator" : role === "admin" ? "Administrator" : "User"}</option>)}</select></div></article>)}</div></section>
    <section className="admin-stat-section"><div className="admin-section-heading"><span>03 — ROLE ACCOUNTABILITY</span><h2>Role-change history</h2></div>{!changes.length ? <div className="admin-overview-card"><strong>No role changes yet.</strong><small>Every future promotion or demotion will appear here.</small></div> : <div style={{ display: "grid", gap: ".75rem" }}>{changes.map((change) => <article className="admin-overview-card" key={change.id}><strong>{change.old_role} → {change.new_role}</strong><small style={{ display: "block", marginTop: ".35rem" }}>Target: {change.target_user_id} · {formatDate(change.created_at)}</small></article>)}</div>}</section>
    <section className="admin-stat-section"><div className="admin-section-heading"><span>04 — MODERATION ACCOUNTABILITY</span><h2>Community action history</h2></div>{!actions.length ? <div className="admin-overview-card"><strong>No moderation actions recorded yet.</strong><small>Future community moderation actions will appear here with actor and timestamp.</small></div> : <div style={{ display: "grid", gap: ".75rem" }}>{actions.map((action) => <article className="admin-overview-card" key={action.id}><strong>{labelFor(action.action)}</strong><small style={{ display: "block", marginTop: ".35rem" }}>{action.actor_display_name || action.actor_username || "Moderator"} · {formatDate(action.created_at)}</small><small style={{ display: "block", marginTop: ".25rem" }}>{action.previous_status || "—"} → {action.new_status || "—"}{action.reason ? ` · ${action.reason}` : ""}</small></article>)}</div>}</section>
    <footer className="admin-statistics-footer"><Link href="/admin/community">Community Moderation</Link><Link href="/admin/statistics">Platform Statistics</Link><Link href="/security-hub">Security Hub</Link><button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh administration</button></footer>
  </section></main>;
}
