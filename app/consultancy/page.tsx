"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Hero, Explain } from "@/components/ui";

export default function Consultancy() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    setBusy(true);
    setStatus("");

    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      service: String(data.get("service") || ""),
      message: String(data.get("message") || "").trim(),
    };

    try {
      if (!supabase) {
        throw new Error("Supabase is not configured");
      }

      const { error } = await supabase.functions.invoke(
        "consultation-notification",
        {
          body: payload,
        }
      );

      if (error) {
        throw error;
      }

      form.reset();

      setStatus(
        "Request received. Please check your email for confirmation."
      );
    } catch (error) {
      console.error("Consultation request error:", error);

      setStatus(
        "The request could not be sent. Please check the connection and try again."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="consultancy-page">
      <Hero
        eyebrow="CONSULTANCY"
        title="When you need a person to look at the problem."
      >
        Human support for situations that need context, review or professional
        assistance.
      </Hero>

      <section className="section narrow">
        <div className="result">
          <strong>When self-service is not enough.</strong>

          <p>
            Some cybersecurity situations require more context than an
            automated tool or general educational guidance can provide.
          </p>

          <p>
            Use this form to describe the situation and request assistance.
            Do not include passwords, PINs, OTPs, recovery phrases, private
            keys or other authentication secrets.
          </p>

          <Explain term="What happens after I submit?">
            Your request is sent through the platform's consultation workflow
            for review. Further communication can then take place through the
            appropriate contact channel.
          </Explain>
        </div>
      </section>

      <section className="section two">
        <div>
          <div className="section-heading">
            <small>CONSULTANCY SERVICES</small>

            <h2>Useful for situations that need human context.</h2>

            <p>
              Examples of areas where professional assistance may be useful
              include:
            </p>
          </div>

          <ul>
            <li>Personal cybersecurity questions</li>
            <li>Security awareness</li>
            <li>Website and digital safety reviews</li>
            <li>Incident guidance</li>
            <li>Crypto and wallet safety</li>
            <li>Business security</li>
          </ul>

          <div className="callout">
            <strong>Important</strong>

            <p>
              Consultancy does not guarantee recovery of money, accounts,
              cryptocurrency or data. The appropriate next step depends on the
              circumstances of the incident.
            </p>
          </div>
        </div>

        <form className="form" onSubmit={submit}>
          <label>
            Name
            <input
              name="name"
              required
              autoComplete="name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
            />
          </label>

          <label>
            Service
            <select name="service" required defaultValue="">
              <option value="" disabled>
                Choose one
              </option>

              <option>Cybersecurity consultation</option>
              <option>Security awareness</option>
              <option>Website / digital safety review</option>
              <option>Incident guidance</option>
              <option>Crypto / wallet safety</option>
              <option>Business security</option>
            </select>
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows={7}
              required
              maxLength={3000}
              placeholder="Briefly describe what happened and what you need help with."
            />
          </label>

          <small>
            Do not include passwords, PINs, OTPs, recovery phrases or private
            keys.
          </small>

          <button
            className="button primary"
            disabled={busy}
            type="submit"
          >
            {busy ? "Sending…" : "Send consultation request"}
          </button>

          {status && (
            <div className="notice" role="status">
              {status}
            </div>
          )}
        </form>
      </section>

      <section className="section narrow">
        <div className="callout">
          <strong>VERIFY BEFORE YOU TRUST.</strong>

          <p>
            Before sharing sensitive information with anyone offering
            cybersecurity assistance, verify who they are and whether the
            communication channel is legitimate.
          </p>
        </div>
      </section>
    </main>
  );
}