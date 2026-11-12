"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, GraduationCap, ShieldCheck, FlaskConical, Gamepad2,
  Trophy, ChartNoAxesCombined, Users, UserRound, Settings, PanelLeftClose,
  PanelLeftOpen, Menu, X, LifeBuoy, Info,
} from "lucide-react";

const sections = [
  { label: "Command Centre", href: "/pi/dashboard", Icon: LayoutDashboard },
  { label: "Learning Academy", href: "/pi/dashboard/academy", Icon: GraduationCap },
  { label: "Assessment Centre", href: "/pi/dashboard/assessment", Icon: ChartNoAxesCombined },
  { label: "Security Centre", href: "/pi/dashboard/security", Icon: ShieldCheck },
  { label: "Simulation Centre", href: "/simulations", Icon: FlaskConical },
  { label: "Cyber Adventure", href: "/adventure", Icon: Gamepad2 },
  { label: "Competitions", href: "/competition", Icon: Trophy },
  { label: "Progress & Assessment", href: "/assessment", Icon: ChartNoAxesCombined },
  { label: "Pioneer Community", href: "/community", Icon: Users },
];

const account = [
  { label: "My Profile", href: "/pi/dashboard/profile", Icon: UserRound },
  { label: "Settings", href: "/pi/dashboard/settings", Icon: Settings },
  { label: "Support", href: "mailto:info@verifybeforeyoutrust.com?subject=CyberTrust%20Support%20Request", Icon: LifeBuoy },
  { label: "About CyberTrust", href: "/pi/dashboard/about", Icon: Info },
];

export default function CyberTrustNavigation() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", closeOnEscape); document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const links = (items: typeof sections) => items.map(({ label, href, Icon }) => {
    const active = href === "/pi/dashboard" ? pathname === href : pathname === href || pathname.startsWith(href + "/");
    return <Link key={href} href={href} title={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      className={active ? "ct-nav-link active" : "ct-nav-link"}
      onClick={() => setMobileOpen(false)}>
      <span className="ct-nav-icon"><Icon size={20} strokeWidth={1.9}/></span>
      <span className="ct-nav-label">{label}</span>
    </Link>;
  });

  return <>
    <button className="ct-mobile-menu-trigger" type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-controls="cybertrust-primary-navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}><Menu size={22}/></button>
    {mobileOpen && <button className="ct-mobile-nav-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)}/>}
    <aside id="cybertrust-primary-navigation" aria-label="CyberTrust navigation" className={["ct-sidebar","ct-shared-sidebar",collapsed ? "is-collapsed" : "",mobileOpen ? "is-mobile-open" : ""].join(" ")}>
      <div className="ct-sidebar-heading">
        <Link className="ct-logo" href="/pi/dashboard" aria-label="CyberTrust Command Centre"><span className="ct-logo-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={40} height={40} priority /></span><span className="ct-logo-word">Cyber<span>Trust</span></span></Link>
        <button className="ct-sidebar-collapse" type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(v => !v)}>{collapsed ? <PanelLeftOpen size={19}/> : <PanelLeftClose size={19}/>}</button>
        <button className="ct-mobile-nav-close" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X size={21}/></button>
      </div>
      <div className="ct-workspace-label">WORKSPACE</div>
      <nav className="ct-side-nav" aria-label="CyberTrust main navigation">{links(sections)}</nav>
      <div className="ct-nav-divider"/>
      <div className="ct-workspace-label ct-account-label">ACCOUNT</div>
      <nav className="ct-side-nav" aria-label="Account navigation">{links(account)}</nav>
      <div className="ct-sidebar-bottom"><div className="ct-network-pill"><i/> PI NETWORK · TESTNET</div><p>Stop. Verify. Stay Safe.</p></div>
    </aside>
  </>;
}
