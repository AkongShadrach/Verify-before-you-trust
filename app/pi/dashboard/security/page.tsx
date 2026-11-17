"use client";
import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {ArrowUpRight,Building2,ChevronRight,UserRound,GraduationCap,Zap,ShieldCheck} from "lucide-react";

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
    <div className="ct-clinic-safety-note"><ShieldCheck size={19}/><p><strong>Your security matters.</strong> Never share passwords, one-time codes, recovery phrases or private keys. CyberTrust will never ask you to disclose them.</p></div>
   </section>
   <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
  </div>
 </section>
 <style jsx>{`
 .ct-clinic-choice-section{max-width:1040px;margin:clamp(28px,4vw,48px) auto 0}
 .ct-clinic-choice-heading{margin-bottom:20px}
 .ct-clinic-choice-heading h2{margin:9px 0 8px!important;color:#f1f8fa!important;font-size:clamp(25px,3vw,34px)!important;line-height:1.2!important;font-weight:850!important}
 .ct-clinic-choice-heading p{max-width:680px;margin:0!important;color:#a9c1ca!important;font-size:14px!important;line-height:1.75!important}
 .ct-clinic-entry-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
 .ct-clinic-entry-card{position:relative;display:flex;flex-direction:column;min-height:270px;padding:clamp(20px,3vw,28px);border:1px solid rgba(104,211,202,.25);border-radius:20px;background:linear-gradient(145deg,#123d49 0%,#0b2c3a 58%,#092432 100%);text-decoration:none!important;box-shadow:0 14px 35px rgba(0,0,0,.16);transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}
 .ct-clinic-entry-card:hover{border-color:#70dacf;transform:translateY(-3px);box-shadow:0 18px 40px rgba(0,0,0,.24)}
 .ct-clinic-card-top{display:flex;align-items:center;gap:14px}
 .ct-clinic-entry-icon{display:grid;place-items:center;flex:0 0 52px;width:52px;height:52px;border-radius:15px;background:rgba(91,211,199,.14);color:#82e2d7!important}
 .ct-clinic-entry-eyebrow{color:#78dcd2!important;font-size:10px!important;font-weight:900!important;letter-spacing:.12em!important}
 .ct-clinic-entry-card h3{margin:24px 0 9px!important;color:#f4fbfc!important;font-size:clamp(21px,2.4vw,25px)!important;line-height:1.2!important;font-weight:850!important}
 .ct-clinic-entry-card p{max-width:440px;margin:0 0 26px!important;color:#b7cdd3!important;font-size:13px!important;line-height:1.8!important}
 .ct-clinic-entry-action{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding-top:15px;border-top:1px solid rgba(132,205,200,.16);color:#8ce5d9!important;font-size:13px!important;font-weight:900!important}
 .ct-clinic-safety-note{display:flex;align-items:flex-start;gap:12px;margin-top:18px;padding:15px 17px;border:1px solid rgba(232,184,91,.2);border-radius:13px;background:rgba(232,184,91,.045);color:#e9c77f}
 .ct-clinic-safety-note svg{flex:0 0 auto;margin-top:2px}
 .ct-clinic-safety-note p{margin:0!important;color:#b8c9cc!important;font-size:11px!important;line-height:1.7!important}
 .ct-clinic-safety-note strong{color:#f0d18e!important}
 @media(max-width:680px){.ct-clinic-entry-grid{grid-template-columns:1fr;gap:13px}.ct-clinic-entry-card{min-height:230px;padding:21px}.ct-clinic-choice-section{margin-top:27px}}
 `}</style></main>;
}
