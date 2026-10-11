"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Volume2, VolumeX, ShieldCheck, Eye, RotateCcw } from "lucide-react";
import styles from "./experience.module.css";

const GAME_AVATAR_KEY = "vbyt-game-avatar-v1";

const gameAvatars = [
  { id: "alex", name: "Alex", style: "The Scam Defender", motto: "Spot the deception. Protect what matters.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&h=650&q=85" },
  { id: "jordan", name: "Jordan", style: "The Scam Spotter", motto: "Every red flag tells a story.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&h=650&q=85" },
  { id: "sam", name: "Sam", style: "The Cyber Guardian", motto: "Stay alert. Stay secure. Stay one step ahead.", image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=500&h=650&q=85" },
];

const introLines = [
  "It starts with a message from someone who seems familiar.",
  "They know your name. Their profile looks convincing.",
  "They say they need a quick favour, and there is no time to explain.",
  "Your mission: pause, verify, and decide what happens next.",
];

const choices = [
  {
    label: "Reply immediately. They seem to know me.",
    outcome: "You have given an unverified person an opening.",
    lesson: "A familiar name, photo, or personal detail can be copied or collected. Familiarity is not proof of identity.",
    safe: false,
  },
  {
    label: "Ask what they need, but share no private information.",
    outcome: "You slow the conversation down, but the identity is still unverified.",
    lesson: "Avoid sharing information or acting on pressure. Continue only after verifying who is contacting you.",
    safe: false,
  },
  {
    label: "Contact the person through a number or channel I already trust.",
    outcome: "Good call. You verify the person independently before taking action.",
    lesson: "Use a separate, trusted channel. Do not rely on contact details or links supplied in the suspicious message.",
    safe: true,
  },
];

export default function InteractiveExperiencePage() {
  const [stage, setStage] = useState<"avatar" | "intro" | "decision" | "outcome">("avatar");
  const [avatarId, setAvatarId] = useState<string>("alex");
  const [lineIndex, setLineIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    try {
      const savedAvatar = window.localStorage.getItem(GAME_AVATAR_KEY);
      if (savedAvatar && gameAvatars.some((avatar) => avatar.id === savedAvatar)) {
        setAvatarId(savedAvatar);
        setStage("intro");
      }
    } catch {
      // The avatar picker still works for this session if storage is unavailable.
    }
  }, []);

  const chooseAvatar = (id: string) => {
    setAvatarId(id);
    try {
      window.localStorage.setItem(GAME_AVATAR_KEY, id);
    } catch {
      // Continue for this session if browser storage is unavailable.
    }
    setLineIndex(0);
    setSelected(null);
    setStage("intro");
  };

  const selectedAvatar = gameAvatars.find((avatar) => avatar.id === avatarId) ?? gameAvatars[0];

  useEffect(() => {
    if (stage !== "intro" || lineIndex >= introLines.length) return;
    const timer = window.setTimeout(() => setLineIndex((value) => value + 1), 2500);
    return () => window.clearTimeout(timer);
  }, [stage, lineIndex]);

  const beginDecision = () => setStage("decision");
  const reset = () => { setStage("intro"); setLineIndex(0); setSelected(null); };

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/missions" className={styles.back}><ArrowLeft size={16} /> Mission Center</Link>
        <div className={styles.brand}><span className={styles.brandIcon}><ShieldCheck size={19} /></span><span>VERIFY BEFORE YOU TRUST<small>INTERACTIVE CYBER ADVENTURE</small></span></div>
        <button className={styles.soundButton} onClick={() => setSoundOn((value) => !value)} aria-pressed={soundOn} title={soundOn ? "Sound on" : "Sound off"}>{soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}<span>{soundOn ? "Sound on" : "Sound off"}</span></button>
      </header>

      <section className={styles.stage}>
        <div className={styles.sceneGlow} aria-hidden="true" />
        <div className={styles.sceneGrid} aria-hidden="true" />
        <div className={styles.missionTag}><span className={styles.liveDot} /> PILOT MISSION <b>01</b></div>
        {stage === "avatar" && (
          <div className={styles.avatarPicker}>
            <p className={styles.kicker}>YOUR IN-GAME IDENTITY</p>
            <h1>Choose the face that represents you.</h1>
            <p className={styles.avatarIntro}>Every great cyber defender has a style. Choose your identity and enter the mission. This is your game character, separate from your account profile photo, and it will stay consistent across missions on this device.</p>
            <div className={styles.avatarGrid}>
              {gameAvatars.map((avatar) => (
                <button key={avatar.id} type="button" className={`${styles.avatarOption} ${avatarId === avatar.id ? styles.avatarOptionSelected : ""}`} onClick={() => setAvatarId(avatar.id)} aria-pressed={avatarId === avatar.id}>
                  <span className={styles.avatarPortrait} style={{ backgroundImage: `url(${avatar.image})` }} />
                  <span className={styles.avatarName}>{avatar.name}</span>
                  <span className={styles.avatarStyle}>{avatar.style}</span>
                  <span className={styles.avatarMotto}>“{avatar.motto}”</span>
                  {avatarId === avatar.id && <span className={styles.avatarChosen}>SELECTED</span>}
                </button>
              ))}
            </div>
            <button type="button" className={styles.primaryButton} onClick={() => chooseAvatar(avatarId)}>Use this character <ArrowRight size={18} /></button>
            <p className={styles.avatarNote}>You can change your game identity later. It does not change your account profile.</p>
          </div>
        )}

        {stage === "intro" && (
          <div className={styles.introScene}>
            <div className={styles.photoScene}>
              <div className={`${styles.photoPanel} ${styles.scammerPanel}`}>
                <div className={`${styles.personPhoto} ${styles.scammerPhoto}`} style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049404913-2005c02245fa?auto=format&fit=crop&fm=jpg&q=85&w=1200)" }} role="img" aria-label="Realistic hooded anonymous figure using a laptop, representing an unverified contact" />
                <span className={styles.maskHood} aria-hidden="true" />
                <span className={styles.hackerLaptop} aria-hidden="true"><span /></span>
                <span className={styles.characterLabel}>UNKNOWN CONTACT</span>
                <span className={styles.scammerFlag}>UNVERIFIED</span>
              </div>
              <div className={styles.photoDivider} aria-hidden="true" />
              <div className={styles.photoPanel}>
                <div className={styles.personPhoto} style={{ backgroundImage: `url(${selectedAvatar.image})` }} role="img" aria-label={`Selected player avatar: ${selectedAvatar.name}`} />
                <span className={styles.characterLabel}>YOU · {selectedAvatar.name.toUpperCase()}</span>
                <span className={styles.playerIdentity}>{selectedAvatar.style}</span>
              </div>
            </div>
            <div className={styles.storyText} aria-live="polite">
              <p className={styles.kicker}>THE UNFAMILIAR FRIEND</p>
              <h1>{lineIndex === 0 ? "A message arrives." : lineIndex === 1 ? "Something feels familiar." : lineIndex === 2 ? "There is pressure to act." : "What will you do?"}</h1>
              <p className={styles.storyLine}>{introLines[Math.min(lineIndex, introLines.length - 1)]}</p>
              <div className={styles.lineProgress} aria-label={`Introduction ${Math.min(lineIndex + 1, introLines.length)} of ${introLines.length}`}>{introLines.map((_, i) => <span key={i} className={i <= lineIndex ? styles.lineActive : ""} />)}</div>
            </div>
            <div className={styles.introActions}>
              <button className={styles.skipButton} onClick={() => setStage("avatar")}><RotateCcw size={15} /> Change game identity</button>
              <button className={styles.skipButton} onClick={beginDecision}>Skip introduction <ArrowRight size={16} /></button>
              {lineIndex >= introLines.length && <button className={styles.primaryButton} onClick={beginDecision}>Enter the scenario <ArrowRight size={18} /></button>}
            </div>
          </div>
        )}

        {stage === "decision" && (
          <div className={styles.decisionScene}>
            <div className={styles.chapter}><span>INCOMING MESSAGE</span><span>01 / 03</span></div>
            <div className={styles.messageCard}>
              <div className={styles.messageAvatar} role="img" aria-label="Hooded anonymous profile photo for an unverified contact" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049404913-2005c02245fa?auto=format&fit=crop&fm=jpg&q=85&w=240)" }} /><div className={styles.messageMeta}><strong>“Hey, it’s me”</strong><span>Unknown number · Just now</span></div><span className={styles.messageBadge}>UNVERIFIED</span>
              <p>Hi! I changed my number. I need a quick favour, please. Can you help me urgently? I’ll explain later.</p>
              <div className={styles.messageFooter}><span>Message received</span><span className={styles.typingDots}><i /><i /><i /></span></div>
            </div>
            <div className={styles.question}><span className={styles.kicker}>YOUR DECISION</span><h1>What is the safest next move?</h1><p>Choose carefully. Your decision changes how this situation unfolds.</p></div>
            <div className={styles.choiceList}>{choices.map((choice, index) => <button key={choice.label} className={`${styles.choice} ${selected === index ? styles.choiceSelected : ""}`} onClick={() => setSelected(index)}><span className={styles.choiceLetter}>{String.fromCharCode(65 + index)}</span><span>{choice.label}</span><span className={styles.choiceArrow}><ArrowRight size={17} /></span></button>)}</div>
            <button className={styles.primaryButton} disabled={selected === null} onClick={() => setStage("outcome")}>Confirm decision <ArrowRight size={18} /></button>
          </div>
        )}

        {stage === "outcome" && selected !== null && (
          <div className={styles.outcomeScene}>
            <div className={`${styles.outcomeIcon} ${choices[selected].safe ? styles.outcomeSafe : styles.outcomeWarning}`}>{choices[selected].safe ? <ShieldCheck size={32} /> : <Eye size={32} />}</div>
            <p className={styles.kicker}>{choices[selected].safe ? "THREAT AVOIDED" : "DECISION CONSEQUENCE"}</p>
            <h1>{choices[selected].outcome}</h1>
            <div className={styles.lessonCard}><div className={styles.lessonLabel}>SECURITY INSIGHT</div><p>{choices[selected].lesson}</p></div>
            <div className={styles.reward}><span className={styles.rewardMark}>✦</span><div><strong>{choices[selected].safe ? "+100 XP · Safe decision" : "+25 XP · Learning earned"}</strong><small>Mission 1 pilot · The Unfamiliar Friend</small></div></div>
            <div className={styles.outcomeActions}><button className={styles.secondaryButton} onClick={reset}><RotateCcw size={16} /> Replay introduction</button><button className={styles.primaryButton} onClick={beginDecision}>Try another decision <ArrowRight size={18} /></button></div>
          </div>
        )}
      </section>
      <footer className={styles.footer}><span>TRAIN YOUR INSTINCTS. VERIFY BEFORE YOU TRUST.</span><span>PROTOTYPE PREVIEW · PROGRESS NOT SAVED</span></footer>
    </main>
  );
}
