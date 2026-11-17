"use client";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {ArrowUpRight,Building2,ChevronRight,UserRound,GraduationCap,Zap} from "lucide-react";

export default function PiSecurityCentrePage(){
 return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area">
  <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>My Security Clinic</strong></div><span className="ct-network-pill"><i/> PI NETWORK · TESTNET</span></header>
  <div className="ct-dashboard-content" style={{paddingBottom:"4rem"}}>
   <section style={{padding:"clamp(2rem,5vw,4rem)",borderRadius:"1.5rem",background:"radial-gradient(circle at 85% 15%,rgba(83,198,189,.2),transparent 22rem),linear-gradient(135deg,#09283a,#0c4352)",border:"1px solid rgba(83,198,189,.22)"}}>
    <span className="ct-eyebrow">CYBERTRUST · SECURITY HEALTH & IMPROVEMENT</span>
    <h1 style={{color:"#fff",fontSize:"clamp(2.3rem,5vw,4rem)",lineHeight:1.05,maxWidth:"15ch",margin:"1rem 0"}}>My Security Clinic</h1>
    <p style={{color:"#c0d7df",maxWidth:"48rem",fontSize:"1.05rem",lineHeight:1.8}}>Understand how well you protect your digital life. Assess your security habits, identify weaknesses and get practical steps to improve. Personal and organisational security are assessed separately.</p>
    <div style={{display:"flex",flexWrap:"wrap",gap:".8rem",marginTop:"1.5rem"}}>
     <Link href="/pi/dashboard/academy" className="ct-home-primary-action"><GraduationCap size={18}/> Learn security skills <ArrowUpRight size={17}/></Link>
     <Link href="/pi/dashboard/challenges" className="ct-home-secondary-action"><Zap size={17}/> Practise with challenges</Link>
    </div>
   </section>
   <section className="ct-clinic-choice-section">
    <div className="ct-clinic-choice-heading">
     <span className="ct-eyebrow">CHOOSE YOUR SECURITY CLINIC</span>
     <h2>What would you like to protect?</h2>
     <p>Select the assessment that matches your needs. Each clinic provides a structured security assessment and practical recommendations.</p>
    </div>
    <div className="ct-clinic-entry-grid">
     <Link href="/pi/dashboard/security/personal" className="ct-clinic-entry-card">
      <span className="ct-clinic-entry-icon"><UserRound size={27} strokeWidth={2.2}/></span>
      <span className="ct-clinic-entry-divider"/>
      <span className="ct-clinic-entry-content">
       <span className="ct-clinic-entry-eyebrow">INDIVIDUAL SECURITY</span>
       <strong>Personal Security</strong>
       <small>Assess how you protect your accounts, devices, identity, money, privacy and everyday digital activities.</small>
       <b>Start personal assessment <ChevronRight size={18}/></b>
      </span>
      <ChevronRight className="ct-clinic-entry-arrow" size={23}/>
     </Link>
     <Link href="/pi/dashboard/security/business" className="ct-clinic-entry-card">
      <span className="ct-clinic-entry-icon"><Building2 size={27} strokeWidth={2.2}/></span>
      <span className="ct-clinic-entry-divider"/>
      <span className="ct-clinic-entry-content">
       <span className="ct-clinic-entry-eyebrow">ORGANISATIONAL SECURITY</span>
       <strong>Business Security</strong>
       <small>Assess how your organisation protects its people, systems, information, finances and business operations.</small>
       <b>Open business assessment <ChevronRight size={18}/></b>
      </span>
      <ChevronRight className="ct-clinic-entry-arrow" size={23}/>
     </Link>
    </div>nt";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {ArrowUpRight,Building2,ChevronRight,UserRound,GraduationCap,Zap} from "lucide-react";

export default function PiSecurityCentrePage(){
 return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area">
  <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">Workspace</span><span className="ct-breadcrumb-divider">/</span><strong>My Security Clinic</strong></div><span className="ct-network-pill"><i/> PI NETWORK · TESTNET</span></header>
  <div className="ct-dashboard-content" style={{paddingBottom:"4rem"}}>
   <section style={{padding:"clamp(2rem,5vw,4rem)",borderRadius:"1.5rem",background:"radial-gradient(circle at 85% 15%,rgba(83,198,189,.2),transparent 22rem),linear-gradient(135deg,#09283a,#0c4352)",border:"1px solid rgba(83,198,189,.22)"}}>
    <span className="ct-eyebrow">CYBERTRUST · SECURITY HEALTH & IMPROVEMENT</span>
    <h1 style={{color:"#fff",fontSize:"clamp(2.3rem,5vw,4rem)",lineHeight:1.05,maxWidth:"15ch",margin:"1rem 0"}}>My Security Clinic</h1>
    <p style={{color:"#c0d7df",maxWidth:"48rem",fontSize:"1.05rem",lineHeight:1.8}}>Understand how well you protect your digital life. Assess your security habits, identify weaknesses and get practical steps to improve. Personal and organisational security are assessed separately.</p>
    <div style={{display:"flex",flexWrap:"wrap",gap:".8rem",marginTop:"1.5rem"}}>
     <Link href="/pi/dashboard/academy" className="ct-home-primary-action"><GraduationCap size={18}/> Learn security skills <ArrowUpRight size={17}/></Link>
     <Link href="/pi/dashboard/challenges" className="ct-home-secondary-action"><Zap size={17}/> Practise with challenges</Link>
    </div>
   </section>
   <section className="ct-clinic-choice-section">
    <div className="ct-clinic-choice-heading">
     <span className="ct-eyebrow">CHOOSE YOUR SECURITY CLINIC</span>
     <h2>What would you like to protect?</h2>
     <p>Select the assessment that matches your needs. Each clinic provides a structured security assessment and practical recommendations.</p>
    </div>
    <div className="ct-clinic-entry-grid">
     <Link href="/pi/dashboard/security/personal" className="ct-clinic-entry-card ct-clinic-personal-card">
      <div className="ct-clinic-card-top"><span className="ct-clinic-entry-icon"><UserRound size={25}/></span><span className="ct-clinic-entry-eyebrow">INDIVIDUAL SECURITY</span></div>
      <h3>Personal Security</h3>
      <p>Evaluate how you protect your accounts, devices, identity, money, privacy and everyday digital activities.</p>
      <span className="ct-clinic-entry-action">Start personal assessment <ChevronRight size={18}/></span>
     </Link>
     <Link href="/pi/dashboard/security/business" className="ct-clinic-entry-card ct-clinic-business-card">
      <div className="ct-clinic-card-top"><span className="ct-clinic-entry-icon"><Building2 size={25}/></span><span className="ct-clinic-entry-eyebrow">ORGANISATIONAL SECURITY</span></div>
      <h3>Business Security</h3>
      <p>Evaluate how your organisation protects its people, systems, information, finances and business operations.</p>
      <span className="ct-clinic-entry-action">Open business assessment <ChevronRight size={18}/></span>
     </Link>
    </div>
    </section>
   <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
  </div>
 </section>
 <style jsx>{`
 .ct-clinic-choice-section{max-width:1040px;margin:clamp(28px,4vw,48px) auto 0}
 .ct-clinic-choice-heading{margin-bottom:20px}
 .ct-clinic-choice-heading h2{margin:9px 0 8px!important;color:#f1f8fa!important;font-size:clamp(25px,3vw,34px)!important;line-height:1.2!important;font-weight:850!important}
 .ct-clinic-choice-heading p{max-width:680px;margin:0!important;color:#b9cbd2!important;font-size:14px!important;line-height:1.75!important}
 .ct-clinic-entry-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
 .ct-clinic-entry-card{width:100%;min-width:0;min-height:205px;display:grid;grid-template-columns:62px 1px minmax(0,1fr) 22px;align-items:center;gap:17px;padding:23px 21px;border:1px solid rgba(112,218,207,.38);border-radius:20px;background:linear-gradient(145deg,#123f4b 0%,#0d3341 52%,#092a38 100%);color:#f4fbfc!important;text-decoration:none!important;box-shadow:0 9px 24px rgba(0,0,0,.24),inset 0 1px 0 rgba(255,255,255,.055);transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}
 .ct-clinic-entry-card:hover,.ct-clinic-entry-card:focus-visible{border-color:#80e5da;transform:translateY(-2px);box-shadow:0 15px 32px rgba(0,0,0,.3),0 0 0 2px rgba(112,218,207,.12);outline:none}
 .ct-clinic-entry-icon{width:60px;height:60px;display:grid;place-items:center;border-radius:16px;background:linear-gradient(145deg,#1b5961,#12424d);border:1px solid rgba(122,228,217,.34);color:#8ce8dc!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}
 .ct-clinic-entry-divider{width:1px;height:100%;min-height:115px;background:linear-gradient(180deg,transparent,rgba(117,211,203,.42),transparent)}
 .ct-clinic-entry-content{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
 .ct-clinic-entry-eyebrow{color:#83e2d8!important;font-size:9px!important;font-weight:950!important;letter-spacing:.13em!important;line-height:1.4!important}
 .ct-clinic-entry-content strong{display:block;margin:0!important;color:#f5fbfc!important;font-size:clamp(18px,2vw,22px)!important;font-weight:900!important;line-height:1.2!important;letter-spacing:-.025em!important}
 .ct-clinic-entry-content small{display:block;color:#c2d6dc!important;font-size:12px!important;font-weight:450!important;line-height:1.65!important}
 .ct-clinic-entry-content b{display:flex;align-items:center;gap:5px;margin-top:7px;color:#91eee1!important;font-size:11px!important;font-weight:900!important;line-height:1.4!important}
 .ct-clinic-entry-arrow{color:#8ce8dc!important;opacity:.9}
 @media(max-width:760px){.ct-clinic-entry-grid{grid-template-columns:1fr;gap:14px}.ct-clinic-entry-card{min-height:174px;grid-template-columns:56px 1px minmax(0,1fr) 18px;gap:13px;padding:19px 15px}.ct-clinic-entry-icon{width:54px;height:54px;border-radius:14px}.ct-clinic-entry-content strong{font-size:20px!important}.ct-clinic-entry-content small{font-size:12px!important}}
 @media(max-width:380px){.ct-clinic-entry-card{grid-template-columns:48px 1px minmax(0,1fr) 16px;gap:10px;padding:16px 11px}.ct-clinic-entry-icon{width:46px;height:46px}.ct-clinic-entry-content strong{font-size:18px!important}.ct-clinic-entry-content small{font-size:11px!important}}
 `}</style></main>;
}
