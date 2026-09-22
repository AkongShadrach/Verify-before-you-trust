"use client";

import { useEffect, useState } from "react";

const lines = [
  "Something suspicious happened?",
  "Don't guess.",
  "Verify!",
];

export default function TypewriterHero() {
  const [visibleLines, setVisibleLines] = useState<string[]>(["", "", ""]);

  useEffect(() => {
    let cancelled = false;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => setTimeout(resolve, ms));

    const run = async () => {
      while (!cancelled) {
        for (let lineIndex = 0; lineIndex < lines.length && !cancelled; lineIndex += 1) {
          for (
            let charIndex = 0;
            charIndex <= lines[lineIndex].length && !cancelled;
            charIndex += 1
          ) {
            setVisibleLines((current) => {
              const next = [...current];
              next[lineIndex] = lines[lineIndex].slice(0, charIndex);
              return next;
            });
            await sleep(95);
          }

          await sleep(850);
        }

        await sleep(1800);

        for (let lineIndex = lines.length - 1; lineIndex >= 0 && !cancelled; lineIndex -= 1) {
          for (
            let charIndex = lines[lineIndex].length - 1;
            charIndex >= 0 && !cancelled;
            charIndex -= 1
          ) {
            setVisibleLines((current) => {
              const next = [...current];
              next[lineIndex] = lines[lineIndex].slice(0, charIndex);
              return next;
            });
            await sleep(55);
          }

          await sleep(450);
        }

        await sleep(650);
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <h1 className="typewriter-hero-title" aria-label={lines.join(" ")}>
      <span className="typewriter-line typewriter-line-1" style={{ color: "#f7fbff" }}>{visibleLines[0]}</span>
      <br />
      <span className="typewriter-line typewriter-line-2" style={{ color: "#f4b400" }}>{visibleLines[1]}</span>
      <br />
      <span className="typewriter-line typewriter-line-3" style={{ color: "#b77900" }}>{visibleLines[2]}</span>
    </h1>
  );
}
