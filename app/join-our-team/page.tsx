"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Hero } from "@/components/ui";

const roleOptions = [
  "Cybersecurity / Security Research",
  "Technology / Software Development",
  "Growth / Marketing / Communications",
  "Business / Operations",
  "Data / Research / Impact",
  "Community / Outreach",
  "Partnerships",
  "Content / Education",
  "Other",
];

export default function JoinOurTeam() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setStatus("");

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      full_name: String(data.get("full_name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim() || null,
      location: String(data.get("location") || "").trim() || null,
      role_interest: String(data.get("role_interest") || "").trim(),
      experience: String(data.get("experience") || "").trim(),
      linkedin_url: String(data.get("linkedin_url") || "").trim() || null,
      portfolio_url: String(data.get("portfolio_url") || "").trim() || null,
      motivation: String(data.get("motivation") || "").trim(),
      availability: String(data.get("availability") || "").trim() || null,
      consent: data.get("consent") === "on",
    };

    try {
      if (!supabase) throw new Error("Supabase is not configured");

      const { error } = await supabase
        .from("team_applications")
        .insert(payload);

      if (error) throw error;

      form.reset();
      setStatus(
        "Application received. Thank you for your interest in helping us build a safer digital culture."
      );
    } catch (error) {
      console.error("Team application error:", error);
      const details =
        error && typeof error === "object" && "message" in error
          ? String((error as { message?: unknown }).message || "")
          : "";
      setStatus(
        details
          ? `We could not submit your application: ${details}`
          : "We could not submit your application right now. Please try again shortly."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <Hero
        eyebrow="JOIN OUR TEAM"
        title="Help build a safer digital culture."
      >
        We are building a practical cybersecurity education platform for
        individuals, communities and organizations. If your skills, experience
        or perspective can contribute to that mission, we would like to hear
        from you.
      </Hero>

      <section className="section two">
        <div>
          <div className="section-heading">
            <small>WHY JOIN US</small>
            <h2>Bring your skills. Help make digital safety easier to understand.</h2>
          </div>

          <ul>
            <li>Contribute to practical cybersecurity education.</li>
            <li>Work on tools, research, content and community initiatives.</li>
            <li>Help make digital safety more accessible to everyday people.</li>
            <li>Collaborate with people from different professional backgrounds.</li>
          </ul>

          <div className="callout">
            <strong>What happens after you apply?</strong>
            <p>
              Applications are reviewed by the team. If your background and
              interests align with an available opportunity, we may contact you
              for a conversation about the role, expectations and next steps.
            </p>
          </div>

          <p style={{ marginTop: "1rem" }}>
            <Link href="/team" className="button secondary">
              MEET THE TEAM →
            </Link>
          </p>
        </div>

        <form className="form" onSubmit={submit}>
          <label>
            Full name
            <input name="full_name" required maxLength={120} autoComplete="name" />
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              required
              maxLength={254}
              autoComplete="email"
            />
          </label>

          <label>
            Phone number <span>(optional)</span>
            <input name="phone" maxLength={40} autoComplete="tel" />
          </label>

          <label>
            Location <span>(city/state/country)</span>
            <input name="location" maxLength={160} placeholder="e.g. Ugep, Cross River, Nigeria" />
          </label>

          <label>
            Area you would like to contribute
            <select name="role_interest" required defaultValue="">
              <option value="" disabled>
                Choose an area
              </option>
              {roleOptions.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>
          </label>

          <label>
            Experience and relevant skills
            <textarea
              name="experience"
              rows={6}
              required
              maxLength={5000}
              placeholder="Tell us about your relevant experience, skills, projects, education or certifications."
            />
          </label>

          <label>
            Why would you like to join us?
            <textarea
              name="motivation"
              rows={6}
              required
              minLength={10}
              maxLength={5000}
              placeholder="What interests you about VERIFY BEFORE YOU TRUST, and what would you like to contribute?"
            />
          </label>

          <label>
            LinkedIn profile <span>(optional)</span>
            <input
              type="url"
              name="linkedin_url"
              maxLength={500}
              placeholder="https://www.linkedin.com/in/..."
            />
          </label>

          <label>
            Portfolio / GitHub / website <span>(optional)</span>
            <input
              type="url"
              name="portfolio_url"
              maxLength={500}
              placeholder="https://..."
            />
          </label>

          <label>
            Availability <span>(optional)</span>
            <select name="availability" defaultValue="">
              <option value="">Choose one</option>
              <option>Volunteer / part-time</option>
              <option>Project-based</option>
              <option>Full-time</option>
              <option>Open to discussion</option>
            </select>
          </label>

          <label
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.75rem",
              flexDirection: "row",
            }}
          >
            <input
              type="checkbox"
              name="consent"
              required
              style={{ width: "1.1rem", height: "1.1rem", marginTop: "0.2rem" }}
            />
            <span>
              I confirm that the information provided is accurate and I agree
              that VERIFY BEFORE YOU TRUST may contact me about this application.
            </span>
          </label>

          <button className="button primary" type="submit" disabled={busy}>
            {busy ? "Submitting…" : "SUBMIT APPLICATION →"}
          </button>

          {status && (
            <div className="team-application-notice" role="status">
              {status}
            </div>
          )}
        </form>
        <style jsx>{`
          .team-application-notice {
            margin-top: 4px;
            padding: 16px 18px;
            border: 1px solid #a9c8af;
            border-radius: 14px;
            background: #edf7ef;
            color: #234f2a;
            font-weight: 800;
            line-height: 1.55;
            box-shadow: 0 8px 20px rgba(35,79,42,.06);
          }
        `}</style>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>Privacy and safety</strong>
          <p>
            Please do not submit passwords, PINs, OTPs, recovery phrases,
            private keys or other authentication secrets. This application is
            for team-interest information only.
          </p>
        </div>
      </section>
    </main>
  );
}
