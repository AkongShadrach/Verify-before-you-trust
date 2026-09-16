"use client";

import { useEffect, useRef, useState } from "react";

const roadmap = [
  { year: "2027", phase: "FOUNDATION", title: "Build the Foundation", description: "Make practical cybersecurity education accessible through schools, communities and the VERIFY BEFORE YOU TRUST platform.", goals: ["Expand cybersecurity awareness programmes.", "Take digital-safety education into schools and communities.", "Grow practical guides, checklists and learning resources.", "Begin building partnerships with schools, organisations and community groups."], outcome: "Help more people recognize digital danger before becoming victims." },
  { year: "2028", phase: "EXPANSION", title: "Expand the Reach", description: "Take practical cybersecurity awareness further, reaching more people and strengthening community and institutional partnerships.", goals: ["Expand school and community outreach.", "Reach more young people, families and small businesses.", "Develop more practical cybersecurity learning experiences.", "Build a growing network committed to digital safety."], target: "10,000+ Nigerians", targetDescription: "Targeted for practical cybersecurity education and awareness by the end of 2028.", outcome: "Make digital safety a normal part of everyday life." },
  { year: "2029", phase: "CAPABILITY", title: "Build Digital Confidence", description: "Move beyond awareness and help people develop the practical skills to identify, question, verify and respond to digital threats.", goals: ["Expand scenario-based cybersecurity education.", "Introduce more interactive learning and simulations.", "Help young people develop safer digital habits.", "Support organisations in strengthening cybersecurity awareness."], target: "25,000+ people", targetDescription: "Targeted to be reached through practical cybersecurity education, awareness and skills development by the end of 2029.", outcome: "Move people from knowing about cyber threats to knowing how to respond to them." },
  { year: "2030", phase: "SCALE", title: "Scale the Mission", description: "Build a growing ecosystem for practical cybersecurity education and awareness, extending the mission from Nigeria toward a wider African reach.", goals: ["Expand our reach across Africa.", "Strengthen educational and community partnerships.", "Scale practical cybersecurity education and accessible resources.", "Use real-world experience and data to continuously improve our programmes."], target: "50,000+ Africans", targetDescription: "Targeted to be reached through accessible, practical cybersecurity education and awareness by the end of 2030.", outcome: "Help build a safer, more digitally confident Africa." },
];

export default function RoadmapScroll() {
  const [expanded, setExpanded] = useState(false);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [visible, setVisible] = useState<number[]>([]);

  useEffect(() => {
    if (!expanded) {
      setVisible([]);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setVisible(current => current.includes(index) ? current : [...current, index]);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 18% 0px" }
    );

    refs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, [expanded]);

  const toggleRoadmap = () => {
    setExpanded(current => !current);
  };

  return (
    <section aria-labelledby="roadmap-heading" className="roadmap-scroll">
      <div className="roadmap-inner">
        <div className="roadmap-intro">
          <div className="eyebrow roadmap-gold">OUR ROADMAP</div>
          <div className="roadmap-years">2027—2030</div>
          <h2 id="roadmap-heading">Building a safer, more digitally confident Africa.</h2>
          <p>Our journey is bigger than telling people that cyber threats exist. We aim to give people the knowledge, practical skills and confidence to recognize risks, make safer decisions and respond when things go wrong.</p>
          <div className="roadmap-phases"><span>FOUNDATION</span><b>→</b><span>EXPANSION</span><b>→</b><span>CAPABILITY</span><b>→</b><span>SCALE</span></div>
          <button
            type="button"
            className="roadmap-toggle"
            onClick={toggleRoadmap}
            aria-expanded={expanded}
            aria-controls="roadmap-details"
          >
            <span>{expanded ? "HIDE ROADMAP" : "VIEW ROADMAP"}</span>
            <span className="roadmap-toggle-icon" aria-hidden="true">{expanded ? "↑" : "↓"}</span>
          </button>
        </div>

        {expanded && (
          <div id="roadmap-details" className="roadmap-details">
            <div className="roadmap-track">
              {roadmap.map((item, index) => (
                <article key={item.year} data-index={index} ref={el => { refs.current[index] = el; }} className={`roadmap-item ${visible.includes(index) ? "is-visible" : ""}`}>
                  <div className="roadmap-year"><span>{item.year}</span><small>{item.phase}</small></div>
                  <div className="roadmap-content">
                    <div className="roadmap-phase">{item.phase}</div>
                    <h3>{item.title}</h3>
                    <p className="roadmap-description">{item.description}</p>
                    <ul>{item.goals.map(goal => <li key={goal}>{goal}</li>)}</ul>
                    {item.target && <div className="roadmap-target"><div className="roadmap-label">TARGET</div><strong>{item.target}</strong><p>{item.targetDescription}</p></div>}
                    <div className="roadmap-outcome"><div className="roadmap-label">OUR GOAL</div><strong>{item.outcome}</strong></div>
                  </div>
                </article>
              ))}
            </div>

            <div className="roadmap-future">
              <div className="eyebrow roadmap-gold">THE FUTURE WE ARE BUILDING</div>
              <h3>Cybersecurity education should not be a privilege reserved for experts.</h3>
              <p>It should be understandable, practical and accessible to everyone.</p>
              <div className="roadmap-signature">VERIFY BEFORE YOU TRUST</div>
              <small>Building the knowledge to stay safer in a connected world.</small>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .roadmap-scroll { background:#080b09; color:#f5f3ed; padding:72px 20px; border-top:1px solid #1c211e; border-bottom:1px solid #1c211e; overflow:hidden; }
        .roadmap-inner { max-width:980px; margin:0 auto; }
        .roadmap-intro { padding-bottom:54px; }
        .roadmap-gold { color:#f4b400; }
        .roadmap-years { font-size:clamp(3.1rem,12vw,7rem); font-weight:900; line-height:.82; letter-spacing:-.075em; color:#f5f3ed; }
        .roadmap-intro h2 { font-size:clamp(1.55rem,4vw,2.8rem); line-height:1.05; letter-spacing:-.045em; margin:24px 0 0; max-width:780px; color:#f5f3ed; }
        .roadmap-intro > p { max-width:760px; font-size:clamp(1rem,2.4vw,1.25rem); line-height:1.7; color:#c9d0cc; margin:38px 0 42px; padding-top:38px; border-top:1px solid #292f2b; }
        .roadmap-phases { display:flex; flex-wrap:wrap; gap:10px; align-items:center; color:#f4b400; font-size:.7rem; letter-spacing:.12em; font-weight:900; }
        .roadmap-phases b { font-weight:900; }
        .roadmap-toggle { margin-top:30px; min-height:48px; padding:13px 18px; border:1px solid #f4b400; border-radius:999px; background:transparent; color:#f4b400; display:inline-flex; align-items:center; gap:12px; font:inherit; font-size:.72rem; font-weight:900; letter-spacing:.12em; cursor:pointer; transition:background .2s ease, color .2s ease, transform .2s ease; }
        .roadmap-toggle:hover { background:#f4b400; color:#080b09; }
        .roadmap-toggle:focus-visible { outline:2px solid #f5f3ed; outline-offset:4px; }
        .roadmap-toggle:active { transform:translateY(1px); }
        .roadmap-toggle-icon { font-size:1rem; line-height:1; }
        .roadmap-details { animation:roadmap-open .45s ease both; }
        @keyframes roadmap-open { from { opacity:.45; } to { opacity:1; } }
        .roadmap-track { border-top:1px solid #292f2b; }
        .roadmap-item { display:grid; grid-template-columns:minmax(92px,150px) 1fr; gap:28px; padding:76px 0; border-bottom:1px solid #292f2b; opacity:0; transform:translateY(70px); transition:opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1); }
        .roadmap-item.is-visible { opacity:1; transform:translateY(0); }
        .roadmap-year span { display:block; color:#f4b400; font-size:clamp(1.35rem,2.7vw,1.8rem); font-weight:900; letter-spacing:-.02em; position:sticky; top:96px; }
        .roadmap-year small { display:block; margin-top:10px; color:#6f7a73; font-size:.6rem; font-weight:900; letter-spacing:.12em; }
        .roadmap-phase { color:#f4b400; font-size:.68rem; letter-spacing:.15em; font-weight:900; margin-bottom:10px; }
        .roadmap-content h3 { margin:0 0 16px; font-size:clamp(1.65rem,4vw,2.8rem); line-height:1.02; letter-spacing:-.045em; text-transform:uppercase; color:#f5f3ed; }
        .roadmap-description { margin:0 0 22px; font-size:clamp(1rem,2.2vw,1.12rem); line-height:1.75; color:#c9d0cc; max-width:720px; }
        .roadmap-content ul { margin:0; padding-left:1.25rem; display:grid; gap:10px; font-size:.98rem; line-height:1.6; font-weight:500; color:#fff; }
        .roadmap-content li { color:#fff; }
        .roadmap-target { margin-top:28px; padding:20px 22px; background:#121713; border:1px solid #2a302c; }
        .roadmap-label { color:#f4b400; font-size:.65rem; letter-spacing:.14em; font-weight:900; margin-bottom:8px; }
        .roadmap-target strong { display:block; font-size:clamp(1.8rem,5vw,3.2rem); font-weight:900; line-height:1; letter-spacing:-.055em; color:#f5f3ed; }
        .roadmap-target p { margin:9px 0 0; font-size:.9rem; line-height:1.5; color:#c9d0cc; }
        .roadmap-outcome { margin-top:24px; padding:17px 19px; border-left:3px solid #f4b400; background:#101512; }
        .roadmap-outcome strong { display:block; font-size:1rem; line-height:1.5; color:#f5f3ed; }
        .roadmap-future { text-align:center; padding:58px 0 18px; }
        .roadmap-future h3 { max-width:760px; margin:18px auto 14px; font-size:clamp(1.8rem,4.5vw,3.4rem); line-height:1.05; letter-spacing:-.055em; color:#f5f3ed; }
        .roadmap-future p { color:#c9d0cc; font-size:1rem; line-height:1.6; }
        .roadmap-signature { margin-top:28px; font-size:clamp(1.55rem,5vw,3.6rem); font-weight:900; line-height:1; letter-spacing:-.06em; color:#f4b400; }
        .roadmap-future small { display:block; color:#8f9b94; font-size:.82rem; margin-top:12px; }
        @media (max-width:700px) {
          .roadmap-scroll { padding:56px 20px; }
          .roadmap-intro { padding-bottom:42px; }
          .roadmap-years { font-size:clamp(3rem,18vw,5rem); }
          .roadmap-phases { gap:8px; line-height:1.8; }
          .roadmap-toggle { width:100%; justify-content:center; }
          .roadmap-item { grid-template-columns:1fr; gap:14px; padding:64px 0; }
          .roadmap-year { display:flex; align-items:baseline; justify-content:space-between; gap:12px; }
          .roadmap-year span { position:static; font-size:2rem; }
          .roadmap-year small { margin-top:0; }
          .roadmap-content h3 { font-size:clamp(1.7rem,9vw,2.35rem); }
          .roadmap-description { font-size:1.05rem; line-height:1.72; }
          .roadmap-content ul { font-size:1rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .roadmap-details { animation:none; }
          .roadmap-item { opacity:1; transform:none; transition:none; }
        }
      `}</style>
    </section>
  );
}
