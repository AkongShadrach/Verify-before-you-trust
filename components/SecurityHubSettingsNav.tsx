"use client";

import Link from "next/link";
import { Bell, Eye, KeyRound, Palette, ShieldCheck, UserRound } from "lucide-react";

const items = [
  ["profile", "Profile", UserRound],
  ["appearance", "Appearance", Palette],
  ["account", "Account & Password", KeyRound],
  ["security", "Security", ShieldCheck],
  ["notifications", "Notifications", Bell],
  ["privacy", "Privacy & Data", Eye],
] as const;

export default function SecurityHubSettingsNav() {
  return (
    <nav aria-label="Security Hub settings sections" className="security-settings-nav">
      <div className="security-settings-nav-label">SETTINGS</div>
      <div className="security-settings-nav-links">
        {items.map(([id, label, Icon]) => (
          <Link key={id} href={`/security-hub/settings/account#${id}`}>
            <Icon size={16} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
      <style>{`
        .security-settings-nav { max-width:940px; margin:0 auto; padding:0 24px 6px; }
        .security-settings-nav-label { color:var(--blue2); font-size:.66rem; font-weight:900; letter-spacing:.15em; margin-bottom:9px; }
        .security-settings-nav-links { display:flex; gap:7px; overflow-x:auto; padding:2px 0 8px; scrollbar-width:thin; }
        .security-settings-nav-links a { flex:0 0 auto; display:inline-flex; align-items:center; gap:7px; padding:8px 11px; border:1px solid var(--line); border-radius:999px; background:var(--white); color:var(--ink); font-size:.72rem; font-weight:800; white-space:nowrap; }
        .security-settings-nav-links a:hover { border-color:var(--blue2); color:var(--blue2); }
        [data-theme="dark"] .security-settings-nav-links a { background:#18242c; color:#edf2f4; border-color:#40545f; }
        @media (max-width:700px) { .security-settings-nav { padding-left:16px; padding-right:16px; } }
      `}</style>
    </nav>
  );
}
