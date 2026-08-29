"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/browser-client";

export function Header() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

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

  async function handleSignOut() {
    setSigningOut(true);

    try {
      const supabase = createClient();

      await supabase.auth.signOut();

      setEmail(null);

      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="VERIFY BEFORE YOU TRUST">
  <Image
    src="/logo-v3.png"
    alt="VERIFY BEFORE YOU TRUST"
    width={220}
    height={71}
    priority
    className="brand-logo"
  />
</Link>

        <nav className="main-nav">
          <Link href="/learn" className="nav-link">
            Learn
          </Link>

          <Link href="/verify" className="nav-link">
            Verify This
          </Link>

          <Link href="/simulations" className="nav-link">
            Simulations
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
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <b>VERIFY BEFORE YOU TRUST</b>
          <p>Practical cybersecurity awareness, guidance and response.</p>
        </div>

        <div className="footer-links">
          <Link href="/knowledge">Knowledge</Link>
          <Link href="/book">The Book</Link>
          <Link href="/team">Meet Our Team</Link>
          <Link href="/business">Business</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/safety">Safety</Link>
        </div>
      </div>

      <div className="footer-bottom">
        STOP. VERIFY. THEN TRUST.
        <span>© 2026 VERIFY BEFORE YOU TRUST</span>
      </div>
    </footer>
  );
}

export function Hero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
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
  children: React.ReactNode;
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
  children: React.ReactNode;
}) {
  return (
    <details className="steps">
      <summary>{label}</summary>

      <div className="steps-content">
        {children}
      </div>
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
  title: React.ReactNode;
  children: React.ReactNode;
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