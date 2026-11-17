"use client";

import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ArrowUpRight, Building2, ChevronRight, GraduationCap, UserRound, Zap } from "lucide-react";

export default function PiSecurityCentrePage() {
  return (
    <main className="ct-dashboard-app">
      <CyberTrustNavigation />
      <section className="ct-main-area">
        <header className="ct-dashboard-topbar">
          <div>
            <span className="ct-breadcrumb-muted">Workspace</span>
            <span className="ct-breadcrumb-divider">/</span>
            <strong>My Security Clinic</strong>
          </div>
          <span className="ct-network-pill"><i /> PI NETWORK · TESTNET</span>
        </header>

        <div className="ct-dashboard-content ct-security-clinic-content">
          <section className="ct-security-clinic-hero">
            <span className="ct-eyebrow">CYBERTRUST · SECURITY HEALTH &amp; IMPROVEMENT</span>
            <h1>My Security Clinic</h1>
            <p>
              Understand how well you protect your digital life. Assess your security habits,
              identify weaknesses and get practical steps to improve. Personal and organisational
              security are assessed separately.
            </p>
            <div className="ct-security-clinic-hero-actions">
              <Link href="/pi/dashboard/academy" className="ct-home-primary-action">
                <GraduationCap size={18} /> Learn security skills <ArrowUpRight size={17} />
              </Link>
              <Link href="/pi/dashboard/challenges" className="ct-home-secondary-action">
                <Zap size={17} /> Practise with challenges
              </Link>
            </div>
          </section>

          <section className="ct-security-clinic-choices">
            <div className="ct-security-clinic-section-heading">
              <span className="ct-eyebrow">CHOOSE YOUR SECURITY CLINIC</span>
              <h2>What would you like to assess?</h2>
              <p>
                Select the assessment that matches what you want to protect. Each clinic provides
                a structured security assessment and practical recommendations.
              </p>
            </div>

            <div className="ct-security-clinic-card-grid">
              <Link href="/pi/dashboard/security/personal" className="ct-security-clinic-card">
                <div className="ct-security-clinic-card-heading">
                  <span className="ct-security-clinic-card-icon"><UserRound size={23} /></span>
                  <span className="ct-security-clinic-card-label">INDIVIDUAL SECURITY</span>
                </div>
                <h3>Personal Security</h3>
                <p>
                  Assess how you protect your accounts, devices, identity, money, privacy and
                  everyday digital activities.
                </p>
                <span className="ct-security-clinic-card-action">
                  Start personal assessment <ChevronRight size={17} />
                </span>
              </Link>

              <Link href="/pi/dashboard/security/business" className="ct-security-clinic-card">
                <div className="ct-security-clinic-card-heading">
                  <span className="ct-security-clinic-card-icon"><Building2 size={23} /></span>
                  <span className="ct-security-clinic-card-label">ORGANISATIONAL SECURITY</span>
                </div>
                <h3>Business Security</h3>
                <p>
                  Assess how your organisation protects its people, systems, information, finances
                  and business operations.
                </p>
                <span className="ct-security-clinic-card-action">
                  Open business assessment <ChevronRight size={17} />
                </span>
              </Link>
            </div>
          </section>

          <footer className="ct-dashboard-footer">
            <span>CyberTrust</span>
            <span>Built by Verify Before You Trust Ltd.</span>
            <span>Stop. Verify. Stay Safe.</span>
          </footer>
        </div>
      </section>

      <style jsx>{`
        .ct-security-clinic-content{padding-bottom:4rem}
        .ct-security-clinic-hero{padding:clamp(28px,5vw,52px);border:1px solid rgba(83,198,189,.2);border-radius:16px;background:radial-gradient(circle at 86% 12%,rgba(83,198,189,.14),transparent 21rem),linear-gradient(145deg,#102a3a,#0b202e);box-shadow:0 14px 36px rgba(0,0,0,.14)}
        .ct-security-clinic-hero h1{margin:12px 0;color:#f2f7fa;font-size:clamp(2.15rem,5vw,3.5rem);font-weight:850;letter-spacing:-.04em;line-height:1.1}
        .ct-security-clinic-hero>p{max-width:760px;margin:0;color:#b8cbd6;font-size:.94rem;line-height:1.85}
        .ct-security-clinic-hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
        .ct-security-clinic-choices{max-width:1040px;margin:34px auto 0}
        .ct-security-clinic-section-heading{margin-bottom:18px}
        .ct-security-clinic-section-heading h2{margin:8px 0;color:#f2f7fa;font-size:clamp(1.45rem,3vw,2rem);font-weight:850;letter-spacing:-.03em;line-height:1.2}
        .ct-security-clinic-section-heading p{max-width:700px;margin:0;color:#a9bfcc;font-size:.88rem;line-height:1.8}
        .ct-security-clinic-card-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
        .ct-security-clinic-card{display:flex;min-width:0;min-height:250px;flex-direction:column;align-items:flex-start;padding:22px;border:1px solid rgba(120,166,190,.2);border-radius:16px;background:linear-gradient(145deg,#102a3a,#0b202e);box-shadow:0 12px 30px rgba(0,0,0,.16);text-decoration:none;transition:border-color .18s ease,background .18s ease,transform .18s ease,box-shadow .18s ease}
        .ct-security-clinic-card:hover,.ct-security-clinic-card:focus-visible{border-color:rgba(83,198,189,.55);background:linear-gradient(145deg,#123344,#0c2635);transform:translateY(-2px);box-shadow:0 16px 34px rgba(0,0,0,.22);outline:none}
        .ct-security-clinic-card-heading{display:flex;align-items:center;gap:13px}
        .ct-security-clinic-card-icon{display:grid;width:48px;height:48px;flex:0 0 48px;place-items:center;border:1px solid rgba(83,198,189,.25);border-radius:13px;background:rgba(83,198,189,.1);color:#83dfd3}
        .ct-security-clinic-card-label{color:#69d2c7;font-size:.64rem;font-weight:900;letter-spacing:.12em;line-height:1.5}
        .ct-security-clinic-card h3{margin:20px 0 8px;color:#f2f7fa;font-size:1.25rem;font-weight:850;letter-spacing:-.02em;line-height:1.25}
        .ct-security-clinic-card p{max-width:470px;margin:0 0 22px;color:#b8cbd6;font-size:.84rem;line-height:1.8}
        .ct-security-clinic-card-action{display:flex;align-items:center;gap:6px;margin-top:auto;padding-top:14px;border-top:1px solid rgba(207,225,239,.1);color:#8fd7ce;font-size:.78rem;font-weight:850}
        @media(max-width:680px){.ct-security-clinic-hero{padding:24px 20px}.ct-security-clinic-hero>p{font-size:.88rem}.ct-security-clinic-choices{margin-top:28px}.ct-security-clinic-card-grid{grid-template-columns:1fr;gap:13px}.ct-security-clinic-card{min-height:215px;padding:19px}.ct-security-clinic-card h3{margin-top:17px}}
      `}</style>
    </main>
  );
}
