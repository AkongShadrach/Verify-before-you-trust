"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/browser-client";

type CategoryScore = {
  practical_category: string;
  scenarios_answered: number;
  correct_answers: number;
  score: number;
};

type SkillScore = {
  skill: string;
  scenarios_answered: number;
  correct_answers: number;
  score: number;
};

type Attempt = {
  id: string;
  score: number;
  completed_at: string;
};

function healthLabel(score: number) {
  if (score >= 80) return "Strong";
  if (score >= 60) return "Good";
  if (score >= 31) return "Needs attention";
  return "Priority area";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function humanizeSkill(value: string) {
  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function PracticalSecurityHealth() {
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [categories, setCategories] = useState<CategoryScore[]>([]);
  const [skills, setSkills] = useState<SkillScore[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function load() {
      try {
        const { data, error: authError } = await supabase.auth.getUser();
        if (authError || !data.user) {
          if (mounted) {
            setSignedIn(false);
            setLoading(false);
          }
          return;
        }

        if (!mounted) return;
        setSignedIn(true);

        const { data: latest, error: attemptError } = await supabase
          .from("latest_simulation_attempts")
          .select("id, score, completed_at")
          .eq("user_id", data.user.id)
          .maybeSingle();

        if (attemptError) throw attemptError;

        if (!latest) {
          setAttempt(null);
          setCategories([]);
          setSkills([]);
          setLoading(false);
          return;
        }

        const [categoryResult, skillResult] = await Promise.all([
          supabase
            .from("simulation_attempt_category_scores")
            .select("practical_category, scenarios_answered, correct_answers, score")
            .eq("attempt_id", latest.id),
          supabase
            .from("simulation_attempt_skill_scores")
            .select("skill, scenarios_answered, correct_answers, score")
            .eq("attempt_id", latest.id),
        ]);

        if (categoryResult.error) throw categoryResult.error;
        if (skillResult.error) throw skillResult.error;

        if (!mounted) return;
        setAttempt(latest as Attempt);
        setCategories((categoryResult.data ?? []) as CategoryScore[]);
        setSkills((skillResult.data ?? []) as SkillScore[]);
      } catch (err) {
        console.error("Practical Security Health error:", err);
        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "We could not load your practical security health."
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const weakestCategories = useMemo(
    () => [...categories].sort((a, b) => a.score - b.score).slice(0, 3),
    [categories],
  );

  const strongestCategories = useMemo(
    () => [...categories].sort((a, b) => b.score - a.score).slice(0, 3),
    [categories],
  );

  const practiceSkills = useMemo(
    () => [...skills].sort((a, b) => a.score - b.score).slice(0, 5),
    [skills],
  );

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => a.score - b.score),
    [categories],
  );

  if (loading) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">Loading your practical security health...</div>
        </section>
      </main>
    );
  }

  if (!signedIn) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">PRACTICAL SECURITY HEALTH</div>
            <h1>Sign in to view your practical health.</h1>
            <p>Your practical result is personal to your account and comes from completed security simulations.</p>
            <div className="actions">
              <Link className="button primary" href="/login">Sign in</Link>
              <Link className="button" href="/security-hub">Back to Security Hub</Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">PRACTICAL SECURITY HEALTH</div>
            <h1>We could not load your result.</h1>
            <p>{error}</p>
            <Link className="button" href="/security-hub">Back to Security Hub</Link>
          </div>
        </section>
      </main>
    );
  }

  if (!attempt) {
    return (
      <main>
        <section className="section narrow">
          <div className="result">
            <div className="eyebrow">🎯 PRACTICAL SECURITY HEALTH</div>
            <h1>See how you respond in real situations.</h1>
            <p>You have not completed a security simulation yet. Complete the simulations to create your first practical security health result.</p>
            <div className="actions">
              <Link className="button primary" href="/simulations">Start simulations</Link>
              <Link className="button" href="/security-hub">Back to Security Hub</Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="section hero">
        <div className="eyebrow">🎯 PRACTICAL SECURITY HEALTH</div>
        <h1>What you actually do.</h1>
        <p>Your practical health reflects how you responded to realistic security situations.</p>
      </section>

      <section className="section narrow">
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", alignItems: "flex-end" }}>
            <div>
              <small style={{ fontWeight: 800 }}>PRACTICAL SCORE</small>
              <div style={{ fontSize: "clamp(3rem, 9vw, 5rem)", lineHeight: 1, fontWeight: 800, marginTop: "0.5rem" }}>{attempt.score}%</div>
            </div>
            <div style={{ fontWeight: 800 }}>{healthLabel(attempt.score)}</div>
          </div>

          <div style={{ marginTop: "1.25rem", height: "0.75rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}>
            <div style={{ width: `${Math.max(0, Math.min(100, attempt.score))}%`, height: "100%", background: "currentColor", borderRadius: "999px" }} />
          </div>

          <p style={{ marginTop: "0.8rem", color: "#5f6f78" }}>Latest completed simulation: {formatDate(attempt.completed_at)}</p>
        </div>

        {sortedCategories.length > 0 && (
          <section style={{ marginTop: "1rem" }}>
            <div className="eyebrow">PRACTICAL SKILL AREAS</div>
            <h2>How you performed</h2>
            <div style={{ display: "grid", gap: "0.75rem", marginTop: "1rem" }}>
              {sortedCategories.map((item) => (
                <div key={item.practical_category} className="card" style={{ padding: "1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                    <strong>{item.practical_category}</strong>
                    <strong>{item.score}%</strong>
                  </div>
                  <small>{item.correct_answers}/{item.scenarios_answered} correct · {healthLabel(item.score)}</small>
                  <div style={{ marginTop: "0.6rem", height: "0.45rem", background: "#e6edf0", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ width: `${item.score}%`, height: "100%", background: "currentColor" }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem", marginTop: "1rem" }}>
          <div className="card">
            <strong>💪 Strongest areas</strong>
            {strongestCategories.length ? <ul style={{ marginTop: "0.65rem" }}>{strongestCategories.map((item) => <li key={item.practical_category}>{item.practical_category} — {item.score}%</li>)}</ul> : <p>Complete more scenarios to identify your strongest areas.</p>}
          </div>
          <div className="card">
            <strong>🎯 Practice next</strong>
            {weakestCategories.length ? <ul style={{ marginTop: "0.65rem" }}>{weakestCategories.map((item) => <li key={item.practical_category}>{item.practical_category} — {item.score}%</li>)}</ul> : <p>Complete more scenarios to identify practice areas.</p>}
          </div>
        </div>

        {practiceSkills.length > 0 && (
          <div className="card" style={{ marginTop: "1rem" }}>
            <strong>Skills to strengthen</strong>
            <div style={{ display: "grid", gap: "0.55rem", marginTop: "0.75rem" }}>
              {practiceSkills.map((item) => (
                <div key={item.skill} style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <span>{humanizeSkill(item.skill)}</span>
                  <strong>{item.score}%</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="actions" style={{ marginTop: "1.25rem" }}>
          <Link className="button primary" href="/simulations">Practice again</Link>
          <Link className="button" href="/security-hub">← Back to Security Hub</Link>
        </div>

        <p style={{ textAlign: "center", fontWeight: 800, marginTop: "1.5rem" }}>VERIFY BEFORE YOU TRUST.</p>
      </section>
    </main>
  );
}