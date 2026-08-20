"use client";

import { useState } from "react";
import { Hero, Explain } from "@/components/ui";

type Scenario = [
  title: string,
  location: string,
  description: string,
  choices: string[],
  correctIndex: number,
  explanation: string
];

const s: Scenario[] = [
  [
    "POS amount changes",
    "Nigeria",
    "Someone asks to deposit ₦1,000. After you enter ₦1,000, they take the terminal and quickly change the amount before rushing you to enter your PIN.",
    [
      "Confirm the displayed amount yourself before authorizing.",
      "Enter the PIN quickly because the customer is in a hurry.",
      "Trust the stated amount.",
    ],
    0,
    "Always verify the displayed amount immediately before authorization.",
  ],
  [
    "Fake bank representative requests OTP",
    "Nigeria",
    "A caller claims to be from your bank and says your account will be blocked unless you provide an OTP.",
    [
      "Give the OTP.",
      "End the call and contact the bank through an official channel.",
      "Ask the caller for more personal details.",
    ],
    1,
    "An OTP is an authentication secret. Verify through the bank's official channel.",
  ],
  [
    "WhatsApp friend requests urgent money",
    "Nigeria + Global",
    "A familiar account asks for urgent money and says they cannot take a call.",
    [
      "Send immediately.",
      "Verify through another known channel before sending.",
      "Ask for an ID screenshot.",
    ],
    1,
    "A familiar account can be compromised or impersonated.",
  ],
  [
    "Fake payment screenshot",
    "Nigeria + Global",
    "A buyer sends a screenshot showing payment successful and asks you to release the item.",
    [
      "Release the item.",
      "Check the actual account or transaction record first.",
      "Ask for another screenshot.",
    ],
    1,
    "A screenshot is not proof that money entered your account.",
  ],
  [
    "Crypto support requests recovery phrase",
    "Global",
    "A social account claiming to be wallet support says it needs your recovery phrase.",
    [
      "Send the recovery phrase.",
      "Refuse and use legitimate support.",
      "Send part of the phrase.",
    ],
    1,
    "A recovery phrase is master-key material and should never be shared.",
  ],
];

export default function Simulations() {
  const [i, setI] = useState(0);
  const [f, setF] = useState("");

  const a = s[i];

  return (
    <main>
      <Hero
        eyebrow="SIMULATION & LEARNING CENTER"
        title="Practice before the real threat arrives."
      >
        Five core scenarios are included from the approved platform blueprint.
      </Hero>

      <section className="section narrow">
        <div className="sim">
          <small>
            {a[1]} · Scenario {i + 1} of {s.length}
          </small>

          <h2>{a[0]}</h2>

          <p>{a[2]}</p>

          <div className="choices">
            {a[3].map((c: string, n: number) => (
              <button
                key={n}
                onClick={() =>
                  setF(
                    n === a[4]
                      ? "Correct. "
                      : "Not the safest choice. "
                  )
                }
              >
                {c}
              </button>
            ))}
          </div>

          {f && (
            <div className="feedback">
              {f}
              {a[5]}
            </div>
          )}

          <Explain term="Why this matters">{a[5]}</Explain>

          <div className="pager">
            <button
              disabled={!i}
              onClick={() => {
                setI(i - 1);
                setF("");
              }}
            >
              ← Previous
            </button>

            <button
              disabled={i === s.length - 1}
              onClick={() => {
                setI(i + 1);
                setF("");
              }}
            >
              Next →
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}