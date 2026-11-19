"use client";

import Link from "next/link";
import CyberTrustNavigation from "@/components/pi/CyberTrustNavigation";
import { ScanSearch, Link2, Mail, Wallet, ShieldCheck, Wrench, ArrowUpRight } from "lucide-react";

const tools = [
  { id: "scam-analyzer", title: "Scam Analyzer", description: "Examine suspicious messages and identify possible scam tactics, impersonation, pressure techniques and warning signs.", Icon: ScanSearch },
  { id: "url-link-checker", title: "URL & Link Checker", description: "Check suspicious website addresses and links against available threat-intelligence sources before opening them.", Icon: Link2 },
  { id: "message-email-analyzer", title: "Message & Email Analyzer", description: "Review suspicious emails and messages for phishing indicators, misleading claims, unsafe requests and social engineering.", Icon: Mail },
  { id: "crypto-pi-safety-checker", title: "Crypto & Pi Safety Checker", description: "Explore checks and guidance for suspicious cryptocurrency activity, wallet-related claims and Pi Network safety concerns.", Icon: Wallet },
  { id: "personal-security-checker", title: "Personal Security Checker", description: "Work through practical checks that help identify gaps in your everyday digital security.", Icon: ShieldCheck },
];

export default function CybaKongToolsPage() {
  return (
    <main className="ct-tools-app">
      <CyberTrustNavigation />
      <section className="ct-tools-main">
        <header className="ct-tools-topbar"><span>Workspace / <strong>Tools</strong></span><span className="ct-tools-brand">CybaKong</span></header>
        <div className="ct-tools-content">
          <section className="ct-tools-hero">
            <span className="ct-tools-eyebrow"><Wrench size={15}/> CYBAKONG SECURITY TOOLS</span>
            <h1>Practical tools for safer digital decisions.</h1>
            <p>Explore tools designed to help you investigate suspicious messages, check links, understand cryptocurrency risks and strengthen your personal security.</p>
          </section>
          <section className="ct-tools-grid" aria-label="Available security tools">
            {tools.map(({ id, title, description, Icon }, index) => (
              <Link href={id === "scam-analyzer" ? "/pi/dashboard/tools/scam-analyzer" : "#" + id} className="ct-tools-card" id={id} key={id}>
                <div className="ct-tools-card-top"><span className="ct-tools-icon"><Icon size={22}/></span><span className="ct-tools-number">0{index + 1}</span></div>
                <h2>{title}</h2>
                <p>{description}</p>
                <span className="ct-tools-status">{id === "scam-analyzer" ? "Open Scam Analyzer ↗" : "Planned tool"}</span>
              </Link>
            ))}
          </section>
          <footer className="ct-tools-footer"><span>CybaKong</span><span>Stop. Verify. Stay Safe.</span></footer>
        </div>
      </section>
      <style jsx>{`
        .ct-tools-app{min-height:100vh;background:#071923;color:#eaf4f5}
        .ct-tools-main{margin-left:260px;min-height:100vh}
        .ct-tools-topbar{height:68px;padding:0 34px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #183541;color:#8faab4;font-size:13px}
        .ct-tools-topbar strong,.ct-tools-brand{color:#e7f4f4}
        .ct-tools-brand{font-weight:800;letter-spacing:.02em}
        .ct-tools-content{max-width:1180px;margin:0 auto;padding:42px 34px 28px}
        .ct-tools-hero{padding:32px;border:1px solid #24505c;border-radius:20px;background:radial-gradient(circle at 90% 10%,#17434c 0,transparent 42%),linear-gradient(135deg,#102d3b,#0b202c)}
        .ct-tools-eyebrow{display:inline-flex;align-items:center;gap:8px;color:#7fe0d5;font-size:11px;font-weight:800;letter-spacing:.15em}
        .ct-tools-hero h1{max-width:720px;margin:18px 0 12px;font-size:clamp(30px,4vw,48px);line-height:1.08;letter-spacing:-.04em}
        .ct-tools-hero p{max-width:720px;margin:0;color:#b2c8ce;font-size:16px;line-height:1.8}
        .ct-tools-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:24px}
         .ct-tools-card{display:block;color:inherit;text-decoration:none;scroll-margin-top:20px;min-height:220px;padding:24px;border:1px solid #214653;border-radius:16px;background:linear-gradient(145deg,#102b38,#0b202b)}
         .ct-tools-card:hover{border-color:#4b8990;transform:translateY(-2px)}.ct-tools-card{transition:transform .18s ease,border-color .18s ease}.ct-tools-card-top{display:flex;align-items:center;justify-content:space-between}
        .ct-tools-icon{width:44px;height:44px;display:grid;place-items:center;border:1px solid #28606a;border-radius:12px;background:#123b45;color:#80e1d5}
        .ct-tools-number{color:#567985;font-size:12px;font-weight:800;letter-spacing:.1em}
        .ct-tools-card h2{margin:20px 0 8px;font-size:20px}
        .ct-tools-card p{min-height:54px;margin:0;color:#a9c0c7;font-size:14px;line-height:1.65}
        .ct-tools-status{display:inline-flex;margin-top:18px;padding:6px 10px;border:1px solid #31515b;border-radius:999px;color:#8ca9b2;font-size:11px;font-weight:700}
        .ct-tools-footer{display:flex;justify-content:space-between;margin-top:34px;padding:20px 0;border-top:1px solid #183541;color:#78949e;font-size:12px}
        @media(max-width:900px){.ct-tools-main{margin-left:0}.ct-tools-content{padding:28px 18px}.ct-tools-topbar{padding:0 18px}}
        @media(max-width:560px){.ct-tools-grid{grid-template-columns:1fr}.ct-tools-hero{padding:24px 20px}.ct-tools-card{min-height:0}.ct-tools-card p{min-height:0}}
      `}</style>
    </main>
  );
}
