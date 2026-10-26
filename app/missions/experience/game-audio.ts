"use client";

type SoundEvent = "correct" | "incorrect" | "xp" | "complete" | "unlock" | "startEpisode" | "enterChallenge";

let context: AudioContext | null = null;
let ambienceNodes: { oscillators: OscillatorNode[]; gain: GainNode; timer?: number } | null = null;
let introTrack: HTMLAudioElement | null = null;
let gameplayTrack: HTMLAudioElement | null = null;
let activeTrack: "cinematic" | "gameplay" | null = null;
let enabled = false;
const effectTracks = new Set<HTMLAudioElement>();
let pendingAmbience: "cinematic" | "gameplay" | null = null;

function getContext() {
  if (typeof window === "undefined") return null;
  const browserWindow = window as Window & { webkitAudioContext?: typeof AudioContext };
  const AudioContextConstructor = window.AudioContext ?? browserWindow.webkitAudioContext;
  if (!AudioContextConstructor) return null;
  if (!context || context.state === "closed") context = new AudioContextConstructor();
  return context;
}

function getTrack(kind: "cinematic" | "gameplay") {
  if (typeof window === "undefined") return null;
  if (kind === "cinematic") {
    if (!introTrack) {
      introTrack = new Audio("/epic-intro.mp3");
      introTrack.preload = "auto";
      introTrack.loop = true;
      introTrack.volume = 0.78;
    }
    return introTrack;
  }
  if (!gameplayTrack) {
    gameplayTrack = new Audio("/war-cinematic.mp3");
    gameplayTrack.preload = "auto";
    gameplayTrack.loop = true;
    gameplayTrack.volume = 0.62;
  }
  return gameplayTrack;
}

export function unlockGameAudio() {
  enabled = true;
  const audio = getContext();
  if (!audio) return;
  // Resume synchronously inside the user's tap for mobile browser audio policies.
  if (audio.state !== "running") void audio.resume().catch(() => undefined);
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(880, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.9, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.34);
  oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
}

export function setGameAudioEnabled(value: boolean) {
  enabled = value;
  if (!value) {
    stopGameAmbience();
    effectTracks.forEach((track) => {
      track.pause();
      try { track.currentTime = 0; } catch {}
    });
    effectTracks.clear();
  }
}

export function stopGameAmbience() {
  pendingAmbience = null;
  [introTrack, gameplayTrack].forEach((track) => {
    if (!track) return;
    track.pause();
    try { track.currentTime = 0; } catch {}
  });
  activeTrack = null;

  const audio = context;
  const current = ambienceNodes;
  ambienceNodes = null;
  if (!audio || !current) return;
  const now = audio.currentTime;
  current.gain.gain.cancelScheduledValues(now);
  current.gain.gain.setTargetAtTime(0.0001, now, 0.22);
  current.timer = window.setTimeout(() => {
    current.oscillators.forEach((oscillator) => {
      try { oscillator.stop(); oscillator.disconnect(); } catch {}
    });
    current.gain.disconnect();
  }, 1100);
}

export function playGameAmbience(kind: "cinematic" | "gameplay") {
  if (!enabled) return;

  // If an entry stinger is playing, queue the next scene's music until it ends.
  if (effectTracks.size > 0) {
    pendingAmbience = kind;
    return;
  }
  pendingAmbience = null;

  // Keep the selected soundtrack alive across React stage changes. In
  // particular, never restart the war track between a question, its outcome,
  // the XP feedback, and the episode completion screen.
  const desiredTrack = getTrack(kind);
  if (!desiredTrack) return;
  if (activeTrack === kind && !desiredTrack.paused) return;

  [introTrack, gameplayTrack].forEach((track) => {
    if (!track || track === desiredTrack) return;
    track.pause();
    try { track.currentTime = 0; } catch {}
  });

  const previous = ambienceNodes;
  ambienceNodes = null;
  if (previous && context) {
    const now = context.currentTime;
    previous.gain.gain.cancelScheduledValues(now);
    previous.gain.gain.setTargetAtTime(0.0001, now, 0.18);
    window.setTimeout(() => {
      previous.oscillators.forEach((oscillator) => {
        try { oscillator.stop(); oscillator.disconnect(); } catch {}
      });
      previous.gain.disconnect();
    }, 850);
  }

  desiredTrack.volume = kind === "cinematic" ? 0.78 : 0.62;
  activeTrack = kind;
  if (desiredTrack.paused) {
    void desiredTrack.play().catch(() => {
      // Mobile browsers may require another direct tap on the Sound control.
      activeTrack = null;
    });
  }
}

export function playGameSound(event: SoundEvent) {
  if (!enabled) return;

  const effectFiles: Partial<Record<SoundEvent, string>> = {
    correct: "/correct_answer.mp3",
    incorrect: "/wrong_answer.mp3",
    startEpisode: "/start_episod.mp3",
    enterChallenge: "/enter_challenge.mp3",
  };
  const effectFile = effectFiles[event];
  if (effectFile && typeof window !== "undefined") {
    // Give the short, important event sound the foreground. Entry stingers
    // hand back to the scene music when they finish; answer sounds intentionally
    // leave the music paused until the player chooses to continue.
    [introTrack, gameplayTrack].forEach((background) => {
      if (background && !background.paused) background.pause();
    });
    if (event === "correct" || event === "incorrect") pendingAmbience = null;

    const track = new Audio(effectFile);
    track.preload = "auto";
    track.volume = event === "incorrect" ? 0.9 : 0.92;
    effectTracks.add(track);
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      effectTracks.delete(track);
      track.pause();
      track.removeAttribute("src");
      track.load();

      if (effectTracks.size === 0 && enabled) {
        if (pendingAmbience) {
          const nextAmbience = pendingAmbience;
          pendingAmbience = null;
          playGameAmbience(nextAmbience);
        } else if (activeTrack) {
          // Answer celebrations briefly duck the soundtrack, then restore it
          // automatically while the player reads the outcome and debrief.
          playGameAmbience(activeTrack);
        }
      }
    };
    track.addEventListener("ended", cleanup, { once: true });
    track.addEventListener("error", cleanup, { once: true });
    void track.play().catch(cleanup);
    return;
  }

  const audio = getContext();
  if (!audio) return;

  const now = audio.currentTime;
  const notes: Record<SoundEvent, number[]> = {
    correct: [659.25, 880],
    incorrect: [220, 185],
    xp: [783.99, 987.77, 1174.66],
    complete: [523.25, 659.25, 783.99, 1046.5],
    unlock: [440, 659.25, 880, 1318.51],
    startEpisode: [],
    enterChallenge: [],
  };
  const durations: Record<SoundEvent, number> = {
    correct: 0.24,
    incorrect: 0.22,
    xp: 0.3,
    complete: 0.55,
    unlock: 0.62,
    startEpisode: 0,
    enterChallenge: 0,
  };
  const duration = durations[event];
  const master = audio.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(event === "incorrect" ? 0.72 : 0.9, now + 0.025);
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  master.connect(audio.destination);

  notes[event].forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const voiceGain = audio.createGain();
    oscillator.type = event === "incorrect" ? "sine" : "triangle";
    oscillator.frequency.setValueAtTime(frequency, now + index * 0.065);
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.setTargetAtTime(0.72 / notes[event].length, now + index * 0.065, 0.018);
    voiceGain.gain.setTargetAtTime(0.0001, now + index * 0.065 + duration * 0.52, 0.045);
    oscillator.connect(voiceGain);
    voiceGain.connect(master);
    oscillator.start(now + index * 0.065);
    oscillator.stop(now + duration + 0.04);
    oscillator.onended = () => {
      oscillator.disconnect();
      voiceGain.disconnect();
    };
  });
  window.setTimeout(() => master.disconnect(), (duration + 0.2) * 1000);
}
