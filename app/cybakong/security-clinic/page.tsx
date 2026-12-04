"use client";

import Link from "next/link";
import { ArrowRight, Building2, UserRound, ShieldCheck } from "lucide-react";

export default function SecurityClinicPage() {
  return (
    <main className="cybakong-academy-page ct-public-workspace ct-public-clinic">
      <Link href="/cybakong/dashboard" className="cybakong-academy-back">← Back to dashboard</Link>
      <header className="cybakong-academy-heading">
        <div className="eyebrow">CYBAKONG · SECURITY HEALTH &amp; IMPROVEMENT</div>
        <h1>My Security Clinic</h1>
        <p>Understand how well you protect your digital life. Assess your security habits, identify weaknesses and get practical steps to improve. Personal and organisational security are assessed separately.</p>
      </header>
      <section className="clinic-choice-shell">
        <div className="eyebrow">CHOOSE YOUR SECURITY CLINIC</div>
        <h2>What would you like to assess?</h2>
        <p>Select the assessment that matches what you want to protect. Each clinic provides a structured security assessment and practical recommendations.</p>
        <div className="clinic-choice-grid">
          <Link href="/cybakong/security-clinic/personal" className="clinic-choice-card">
            <span className="clinic-choice-icon"><UserRound size={24}/></span><span className="clinic-choice-label">INDIVIDUAL SECURITY</span>
            <h3>Personal Security</h3><p>Assess how you protect your accounts, devices, identity, money, privacy and everyday digital activities.</p>
            <strong>Start personal assessment <ArrowRight size={16}/></strong>
          </Link>
          <Link href="/cybakong/security-clinic/business" className="clinic-choice-card">
            <span className="clinic-choice-icon"><Building2 size={24}/></span><span className="clinic-choice-label">ORGANISATIONAL SECURITY</span>
            <h3>Business Security</h3><p>Assess how your organisation protects its people, systems, information, finances and business operations.</p>
            <strong>Open business assessment <ArrowRight size={16}/></strong>
          </Link>
        </div>
        <div className="clinic-choice-note"><ShieldCheck size={18}/><span>Personal and business assessments are kept separate, with individual results and recommendations.</span></div>
      </section>
      <style jsx>{`
        .clinic-choice-shell{max-width:1160px;margin:25px auto;padding:clamp(22px,4.5vw,48px);border:1px solid rgba(83,198,189,.27);border-radius:24px;background:radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%);box-shadow:0 22px 55px rgba(0,0,0,.2)}.clinic-choice-shell>h2{margin:9px 0;color:#f2f7fa;font-size:clamp(1.45rem,3vw,2rem);font-weight:850}.clinic-choice-shell>p{max-width:700px;color:#b8cbd6;font-size:.9rem;line-height:1.8}.clinic-choice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:24px}.clinic-choice-card{display:flex;min-width:0;min-height:245px;flex-direction:column;align-items:flex-start;padding:clamp(19px,2.4vw,26px);border:1px solid rgba(116,205,200,.4);border-radius:18px;background:linear-gradient(145deg,#174252 0%,#123546 58%,#102e3e 100%);color:#f4fafc;text-decoration:none;box-shadow:0 14px 32px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.06);transition:transform .18s,border-color .18s}.clinic-choice-card:hover{transform:translateY(-2px);border-color:#83dfd3}.clinic-choice-icon{display:grid;width:48px;height:48px;place-items:center;border:1px solid rgba(116,205,200,.4);border-radius:13px;background:rgba(83,198,189,.16);color:#91eee1}.clinic-choice-label{margin-top:16px;color:#80e0d5;font-size:.66rem;font-weight:900;letter-spacing:.12em}.clinic-choice-card h3{margin:9px 0 7px;color:#f4fafc;font-size:1.25rem;font-weight:850}.clinic-choice-card p{margin:0 0 22px;color:#c4d7df;font-size:.88rem;line-height:1.8}.clinic-choice-card strong{display:flex;align-items:center;gap:6px;margin-top:auto;padding-top:14px;border-top:1px solid rgba(207,225,239,.16);color:#91eee1;font-size:.8rem}.clinic-choice-note{display:flex;align-items:center;gap:10px;margin-top:27px;padding-top:20px;border-top:1px solid rgba(207,225,239,.13);color:#a9c5cd;font-size:.8rem}.clinic-choice-note svg{flex:0 0 auto;color:#83dfd3}@media(max-width:680px){.clinic-choice-shell{padding:24px 18px;border-radius:20px}.clinic-choice-grid{grid-template-columns:1fr;gap:14px}.clinic-choice-card{min-height:210px;padding:19px}}
      `}</style>
    </main>
  );
}
