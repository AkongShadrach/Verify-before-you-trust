"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import type { SecureAccountCategory } from "@/lib/cybakong/secure-accounts/types";
import { ArrowLeft, ShieldCheck } from "lucide-react";

const SecureAccountsExplorer = dynamic(() => import("@/components/cybakong/SecureAccountsExplorer"), {
  loading: () => <div className="ct-ai-secure-loading" role="status">Opening Secure Accounts…</div>,
});

export default function CybaKongSecureAccountsPage() {
  const [categories, setCategories] = useState<SecureAccountCategory[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("@/lib/cybakong/secure-accounts")
      .then((module) => {
        if (!cancelled) setCategories(module.secureAccountCategories);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <main className="ct-dashboard-app ct-ai-coach-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div className="ct-ai-breadcrumb">
            <Link href="/cybakong/dashboard">Command Centre</Link><span>/</span>
            <Link href="/cybakong/ai-coach">AI Coach</Link><span>/</span>
            <strong>Secure Accounts</strong>
          </div>
        </header>
        <div className="ct-ai-content">
          <div className="ct-ai-shell">
            <div className="ct-ai-heading">
              <div>
                <span className="ct-ai-eyebrow"><ShieldCheck size={14}/> PERSONAL CYBERSECURITY COACH</span>
                <h1>Secure my accounts</h1>
                <p>Choose a service and follow practical, expandable protection steps.</p>
              </div>
              <Link href="/cybakong/ai-coach" className="ct-ai-resource-link">
                <span><strong>Back to AI Coach</strong><small>Return to your cybersecurity companion</small></span>
                <ArrowLeft size={16}/>
              </Link>
            </div>
            {loadError ? (
              <div className="ct-ai-secure-loading" role="alert">
                Secure Accounts could not load.
                <button type="button" onClick={() => { setLoadError(false); setCategories(null); }}>
                  Try again
                </button>
              </div>
            ) : categories ? (
              <SecureAccountsExplorer categories={categories} />
            ) : (
              <div className="ct-ai-secure-loading" role="status">Loading account protection guides…</div>
            )}
            <p className="ct-ai-footer-note">CybaKong provides educational guidance. It does not inspect or change your accounts.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
