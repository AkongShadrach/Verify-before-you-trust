"use client";

type SoundEvent = "correct" | "incorrect" | "xp" | "complete" | "unlock";

let context: AudioContext | null = null;
let ambienceNodes: { oscillators: OscillatorNode[]; gain: GainNode; timer?: number } | null = null;
let cinematicTrack: HTMLAudioElement | null = null;
let enabled = false;

function getContext() {
  if (typeof window === "undefined") return null;
  const browserWindow = window as Window & { webkitAudioContext?: typeof AudioContext };
  const AudioContextConstructor = window.AudioContext ?? browserWindow.webkitAudioContext;
  if (!AudioContextConstructor) return null;
  if (!context || context.state === "closed") context = new AudioContextConstructor();
  return context;
}

function getCinematicTrack() {
  if (typeof window === "undefined") return null;
  if (!cinematicTrack) {
    cinematicTrack = new Audio("/war-cinematic.mp3");
    cinematicTrack.preload = "auto";
    cinematicTrack.loop = true;
    cinematicTrack.volume = 0.78;
  }
  return cinematicTrack;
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
  if (!value) stopGameAmbience();
}

export function stopGameAmbience() {
  const track = cinematicTrack;
  if (track) {
    track.pause();
    try { track.currentTime = 0; } catch {}
  }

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

  if (kind === "cinematic") {
    // Use the uploaded soundtrack for the cinematic introduction.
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
    const track = getCinematicTrack();
    if (track) {
      track.volume = 0.78;
      if (track.paused) void track.play().catch(() => {
        // Playback can be blocked until the player taps Sound on again.
      });
    }
    return;
  }

  // Stop the cinematic soundtrack before switching to gameplay ambience.
  if (cinematicTrack) {
    cinematicTrack.pause();
    try { cinematicTrack.currentTime = 0; } catch {}
  }

  const audio = getContext();
  if (!audio) return;
  if (ambienceNodes) {
    const now = audio.currentTime;
    ambienceNodes.gain.gain.setTargetAtTime(0.0001, now, 0.18);
    const previous = ambienceNodes;
    ambienceNodes = null;
    window.setTimeout(() => {
      previous.oscillators.forEach((oscillator) => {
        try { oscillator.stop(); oscillator.disconnect(); } catch {}
      });
      previous.gain.disconnect();
    }, 850);
  }

  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, audio.currentTime);
  gain.gain.setTargetAtTime(0.28, audio.currentTime, 0.65);
  gain.connect(audio.destination);

  const frequencies = [65.41, 98, 130.81];
  const oscillators = frequencies.map((frequency, index) => {
    const oscillator = audio.createOscillator();
    const voiceGain = audio.createGain();
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    oscillator.detune.value = index % 2 === 0 ? -4 : 4;
    voiceGain.gain.value = index === 0 ? 0.72 : 0.34;
    oscillator.connect(voiceGain);
    voiceGain.connect(gain);
    oscillator.start();
    return oscillator;
  });
  ambienceNodes = { oscillators, gain };
}

export function playGameSound(event: SoundEvent) {
  const audio = getContext();
  if (!enabled || !audio) return;

  const now = audio.currentTime;
  const notes: Record<SoundEvent, number[]> = {
    correct: [659.25, 880],
    incorrect: [220, 185],
    xp: [783.99, 987.77, 1174.66],
    complete: [523.25, 659.25, 783.99, 1046.5],
    unlock: [440, 659.25, 880, 1318.51],
  };
  const durations: Record<SoundEvent, number> = {
    correct: 0.24,
    incorrect: 0.22,
    xp: 0.3,
    complete: 0.55,
    unlock: 0.62,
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
