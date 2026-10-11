"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Volume2, VolumeX, ShieldCheck, Eye, RotateCcw, CheckCircle2, XCircle, Trophy } from "lucide-react";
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

const missionQuestions = [
  {
    title: "What is the safest next move?",
    prompt: "The sender says they changed their number and urgently need help.",
    message: "Hi! I changed my number. I need a quick favour, please. Can you help me urgently? I’ll explain later.",
    choices: [
      { label: "Reply immediately. They seem to know me.", safe: false, outcome: "You gave an unverified contact an opening.", lesson: "A familiar name, photo, or personal detail is not proof of identity." },
      { label: "Ask what they need, but share no private information.", safe: false, outcome: "You slowed things down, but the identity is still unverified.", lesson: "Questions can help, but verification must happen through a trusted channel." },
      { label: "Contact the person through a number or channel I already trust.", safe: true, outcome: "Good call. You verify the person independently.", lesson: "Use a separate trusted channel. Never rely only on contact details supplied by a suspicious message." },
    ],
  },
  {
    title: "How should you verify the identity?",
    prompt: "The new number asks you to confirm that you are really speaking to your friend.",
    message: "It’s definitely me. Just save this new number. Don’t call my old line because I can’t access it right now.",
    choices: [
      { label: "Call the old number or use another trusted contact route.", safe: true, outcome: "You avoided letting the suspicious contact control the verification process.", lesson: "Independent verification works best when you choose the trusted route yourself." },
      { label: "Ask them for a photo of their ID on WhatsApp.", safe: false, outcome: "You moved the verification into the same untrusted channel.", lesson: "Documents, screenshots, and profile details can be stolen or manipulated." },
      { label: "Trust the explanation because it sounds believable.", safe: false, outcome: "A convincing story replaced actual verification.", lesson: "A believable explanation is still only a claim until independently verified." },
    ],
  },
  {
    title: "What should you do with the payment request?",
    prompt: "The contact now asks for a small transfer and promises to repay you later.",
    message: "Please send ₦25,000 to this account. I’m locked out of my banking app. I’ll pay you back tonight.",
    choices: [
      { label: "Send it because the amount is small and they promised to repay.", safe: false, outcome: "You allowed urgency and a promise to replace verification.", lesson: "Never transfer money simply because a request feels urgent or familiar." },
      { label: "Refuse the transfer until the person is independently verified.", safe: true, outcome: "You protected your money while the identity remained uncertain.", lesson: "Pause financial requests and verify the person using a trusted route before paying." },
      { label: "Ask them to send another bank account instead.", safe: false, outcome: "You changed the destination without solving the identity problem.", lesson: "Changing an account number does not make an unverified request trustworthy." },
    ],
  },
  {
    title: "A new link arrives. What now?",
    prompt: "The contact says verification is ready and sends you a link to complete it.",
    message: "Use this quick link to confirm your account. It will only take 30 seconds: verify-now.example",
    choices: [
      { label: "Open the link quickly so the issue can be resolved.", safe: false, outcome: "You followed a link supplied by the suspicious contact.", lesson: "Unexpected links can lead to phishing pages, malware, or fake login screens." },
      { label: "Ask them to send the link again from their old account.", safe: false, outcome: "You kept the conversation inside an unverified flow.", lesson: "Do not let the sender define the verification process for you." },
      { label: "Do not open it. Verify the situation through a trusted route first.", safe: true, outcome: "You stopped a possible phishing attempt before it reached your account.", lesson: "When a message creates urgency, verify independently before opening links or entering credentials." },
    ],
  },
  {
    title: "What is the best final action?",
    prompt: "Your trusted contact confirms that the original account was not hacked and the new number is fake.",
    message: "It wasn’t me. Someone has been pretending to be me. Please report the number and warn anyone they contacted.",
    choices: [
      { label: "Block and report the suspicious number, then preserve the evidence.", safe: true, outcome: "Mission accomplished. You stopped the scam and preserved useful evidence.", lesson: "Report, block, and preserve messages, numbers, links, and transaction details when appropriate." },
      { label: "Delete everything immediately so you can forget about it.", safe: false, outcome: "You removed evidence that could help a report or investigation.", lesson: "Preserve relevant evidence before deleting or resetting anything." },
      { label: "Keep chatting with the scammer to find out who they are.", safe: false, outcome: "You kept the scammer engaged and increased your exposure.", lesson: "Once the threat is confirmed, disengage safely and use the proper reporting route." },
    ],
  },
];

export default function InteractiveExperiencePage() {
  const [stage, setStage] = useState<"avatar" | "intro" | "decision" | "outcome" | "complete">("avatar");
  const [avatarId, setAvatarId] = useState("alex");
  const [lineIndex, setLineIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);

  useEffect(() => {
    try {
      const savedAvatar = window.localStorage.getItem(GAME_AVATAR_KEY);
      if (savedAvatar && gameAvatars.some((avatar) => avatar.id === savedAvatar)) {
        setAvatarId(savedAvatar);
        setStage("intro");
      }
    } catch {
      // Continue for this session if storage is unavailable.
    }
  }, []);

  const chooseAvatar = (id: string) => {
    setAvatarId(id);
    try { window.localStorage.setItem(GAME_AVATAR_KEY, id); } catch {}
    setLineIndex(0);
    setQuestionIndex(0);
    setSelected(null);
    setXp(0);
    setCorrect(0);
    setStage("intro");
  };

  const selectedAvatar = gameAvatars.find((avatar) => avatar.id === avatarId) ?? gameAvatars[0];
  const currentQuestion = missionQuestions[questionIndex];

  useEffect(() => {
    if (stage !== "intro" || lineIndex >= introLines.length) return;
    const timer = window.setTimeout(() => setLineIndex((value) => value + 1), 2500);
    return () => window.clearTimeout(timer);
  }, [stage, lineIndex]);

  const beginDecision = () => {
    setQuestionIndex(0);
    setSelected(null);
    setStage("decision");
  };

  const confirmDecision = () => {
    if (selected === null) return;
    const safe = currentQuestion.choices[selected].safe;
    setXp((value) => value + (safe ? 20 : 5));
    if (safe) setCorrect((value) => value + 1);
    setStage("outcome");
  };

  const continueMission = () => {
    if (questionIndex >= missionQuestions.length - 1) {
      setStage("complete");
      return;
    }
    setQuestionIndex((value) => value + 1);
    setSelected(null);
    setStage("decision");
  };

  const restartMission = () => {
    setLineIndex(0);
    setQuestionIndex(0);
    setSelected(null);
    setXp(0);
    setCorrect(0);
    setStage("intro");
  };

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
            <div className={styles.chapter}><span>MISSION 01 · THE UNFAMILIAR FRIEND</span><span>{String(questionIndex + 1).padStart(2, "0")} / {String(missionQuestions.length).padStart(2, "0")}</span></div>
            <div className={styles.missionProgress}><span style={{ width: `${((questionIndex + 1) / missionQuestions.length) * 100}%` }} /></div>
            <div className={styles.messageCard}>
              <div className={styles.messageAvatar} role="img" aria-label="Hooded anonymous profile photo for an unverified contact" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1674049404913-2005c02245fa?auto=format&fit=crop&fm=jpg&q=85&w=240)" }} />
              <div className={styles.messageMeta}><strong>“Hey, it’s me”</strong><span>Unknown number · Just now</span></div><span className={styles.messageBadge}>UNVERIFIED</span>
              <p>{currentQuestion.message}</p>
              <div className={styles.messageFooter}><span>Message received</span><span className={styles.typingDots}><i /><i /><i /></span></div>
            </div>
            <div className={styles.question}><span className={styles.kicker}>YOUR DECISION</span><h1>{currentQuestion.title}</h1><p>{currentQuestion.prompt}</p></div>
            <div className={styles.choiceList}>{currentQuestion.choices.map((choice, index) => <button key={choice.label} className={`${styles.choice} ${selected === index ? styles.choiceSelected : ""}`} onClick={() => setSelected(index)}><span className={styles.choiceLetter}>{String.fromCharCode(65 + index)}</span><span>{choice.label}</span><span className={styles.choiceArrow}><ArrowRight size={17} /></span></button>)}</div>
            <button className={styles.primaryButton} disabled={selected === null} onClick={confirmDecision}>Lock in decision <ShieldCheck size={18} /></button>
          </div>
        )}

        {stage === "outcome" && selected !== null && (
          <div className={styles.outcomeScene}>
            <div className={`${styles.outcomeIcon} ${currentQuestion.choices[selected].safe ? styles.outcomeSafe : styles.outcomeWarning}`}>{currentQuestion.choices[selected].safe ? <CheckCircle2 size={32} /> : <XCircle size={32} />}</div>
            <p className={styles.kicker}>{currentQuestion.choices[selected].safe ? "GOOD INSTINCT" : "CONSEQUENCE"}</p>
            <h1>{currentQuestion.choices[selected].outcome}</h1>
            <div className={styles.lessonCard}><div className={styles.lessonLabel}>SECURITY INSIGHT</div><p>{currentQuestion.choices[selected].lesson}</p></div>
            <div className={styles.reward}><span className={styles.rewardMark}>{currentQuestion.choices[selected].safe ? "✦" : "◈"}</span><div><strong>{currentQuestion.choices[selected].safe ? "+20 XP · Safe decision" : "+5 XP · Learning earned"}</strong><small>Mission 1 · Question {questionIndex + 1} of {missionQuestions.length}</small></div></div>
            <div className={styles.outcomeActions}>
              <button className={styles.primaryButton} onClick={continueMission}>{questionIndex === missionQuestions.length - 1 ? "Finish mission" : "Continue mission"} <ArrowRight size={18} /></button>
            </div>
          </div>
        )}

        {stage === "complete" && (
          <div className={styles.completeScene}>
            <div className={styles.completeBadge}><Trophy size={34} /></div>
            <p className={styles.kicker}>MISSION ACCOMPLISHED</p>
            <h1>You made it through The Unfamiliar Friend.</h1>
            <p className={styles.completeLead}>You faced five decisions where urgency, familiarity, money, links, and evidence all tested your instincts.</p>
            <div className={styles.finalStats}>
              <div><strong>{xp}</strong><span>XP earned</span></div>
              <div><strong>{correct}/{missionQuestions.length}</strong><span>Safe decisions</span></div>
              <div><strong>{Math.round((correct / missionQuestions.length) * 100)}%</strong><span>Decision accuracy</span></div>
            </div>
            <div className={styles.missionTakeaway}><span className={styles.lessonLabel}>MISSION TAKEAWAY</span><p>Slow down. Verify independently. Never let pressure choose for you.</p></div>
            <div className={styles.outcomeActions}>
              <button className={styles.secondaryButton} onClick={restartMission}><RotateCcw size={16} /> Replay mission</button>
              <Link href="/missions" className={styles.primaryButton}>Mission Center <ArrowRight size={18} /></Link>
            </div>
            <p className={styles.prototypeNote}>Prototype preview · XP and mission progress are not saved to your account yet.</p>
          </div>
        )}
      </section>
      <footer className={styles.footer}><span>TRAIN YOUR INSTINCTS. VERIFY BEFORE YOU TRUST.</span><span>PROTOTYPE PREVIEW · PROGRESS NOT SAVED</span></footer>
    </main>
  );
}
