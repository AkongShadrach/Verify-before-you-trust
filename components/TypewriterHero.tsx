"use client";

import { useEffect, useState } from "react";

const lines = [
  { text: "Something suspicious happened?", tone: "dark" },
  { text: "Don't guess.", tone: "gold" },
  { text: "Verify.", tone: "gold" },
];

export default function TypewriterHero() {
  const [visible, setVisible] = useState("");

  useEffect(() => {
    let cancelled = false;

    const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

    const run = async () => {
      const fullText = lines.map((line) => line.text).join("\n");

      while (!cancelled) {
        for (let index = 0; index <= fullText.length && !cancelled; index += 1) {
          setVisible(fullText.slice(0, index));
          await sleep(index === fullText.length ? 1800 : 62);
        }

        for (let index = fullText.length - 1; index >= 0 && !cancelled; index -= 1) {
          setVisible(fullText.slice(0, index));
          await sleep(34);
        }

        await sleep(450);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  const parts = visible.split("\n");

  return (
    <h1 aria-label={lines.map((line) => line.text).join(" ")}>
      <span>{parts[0] ?? ""}</span>
      <br />
      <span className="typewriter-gold">{parts[1] ?? ""}</span>
      <br />
      <span className="typewriter-gold">{parts[2] ?? ""}</span>
      <span className="typewriter-cursor" aria-hidden="true">▋</span>
    </h1>
  );
}
