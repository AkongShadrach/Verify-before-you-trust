"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, ChevronRight, BookOpen, CircleCheck, FileWarning, Gamepad2, GraduationCap, Headphones, Home, Info, LayoutDashboard, LogOut, MessageCircle, Search, Settings, UserRound, UsersRound, Wrench } from "lucide-react";
import { createClient } from "@/lib/browser-client";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  useEffect(() => { const supabase=createClient(); async function loadUser(){const {data:{user}}=await supabase.auth.getUser();if(!user){setEmail(null);setDisplayName(null);setAvatarUrl(null);return;}setEmail(user.email??null);const {data:profile}=await supabase.from("profiles").select("display_name, username, avatar_url").eq("id",user.id).maybeSingle();setDisplayName(profile?.display_name||profile?.username||null);setAvatarUrl(profile?.avatar_url||null);}void loadUser();const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>{setEmail(session?.user?.email??null);if(!session?.user){setDisplayName(null);setAvatarUrl(null);return;}void loadUser();});function handleProfileChanged(){void loadUser();}window.addEventListener("vbt-profile-changed",handleProfileChanged);return()=>{subscription.unsubscribe();window.removeEventListener("vbt-profile-changed",handleProfileChanged)};},[]);
  useEffect(()=>{function handleEscape(event:KeyboardEvent){if(event.key==="Escape"){setMenuOpen(false);setAccountOpen(false)}}function handlePointerDown(event:MouseEvent){const target=event.target as HTMLElement;if(!target.closest(".header-account-menu"))setAccountOpen(false)}document.addEventListener("keydown",handleEscape);document.addEventListener("mousedown",handlePointerDown);return()=>{document.removeEventListener("keydown",handleEscape);document.removeEventListener("mousedown",handlePointerDown)}},[]);
  function closeMenu(){setMenuOpen(false);setAccountOpen(false)}
  async function handleSignOut(){setSigningOut(true);try{const supabase=createClient();await supabase.auth.signOut();setEmail(null);setDisplayName(null);setAvatarUrl(null);closeMenu();router.push("/");router.refresh()}finally{setSigningOut(false)}}
  if (pathname === "/pi" || pathname.startsWith("/pi/")) return null;
  const accountLabel=displayName||email?.split("@")[0]||"Account";const accountInitial=accountLabel.trim().charAt(0).toUpperCase()||"A";const avatar=avatarUrl?<img src={avatarUrl} alt="" className="account-profile-image"/>:accountInitial;
  const mobilePrimary=[["/","Home",Home],["/learn","Learning",GraduationCap],["/missions","Cybersecurity Game Zone",Gamepad2],["/knowledge","Knowledge Center",BookOpen],["/search","Search",Search],["/verify","Verify This",CircleCheck],["/incidents","Incidents",FileWarning],["/tools","Tools",Wrench],["/community","Community",MessageCircle],["/team","Meet Our Team",UsersRound],["/about","About",Info]] as const;
  return <><style>{` .header-account-menu{position:relative}.header-account-trigger{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--white);color:var(--ink);border-radius:999px;padding:5px 10px 5px 6px;font-size:.78rem;font-weight:800}.header-account-trigger:hover{border-color:var(--blue2);color:var(--blue2)}.header-account-avatar{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--blue);color:#fff;font-size:.72rem;font-weight:900;overflow:hidden}.account-profile-image{width:100%;height:100%;display:block;object-fit:cover}.header-account-chevron{transition:transform .18s ease}.header-account-chevron.open{transform:rotate(180deg)}.header-account-panel{position:absolute;right:0;top:calc(100% + 10px);width:255px;padding:8px;background:var(--white);color:var(--ink);border:1px solid var(--line);border-radius:15px;box-shadow:var(--shadow-md);z-index:50}.header-account-summary{padding:10px 11px 12px;border-bottom:1px solid var(--line);margin-bottom:5px;overflow:hidden}.header-account-summary strong{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.header-account-summary span{display:block;color:var(--muted);font-size:.72rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.header-account-link,.header-account-signout{width:100%;display:flex;align-items:center;gap:10px;padding:10px 11px;border:0;background:transparent;color:inherit;border-radius:10px;font-size:.78rem;font-weight:750;text-align:left}.header-account-link:hover,.header-account-signout:hover{background:rgba(18,97,141,.08);color:var(--blue2)}.header-account-signout{cursor:pointer}.mobile-account-block{margin-top:0}.mobile-account-heading{display:flex;align-items:center;gap:12px;padding:0}.mobile-account-avatar{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:var(--blue);color:#fff;font-size:1.15rem;font-weight:900;flex:0 0 auto;overflow:hidden}.mobile-account-heading div{min-width:0}.mobile-account-heading strong,.mobile-account-heading span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mobile-account-heading strong{font-size:1rem}.mobile-account-heading span{color:var(--muted);font-size:.78rem;margin-top:2px}.mobile-account-links{display:grid;gap:6px;width:100%}.mobile-account-link,.mobile-nav-signout{display:flex;align-items:center;justify-content:flex-start;gap:16px;width:100%;min-height:64px;padding:12px 28px;border:1px solid var(--line);background:var(--white);color:var(--ink);border-radius:15px;font-size:1rem;font-weight:850;text-align:left}.mobile-account-link svg,.mobile-nav-signout svg{flex:0 0 auto}.mobile-nav-signout{cursor:pointer}.mobile-nav-item{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:12px 28px;background:var(--white);border:1px solid var(--line);border-radius:15px;color:var(--ink);font-size:1rem;font-weight:850;box-sizing:border-box}.mobile-nav-item-main{display:flex;align-items:center;gap:16px;min-width:0}.mobile-nav-arrow{margin-left:auto}.mobile-nav-account-label{margin:4px 0 5px!important;color:var(--muted);font-size:.86rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.mobile-nav-email-card{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:72px;padding:11px 28px;background:var(--white);border:1px solid var(--line);border-radius:15px;color:var(--ink);box-sizing:border-box}.mobile-nav-email-main{display:flex;align-items:center;gap:16px;min-width:0}.mobile-nav-email-text{min-width:0}.mobile-nav-email{display:block;font-size:1rem;font-weight:850;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mobile-nav-signed{display:flex;align-items:center;gap:7px;color:var(--muted);font-size:.86rem;font-weight:750;margin-top:2px}.mobile-nav-signed-dot{width:9px;height:9px;border-radius:50%;background:#32b879}.mobile-nav-help{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:72px;padding:14px 28px;background:var(--blue);color:#fff;border-radius:15px;font-size:1.05rem;font-weight:850;box-sizing:border-box}.mobile-nav-help-main{display:flex;align-items:center;gap:16px}[data-theme="dark"] .header-account-trigger{background:#18242c;color:#edf2f4;border-color:#40545f}[data-theme="dark"] .header-account-panel{background:#18242c;color:#edf2f4;border-color:#30424c}@media(max-width:900px){.mobile-nav-shell{position:relative;z-index:40;max-height:calc(100vh - 76px);overflow-y:auto;background:var(--page,#f5f7fa)}.mobile-nav{position:relative;z-index:41;padding:12px 22px 24px}.mobile-nav-primary{display:grid;gap:6px}.mobile-nav-divider{height:1px;background:var(--line);margin:0!important}.mobile-nav-account{display:block;margin-top:0!important}.mobile-account-block{padding:0 0 2px}.mobile-nav-signout{color:#d82f2f}.mobile-nav-signout:hover{color:#d82f2f;background:rgba(216,47,47,.06)}}`}</style><header className="header"><div className="header-inner"><Link href="/" className="brand" aria-label="VERIFY BEFORE YOU TRUST" onClick={closeMenu}><Image src="/logo-v3.png" alt="VERIFY BEFORE YOU TRUST" width={220} height={71} priority className="brand-logo" /></Link><nav className="main-nav" aria-label="Main navigation"><Link href="/" className="nav-link">Home</Link><Link href="/learn" className="nav-link">Learning</Link><Link href="/missions" className="nav-link">Cybersecurity Game Zone</Link><Link href="/search" className="nav-link">Search</Link><Link href="/verify" className="nav-link">Verify This</Link><Link href="/incidents" className="nav-link">Incidents</Link><Link href="/tools" className="nav-link">Tools</Link><Link href="/community" className="nav-link">Community</Link><Link href="/about" className="nav-link">About</Link><Link href="/consultancy" className="cta">Get Help</Link>{email?<div className="header-account-menu"><button type="button" className="header-account-trigger" aria-expanded={accountOpen} aria-haspopup="menu" onClick={()=>setAccountOpen(open=>!open)} title={email}><span className="header-account-avatar">{avatar}</span><span>{accountLabel}</span><ChevronDown className={`header-account-chevron${accountOpen?" open":""}`} size={15}/></button>{accountOpen&&<div className="header-account-panel" role="menu"><div className="header-account-summary"><strong>{displayName||"Your account"}</strong><span>{email}</span></div><Link href="/security-hub" className="header-account-link" role="menuitem" onClick={closeMenu}><LayoutDashboard size={17}/> My Security Hub</Link><Link href="/security-hub/settings/account#profile" className="header-account-link" role="menuitem" onClick={closeMenu}><UserRound size={17}/> Profile</Link><Link href="/security-hub/settings/account#appearance" className="header-account-link" role="menuitem" onClick={closeMenu}><Settings size={17}/> Settings</Link><button type="button" className="header-account-signout" role="menuitem" onClick={handleSignOut} disabled={signingOut}><LogOut size={17}/> {signingOut?"Signing out…":"Sign out"}</button></div>}</div>:<Link href="/login" className="auth-login">Sign in</Link>}</nav><div className="mobile-header-actions"><button type="button" className={`mobile-menu-button${menuOpen?" is-open":""}`} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen?"Close navigation menu":"Open navigation menu"} onClick={()=>setMenuOpen(open=>!open)}><span/><span/><span/></button></div></div>{menuOpen&&<div className="mobile-nav-shell"><nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation"><div className="mobile-nav-primary">{mobilePrimary.map(([href,label,Icon])=><Link key={href} href={href} className="mobile-nav-item" onClick={closeMenu}><span className="mobile-nav-item-main"><Icon size={26}/><span>{label}</span></span><ChevronRight className="mobile-nav-arrow" size={27}/></Link>)}</div><div className="mobile-nav-divider"/><div className="mobile-nav-account"><Link href="/consultancy" className="mobile-nav-help" onClick={closeMenu}><span className="mobile-nav-help-main"><Headphones size={27}/><span>Get Help</span></span><ChevronRight size={27}/></Link>{email?<><div className="mobile-nav-account-label">Your account</div><div className="mobile-nav-email-card"><div className="mobile-nav-email-main"><span className="mobile-account-avatar">{avatar}</span><div className="mobile-nav-email-text"><span className="mobile-nav-email">{email}</span><span className="mobile-nav-signed"><span className="mobile-nav-signed-dot"/> Signed in</span></div></div><ChevronRight size={27}/></div><div className="mobile-account-links"><Link href="/security-hub" className="mobile-account-link" onClick={closeMenu}><LayoutDashboard size={26}/> My Security Hub<ChevronRight size={25} style={{marginLeft:"auto"}}/></Link><Link href="/security-hub/settings/account#profile" className="mobile-account-link" onClick={closeMenu}><UserRound size={26}/> Profile<ChevronRight size={25} style={{marginLeft:"auto"}}/></Link><Link href="/security-hub/settings/account#appearance" className="mobile-account-link" onClick={closeMenu}><Settings size={26}/> Settings<ChevronRight size={25} style={{marginLeft:"auto"}}/></Link><button type="button" className="mobile-nav-signout" onClick={handleSignOut} disabled={signingOut}><LogOut size={26}/> {signingOut?"Signing out…":"Sign out"}<ChevronRight size={25} style={{marginLeft:"auto"}}/></button></div></>:<Link href="/login" className="mobile-nav-signin" onClick={closeMenu}>Sign in</Link>}</div></nav></div>}</header></>;
}

function SocialIcon({
  type,
}: {
  type: "facebook" | "whatsapp" | "linkedin" | "instagram";
}) {
  const iconStyle = {
    width: "25px",
    height: "25px",
    display: "block",
  };

  if (type === "facebook")
    return (
      <svg
        viewBox="0 0 24 24"
        style={iconStyle}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M14 8h3V5h-3c-2.8 0-5 2.2-5 5v2H6v3h3v6h3v-6h3l1-3h-4v-2c0-1.1.9-2 2-2Z"
        />
      </svg>
    );

  if (type === "whatsapp")
    return (
      <svg
        viewBox="0 0 24 24"
        style={iconStyle}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 2a9.8 9.8 0 0 0-8.5 14.7L2 22l5.5-1.4A9.8 9.8 0 1 0 12 2Zm0 17.9a8 8 0 0 1-4.1-1.1l-.3-.2-3.3.8.9-3.2-.2-.3A8 8 0 1 1 12 19.9Zm4.4-5.9c-.2-.1-1.3-.7-1.5-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-1.3-.6-2.2-1.1-3.1-2.5-.2-.3.2-.3.7-1.1.1-.2.1-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.5c.1.2 1.8 2.8 4.4 3.9 2.6 1 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.2-.1-.4-.2-.6-.3Z"
        />
      </svg>
    );

  if (type === "linkedin")
    return (
      <svg
        viewBox="0 0 24 24"
        style={iconStyle}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M6.5 8.5A1.75 1.75 0 1 0 6.5 5a1.75 1.75 0 0 0 0 3.5ZM5 10h3v9H5v-9Zm5 0h2.9v1.23h.04c.4-.76 1.39-1.56 2.86-1.56 3.06 0 3.63 2.01 3.63 4.63V19h-3v-4.17c0-1-.02-2.29-1.39-2.29-1.39 0-1.6 1.08-1.6 2.22V19h-3v-9Z"
        />
      </svg>
    );

  return (
    <svg
      viewBox="0 0 24 24"
      style={iconStyle}
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="17.4"
        cy="6.7"
        r="1.1"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer(){return <><div className="footer-divider"/><footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><b>VERIFY BEFORE YOU TRUST</b><p>Practical cybersecurity awareness, guidance and response.</p><div className="footer-company-registration" style={{marginTop:"16px",paddingTop:"14px",borderTop:"1px solid rgba(255,255,255,.16)",fontSize:".88rem",lineHeight:1.8}}><strong style={{display:"block",color:"#ffffff",fontWeight:850,opacity:1}}>VERIFY BEFORE YOU TRUST LTD</strong><br/><span>Registered in Nigeria · RC No. 9925172</span><br/><a href="https://icrp.cac.gov.ng/public-search/" target="_blank" rel="noreferrer" style={{display:"inline-flex",alignItems:"center",gap:"6px",marginTop:"5px",color:"#f4c65e",fontWeight:800,textDecoration:"none"}}>Verify company registration ↗</a></div></div><nav className="footer-links" aria-label="Footer navigation"><Link href="/knowledge">Knowledge</Link><Link href="/business">Business</Link><Link href="/safety">Safety</Link><Link href="/team">Meet Our Team</Link><Link href="/privacy">Privacy</Link><Link href="/consultancy">Contact Us</Link></nav><div className="footer-social" aria-label="Social media" style={{display:"flex",justifyContent:"center",alignItems:"center",gap:"24px",margin:"34px 0 22px"}}><a className="footer-social-link" href="https://www.facebook.com/verifybeforeyoutrustofficial" target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"44px",height:"44px",borderRadius:"50%",color:"#fff",background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.22)",transition:".18s ease"}}><SocialIcon type="facebook"/></a><a className="footer-social-link" href="https://whatsapp.com/channel/0029Vb8oEDm1HsppG4OU7t3M" target="_blank" rel="noreferrer" aria-label="WhatsApp" title="WhatsApp" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"44px",height:"44px",borderRadius:"50%",color:"#fff",background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.22)",transition:".18s ease"}}><SocialIcon type="whatsapp"/></a><a className="footer-social-link" href="https://www.linkedin.com/company/verifybeforeyoutrust" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"44px",height:"44px",borderRadius:"50%",color:"#fff",background:"rgba(255,255,255,.08)",border:"1px solid rgba(255,255,255,.22)",transition:".18s ease"}}><SocialIcon type="linkedin"/></a><span className="footer-social-link footer-social-disabled" aria-label="Instagram coming soon" title="Instagram. Coming soon" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:"44px",height:"44px",borderRadius:"50%",color:"#8fa4b0",background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.12)",opacity:.7}}><SocialIcon type="instagram"/></span></div><div className="footer-closing-divider" aria-hidden="true"><span/><b>◆</b><span/></div><div className="footer-bottom"><div className="footer-rule-text">STOP. <strong>VERIFY</strong> THEN TRUST.</div><span>© 2026 VERIFY BEFORE YOU TRUST. All rights reserved.</span></div></div></footer></>}
export function Hero({eyebrow,title,children}:{eyebrow:string;title:string;children?:ReactNode}){return <section className="page-hero"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{children&&<p>{children}</p>}</section>}
export function Explain({term,children}:{term:string;children:ReactNode}){return <details className="explain"><summary>{term}</summary><div>{children}</div></details>}
export function Steps({label="Click to see protection steps",children}:{label?:string;children:ReactNode}){return <details className="steps"><summary>{label}</summary><div className="steps-content">{children}</div></details>}
export function BackToSecureAccounts(){return <Link className="button secondary" href="/secure-accounts">← Back to Secure Your Accounts</Link>}
export function Card({title,children,href,className}:{title:ReactNode;children:ReactNode;href?:string;className?:string}){return <article className={className ? `card ${className}` : "card"}><h3>{title}</h3><div>{children}</div>{href&&<Link className="card-link" href={href}>Open →</Link>}</article>}
