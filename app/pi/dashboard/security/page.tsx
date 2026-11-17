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
              <Link href="/pi/dashboard/security/personal" className="ct-security-clinic-card" style={{display:"flex",flexDirection:"column",alignItems:"flex-start",minWidth:0,minHeight:250,padding:22,border:"1px solid rgba(116,205,200,.42)",borderRadius:18,background:"linear-gradient(145deg,#153b4b 0%,#102f40 58%,#0c2938 100%)",boxShadow:"0 14px 32px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.06)",color:"#f4fafc",textDecoration:"none"}}>
                <div className="ct-security-clinic-card-heading">
                  <span className="ct-security-clinic-card-icon" style={{display:"grid",width:48,height:48,flex:"0 0 48px",placeItems:"center",border:"1px solid rgba(116,205,200,.4)",borderRadius:13,background:"rgba(83,198,189,.16)",color:"#91eee1"}}><UserRound size={23} /></span>
                  <span className="ct-security-clinic-card-label" style={{color:"#80e0d5",fontSize:".66rem",fontWeight:900,letterSpacing:".12em"}}>INDIVIDUAL SECURITY</span>
                </div>
                <h3 style={{display:"block",margin:"20px 0 8px",color:"#f4fafc",fontSize:"1.25rem",fontWeight:850,lineHeight:1.25,opacity:1}}>Personal Security</h3>
                <p style={{display:"block",maxWidth:470,margin:"0 0 22px",color:"#c4d7df",fontSize:".88rem",fontWeight:400,lineHeight:1.8,opacity:1}}>
                  Assess how you protect your accounts, devices, identity, money, privacy and
                  everyday digital activities.
                </p>
                <span className="ct-security-clinic-card-action" style={{display:"flex",alignItems:"center",gap:6,marginTop:"auto",paddingTop:14,borderTop:"1px solid rgba(207,225,239,.16)",color:"#91eee1",fontSize:".8rem",fontWeight:850}}>
                  Start personal assessment <ChevronRight size={17} />
                </span>
              </Link>

              <Link href="/pi/dashboard/security/business" className="ct-security-clinic-card" style={{display:"flex",flexDirection:"column",alignItems:"flex-start",minWidth:0,minHeight:250,padding:22,border:"1px solid rgba(116,205,200,.42)",borderRadius:18,background:"linear-gradient(145deg,#153b4b 0%,#102f40 58%,#0c2938 100%)",boxShadow:"0 14px 32px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.06)",color:"#f4fafc",textDecoration:"none"}}>
                <div className="ct-security-clinic-card-heading">
                  <span className="ct-security-clinic-card-icon" style={{display:"grid",width:48,height:48,flex:"0 0 48px",placeItems:"center",border:"1px solid rgba(116,205,200,.4)",borderRadius:13,background:"rgba(83,198,189,.16)",color:"#91eee1"}}><Building2 size={23} /></span>
                  <span className="ct-security-clinic-card-label">ORGANISATIONAL SECURITY</span>
                </div>
                <h3 style={{display:"block",margin:"20px 0 8px",color:"#f4fafc",fontSize:"1.25rem",fontWeight:850,lineHeight:1.25,opacity:1}}>Business Security</h3>
                <p style={{display:"block",maxWidth:470,margin:"0 0 22px",color:"#c4d7df",fontSize:".88rem",fontWeight:400,lineHeight:1.8,opacity:1}}>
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
        .ct-security-clinic-content{padding-bottom:4rem!important}
        .ct-security-clinic-hero{padding:clamp(28px,5vw,52px)!important;border:1px solid rgba(83,198,189,.2)!important;border-radius:16px!important;background:radial-gradient(circle at 86% 12%,rgba(83,198,189,.14),transparent 21rem),linear-gradient(145deg,#102a3a,#0b202e)!important;box-shadow:0 14px 36px rgba(0,0,0,.14)!important}
        .ct-security-clinic-hero h1{margin:12px 0!important;color:#f2f7fa!important;font-size:clamp(2.15rem,5vw,3.5rem)!important;font-weight:850!important;letter-spacing:-.04em!important;line-height:1.1!important}
        .ct-security-clinic-hero>p{max-width:760px!important;margin:0!important;color:#b8cbd6!important;font-size:.94rem!important;line-height:1.85!important}
        .ct-security-clinic-hero-actions{display:flex!important;flex-wrap:wrap!important;gap:10px!important;margin-top:22px!important}
        .ct-security-clinic-choices{max-width:1040px!important;margin:34px auto 0!important}
        .ct-security-clinic-section-heading{margin-bottom:18px!important}
        .ct-security-clinic-section-heading h2{margin:8px 0!important;color:#f2f7fa!important;font-size:clamp(1.45rem,3vw,2rem)!important;font-weight:850!important;letter-spacing:-.03em!important;line-height:1.2!important}
        .ct-security-clinic-section-heading p{max-width:700px!important;margin:0!important;color:#a9bfcc!important;font-size:.88rem!important;line-height:1.8!important}
        .ct-security-clinic-card-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card,.ct-security-clinic-card-grid>a.ct-security-clinic-card:link,.ct-security-clinic-card-grid>a.ct-security-clinic-card:visited{display:flex!important;min-width:0!important;min-height:250px!important;flex-direction:column!important;align-items:flex-start!important;padding:22px!important;border:1px solid rgba(120,166,190,.25)!important;border-radius:16px!important;background:linear-gradient(145deg,#102a3a 0%,#0b202e 100%)!important;color:#f2f7fa!important;box-shadow:0 12px 30px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.035)!important;text-decoration:none!important;transition:border-color .18s ease,background .18s ease,transform .18s ease,box-shadow .18s ease!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card:hover,.ct-security-clinic-card-grid>a.ct-security-clinic-card:focus-visible{border-color:rgba(83,198,189,.6)!important;background:linear-gradient(145deg,#123344 0%,#0c2635 100%)!important;color:#f2f7fa!important;transform:translateY(-2px)!important;box-shadow:0 16px 34px rgba(0,0,0,.28)!important;outline:none!important}
        .ct-security-clinic-card-heading{display:flex!important;align-items:center!important;gap:13px!important}
        .ct-security-clinic-card-icon{display:grid!important;width:48px!important;height:48px!important;flex:0 0 48px!important;place-items:center!important;border:1px solid rgba(83,198,189,.3)!important;border-radius:13px!important;background:rgba(83,198,189,.12)!important;color:#83dfd3!important}
        .ct-security-clinic-card-label{color:#69d2c7!important;font-size:.64rem!important;font-weight:900!important;letter-spacing:.12em!important;line-height:1.5!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card h3{display:block!important;margin:20px 0 8px!important;color:#f2f7fa!important;font-size:1.25rem!important;font-weight:850!important;letter-spacing:-.02em!important;line-height:1.25!important;opacity:1!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card p{display:block!important;max-width:470px!important;margin:0 0 22px!important;color:#b8cbd6!important;font-size:.84rem!important;font-weight:400!important;line-height:1.8!important;opacity:1!important}
        .ct-security-clinic-card-action{display:flex!important;align-items:center!important;gap:6px!important;margin-top:auto!important;padding-top:14px!important;border-top:1px solid rgba(207,225,239,.13)!important;color:#8fd7ce!important;font-size:.78rem!important;font-weight:850!important}
        .ct-security-clinic-card-action svg{color:#8fd7ce!important}
        @media(max-width:680px){.ct-security-clinic-hero{padding:24px 20px!important}.ct-security-clinic-hero>p{font-size:.88rem!important}.ct-security-clinic-choices{margin-top:28px!important}.ct-security-clinic-card-grid{grid-template-columns:1fr!important;gap:13px!important}.ct-security-clinic-card-grid>a.ct-security-clinic-card{min-height:215px!important;padding:19px!important}.ct-security-clinic-card-grid>a.ct-security-clinic-card h3{margin-top:17px!important}}
      `}</style>
    </main>
  );
}
