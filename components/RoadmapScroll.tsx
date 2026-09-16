"use client";

import { useEffect, useRef, useState } from "react";

const roadmap = [
  { year: "2027", phase: "FOUNDATION", title: "Build the Foundation", description: "Make practical cybersecurity education accessible through schools, communities and the VERIFY BEFORE YOU TRUST platform.", goals: ["Expand cybersecurity awareness programmes.", "Take digital-safety education into schools and communities.", "Grow practical guides, checklists and learning resources.", "Begin building partnerships with schools, organisations and community groups."], outcome: "Help more people recognize digital danger before becoming victims." },
  { year: "2028", phase: "EXPANSION", title: "Expand the Reach", description: "Take practical cybersecurity awareness further, reaching more people and strengthening community and institutional partnerships.", goals: ["Expand school and community outreach.", "Reach more young people, families and small businesses.", "Develop more practical cybersecurity learning experiences.", "Build a growing network committed to digital safety."], target: "10,000+ Nigerians", targetDescription: "Targeted for practical cybersecurity education and awareness by the end of 2028.", outcome: "Make digital safety a normal part of everyday life." },
  { year: "2029", phase: "CAPABILITY", title: "Build Digital Confidence", description: "Move beyond awareness and help people develop the practical skills to identify, question, verify and respond to digital threats.", goals: ["Expand scenario-based cybersecurity education.", "Introduce more interactive learning and simulations.", "Help young people develop safer digital habits.", "Support organisations in strengthening cybersecurity awareness."], target: "25,000+ people", targetDescription: "Targeted to be reached through practical cybersecurity education, awareness and skills development by the end of 2029.", outcome: "Move people from knowing about cyber threats to knowing how to respond to them." },
  { year: "2030", phase: "SCALE", title: "Scale the Mission", description: "Build a growing ecosystem for practical cybersecurity education and awareness, extending the mission from Nigeria toward a wider African reach.", goals: ["Expand our reach across Africa.", "Strengthen educational and community partnerships.", "Scale practical cybersecurity education and accessible resources.", "Use real-world experience and data to continuously improve our programmes."], target: "50,000+ Africans", targetDescription: "Targeted to be reached through accessible, practical cybersecurity education and awareness by the end of 2030.", outcome: "Help build a safer, more digitally confident Africa." },
];

export default function RoadmapScroll() {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [visible, setVisible] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setVisible(current => current.includes(index) ? current : [...current, index]);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    refs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="roadmap-heading" className="roadmap-scroll">
      <div className="roadmap-inner">
        <div className="roadmap-intro">
          <div className="eyebrow roadmap-gold">OUR ROADMAP</div>
          <div className="roadmap-years">2027—2030</div>
          <h2 id="roadmap-heading">Building a safer, more digitally confident Africa.</h2>
          <p>Our journey is bigger than telling people that cyber threats exist. We aim to give people the knowledge, practical skills and confidence to recognize risks, make safer decisions and respond when things go wrong.</p>
          <div className="roadmap-phases"><span>FOUNDATION</span><b>→</b><span>EXPANSION</span><b>→</b><span>CAPABILITY</span><b>→</b><span>SCALE</span></div>
        </div>

        <div className="roadmap-track">
          {roadmap.map((item, index) => (
            <article
              key={item.year}
              data-index={index}
              ref={el => { refs.current[index] = el; }}
              className={`roadmap-item ${visible.includes(index) ? "is-visible" : ""}`}
            >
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
    </section>
  );
}
