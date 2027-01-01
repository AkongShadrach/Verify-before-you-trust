"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import PiNotificationCenter from "@/components/pi/PiNotificationCenter";
import NotificationBell from "@/components/NotificationBell";
import { BackToTop } from "@/components/BackToTopButton";
import {
  LayoutDashboard, GraduationCap, ShieldCheck, Hospital, FlaskConical, Gamepad2,
  Trophy, ChartNoAxesCombined, Users, UserRound, Settings, Headset, PanelLeftClose, Sparkles,
  PanelLeftOpen, Menu, X, LifeBuoy, Info, BookOpen, ChevronDown,
  ClipboardCheck, ShieldAlert, Wrench, ScanSearch, Link2, Mail, Wallet, ShieldCheck as ToolShieldCheck, Crown,
} from "lucide-react";

const sections = [
  { label: "Command Centre", href: "/pi/dashboard", Icon: LayoutDashboard },
  { label: "My Security Clinic", href: "/pi/dashboard/security", Icon: Hospital },
  { label: "Simulation Lab", href: "/pi/dashboard/simulations", Icon: FlaskConical },
  { label: "Cyber Adventure", href: "/pi/dashboard/adventure", Icon: Gamepad2 },
  { label: "Competitions", href: "/pi/dashboard/competition", Icon: Trophy },
  { label: "Progress & Summary", href: "/pi/dashboard/security/progress", Icon: ChartNoAxesCombined },
  { label: "Pioneer Community", href: "/pi/dashboard/community", Icon: Users },
];

const account = [
  { label: "My Profile", href: "/pi/dashboard/profile", Icon: UserRound },
  { label: "Premium Management", href: "/pi/dashboard/premium", Icon: Crown },
  { label: "Settings", href: "/pi/dashboard/settings", Icon: Settings },
  { label: "Support", href: "mailto:info@verifybeforeyoutrust.com?subject=CybaKong%20Support%20Request", Icon: LifeBuoy },
  { label: "About CybaKong", href: "/pi/dashboard/about", Icon: Info },
];

export default function CyberTrustNavigation({ openToolsOnMount = false }: { openToolsOnMount?: boolean }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [canModerate, setCanModerate] = useState(false);
  const [canAccessRootAdmin, setCanAccessRootAdmin] = useState(false);
  const [isPublicHost, setIsPublicHost] = useState(false);
  const [publicAvatarUrl, setPublicAvatarUrl] = useState<string | null>(null);
  const [publicUsername, setPublicUsername] = useState("");
  const academyActive = pathname === "/cybakong/academy" || pathname.startsWith("/cybakong/academy/") || pathname === "/cybakong/assessment" || pathname === "/pi/dashboard/academy" ||
    pathname.startsWith("/pi/dashboard/academy/") ||
    pathname === "/pi/dashboard/assessment" ||
    pathname.startsWith("/pi/dashboard/assessment/");
  const [academyExpanded, setAcademyExpanded] = useState(academyActive);
  const secureAccountsActive = isPublicHost && pathname === "/cybakong/ai-coach/secure-accounts";
  const toolsActive = pathname === "/pi/dashboard/tools" || pathname.startsWith("/pi/dashboard/tools/") || secureAccountsActive;
  const [toolsExpanded, setToolsExpanded] = useState(toolsActive);

  useEffect(() => {
    if (academyActive) setAcademyExpanded(true);
  }, [academyActive]);

  useEffect(() => {
    if (toolsActive) setToolsExpanded(true);
  }, [toolsActive]);

  useEffect(() => {
    if (!openToolsOnMount) return;
    setCollapsed(false);
    setToolsExpanded(true);
    setMobileOpen(true);
  }, [openToolsOnMount]);

  useEffect(() => {
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    setIsPublicHost(
      hostname === "cybakong.verifybeforeyoutrust.com" ||
      hostname.endsWith(".vercel.app") ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost)
    );
  }, []);

  useEffect(() => {
    if (!isPublicHost) {
      setPublicAvatarUrl(null);
      setPublicUsername("");
      return;
    }
    let active = true;
    fetch("/api/cybakong/session", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!active || !response.ok || !data.authenticated) return;
        setPublicAvatarUrl(data.user?.avatarUrl || null);
        setPublicUsername(data.user?.username || data.user?.displayName || "");
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, [isPublicHost]);

  useEffect(() => {
    if (isPublicHost) {
      setCanModerate(false);
      return;
    }
    let active = true;
    fetch("/api/pi/community/moderation?access=1", { credentials: "same-origin", cache: "no-store" })
      .then((response) => { if (active && response.ok) setCanModerate(true); })
      .catch(() => { if (active) setCanModerate(false); });
    return () => { active = false; };
  }, [isPublicHost]);

  useEffect(() => {
    let active = true;
    const accessUrl = isPublicHost
      ? "/api/cybakong/admin/overview?access=1"
      : "/api/pi/admin/competition-operations?access=1";
    fetch(accessUrl, { credentials: "same-origin", cache: "no-store" })
      .then((response) => { if (active) setCanAccessRootAdmin(response.ok); })
      .catch(() => { if (active) setCanAccessRootAdmin(false); });
    return () => { active = false; };
  }, [isPublicHost]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", closeOnEscape); document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const publicDashboardHref = (href: string) => isPublicHost
    ? href.replace(/^\/pi\/dashboard(?=\/|$)/, "/cybakong/dashboard")
    : href;

  const links = (items: typeof sections) => items.map(({ label, href, Icon }) => {
    const publicHref = publicDashboardHref(href);
    const active = publicHref === "/cybakong/dashboard" || publicHref === "/pi/dashboard"
      ? pathname === publicHref
      : pathname === publicHref || pathname.startsWith(publicHref + "/");
    return <a key={href} href={publicHref} title={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      className={active ? "ct-nav-link active" : "ct-nav-link"}
      onClick={() => setMobileOpen(false)}>
      <span className="ct-nav-icon"><Icon size={20} strokeWidth={1.9}/></span>
      <span className="ct-nav-label">{label}</span>
    </a>;
  });

  return <>
    <button className="ct-mobile-menu-trigger" type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-controls="cybertrust-primary-navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}><Menu size={22}/></button>
    {isPublicHost ? <div className="ct-topbar-notifications"><NotificationBell placement="topbar" /></div> : <div className="ct-topbar-notifications"><PiNotificationCenter /></div>}
    <BackToTop />
    <button className={mobileOpen ? "ct-mobile-nav-backdrop is-visible" : "ct-mobile-nav-backdrop"} aria-label="Close navigation" aria-hidden={!mobileOpen} tabIndex={mobileOpen ? 0 : -1} onClick={() => setMobileOpen(false)}/>
    <aside id="cybertrust-primary-navigation" aria-label="CybaKong navigation" className={["ct-sidebar","ct-shared-sidebar",collapsed ? "is-collapsed" : "",mobileOpen ? "is-mobile-open" : ""].join(" ")}>
      <div className="ct-sidebar-heading">
        <a className="ct-logo" href={publicDashboardHref("/pi/dashboard")} aria-label="CybaKong Command Centre"><span className="ct-logo-mark"><Image src="/cybertrust-shield-v2.webp" alt="" width={40} height={40} priority /></span><span className="ct-logo-word">Cyba<span>Kong</span></span></a>
        <button className="ct-sidebar-collapse" type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(v => !v)}>{collapsed ? <PanelLeftOpen size={19}/> : <PanelLeftClose size={19}/>}</button>
        <button className="ct-mobile-nav-close" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X size={21}/></button>
      </div>
      <div className="ct-workspace-label">WORKSPACE</div>
      <nav className="ct-side-nav" aria-label="CybaKong main navigation">
        {links([sections[0]])}
        {isPublicHost && <a href="/cybakong/ai-coach"
          aria-current={pathname === "/cybakong/ai-coach" ? "page" : undefined}
          className={pathname === "/cybakong/ai-coach" ? "ct-nav-link active" : "ct-nav-link"}
          onClick={() => setMobileOpen(false)}>
          <span className="ct-nav-icon"><Sparkles size={20} strokeWidth={1.9}/></span>
          <span className="ct-nav-label">AI Coach</span>
        </a>}
        <div className={academyActive ? "ct-academy-nav-group is-active" : "ct-academy-nav-group"}>
          <button
            type="button"
            className={academyActive ? "ct-nav-link ct-academy-nav-trigger active" : "ct-nav-link ct-academy-nav-trigger"}
            title={collapsed ? "Learning Academy" : undefined}
            aria-expanded={academyExpanded}
            aria-controls="ct-academy-submenu"
            onClick={() => {
              if (collapsed) setCollapsed(false);
              setAcademyExpanded((expanded) => !expanded);
            }}
          >
            <span className="ct-nav-icon"><GraduationCap size={20} strokeWidth={1.9}/></span>
            <span className="ct-nav-label">Learning Academy</span>
            <ChevronDown className={academyExpanded ? "ct-academy-chevron is-open" : "ct-academy-chevron"} size={17} aria-hidden="true"/>
          </button>
          {academyExpanded && <div id="ct-academy-submenu" className="ct-academy-submenu">
            <a href={isPublicHost ? "/cybakong/academy" : "/pi/dashboard/academy"} className={(isPublicHost ? pathname === "/cybakong/academy" || pathname.startsWith("/cybakong/academy/") : pathname === "/pi/dashboard/academy" || pathname.startsWith("/pi/dashboard/academy/")) ? "ct-academy-subnav-link active" : "ct-academy-subnav-link"} aria-current={(isPublicHost ? pathname === "/cybakong/academy" || pathname.startsWith("/cybakong/academy/") : pathname === "/pi/dashboard/academy" || pathname.startsWith("/pi/dashboard/academy/")) ? "page" : undefined} onClick={() => setMobileOpen(false)}>
              <BookOpen size={17}/><span>Lessons</span>
            </a>
            <a href={isPublicHost ? "/cybakong/assessment" : "/pi/dashboard/assessment"} className={(isPublicHost ? pathname === "/cybakong/assessment" : pathname === "/pi/dashboard/assessment" || pathname.startsWith("/pi/dashboard/assessment/")) ? "ct-academy-subnav-link active" : "ct-academy-subnav-link"} aria-current={(isPublicHost ? pathname === "/cybakong/assessment" : pathname === "/pi/dashboard/assessment" || pathname.startsWith("/pi/dashboard/assessment/")) ? "page" : undefined} onClick={() => setMobileOpen(false)}>
              <ClipboardCheck size={17}/><span>Assessment</span>
            </a>
          </div>}
        </div>
        <div className={toolsActive ? "ct-tools-nav-group is-active" : "ct-tools-nav-group"}>
          <button
            type="button"
            className={toolsActive ? "ct-nav-link ct-tools-nav-trigger active" : "ct-nav-link ct-tools-nav-trigger"}
            title={collapsed ? "Tools" : undefined}
            aria-expanded={toolsExpanded}
            aria-controls="ct-tools-submenu"
            onClick={() => {
              if (collapsed) setCollapsed(false);
              setToolsExpanded((expanded) => !expanded);
            }}
          >
            <span className="ct-nav-icon"><Wrench size={20} strokeWidth={1.9}/></span>
            <span className="ct-nav-label">Tools</span>
            <ChevronDown className={toolsExpanded ? "ct-tools-chevron is-open" : "ct-tools-chevron"} size={17} aria-hidden="true"/>
          </button>
          {toolsExpanded && <div id="ct-tools-submenu" className="ct-tools-submenu">
            <a href={publicDashboardHref("/pi/dashboard/tools/scam-analyzer")} className={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/scam-analyzer")) ? "ct-tools-subnav-link active" : "ct-tools-subnav-link"} aria-current={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/scam-analyzer")) ? "page" : undefined} onClick={() => setMobileOpen(false)}><ScanSearch size={17}/><span>Scam Analyzer</span></a>
            <a href={publicDashboardHref("/pi/dashboard/tools/url-link-checker")} className={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/url-link-checker")) ? "ct-tools-subnav-link active" : "ct-tools-subnav-link"} aria-current={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/url-link-checker")) ? "page" : undefined} onClick={() => setMobileOpen(false)}><Link2 size={17}/><span>URL &amp; Link Checker</span></a>
            <a href={publicDashboardHref("/pi/dashboard/tools/message-email-analyzer")} className={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/message-email-analyzer")) ? "ct-tools-subnav-link active" : "ct-tools-subnav-link"} aria-current={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/message-email-analyzer")) ? "page" : undefined} onClick={() => setMobileOpen(false)}><Mail size={17}/><span>Message &amp; Email Analyzer</span></a>
            <a href={publicDashboardHref("/pi/dashboard/tools/crypto-pi-safety-checker")} className={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/crypto-pi-safety-checker")) ? "ct-tools-subnav-link active" : "ct-tools-subnav-link"} aria-current={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/crypto-pi-safety-checker")) ? "page" : undefined} onClick={() => setMobileOpen(false)}><Wallet size={17}/><span>{isPublicHost ? "Crypto Safety Checker" : "Crypto & Pi Safety Checker"}</span></a>
            <a href={publicDashboardHref("/pi/dashboard/tools/personal-security-checker")} className={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/personal-security-checker")) ? "ct-tools-subnav-link active" : "ct-tools-subnav-link"} aria-current={pathname.startsWith(publicDashboardHref("/pi/dashboard/tools/personal-security-checker")) ? "page" : undefined} onClick={() => setMobileOpen(false)}><ToolShieldCheck size={17}/><span>Personal Security Checker</span></a>
            {isPublicHost && <a href="/cybakong/ai-coach/secure-accounts" className={secureAccountsActive ? "ct-tools-subnav-link active" : "ct-tools-subnav-link"} aria-current={secureAccountsActive ? "page" : undefined} onClick={() => setMobileOpen(false)}><ToolShieldCheck size={17}/><span>Secure My Accounts</span></a>}
          </div>}
        </div>
        {links(sections.slice(1).map((item) => isPublicHost && item.label === "Pioneer Community" ? { ...item, label: "Community" } : item))}
        {canAccessRootAdmin && <a href={isPublicHost ? "/cybakong/admin" : "/pi/dashboard/admin"}
          aria-current={(isPublicHost ? pathname.startsWith("/cybakong/admin") : pathname.startsWith("/pi/dashboard/admin")) ? "page" : undefined}
          className={(isPublicHost ? pathname.startsWith("/cybakong/admin") : pathname.startsWith("/pi/dashboard/admin")) ? "ct-nav-link active" : "ct-nav-link"}
          onClick={() => setMobileOpen(false)}>
          <span className="ct-nav-icon"><ShieldCheck size={20} strokeWidth={1.9}/></span>
          <span className="ct-nav-label">Root Admin Control Panel</span>
        </a>}
        {!isPublicHost && canModerate && <a href="/pi/dashboard/community/moderation"
          aria-current={pathname.startsWith("/pi/dashboard/community/moderation") ? "page" : undefined}
          className={pathname.startsWith("/pi/dashboard/community/moderation") ? "ct-nav-link active" : "ct-nav-link"}
          onClick={() => setMobileOpen(false)}>
          <span className="ct-nav-icon"><ShieldAlert size={20} strokeWidth={1.9}/></span>
          <span className="ct-nav-label">Moderation Centre</span>
        </a>}
        <a href={publicDashboardHref("/pi/dashboard/consultancy")}
          aria-current={pathname.startsWith(publicDashboardHref("/pi/dashboard/consultancy")) ? "page" : undefined}
          className={pathname.startsWith(publicDashboardHref("/pi/dashboard/consultancy")) ? "ct-nav-link active" : "ct-nav-link"}
          onClick={() => setMobileOpen(false)}>
          <span className="ct-nav-icon"><Headset size={20} strokeWidth={1.9}/></span>
          <span className="ct-nav-label">Consultancy</span>
        </a>
      </nav>
      <div className="ct-nav-divider"/>
      <div className="ct-workspace-label ct-account-label">ACCOUNT</div>
      <nav className="ct-side-nav" aria-label="Account navigation">{links(account)}</nav>
      <div className="ct-sidebar-bottom">{isPublicHost && <a href={publicDashboardHref("/pi/dashboard/settings")} className="ct-public-account-chip" title="Manage account">{publicAvatarUrl ? <img src={publicAvatarUrl} alt="" referrerPolicy="no-referrer"/> : <UserRound size={18}/>}<span>{publicUsername || "My account"}</span></a>}{isPublicHost ? <div className="ct-network-pill"><i/> PUBLIC PLATFORM</div> : <div className="ct-network-pill"><i/> PI NETWORK · TESTNET</div>}<p>Stop. Verify. Stay Safe.</p></div>
    </aside>
    <style jsx>{`
      .ct-topbar-notifications{position:fixed;top:9px;right:11px;z-index:190;display:flex;align-items:center}
      @media(max-width:600px){.ct-topbar-notifications{top:9px;right:11px}}
      .ct-mobile-menu-trigger{position:relative}
      .ct-public-account-chip{display:flex;align-items:center;gap:9px;min-width:0;margin:0 0 12px;padding:9px 10px;border:1px solid #214653;border-radius:10px;color:#d8eeee;text-decoration:none;font-size:13px;font-weight:650}
      .ct-public-account-chip img{width:28px;height:28px;object-fit:cover;border-radius:50%}
      .ct-public-account-chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .ct-sidebar.is-collapsed .ct-public-account-chip{justify-content:center;padding:8px}
      .ct-sidebar.is-collapsed .ct-public-account-chip span{display:none}
      .ct-tools-nav-group{width:100%}
      .ct-tools-nav-trigger{width:100%;min-height:45px;padding:0 12px;border:1px solid transparent;border-radius:9px;background:transparent;text-align:left;cursor:pointer;font:inherit;display:flex;align-items:center;gap:12px;box-sizing:border-box}
      .ct-tools-nav-trigger .ct-tools-chevron{flex:0 0 auto;margin-left:auto;opacity:1!important;transition:transform .2s ease,color .2s ease;color:#83e2d8!important;stroke:#83e2d8!important}
      .ct-tools-nav-trigger .ct-tools-chevron.is-open{transform:rotate(180deg)}
      .ct-tools-submenu{display:grid;gap:6px;padding:7px 10px 10px 52px;box-sizing:border-box}
      .ct-tools-subnav-link{display:flex;align-items:center;gap:9px;min-height:44px;padding:7px 10px;border:1px solid #214653;border-radius:9px;background:#0e2937;color:#b5cbd2;text-decoration:none;font-size:13px;font-weight:600;transition:background .18s ease,color .18s ease}
      .ct-tools-subnav-link:hover{background:#153b47;color:#e8ffff}.ct-tools-subnav-link.is-planned{opacity:.55;cursor:default}
      .ct-tools-subnav-link.active{background:#174c54;border-color:#28636a;color:#83e2d8;box-shadow:inset 2px 0 #63d6ca}
      .ct-tools-subnav-link svg{flex:0 0 auto}
      .ct-tools-nav-trigger:focus-visible,.ct-tools-subnav-link:focus-visible{outline:2px solid #78ddd4;outline-offset:3px}
      .ct-sidebar.is-collapsed .ct-tools-nav-trigger .ct-tools-chevron{display:none}
      .ct-sidebar.is-collapsed .ct-tools-submenu{padding-left:8px;padding-right:8px}
      .ct-sidebar.is-collapsed .ct-tools-subnav-link{justify-content:center;padding:10px 4px;font-size:0}
      .ct-sidebar.is-collapsed .ct-tools-subnav-link svg{width:19px;height:19px}
      .ct-academy-nav-group{width:100%}
      .ct-academy-nav-trigger{width:100%;min-height:45px;padding:0 12px;border:1px solid transparent;border-radius:9px;background:transparent;text-align:left;cursor:pointer;font:inherit;display:flex;align-items:center;gap:12px;box-sizing:border-box}
      .ct-academy-nav-trigger .ct-academy-chevron{flex:0 0 auto;margin-left:auto;opacity:1!important;transition:transform .2s ease,color .2s ease;color:#83e2d8!important;stroke:#83e2d8!important}
      .ct-academy-nav-trigger .ct-academy-chevron.is-open{transform:rotate(180deg)}
      .ct-academy-submenu{display:grid;gap:6px;padding:7px 10px 10px 52px;box-sizing:border-box}
      .ct-academy-subnav-link{display:flex;align-items:center;gap:9px;min-height:44px;padding:7px 10px;border:1px solid #214653;border-radius:9px;background:#0e2937;color:#b5cbd2;text-decoration:none;font-size:13px;font-weight:600;transition:background .18s ease,color .18s ease}
      .ct-academy-subnav-link:hover{background:#153b47;color:#e8ffff}
      .ct-academy-subnav-link.active{background:#174c54;border-color:#28636a;color:#83e2d8;box-shadow:inset 2px 0 #63d6ca}
      .ct-academy-subnav-link svg{flex:0 0 auto}
      .ct-academy-nav-trigger:focus-visible,.ct-academy-subnav-link:focus-visible{outline:2px solid #78ddd4;outline-offset:3px}
      .ct-sidebar.is-collapsed .ct-academy-nav-trigger .ct-academy-chevron{display:none}
      .ct-sidebar.is-collapsed .ct-academy-submenu{padding-left:8px;padding-right:8px}
      .ct-sidebar.is-collapsed .ct-academy-subnav-link{justify-content:center;padding:10px 4px;font-size:0}
      .ct-sidebar.is-collapsed .ct-academy-subnav-link svg{width:19px;height:19px}
      @media(max-width:900px){.ct-academy-submenu{padding-left:52px}}
    `}</style>
  </>;
}
