"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { playGameAmbience, playGameSound, setGameAudioEnabled, unlockGameAudio } from "@/app/missions/experience/game-audio";

type CompetitionAudioProps = {
  active: boolean;
  completed?: boolean;
  answerEvent?: { id: number; correct: boolean } | null;
};

export default function CompetitionAudio({ active, completed = false, answerEvent = null }: CompetitionAudioProps) {
  const [soundOn, setSoundOn] = useState(true);
  const startedRef = useRef(false);
  const completionPlayedRef = useRef(false);
  const lastAnswerRef = useRef(0);

  useEffect(() => {
    setGameAudioEnabled(soundOn);
    if (!soundOn) {
      startedRef.current = false;
      return;
    }
    if (active && !startedRef.current) {
      startedRef.current = true;
      playGameSound("startEpisode");
      playGameAmbience("gameplay");
    }
    if (!active) startedRef.current = false;
  }, [active, soundOn]);

  useEffect(() => {
    if (!soundOn || !answerEvent || answerEvent.id === lastAnswerRef.current) return;
    lastAnswerRef.current = answerEvent.id;
    playGameSound(answerEvent.correct ? "correct" : "incorrect");
  }, [answerEvent, soundOn]);

  useEffect(() => {
    if (!soundOn || !completed || completionPlayedRef.current) return;
    completionPlayedRef.current = true;
    playGameSound("complete");
  }, [completed, soundOn]);

  useEffect(() => () => {
    setGameAudioEnabled(false);
  }, []);

  function toggleSound() {
    if (soundOn) {
      setGameAudioEnabled(false);
      setSoundOn(false);
      return;
    }
    unlockGameAudio();
    setGameAudioEnabled(true);
    setSoundOn(true);
    if (active) {
      playGameSound("startEpisode");
      playGameAmbience("gameplay");
      startedRef.current = true;
    }
  }

  return (
    <button
      type="button"
      className="competition-audio-toggle"
      onClick={toggleSound}
      aria-pressed={soundOn}
      aria-label={soundOn ? "Turn competition sound off" : "Turn competition sound on"}
      title={soundOn ? "Sound on" : "Sound off"}
    >
      {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
      <span>{soundOn ? "Sound on" : "Sound off"}</span>
    </button>
  );
}
