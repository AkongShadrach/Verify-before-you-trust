import Link from "next/link";
import {ArrowLeft,Building2,ClipboardList,ShieldCheck} from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
export default function BusinessSecurityPage(){
 return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area">
  <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">My Security Clinic</span><span className="ct-breadcrumb-divider">/</span><strong>Business Security</strong></div><span className="ct-network-pill"><i/> PI NETWORK · TESTNET</span></header>
  <div className="ct-dashboard-content" style={{maxWidth:980,margin:"auto",paddingBottom:"4rem"}}>
   <Link href="/pi/dashboard/security" style={{display:"inline-flex",alignItems:"center",gap:8,color:"#83dcd4",textDecoration:"none",fontWeight:800,fontSize:13,margin:"10px 0 20px"}}><ArrowLeft size={16}/> My Security Clinic</Link>
   <section style={{padding:"clamp(24px,5vw,46px)",borderRadius:22,border:"1px solid rgba(83,198,189,.25)",background:"radial-gradient(circle at 85% 10%,rgba(83,198,189,.18),transparent 20rem),linear-gradient(135deg,#09283a,#0c4352)"}}>
    <Building2 size={34} color="#75d9d0"/><span style={{display:"block",marginTop:18,color:"#75d9d0",fontSize:10,fontWeight:900,letterSpacing:".14em"}}>ORGANISATION SECURITY HEALTH CHECK</span>
    <h1 style={{color:"#f3fbfc",fontSize:"clamp(30px,5vw,46px)",margin:"10px 0"}}>Business Security</h1>
    <p style={{maxWidth:680,color:"#c0d7df",lineHeight:1.8}}>A separate assessment for businesses, schools, community organisations and teams. It will examine how an organisation protects staff accounts, customer information, devices, payments, networks and continuity of operations.</p>
    <div style={{marginTop:22,padding:18,border:"1px solid rgba(232,184,91,.3)",borderRadius:14,background:"rgba(232,184,91,.07)"}}>
     <strong style={{color:"#f0cb80"}}>Business assessment is the next development stage.</strong>
     <p style={{color:"#c2d0d8",fontSize:13,lineHeight:1.7,margin:"8px 0 0"}}>We are keeping this separate from the personal questionnaire so that an individual's habits are never presented as a formal measure of an organisation's security. The business question bank, roles, evidence expectations and reporting model will be developed independently.</p>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:10,marginTop:20}}>
     {["Staff & access management","Customer and business data","Payments and financial controls","Devices and network protection","Backup and recovery","Incident response and continuity"].map(item=><div key={item} style={{padding:13,border:"1px solid #2a5963",borderRadius:11,background:"rgba(7,35,48,.55)",color:"#d7edef",fontSize:12}}><ShieldCheck size={15} color="#78d9ce" style={{verticalAlign:"middle",marginRight:7}}/>{item}</div>)}
    </div>
   </section>
  </div>
 </section></main>;
}
