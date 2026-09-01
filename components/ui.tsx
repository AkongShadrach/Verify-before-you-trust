"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/browser-client";

export function Header() {
  const router = useRouter();

  const [email, setEmail] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setEmail(user?.email ?? null);
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleSignOut() {
    setSigningOut(true);

    try {
      const supabase = createClient();

      await supabase.auth.signOut();

      setEmail(null);
      setMenuOpen(false);

      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <header className="header">
      <div className="header-inner">
        {/* BRAND */}
        <Link
          href="/"
          className="brand"
          aria-label="VERIFY BEFORE YOU TRUST"
          onClick={closeMenu}
        >
          <Image
            src="/logo-v3.png"
            alt="VERIFY BEFORE YOU TRUST"
            width={220}
            height={71}
            priority
            className="brand-logo"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="main-nav" aria-label="Main navigation">
          <nav className="main-nav" aria-label="Main navigation">
  <Link href="/" className="nav-link">
    Home
  </Link>

  <Link href="/learn" className="nav-link">
    Learning
  </Link>

<Link href="/search" className="nav-link">
  Search
</Link>

<Link href="/verify" className="nav-link">
  Verify This
</Link>

          <Link href="/tools" className="nav-link">
            Tools
          </Link>

          <Link href="/community" className="nav-link">
            Community
          </Link>

          <Link href="/about" className="nav-link">
            About
          </Link>

          <Link href="/consultancy" className="cta">
            Get Help
          </Link>

          {email ? (
            <>
              <Link href="/security-hub" className="auth-hub">
                Security Hub
              </Link>

              <button
                type="button"
                className="auth-signout"
                onClick={handleSignOut}
                disabled={signingOut}
                title={email}
              >
                {signingOut ? "Signing out…" : "Sign out"}
              </button>
            </>
          ) : (
            <Link href="/login" className="auth-login">
              Sign in
            </Link>
          )}
        </nav>
        </nav>

      {/* MOBILE ACTIONS */}
<div className="mobile-header-actions">
  <Link
    href="/search"
    className="mobile-search-button"
    aria-label="Search"
    title="Search"
  >
    <span aria-hidden="true">⌕</span>
  </Link>

  <button
    type="button"
    className={`mobile-menu-button${menuOpen ? " is-open" : ""}`}
    aria-expanded={menuOpen}
    aria-controls="mobile-navigation"
    aria-label={
      menuOpen ? "Close navigation menu" : "Open navigation menu"
    }
    onClick={() => setMenuOpen((open) => !open)}
  >
    <span />
    <span />
    <span />
  </button>
</div>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="mobile-nav-shell">
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            
              <div className="mobile-nav-primary">
  <Link href="/" className="nav-link" onClick={closeMenu}>
    Home
  </Link>

  <Link href="/learn" className="nav-link" onClick={closeMenu}>
    Learning
  </Link>

<Link href="/search" className="nav-link">
  Search
</Link>

<Link href="/verify" className="nav-link">
  Verify This
</Link>

              <Link href="/tools" onClick={closeMenu}>
                Tools
              </Link>

              <Link href="/community" onClick={closeMenu}>
                Community
              </Link>

              <Link href="/about" onClick={closeMenu}>
                About
              </Link>
            </div>

            <div className="mobile-nav-divider" />

            <div className="mobile-nav-account">
              <Link
                href="/consultancy"
                className="mobile-nav-help"
                onClick={closeMenu}
              >
                Get Help
              </Link>

              {email ? (
                <>
                  <Link
                    href="/security-hub"
                    className="mobile-nav-hub"
                    onClick={closeMenu}
                  >
                    Security Hub
                  </Link>

                  <button
                    type="button"
                    className="mobile-nav-signout"
                    onClick={handleSignOut}
                    disabled={signingOut}
                  >
                    {signingOut ? "Signing out…" : "Sign out"}
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  className="mobile-nav-signin"
                  onClick={closeMenu}
                >
                  Sign in
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <>
      <div className="footer-divider" />

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <b>VERIFY BEFORE YOU TRUST</b>

            <p>
              Practical cybersecurity awareness, guidance and response.
            </p>
          </div>

          <nav
            className="footer-links"
            aria-label="Footer navigation"
          >
            <Link href="/knowledge">Knowledge</Link>
            <Link href="/business">Business</Link>
            <Link href="/safety">Safety</Link>
            <Link href="/team">Meet Our Team</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/consultancy">Contact Us</Link>
          </nav>

          {/* FOOTER CLOSING DIVIDER */}
          <div className="footer-closing-divider" aria-hidden="true">
            <span />
            <b>◆</b>
            <span />
          </div>

          <div className="footer-bottom">
            <div className="footer-rule-text">
              STOP. <strong>VERIFY</strong> THEN TRUST.
            </div>

            <span>
              © 2026 VERIFY BEFORE YOU TRUST. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

export function Hero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="eyebrow">{eyebrow}</div>

      <h1>{title}</h1>

      {children && <p>{children}</p>}
    </section>
  );
}

export function Explain({
  term,
  children,
}: {
  term: string;
  children: ReactNode;
}) {
  return (
    <details className="explain">
      <summary>{term}</summary>
      <div>{children}</div>
    </details>
  );
}

export function Steps({
  label = "Click to see protection steps",
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <details className="steps">
      <summary>{label}</summary>

      <div className="steps-content">{children}</div>
    </details>
  );
}

export function BackToSecureAccounts() {
  return (
    <Link className="button secondary" href="/secure-accounts">
      ← Back to Secure Your Accounts
    </Link>
  );
}

export function Card({
  title,
  children,
  href,
}: {
  title: ReactNode;
  children: ReactNode;
  href?: string;
}) {
  return (
    <article className="card">
      <h3>{title}</h3>

      <div>{children}</div>

      {href && (
        <Link className="card-link" href={href}>
          Open →
        </Link>
      )}
    </article>
  );
}