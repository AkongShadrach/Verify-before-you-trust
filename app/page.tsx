import Link from "next/link";
import { PublicStats } from "@/components/PublicStats";
import { Building2, Compass, FileWarning, Link2, LockKeyhole, MessageCircleWarning, ShieldCheck, Siren, UserRoundCheck, WalletCards } from "lucide-react";

const actions = [
  { icon: MessageCircleWarning, title: "Suspicious message", href: "/analyzer" },
  { icon: Siren, title: "Something happened", href: "/emergency" },
  { icon: Link2, title: "Verify a link", href: "/link-checker" },
  { icon: ShieldCheck, title: "Check my security", href: "/assessment" },
  { icon: ShieldCheck, title: "Test my security", href: "/simulations" },
  { icon: WalletCards, title: "Crypto problem", href: "/crypto/troubleshooting" },
  { icon: Building2, title: "Protect my business", href: "/business" },
  { icon: LockKeyhole, title: "Protect my accounts", href: "/secure-accounts" },
  { icon: Compass, title: "I don't know where to start", href: "/verify" },
  { icon: UserRoundCheck, title: "Need professional help", href: "/consultancy" },
  { icon: FileWarning, title: "Report an incident", href: "/incidents/submit", danger: true },
];

const features = [
  { title: "Verify This", description: "Have something suspicious in front of you? Get a guided way to assess it before you act.", href: "/verify", action: "Verify something →" },
  { title: "Scam Analyzer", description: "Examine suspicious messages, offers and situations for common warning signs before acting.", href: "/analyzer", action: "Analyze a scam →" },
  { title: "Simulation Lab", description: "Practice realistic cybersecurity decisions before you face them in real life.", href: "/simulations", action: "Try a simulation →" },
  { title: "Security Emergency Center", description: "Find the safest next steps when you think something has already gone wrong.", href: "/emergency", action: "Get emergency guidance →" },
  { title: "Security Health", description: "Check your security habits and identify the areas that need the most attention.", href: "/assessment", action: "Check my security →" },
  { title: "Knowledge Center", description: "Learn practical cybersecurity concepts, explained in simple and useful terms.", href: "/knowledge", action: "Start learning →" },
];

const roadmap = [
  { year: "2027", title: "Build the Foundation", phase: "FOUNDATION", description: "Make practical cybersecurity education accessible through schools, communities and the VERIFY BEFORE YOU TRUST platform.", goals: ["Expand cybersecurity awareness programmes.", "Take digital-safety education into schools and communities.", "Grow practical guides, checklists and learning resources.", "Begin building partnerships with schools, organisations and community groups."], outcome: "Help more people recognize digital danger before becoming victims." },
  { year: "2028", title: "Expand the Reach", phase: "EXPANSION", description: "Take practical cybersecurity awareness further, reaching more people and strengthening community and institutional partnerships.", goals: ["Expand school and community outreach.", "Reach more young people, families and small businesses.", "Develop more practical cybersecurity learning experiences.", "Build a growing network committed to digital safety."], target: "10,000+ Nigerians", targetDescription: "Targeted for practical cybersecurity education and awareness by the end of 2028.", outcome: "Make digital safety a normal part of everyday life." },
  { year: "2029", title: "Build Digital Confidence", phase: "CAPABILITY", description: "Move beyond awareness and help people develop the practical skills to identify, question, verify and respond to digital threats.", goals: ["Expand scenario-based cybersecurity education.", "Introduce more interactive learning and simulations.", "Help young people develop safer digital habits.", "Support organisations in strengthening cybersecurity awareness."], target: "25,000+ people", targetDescription: "Targeted to be reached through practical cybersecurity education, awareness and skills development by the end of 2029.", outcome: "Move people from knowing about cyber threats to knowing how to respond to them." },
  { year: "2030", title: "Scale the Mission", phase: "SCALE", description: "Build a growing ecosystem for practical cybersecurity education and awareness, extending the mission from Nigeria toward a wider African reach.", goals: ["Expand our reach across Africa.", "Strengthen educational and community partnerships.", "Scale practical cybersecurity education and accessible resources.", "Use real-world experience and data to continuously improve our programmes."], target: "50,000+ Africans", targetDescription: "Targeted to be reached through accessible, practical cybersecurity education and awareness by the end of 2030.", outcome: "Help build a safer, more digitally confident Africa." },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <div className="eyebrow">CYBERSECURITY AWARENESS • GUIDANCE • RESPONSE</div>
          <h1>Something suspicious happened?<br /><span>Don&apos;t guess. Verify.</span></h1>
          <p className="lead">Practical cybersecurity guidance for scams, compromised accounts, phones, payments, crypto, privacy and business security.</p>
          <div className="actions"><Link className="button primary" href="/verify">VERIFY THIS</Link><Link className="button secondary" href="/assistant">ASK THE SECURITY ASSISTANT</Link></div>
          <b className="principle">STOP. VERIFY. THEN TRUST.</b>
        </div>
        <div className="panel">
          <small>START HERE</small><h2>What happened?</h2>
          <p>Choose the situation closest to yours. You do not need to know the cybersecurity term first.</p>
          <div className="action-grid">{actions.map((action) => { const Icon = action.icon; const dangerStyle = action.danger ? { background: "#a93535", borderColor: "#a93535", color: "#fff" } : undefined; return <Link className="action" href={action.href} key={action.title} style={dangerStyle}><span aria-hidden="true" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",color:action.danger ? "#fff" : undefined}}><Icon size={20} strokeWidth={1.9}/></span><b style={action.danger ? {color:"#fff"} : undefined}>{action.title}</b><em aria-hidden="true" style={action.danger ? {color:"#fff"} : undefined}>→</em></Link>; })}</div>
        </div>
      </section>
      <div className="trust">Practical · Beginner-friendly · Nigeria + Africa aware · Safety-first · Human escalation</div>
      <section className="section">
        <div className="section-intro"><div><div className="eyebrow">THE PLATFORM</div><h2>From uncertainty to a safer next step.</h2></div><p>Understand the risk, explain it clearly, take a safer action, then practice and improve.</p></div>
        <div className="grid">{features.map((feature) => <Link className="card" href={feature.href} key={feature.title}><h3>{feature.title}</h3><p>{feature.description}</p><strong>{feature.action}</strong></Link>)}</div>
      </section>
      <section className="section">
        <div className="card" style={{borderTop:"4px solid #0b4f71",background:"#f8fbfc"}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:"1rem",flexWrap:"wrap"}}>
            <div style={{width:"3.5rem",height:"3.5rem",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"0.8rem",background:"#eef7f8",color:"#0b4f71",flexShrink:0}}><LockKeyhole size={29} strokeWidth={1.8} aria-hidden="true"/></div>
            <div style={{flex:1,minWidth:"240px"}}><div className="eyebrow">PROTECT WHAT MATTERS</div><h2 style={{marginTop:"0.35rem"}}>Secure Your Accounts</h2><p>Protect your banking, social media, email, crypto/Web3, password manager and cloud-storage accounts with practical, step-by-step guidance.</p><div className="actions"><Link className="button primary" href="/secure-accounts">SECURE MY ACCOUNTS →</Link></div></div>
          </div>
        </div>
      </section>
      <PublicStats />

      <section aria-labelledby="roadmap-heading" style={{background:"#080b09",color:"#f5f3ed",padding:"72px 20px",borderTop:"1px solid #1c211e",borderBottom:"1px solid #1c211e"}}>
        <div style={{maxWidth:"980px",margin:"0 auto"}}>
          <div style={{paddingBottom:"54px"}}>
            <div className="eyebrow" style={{color:"#f4b400",marginBottom:"12px"}}>OUR ROADMAP</div>
            <div style={{fontSize:"clamp(3.1rem,12vw,7rem)",fontWeight:900,lineHeight:.82,letterSpacing:"-.075em",color:"#f5f3ed"}}>2027—2030</div>
            <h2 id="roadmap-heading" style={{fontSize:"clamp(1.55rem,4vw,2.8rem)",lineHeight:1.05,letterSpacing:"-.045em",margin:"24px 0 0",color:"#f5f3ed",maxWidth:"780px"}}>Building a safer, more digitally confident Africa.</h2>
          </div>

          <div style={{borderTop:"1px solid #292f2b",paddingTop:"38px"}}>
            <p style={{maxWidth:"760px",fontSize:"clamp(1rem,2.4vw,1.25rem)",lineHeight:1.7,color:"#c9d0cc",margin:"0 0 42px"}}>Our journey is bigger than telling people that cyber threats exist. We aim to give people the knowledge, practical skills and confidence to recognize risks, make safer decisions and respond when things go wrong.</p>

            <div style={{display:"flex",flexWrap:"wrap",gap:"10px",marginBottom:"12px",color:"#f4b400",fontSize:".7rem",letterSpacing:".12em",fontWeight:900}}>
              <span>FOUNDATION</span><span aria-hidden="true">→</span><span>EXPANSION</span><span aria-hidden="true">→</span><span>CAPABILITY</span><span aria-hidden="true">→</span><span>SCALE</span>
            </div>

            <div style={{display:"grid",gap:"0"}}>
              {roadmap.map((item, index) => (
                <article key={item.year} style={{display:"grid",gridTemplateColumns:"minmax(92px,150px) 1fr",gap:"28px",padding:"58px 0",borderTop:"1px solid #292f2b",position:"relative"}}>
                  <div style={{position:"relative"}}>
                    <div style={{color:"#f4b400",fontSize:"clamp(1.3rem,2.5vw,1.7rem)",fontWeight:900,letterSpacing:"-.02em",position:"sticky",top:"90px"}}>{item.year}</div>
                  </div>
                  <div>
                    <div style={{color:"#f4b400",fontSize:".68rem",letterSpacing:".15em",fontWeight:900,marginBottom:"10px"}}>{item.phase}</div>
                    <h3 style={{margin:"0 0 16px",fontSize:"clamp(1.65rem,4vw,2.8rem)",lineHeight:1.02,letterSpacing:"-.045em",textTransform:"uppercase",color:"#f5f3ed"}}>{item.title}</h3>
                    <p style={{margin:"0 0 22px",fontSize:"clamp(1rem,2.2vw,1.12rem)",lineHeight:1.75,color:"#c9d0cc",maxWidth:"720px"}}>{item.description}</p>
                    <ul style={{margin:"0",paddingLeft:"1.25rem",display:"grid",gap:"10px",fontSize:".98rem",lineHeight:1.6,fontWeight:500,color:"#ffffff"}}>{item.goals.map((goal) => <li key={goal} style={{color:"#ffffff"}}><span style={{color:"#ffffff"}}>{goal}</span></li>)}</ul>
                    {item.target && (
                      <div style={{marginTop:"28px",padding:"20px 22px",background:"#121713",border:"1px solid #2a302c"}}>
                        <div style={{color:"#f4b400",fontSize:".65rem",letterSpacing:".14em",fontWeight:900,marginBottom:"8px"}}>TARGET</div>
                        <div style={{fontSize:"clamp(1.8rem,5vw,3.2rem)",fontWeight:900,lineHeight:1,letterSpacing:"-.055em",color:"#f5f3ed"}}>{item.target}</div>
                        <p style={{margin:"9px 0 0",fontSize:".9rem",lineHeight:1.5,color:"#c9d0cc"}}>{item.targetDescription}</p>
                      </div>
                    )}
                    <div style={{marginTop:"24px",padding:"17px 19px",borderLeft:"3px solid #f4b400",background:"#101512"}}>
                      <div style={{color:"#f4b400",fontSize:".65rem",letterSpacing:".14em",fontWeight:900,marginBottom:"7px"}}>OUR GOAL</div>
                      <strong style={{display:"block",fontSize:"1rem",lineHeight:1.5,color:"#f5f3ed"}}>{item.outcome}</strong>
                    </div>
                  </div>
                  {index < roadmap.length - 1 && <div aria-hidden="true" style={{position:"absolute",left:"44px",bottom:"-1px",height:"1px",width:"12px",background:"#f4b400"}} />}
                </article>
              ))}
            </div>

            <div style={{textAlign:"center",padding:"58px 0 18px",borderTop:"1px solid #292f2b",marginTop:"8px"}}>
              <div className="eyebrow" style={{color:"#f4b400"}}>THE FUTURE WE ARE BUILDING</div>
              <h3 style={{maxWidth:"760px",margin:"18px auto 14px",fontSize:"clamp(1.8rem,4.5vw,3.4rem)",lineHeight:1.05,letterSpacing:"-.055em",color:"#f5f3ed"}}>Cybersecurity education should not be a privilege reserved for experts.</h3>
              <p style={{color:"#c9d0cc",fontSize:"1rem",lineHeight:1.6}}>It should be understandable, practical and accessible to everyone.</p>
              <div style={{marginTop:"28px",fontSize:"clamp(1.55rem,5vw,3.6rem)",fontWeight:900,lineHeight:1,letterSpacing:"-.06em",color:"#f4b400"}}>VERIFY BEFORE YOU TRUST</div>
              <p style={{color:"#8f9b94",fontSize:".82rem",marginTop:"12px"}}>Building the knowledge to stay safer in a connected world.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="dark" style={{borderTop:"5px solid #f4b400",background:"#171b18",paddingTop:"72px"}}><div><div className="eyebrow gold">THE RULE</div><h2>Urgency is not proof.</h2><p>When money, passwords, codes, recovery phrases or access are involved, slow down and verify through a trusted channel.</p></div><div className="rule">VERIFY<br />BEFORE<br />YOU TRUST.</div></section>
    </main>
  );
}
