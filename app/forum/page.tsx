"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Hero, Explain } from "@/components/ui";

const categories = [
  "General Security",
  "Scam Alerts",
  "Nigeria & Africa",
  "Payments & POS",
  "Account Security",
  "Crypto & Web3",
  "Business Security",
  "Book Discussions",
];

type Topic = {
  id: string;
  title: string;
  excerpt?: string | null;
};

export default function Forum() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    async function loadTopics() {
      if (!supabase) return;

      const { data, error } = await supabase
        .from("forum_topics")
        .select("id,title,excerpt")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(30);

      if (!error && data) {
        setTopics(data);
      }
    }

    loadTopics();
  }, []);

  return (
    <main>
      <Hero
        eyebrow="COMMUNITY FORUM"
        title="Discuss. Learn. Verify."
      >
        Community discussions are useful starting points—not proof. Verify
        important claims independently before acting on them.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>Community information still needs verification.</strong>

          <p>
            People can share experiences, warnings and questions here, but a
            post or comment should never automatically be treated as evidence
            that something is true.
          </p>

          <p>
            Never post passwords, OTPs, PINs, recovery phrases, private keys
            or unnecessary sensitive personal information.
          </p>

          <Explain term="Community safety">
            If a discussion involves money, account access, identity,
            cryptocurrency, private information or another high-impact
            decision, verify the important claim through an independent and
            trusted source.
          </Explain>
        </div>
      </section>

      <section className="section">
        <div className="community-head">
          <div>
            <small>COMMUNITY CATEGORIES</small>

            <h2>Choose a topic.</h2>

            <p>
              Explore discussions by subject and learn from other people's
              experiences.
            </p>
          </div>

          <button
            className="button primary"
            onClick={() =>
              setMsg(
                "Forum posting is connected to the planned forum_topics model. User posting, replies, reporting and moderation are part of the next community implementation stage."
              )
            }
          >
            New discussion
          </button>
        </div>

        <div className="grid">
          {categories.map((category) => (
            <article className="card" key={category}>
              <small>COMMUNITY</small>

              <h3>{category}</h3>

              <p>
                Explore moderated discussions and practical experiences
                related to this topic.
              </p>

              <Explain term="Verify before acting">
                Community experiences can help you identify warning signs, but
                important claims should be independently verified before you
                send money, disclose information, change account settings or
                take another high-impact action.
              </Explain>
            </article>
          ))}
        </div>
      </section>

      {topics.length > 0 && (
        <section className="section">
          <div className="section-heading">
            <small>RECENT DISCUSSIONS</small>

            <h2>What people are discussing.</h2>

            <p>
              These discussions have been published through the community
              system.
            </p>
          </div>

          <div className="grid">
            {topics.map((topic) => (
              <article className="card" key={topic.id}>
                <h3>{topic.title}</h3>

                <p>
                  {topic.excerpt || "Community discussion"}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {msg && (
        <section className="section narrow">
          <div className="notice">
            <strong>Community posting</strong>

            <p>{msg}</p>
          </div>
        </section>
      )}

      <section className="section narrow">
        <div className="callout">
          <strong>Community rule</strong>

          <p>
            Learn from the experience, but verify important claims before
            acting on them.
          </p>

          <p>
            <strong>VERIFY BEFORE YOU TRUST.</strong>
          </p>
        </div>
      </section>
    </main>
  );
}