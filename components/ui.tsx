"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut, Settings, UserRound } from "lucide-react";
import { createClient } from "@/lib/browser-client";

export function Header() {
  const router = useRouter();

  const [email, setEmail] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    async function loadUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setEmail(null);
        setDisplayName(null);
        return;
      }
      setEmail(user.email ?? null);
      const { data: profile } = await supabase.from("profiles").select("display_name, username").eq("id", user.id).maybeSingle();
      setDisplayName(profile?.display_name || profile?.username || null);
    }

    void loadUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
      if (!session?.user) {
        setDisplayName(null);
        return;
      }
      void loadUser();
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setAccountOpen(false);
      }
    }
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (!target.closest(".header-account-menu")) setAccountOpen(false);
    }
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
    setAccountOpen(false);
  }

  async function handleSignOut() {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      setEmail(null);
      setDisplayName(null);
      setMenuOpen(false);
      setAccountOpen(false);
      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const accountLabel = displayName || email?.split("@")[0] || "Account";
  const accountInitial = accountLabel.trim().charAt(0).toUpperCase() || "A";

  return (
    <>
      <style>{`
        .header-account-menu { position: relative; }
        .header-account-trigger { display:inline-flex; align-items:center; gap:8px; border:1px solid var(--line); background:var(--white); color:var(--ink); border-radius:999px; padding:5px 10px 5px 6px; font-size:.78rem; font-weight:800; }
        .header-account-trigger:hover { border-color:var(--blue2); color:var(--blue2); }
        .header-account-avatar { width:30px; height:30px; border-radius:50%; display:grid; place-items:center; background:var(--blue); color:#fff; font-size:.72rem; font-weight:900; }
        .header-account-chevron { transition:transform .18s ease; }
        .header-account-chevron.open { transform:rotate(180deg); }
        .header-account-panel { position:absolute; right:0; top:calc(100% + 10px); width:255px; padding:8px; background:var(--white); color:var(--ink); border:1px solid var(--line); border-radius:15px; box-shadow:var(--shadow-md); z-index:50; }
        .header-account-summary { padding:10px 11px 12px; border-bottom:1px solid var(--line); margin-bottom:5px; overflow:hidden; }
        .header-account-summary strong { display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .header-account-summary span { display:block; color:var(--muted); font-size:.72rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .header-account-link, .header-account-signout { width:100%; display:flex; align-items:center; gap:10px; padding:10px 11px; border:0; background:transparent; color:inherit; border-radius:10px; font-size:.78rem; font-weight:750; text-align:left; }
        .header-account-link:hover, .header-account-signout:hover { background:rgba(18,97,141,.08); color:var(--blue2); }
        .header-account-signout { cursor:pointer; }
        .mobile-account-block { margin-top:2px; }
        .mobile-account-heading { display:flex; align-items:center; gap:10px; padding:10px 0; }
        .mobile-account-avatar { width:34px; height:34px; border-radius:50%; display:grid; place-items:center; background:var(--blue); color:#fff; font-size:.75rem; font-weight:900; flex:0 0 auto; }
        .mobile-account-heading div { min-width:0; }
        .mobile-account-heading strong, .mobile-account-heading span { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .mobile-account-heading span { color:var(--muted); font-size:.72rem; }
        .mobile-account-links { display:grid; gap:4px; width:100%; }
        .mobile-account-link { display:flex; align-items:center; justify-content:flex-start; gap:10px; width:100%; padding:11px 8px; font-weight:800; text-align:left; border-radius:10px; }
        .mobile-account-link svg, .mobile-nav-signout svg { flex:0 0 auto; }
        .mobile-account-link:hover { color:var(--blue2); background:rgba(18,97,141,.06); }
        .mobile-nav-signout { display:flex; align-items:center; justify-content:flex-start; gap:10px; width:100%; padding:11px 8px; border:0; background:transparent; color:inherit; border-radius:10px; font-weight:800; text-align:left; }
        .mobile-nav-signout:hover { color:var(--blue2); background:rgba(18,97,141,.06); }
        [data-theme="dark"] .header-account-trigger { background:#18242c; color:#edf2f4; border-color:#40545f; }
        [data-theme="dark"] .header-account-panel { background:#18242c; color:#edf2f4; border-color:#30424c; }

        @media (max-width:900px) {
          .mobile-nav-shell { position:relative; z-index:40; max-height:calc(100vh - 76px); overflow-y:auto; }
          .mobile-nav { position:relative; z-index:41; padding:8px 22px 28px; }
          .mobile-nav-primary { display:grid; gap:8px; }
          .mobile-nav-primary a { display:flex; align-items:center; min-height:72px; padding:14px 26px; background:var(--white); border:1px solid var(--line); border-radius:15px; font-size:1.08rem; font-weight:850; }
          .mobile-nav-divider { height:1px; background:var(--line); margin:28px 0 26px; }
          .mobile-nav-account { display:block; }
          .mobile-nav-help { display:flex; align-items:center; justify-content:center; min-height:72px; padding:14px 26px; background:var(--blue); color:#fff; border-radius:15px; font-size:1.08rem; font-weight:850; }
          .mobile-account-block { padding:12px 0 4px; }
          .mobile-account-heading { padding:8px 0 14px; }
          .mobile-account-links { padding:0; }
          .mobile-account-link, .mobile-nav-signout { min-height:54px; }
          .mobile-account-link { color:var(--ink); }
          .mobile-account-link svg, .mobile-nav-signout svg { margin-left:2px; }
        }
      `}</style>

      <header className="header">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="VERIFY BEFORE YOU TRUST" onClick={closeMenu}>
            <Image src="/logo-v3.png" alt="VERIFY BEFORE YOU TRUST" width={220} height={71} priority className="brand-logo" />
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/learn" className="nav-link">Learning</Link>
            <Link href="/search" className="nav-link">Search</Link>
            <Link href="/verify" className="nav-link">Verify This</Link>
            <Link href="/tools" className="nav-link">Tools</Link>
            <Link href="/community" className="nav-link">Community</Link>
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/consultancy" className="cta">Get Help</Link>
            {email ? (
              <div className="header-account-menu">
                <button type="button" className="header-account-trigger" aria-expanded={accountOpen} aria-haspopup="menu" onClick={() => setAccountOpen((open) => !open)} title={email}>
                  <span className="header-account-avatar" aria-hidden="true">{accountInitial}</span>
                  <span>{accountLabel}</span>
                  <ChevronDown className={`header-account-chevron${accountOpen ? " open" : ""}`} size={15} aria-hidden="true" />
                </button>
                {accountOpen && (
                  <div className="header-account-panel" role="menu">
                    <div className="header-account-summary"><strong>{displayName || "Your account"}</strong><span>{email}</span></div>
                    <Link href="/security-hub" className="header-account-link" role="menuitem" onClick={closeMenu}><LayoutDashboard size={17} /> Security Hub</Link>
                    <Link href="/security-hub/settings/account#profile" className="header-account-link" role="menuitem" onClick={closeMenu}><UserRound size={17} /> Profile</Link>
                    <Link href="/security-hub/settings/account#appearance" className="header-account-link" role="menuitem" onClick={closeMenu}><Settings size={17} /> Settings</Link>
                    <button type="button" className="header-account-signout" role="menuitem" onClick={handleSignOut} disabled={signingOut}><LogOut size={17} /> {signingOut ? "Signing out…" : "Sign out"}</button>
                  </div>
                )}
              </div>
            ) : <Link href="/login" className="auth-login">Sign in</Link>}
          </nav>

          <div className="mobile-header-actions">
            <Link href="/search" className="mobile-search-button" aria-label="Search" title="Search"><span aria-hidden="true">⌕</span></Link>
            <button type="button" className={`mobile-menu-button${menuOpen ? " is-open" : ""}`} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-nav-shell">
            <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
              <div className="mobile-nav-primary">
                <Link href="/" className="nav-link" onClick={closeMenu}>Home</Link>
                <Link href="/learn" className="nav-link" onClick={closeMenu}>Learning</Link>
                <Link href="/search" className="nav-link" onClick={closeMenu}>Search</Link>
                <Link href="/verify" className="nav-link" onClick={closeMenu}>Verify This</Link>
                <Link href="/tools" onClick={closeMenu}>Tools</Link>
                <Link href="/community" onClick={closeMenu}>Community</Link>
                <Link href="/about" onClick={closeMenu}>About</Link>
              </div>
              <div className="mobile-nav-divider" />
              <div className="mobile-nav-account">
                <Link href="/consultancy" className="mobile-nav-help" onClick={closeMenu}>Get Help</Link>
                {email ? (
                  <div className="mobile-account-block">
                    <div className="mobile-account-heading"><span className="mobile-account-avatar" aria-hidden="true">{accountInitial}</span><div><strong>{displayName || "Your account"}</strong><span>{email}</span></div></div>
                    <div className="mobile-account-links">
                      <Link href="/security-hub" className="mobile-account-link" onClick={closeMenu}><LayoutDashboard size={17} /> Security Hub</Link>
                      <Link href="/security-hub/settings/account#profile" className="mobile-account-link" onClick={closeMenu}><UserRound size={17} /> Profile</Link>
                      <Link href="/security-hub/settings/account#appearance" className="mobile-account-link" onClick={closeMenu}><Settings size={17} /> Settings</Link>
                      <button type="button" className="mobile-nav-signout" onClick={handleSignOut} disabled={signingOut}><LogOut size={17} /> {signingOut ? "Signing out…" : "Sign out"}</button>
                    </div>
                  </div>
                ) : <Link href="/login" className="mobile-nav-signin" onClick={closeMenu}>Sign in</Link>}
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

export function Footer() {
  return (
    <>
      <div className="footer-divider" />
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand"><b>VERIFY BEFORE YOU TRUST</b><p>Practical cybersecurity awareness, guidance and response.</p></div>
          <nav className="footer-links" aria-label="Footer navigation"><Link href="/knowledge">Knowledge</Link><Link href="/business">Business</Link><Link href="/safety">Safety</Link><Link href="/team">Meet Our Team</Link><Link href="/privacy">Privacy</Link><Link href="/consultancy">Contact Us</Link></nav>
          <div className="footer-closing-divider" aria-hidden="true"><span /><b>◆</b><span /></div>
          <div className="footer-bottom"><div className="footer-rule-text">STOP. <strong>VERIFY</strong> THEN TRUST.</div><span>© 2026 VERIFY BEFORE YOU TRUST. All rights reserved.</span></div>
        </div>
      </footer>
    </>
  );
}

export function Hero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <section className="page-hero"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{children && <p>{children}</p>}</section>;
}

export function Explain({ term, children }: { term: string; children: ReactNode }) {
  return <details className="explain"><summary>{term}</summary><div>{children}</div></details>;
}

export function Steps({ label = "Click to see protection steps", children }: { label?: string; children: ReactNode }) {
  return <details className="steps"><summary>{label}</summary><div className="steps-content">{children}</div></details>;
}

export function BackToSecureAccounts() { return <Link className="button secondary" href="/secure-accounts">← Back to Secure Your Accounts</Link>; }

export function Card({ title, children, href }: { title: ReactNode; children: ReactNode; href?: string }) {
  return <article className="card"><h3>{title}</h3><div>{children}</div>{href && <Link className="card-link" href={href}>Open →</Link>}</article>;
}
