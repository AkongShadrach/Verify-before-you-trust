import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import {ArrowUpRight,BadgeCheck,Building2,ChevronRight,ClipboardCheck,Globe,LockKeyhole,MessageSquareWarning,Network,ShieldAlert,ShieldCheck,Smartphone,Wallet,UserRound,GraduationCap,Zap} from "lucide-react";

const areas=[
 {number:"01",title:"Account Security",description:"Protect email, social, work, banking and other online accounts.",Icon:LockKeyhole,domain:"account-security"},
 {number:"02",title:"Device & Mobile Security",description:"Protect smartphones, computers, apps and browsers.",Icon:Smartphone,domain:"device-mobile-security"},
 {number:"03",title:"Social Media & Online Presence",description:"Manage public exposure, impersonation risks and online interactions.",Icon:ShieldCheck,domain:"social-media-online-presence"},
 {number:"04",title:"Scams, Phishing & Social Engineering",description:"Recognise phishing, impersonation, manipulation and fraudulent requests.",Icon:MessageSquareWarning,domain:"scams-phishing-social-engineering"},
 {number:"05",title:"Financial & Payment Security",description:"Protect bank transfers, cards, POS transactions and online payments.",Icon:BadgeCheck,domain:"financial-payment-security"},
 {number:"06",title:"Privacy & Personal Data",description:"Protect personal information, photos, location and documents.",Icon:ShieldCheck,domain:"privacy-personal-data"},
 {number:"07",title:"Network & Internet Security",description:"Use safer networks, browsers, websites and internet connections.",Icon:Network,domain:"network-internet-security"},
 {number:"08",title:"Crypto & Digital Asset Security",description:"Protect wallets, recovery phrases, transactions and Pi assets.",Icon:Wallet,domain:"crypto-digital-asset-security"},
 {number:"09",title:"Identity Protection",description:"Protect identity documents and personal identifiers.",Icon:Globe,domain:"identity-protection"},
 {number:"10",title:"Incident Response & Recovery",description:"Respond to compromised accounts, lost devices, fraud and data exposure.",Icon:ShieldAlert,domain:"incident-response-recovery"}
];
export const metadata={title:"My Security Clinic | CyberTrust",description:"Assess and strengthen your personal and business cybersecurity."};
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
   <section style={{marginTop:"2rem"}}>
    <div style={{marginBottom:"1.1rem"}}><span className="ct-eyebrow">CHOOSE YOUR SECURITY CLINIC</span><h2 style={{color:"var(--ct-text,#eaf2f8)",margin:".45rem 0"}}>What would you like to assess?</h2><p style={{color:"var(--ct-muted,#a9bdcb)",maxWidth:"48rem",lineHeight:1.7}}>Choose the assessment that matches what you want to protect. Your personal security score will not be confused with an organisation's security posture.</p></div>
    <div className="ct-clinic-entry-grid">
     <Link href="/pi/dashboard/security/personal" className="ct-clinic-entry-card"><span className="ct-clinic-entry-icon"><UserRound size={25}/></span><span className="ct-clinic-entry-eyebrow">INDIVIDUAL · 100 QUESTIONS</span><h3>Personal Security</h3><p>Assess your passwords, accounts, devices, privacy, financial safety, social engineering awareness and incident readiness.</p><span className="ct-clinic-entry-action">Start personal assessment <ChevronRight size={17}/></span></Link>
     <Link href="/pi/dashboard/security/business" className="ct-clinic-entry-card"><span className="ct-clinic-entry-icon"><Building2 size={25}/></span><span className="ct-clinic-entry-eyebrow">ORGANISATION · SEPARATE ASSESSMENT</span><h3>Business Security</h3><p>Assess how your organisation protects staff, customer information, business accounts, payments, devices and operations.</p><span className="ct-clinic-entry-action">Open business security <ChevronRight size={17}/></span></Link>
    </div>
   </section>
   <section style={{marginTop:"2.5rem"}}>
    <div style={{marginBottom:"1.1rem"}}><span className="ct-eyebrow">PERSONAL SECURITY DOMAINS</span><h2 style={{color:"var(--ct-text,#eaf2f8)",margin:".45rem 0"}}>Explore your protection areas</h2><p style={{color:"var(--ct-muted,#a9bdcb)",maxWidth:"48rem",lineHeight:1.7}}>You can revisit individual security areas for guidance and targeted improvement after completing your baseline assessment.</p></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:"1rem"}}>
     {areas.map(({number,title,description,Icon})=><Link href={`/pi/dashboard/security/personal?domain=${domain}`} key={number} className="ct-clinic-area-card"><div><span>DOMAIN {number}</span><i><Icon size={20}/></i></div><h3>{title}</h3><p>{description}</p><b>Explore guidance <ArrowUpRight size={14}/></b></Link>)}
    </div>
   </section>
   <section style={{marginTop:"2rem",padding:"1.5rem",borderRadius:"1rem",border:"1px solid rgba(232,184,91,.28)",background:"rgba(232,184,91,.06)"}}><strong style={{color:"#f0cb80"}}>A vital security rule</strong><p style={{color:"#c2d0d8",lineHeight:1.7,margin:".5rem 0 0"}}>Never share passwords, one-time codes, recovery phrases or private keys with anyone. CyberTrust will never ask you to disclose them. Verify requests through trusted, independently accessed channels.</p></section>
   <footer className="ct-dashboard-footer"><span>CyberTrust</span><span>Built by Verify Before You Trust Ltd.</span><span>Stop. Verify. Stay Safe.</span></footer>
  </div>
 </section>
 <style jsx>{`
 .ct-clinic-entry-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.ct-clinic-entry-card{display:flex;flex-direction:column;min-height:260px;padding:22px;border:1px solid rgba(83,198,189,.28);border-radius:18px;background:linear-gradient(145deg,#123d49,#092635);text-decoration:none;transition:border-color .2s,transform .2s}.ct-clinic-entry-card:hover{border-color:#70dacf;transform:translateY(-2px)}.ct-clinic-entry-icon{display:grid;place-items:center;width:48px;height:48px;border-radius:14px;background:rgba(91,211,199,.13);color:#76ded2}.ct-clinic-entry-eyebrow{margin-top:17px;color:#76dcd2;font-size:9px;font-weight:950;letter-spacing:.13em}.ct-clinic-entry-card h3{margin:7px 0;color:#f0f8f9;font-size:22px}.ct-clinic-entry-card p{color:#a9c4cc;font-size:13px;line-height:1.7;margin:0 0 20px}.ct-clinic-entry-action{display:flex;align-items:center;gap:5px;margin-top:auto;color:#8ce5d9;font-size:12px;font-weight:900}.ct-clinic-area-card{display:block;min-height:160px;padding:17px;border:1px solid rgba(83,198,189,.18);border-radius:14px;background:linear-gradient(145deg,rgba(18,55,70,.92),rgba(9,31,45,.96));text-decoration:none}.ct-clinic-area-card>div{display:flex;align-items:center;justify-content:space-between;color:#63cfc4;font-size:10px;font-weight:850;letter-spacing:.12em}.ct-clinic-area-card i{display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:rgba(83,198,189,.12);color:#75d9d0}.ct-clinic-area-card h3{color:#f1f7fa;font-size:15px;margin:12px 0 6px}.ct-clinic-area-card p{color:#a9bdcb;font-size:11px;line-height:1.6;margin:0 0 12px}.ct-clinic-area-card b{display:flex;align-items:center;gap:5px;color:#7cddd3;font-size:10px}@media(max-width:650px){.ct-clinic-entry-grid{grid-template-columns:1fr}.ct-clinic-entry-card{min-height:220px}}
 `}</style></main>;
}
