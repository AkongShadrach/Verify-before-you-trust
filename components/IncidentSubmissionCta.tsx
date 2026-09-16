"use client";

import Link from "next/link";

export default function IncidentSubmissionCta() {
  return (
    <section className="incident-submission-cta" aria-labelledby="incident-submission-title">
      <div>
        <p className="incident-submission-eyebrow">SEEN A SCAM OR CYBER INCIDENT?</p>
        <h2 id="incident-submission-title">Submit an incident for review.</h2>
        <p>
          Share what happened. We review every submission before anything can become a public educational case, and we do not ask you to publish passwords, PINs, OTPs or other secrets.
        </p>
      </div>
      <Link
        href="/incidents/submit"
        aria-label="Open the incident submission form"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 48,
          padding: "13px 18px",
          borderRadius: 11,
          background: "#b4232d",
          color: "#ffffff",
          textDecoration: "none",
          fontWeight: 900,
          whiteSpace: "nowrap",
          border: "2px solid #b4232d",
          boxSizing: "border-box",
        }}
      >
        Submit an Incident →
      </Link>
      <style jsx>{`
        .incident-submission-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          margin: 30px 0;
          padding: 24px;
          border: 1px solid #e1d8c6;
          border-radius: 18px;
          background: #fff9ed;
        }
        .incident-submission-eyebrow {
          margin: 0 0 6px;
          font-size: .76rem;
          letter-spacing: .08em;
          font-weight: 900;
          color: #a97800;
        }
        .incident-submission-cta h2 {
          margin: 0 0 7px;
          font-size: 1.45rem;
        }
        .incident-submission-cta p:last-child {
          margin: 0;
          max-width: 690px;
          color: #625d55;
          line-height: 1.55;
        }
        @media(max-width:700px) {
          .incident-submission-cta { display: block; }
          .incident-submission-cta > a { display: inline-flex !important; margin-top: 18px; width: 100%; }
        }
      `}</style>
    </section>
  );
}
