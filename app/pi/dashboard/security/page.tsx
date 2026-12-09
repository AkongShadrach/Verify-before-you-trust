"use client";

import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";
import { useEffect, useState } from "react";
import { Building2, ChevronRight, UserRound } from "lucide-react";

export default function PiSecurityCentrePage() {
  const [isPublicHost, setIsPublicHost] = useState(false);

  useEffect(() => {
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
    const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
      hostname === "verify-before-you-trust-pi.vercel.app" ||
      Boolean(configuredPiHost && hostname === configuredPiHost);
    setIsPublicHost(!isPiHost && (
      hostname.endsWith(".vercel.app") ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost)
    ));
  }, []);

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
          {!isPublicHost && <span className="ct-network-pill"><i /> PI NETWORK · TESTNET</span>}
        </header>

        <div className="ct-dashboard-content ct-security-clinic-content">
          <div className="ct-security-clinic-shell">
          <section className="ct-security-clinic-hero">
            <span className="ct-eyebrow">CYBAKONG · SECURITY HEALTH &amp; IMPROVEMENT</span>
            <h1>My Security Clinic</h1>
            <p>
              Understand how well you protect your digital life. Assess your security habits,
              identify weaknesses and get practical steps to improve. Personal and organisational
              security are assessed separately.
            </p>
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

          <div className="ct-security-clinic-footer-divider" aria-hidden="true" />
          <CybaKongFooterContent />
          </div>
        </div>
      </section>

      <style jsx>{`
        .ct-security-clinic-content{padding-bottom:3rem!important}
        .ct-security-clinic-shell{position:relative;isolation:isolate;max-width:1160px;margin:0 auto;padding:clamp(22px,4.5vw,52px);border:1px solid rgba(83,198,189,.27);border-radius:24px;background:radial-gradient(ellipse at 88% 0%,rgba(66,174,180,.16),transparent 34rem),linear-gradient(155deg,#102f40 0%,#0b2534 52%,#091e2b 100%);box-shadow:0 22px 55px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.055)}
        .ct-security-clinic-hero{padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}
        .ct-security-clinic-hero h1{margin:12px 0!important;color:#f2f7fa!important;font-size:clamp(2.15rem,5vw,3.5rem)!important;font-weight:850!important;letter-spacing:-.04em!important;line-height:1.1!important}
        .ct-security-clinic-hero>p{max-width:760px!important;margin:0!important;color:#c1d2dc!important;font-size:.94rem!important;line-height:1.85!important}
        .ct-security-clinic-choices{max-width:none!important;margin:clamp(28px,4vw,42px) 0 0!important}
        .ct-security-clinic-section-heading{margin-bottom:20px!important}
        .ct-security-clinic-section-heading h2{margin:8px 0!important;color:#f2f7fa!important;font-size:clamp(1.45rem,3vw,2rem)!important;font-weight:850!important;letter-spacing:-.03em!important;line-height:1.2!important}
        .ct-security-clinic-section-heading p{max-width:700px!important;margin:0!important;color:#b8cbd6!important;font-size:.88rem!important;line-height:1.8!important}
        .ct-security-clinic-card-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:18px!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card{display:flex!important;min-width:0!important;min-height:245px!important;flex-direction:column!important;align-items:flex-start!important;padding:clamp(19px,2.4vw,26px)!important;border:1px solid rgba(116,205,200,.4)!important;border-radius:18px!important;background:linear-gradient(145deg,#174252 0%,#123546 58%,#102e3e 100%)!important;color:#f4fafc!important;box-shadow:0 14px 32px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.06)!important;text-decoration:none!important;transition:border-color .18s ease,transform .18s ease,box-shadow .18s ease!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card:hover,.ct-security-clinic-card-grid>a.ct-security-clinic-card:focus-visible{border-color:rgba(131,223,211,.8)!important;transform:translateY(-2px)!important;box-shadow:0 18px 38px rgba(0,0,0,.3)!important;outline:none!important}
        .ct-security-clinic-card-heading{display:flex!important;align-items:center!important;gap:13px!important}
        .ct-security-clinic-card-icon{display:grid!important;width:48px!important;height:48px!important;flex:0 0 48px!important;place-items:center!important;border:1px solid rgba(116,205,200,.4)!important;border-radius:13px!important;background:rgba(83,198,189,.16)!important;color:#91eee1!important}
        .ct-security-clinic-card-label{color:#80e0d5!important;font-size:.66rem!important;font-weight:900!important;letter-spacing:.12em!important;line-height:1.5!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card h3{display:block!important;margin:20px 0 8px!important;color:#f4fafc!important;font-size:1.25rem!important;font-weight:850!important;letter-spacing:-.02em!important;line-height:1.25!important;opacity:1!important}
        .ct-security-clinic-card-grid>a.ct-security-clinic-card p{display:block!important;max-width:470px!important;margin:0 0 22px!important;color:#c4d7df!important;font-size:.88rem!important;font-weight:400!important;line-height:1.8!important;opacity:1!important}
        .ct-security-clinic-card-action{display:flex!important;align-items:center!important;gap:6px!important;margin-top:auto!important;padding-top:14px!important;border-top:1px solid rgba(207,225,239,.16)!important;color:#91eee1!important;font-size:.8rem!important;font-weight:850!important}
        .ct-security-clinic-card-action svg{color:#91eee1!important}
        .ct-security-clinic-footer-divider{width:100%;height:1px;margin:72px 0 0;background:rgba(207,225,239,.2);box-shadow:0 1px 0 rgba(255,255,255,.025)}
        .ct-security-clinic-shell .cybakong-brand-footer-content{margin:14px 0 0;padding:0 0 2px}
        @media(max-width:680px){.ct-security-clinic-shell{padding:24px 18px!important;border-radius:20px!important}.ct-security-clinic-footer-divider{margin-top:64px!important}.ct-security-clinic-shell .cybakong-brand-footer-content{margin-top:14px!important}.ct-security-clinic-hero>p{font-size:.88rem!important}.ct-security-clinic-choices{margin-top:28px!important}.ct-security-clinic-card-grid{grid-template-columns:1fr!important;gap:14px!important}.ct-security-clinic-card-grid>a.ct-security-clinic-card{min-height:210px!important;padding:19px!important}.ct-security-clinic-card-grid>a.ct-security-clinic-card h3{margin-top:17px!important}}
      `}</style>
    </main>
  );
}
