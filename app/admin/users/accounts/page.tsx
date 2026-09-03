"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type Account = {
  id: string;
  email: string | null;
  email_confirmed_at: string | null;
  display_name: string | null;
  username: string | null;
  avatar_url: string | null;
  role: "user" | "admin" | "consultant";
  account_status: "active" | "restricted" | "suspended";
  account_status_reason: string | null;
  created_at: string;
};

function formatDate(value: string | null) {
  if (!value) return "Not available";
  return new Intl.DateTimeFormat("en-NG", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export default function RegisteredAccountsPage() {
  const supabase = useMemo(() => createClient(), []);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setAllowed(false); setLoading(false); return; }
    const { data: isRoot, error: rootError } = await supabase.rpc("is_root_admin");
    if (rootError || isRoot !== true) { setAllowed(false); setLoading(false); return; }
    const { data, error: accountError } = await supabase.rpc("root_list_registered_accounts");
    if (accountError) { setError(accountError.message || "Unable to load registered accounts."); setLoading(false); return; }
    setAccounts((data || []) as Account[]);
    setAllowed(true);
    setLoading(false);
  }

  useEffect(() => { void load(); }, [supabase]);

  const filtered = accounts.filter((account) => {
    const haystack = [account.display_name, account.username, account.email].filter(Boolean).join(" ").toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });

  if (loading) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-loading">Loading registered accounts…</div></section></main>;

  if (allowed === false) return <main className="admin-statistics-page"><section className="admin-statistics-shell"><div className="admin-error"><span>ROOT ADMIN</span><h1>Access restricted</h1><p>Only the protected Root Admin account can access individual registered-account records.</p><Link className="button primary" href="/security-hub">Back to Security Hub</Link></div></section></main>;

  return (
    <main className="admin-statistics-page">
      <section className="admin-statistics-shell">
        <header className="admin-statistics-hero">
          <div className="admin-eyebrow">ROOT ADMINISTRATION</div>
          <h1>Registered Accounts</h1>
          <p>Protected account directory showing only the profile and account fields required for Root Admin administration.</p>
        </header>

        <div className="admin-statistics-notice">
          <strong>{accounts.length} REGISTERED ACCOUNTS</strong>
          <span>Email addresses are retrieved through a Root Admin-only database function. Passwords, authentication secrets and other private credentials are never exposed here.</span>
        </div>

        {error && <div className="admin-error" style={{ marginBottom: "1rem" }}>{error}</div>}

        <section className="admin-stat-section">
          <div className="admin-section-heading"><span>ACCOUNT DIRECTORY</span><h2>Find a registered user</h2></div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, username or email…"
            aria-label="Search registered accounts"
            style={{ width: "100%", minHeight: 48, padding: "0 14px", borderRadius: 10, border: "1px solid rgba(244,180,0,.35)", background: "rgba(255,255,255,.06)", color: "inherit", fontSize: "1rem", marginBottom: "1rem" }}
          />

          <div style={{ display: "grid", gap: "1rem" }}>
            {filtered.map((account) => {
              const isOpen = openId === account.id;
              return (
                <article className="admin-overview-card" key={account.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : account.id)}
                    aria-expanded={isOpen}
                    style={{ width: "100%", border: 0, background: "transparent", color: "inherit", padding: 0, textAlign: "left", cursor: "pointer" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: ".8rem" }}>
                        {account.avatar_url ? <img src={account.avatar_url} alt="" width={48} height={48} style={{ borderRadius: "50%", objectFit: "cover" }} /> : <div aria-hidden="true" style={{ width: 48, height: 48, borderRadius: "50%", display: "grid", placeItems: "center", background: "rgba(244,180,0,.14)", fontWeight: 800 }}>{(account.display_name || account.username || account.email || "U").slice(0, 1).toUpperCase()}</div>}
                        <div>
                          <strong>{account.display_name || account.username || "Unnamed account"}</strong>
                          <small style={{ display: "block", marginTop: ".3rem" }}>{account.username ? `@${account.username}` : "No username"} · {account.email || "No email available"}</small>
                        </div>
                      </div>
                      <span style={{ fontWeight: 800 }}>{isOpen ? "Hide details ↑" : "View details →"}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,.1)", display: "grid", gap: ".65rem" }}>
                      <div><small>Email</small><strong style={{ display: "block", marginTop: ".2rem", wordBreak: "break-word" }}>{account.email || "Not available"}</strong></div>
                      <div><small>Display name</small><strong style={{ display: "block", marginTop: ".2rem" }}>{account.display_name || "Not provided"}</strong></div>
                      <div><small>Username</small><strong style={{ display: "block", marginTop: ".2rem" }}>{account.username ? `@${account.username}` : "Not provided"}</strong></div>
                      <div><small>Role</small><strong style={{ display: "block", marginTop: ".2rem" }}>{account.role}</strong></div>
                      <div><small>Account status</small><strong style={{ display: "block", marginTop: ".2rem" }}>{account.account_status}</strong></div>
                      {account.account_status_reason && <div><small>Status reason</small><strong style={{ display: "block", marginTop: ".2rem" }}>{account.account_status_reason}</strong></div>}
                      <div><small>Email verification</small><strong style={{ display: "block", marginTop: ".2rem" }}>{account.email_confirmed_at ? `Confirmed ${formatDate(account.email_confirmed_at)}` : "Not confirmed"}</strong></div>
                      <div><small>Joined</small><strong style={{ display: "block", marginTop: ".2rem" }}>{formatDate(account.created_at)}</strong></div>
                      <div><small>User ID</small><strong style={{ display: "block", marginTop: ".2rem", fontSize: ".78rem", wordBreak: "break-all" }}>{account.id}</strong></div>
                    </div>
                  )}
                </article>
              );
            })}
            {!filtered.length && <div className="admin-overview-card"><strong>No matching accounts.</strong><small>Try another name, username or email search.</small></div>}
          </div>
        </section>

        <footer className="admin-statistics-footer">
          <Link href="/admin/users">Root Administration</Link>
          <Link href="/admin/statistics">Platform Statistics</Link>
          <Link href="/security-hub">Security Hub</Link>
          <button type="button" onClick={() => void load()} className="admin-refresh-button">Refresh accounts</button>
        </footer>
      </section>
    </main>
  );
}
