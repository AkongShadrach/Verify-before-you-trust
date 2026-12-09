"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {ArrowLeft,ArrowRight,Building2,ClipboardList,ShieldCheck} from "lucide-react";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
export default function BusinessSecurityPage(){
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
 return <main className="ct-dashboard-app"><CyberTrustNavigation/><section className="ct-main-area">
  <header className="ct-dashboard-topbar"><div><span className="ct-breadcrumb-muted">My Security Clinic</span><span className="ct-breadcrumb-divider">/</span><strong>Business Security</strong></div>{!isPublicHost && <span className="ct-network-pill"><i/> PI NETWORK · TESTNET</span>}</header>
  <div className="ct-dashboard-content" style={{maxWidth:980,margin:"auto",paddingBottom:"4rem"}}>
   <Link href="/pi/dashboard/security" style={{display:"inline-flex",alignItems:"center",gap:8,color:"#83dcd4",textDecoration:"none",fontWeight:800,fontSize:13,margin:"10px 0 20px"}}><ArrowLeft size={16}/> My Security Clinic</Link>
   <section style={{padding:"clamp(24px,5vw,46px)",borderRadius:22,border:"1px solid rgba(83,198,189,.25)",background:"radial-gradient(circle at 85% 10%,rgba(83,198,189,.18),transparent 20rem),linear-gradient(135deg,#09283a,#0c4352)"}}>
    <Building2 size={34} color="#75d9d0"/><span style={{display:"block",marginTop:18,color:"#75d9d0",fontSize:10,fontWeight:900,letterSpacing:".14em"}}>ORGANISATION SECURITY HEALTH CHECK</span>
    <h1 style={{color:"#f3fbfc",fontSize:"clamp(30px,5vw,46px)",margin:"10px 0"}}>Business Security</h1>
    <p style={{maxWidth:680,color:"#c0d7df",lineHeight:1.8}}>A separate assessment for businesses, schools, community organisations and teams. It will examine how an organisation protects staff accounts, customer information, devices, payments, networks and continuity of operations.</p>
    <div style={{marginTop:22,padding:18,border:"1px solid rgba(232,184,91,.3)",borderRadius:14,background:"rgba(232,184,91,.07)"}}>
     <strong style={{color:"#f0cb80"}}>A separate organisational assessment</strong>
     <p style={{color:"#c2d0d8",fontSize:13,lineHeight:1.7,margin:"8px 0 0"}}>This assessment evaluates organisational controls, staff responsibilities, technology safeguards and recovery readiness. Results are self-reported and are not a certification or independent audit.</p>
    </div>
    <Link href="/pi/dashboard/security/business/assessment" style={{display:"inline-flex",alignItems:"center",gap:9,marginTop:20,padding:"14px 18px",borderRadius:11,background:"#5bd1c4",color:"#082b33",fontWeight:900,textDecoration:"none"}}>Start Business Security Assessment <ArrowRight size={17}/></Link>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:10,marginTop:20}}>
     {["Staff & access management","Customer and business data","Payments and financial controls","Devices and network protection","Backup and recovery","Incident response and continuity"].map(item=><div key={item} style={{padding:13,border:"1px solid #2a5963",borderRadius:11,background:"rgba(7,35,48,.55)",color:"#d7edef",fontSize:12}}><ShieldCheck size={15} color="#78d9ce" style={{verticalAlign:"middle",marginRight:7}}/>{item}</div>)}
    </div>
   </section>
  </div>
 </section></main>;
}
