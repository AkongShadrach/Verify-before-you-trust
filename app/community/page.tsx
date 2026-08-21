"use client";

import { useState } from "react";
import { Hero, Explain } from "@/components/ui";

const categories = [
  {
    title: "General Security",
    description:
      "Ask questions and discuss everyday cybersecurity habits, privacy and digital safety.",
  },
  {
    title: "Scam Alerts",
    description:
      "Share suspicious messages, payment requests and scam patterns so others can learn what to verify.",
  },
  {
    title: "Nigeria & Africa",
    description:
      "Discuss security situations, scams and digital-safety issues relevant to Nigerian and African users.",
  },
  {
    title: "Payments & POS",
    description:
      "Discuss payment verification, POS fraud, transfer scams and other payment-related risks.",
  },
  {
    title: "Account Security",
    description:
      "Discuss passwords, MFA, recovery methods, compromised accounts and account protection.",
  },
  {
    title: "Crypto & Web3",
    description:
      "Discuss wallet, transaction, network and Web3 security issues without sharing private credentials.",
  },
  {
    title: "Business Security",
    description:
      "Share practical experiences involving business accounts, payments, access and incident response.",
  },
  {
    title: "Book Discussions",
    description:
      "Discuss lessons, scenarios and practical ideas from VERIFY BEFORE YOU TRUST.",
  },
];

export default function Community() {
  const [show, setShow] = useState(false);

  return (
    <main>
      <Hero
        eyebrow="COMMUNITY"
        title="Learn from people. Verify what you hear."
      >
        A moderated discussion space for cybersecurity experiences, questions
        and scam alerts.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Community is for learning—not blind trust.</strong>

          <p>
            People can share experiences, warnings and questions here, but
            user-generated information should never automatically be treated
            as fact.
          </p>

          <p>
            Verify important claims, identities, payment requests, links and
            security advice independently before taking action.
          </p>

          <Explain term="What should I verify?">
            Verify information that could affect your money, accounts,
            identity, devices, credentials or other high-impact decisions.
            When possible, use an independent and trusted source rather than
            relying only on the person who provided the information.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="community-head">
          <div>
            <small>COMMUNITY CATEGORIES</small>

            <h2>Choose a conversation.</h2>

            <p>
              Explore security topics, ask questions and learn from other
              people's experiences.
            </p>
          </div>

          <button
            className="button primary"
            onClick={() => setShow(true)}
          >
            Start a discussion
          </button>
        </div>

        <div className="grid">
          {categories.map((category) => (
            <article className="card" key={category.title}>
              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <Explain term="Community principle">
                Learn from the experience, but verify important claims before
                acting on them.
              </Explain>
            </article>
          ))}
        </div>

        {show && (
          <div className="notice">
            <h3>Community discussions are coming next.</h3>

            <p>
              The community architecture reserves topics, posts, replies,
              reports, user roles and moderation for the next implementation
              stage.
            </p>

            <p>
              Until that functionality is connected, this page acts as the
              community structure and topic directory.
            </p>

            <button
              className="button secondary"
              onClick={() => setShow(false)}
            >
              Close
            </button>
          </div>
        )}
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Community rule</strong>

          <p>
            A claim can be confidently stated, widely shared or posted by
            someone who appears trustworthy and still require independent
            verification.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}