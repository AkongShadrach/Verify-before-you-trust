"use client";

import Image from "next/image";
import styles from "./mission-scene.module.css";

type SceneKind = "city" | "office" | "bank" | "home" | "port" | "digital";

function getSceneKind(text: string): SceneKind {
  const value = text.toLowerCase();
  if (/romance|dating|partner|boyfriend|girlfriend|family|relative|home|neighbor|house/.test(value)) return "home";
  if (/bank|payment|invoice|transfer|account|financial|investment|wallet|crypto|refund/.test(value)) return "bank";
  if (/port harcourt|shipping|warehouse|delivery|logistics|supplier|port/.test(value)) return "port";
  if (/office|meeting|boss|manager|colleague|human resources|payroll|workplace|business email/.test(value)) return "office";
  if (/government|official|abuja|agency|police|authority|court|permit/.test(value)) return "city";
  if (/website|social media|online|password|login|profile|account takeover|cyber|digital/.test(value)) return "digital";
  return "office";
}

const sceneCopy: Record<SceneKind, { location: string; atmosphere: string; marker: string }> = {
  city: { location: "Civic district", atmosphere: "A formal request. An identity that still needs checking.", marker: "PUBLIC SERVICES" },
  office: { location: "Business office", atmosphere: "A familiar workplace. A request that deserves independent verification.", marker: "WORKPLACE" },
  bank: { location: "Financial district", atmosphere: "Money is on the line. Pause and verify the details.", marker: "FINANCIAL SECURITY" },
  home: { location: "Residential setting", atmosphere: "Trust can feel personal. Confirm the person behind the message.", marker: "PERSONAL TRUST" },
  port: { location: "Commercial logistics zone", atmosphere: "A delivery or supplier request can hide a costly change.", marker: "COMMERCE & LOGISTICS" },
  digital: { location: "Connected world", atmosphere: "A convincing screen is not proof of a genuine account.", marker: "DIGITAL IDENTITY" },
};

export default function MissionScene({ title, briefing, scenario, challengeTitle }: {
  title: string;
  briefing?: string | null;
  scenario?: string | null;
  challengeTitle?: string | null;
}) {
  const kind = getSceneKind([title, briefing, scenario, challengeTitle].filter(Boolean).join(" "));
  const copy = sceneCopy[kind];

  return (
    <section className={`${styles.scene} ${styles[kind]}`} aria-label={`Mission scene: ${copy.location}`}>
      <div className={styles.skyline} aria-hidden="true">
        <span className={styles.buildingOne} /><span className={styles.buildingTwo} />
        <span className={styles.buildingThree} /><span className={styles.buildingFour} />
        <span className={styles.windowGlow} />
      </div>
      <div className={styles.sceneTop}>
        <span className={styles.sceneMarker}><i /> {copy.marker}</span>
        <span className={styles.sceneLocation}>{copy.location}</span>
      </div>
      <div className={styles.sceneBody}>
        <div className={styles.sceneNarrative}>
          <span className={styles.sceneEyebrow}>FIELD ENVIRONMENT</span>
          <h2>{title}</h2>
          <p>{copy.atmosphere}</p>
        </div>
        <div className={styles.characterStage} aria-label="Mission team">
          <div className={styles.characterShadow} />
          <div className={`${styles.character} ${styles.characterAlex}`}><Image src="/character/alex-fullbody.png" alt="Alex, mission team member" width={150} height={270} priority={false} /></div>
          <div className={`${styles.character} ${styles.characterAkong}`}><Image src="/character/akong-fullbody.png" alt="Akong, mission lead" width={170} height={300} priority={false} /></div>
          <div className={`${styles.character} ${styles.characterJulia}`}><Image src="/character/julia-fullbody.png" alt="Julia, mission team member" width={145} height={265} priority={false} /></div>
        </div>
      </div>
      <div className={styles.sceneFooter}><span className={styles.liveDot} /> SCENE ADAPTS TO THE ACTIVE MISSION <span className={styles.footerDivider} /> STAY OBSERVANT</div>
    </section>
  );
}
