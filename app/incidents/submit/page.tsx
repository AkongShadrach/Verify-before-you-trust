"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, CheckCircle2, ShieldAlert } from "lucide-react";
import { supabase } from "@/lib/supabase";

const categories = [
  "Financial fraud",
  "Account takeover",
  "Phishing",
  "Malicious app/APK",
  "WhatsApp or social-media takeover",
  "POS or ATM fraud",
  "Business scam",
  "Identity theft",
  "Other",
];

export default function SubmitIncidentPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    if (!supabase) {
      setError("The submission service is temporarily unavailable. Please try again later.");
      setLoading(false);
      return;
    }

    const form = new FormData(event.currentTarget);
    const payload = {
      reporter_name: String(form.get("reporter_name") || "").trim() || null,
      reporter_email: String(form.get("reporter_email") || "").trim() || null,
      reporter_phone: String(form.get("reporter_phone") || "").trim() || null,
      incident_date: String(form.get("incident_date") || "") || null,
      country: String(form.get("country") || "Nigeria").trim() || null,
      state_region: String(form.get("state_region") || "").trim() || null,
      category: String(form.get("category") || "").trim(),
      amount_involved: String(form.get("amount_involved") || "").trim() ? Number(form.get("amount_involved")) : null,
      amount_currency: String(form.get("amount_currency") || "NGN"),
      what_happened: String(form.get("what_happened") || "").trim(),
      warning_signs: String(form.get("warning_signs") || "").trim() || null,
      what_happened_after: String(form.get("what_happened_after") || "").trim() || null,
      actions_taken: String(form.get("actions_taken") || "").trim() || null,
      evidence_available: form.get("evidence_available") === "yes",
      evidence_description: String(form.get("evidence_description") || "").trim() || null,
      consent_to_follow_up: form.get("consent_to_follow_up") === "yes",
      consent_to_anonymized_publication: form.get("consent_to_anonymized_publication") === "yes",
    };

    if (!payload.what_happened || payload.what_happened.length < 20) {
      setError("Please describe what happened in at least 20 characters.");
      setLoading(false);
      return;
    }

    if (!payload.category || !payload.consent_to_anonymized_publication) {
      setError("Please choose an incident category and confirm the publication consent statement.");
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("incident_submissions").insert(payload);
    if (insertError) {
      setError("We could not submit this report right now. Please try again.");
      setLoading(false);
      return;
    }

    setSubmitted(true);
    setLoading(false);
  }

  if (submitted) {
    return (
      <main className="page-shell incident-submit-page">
        <div className="incident-submit-success">
          <CheckCircle2 size={46} aria-hidden="true" />
          <p className="eyebrow">SUBMISSION RECEIVED</p>
          <h1>Thank you for reporting this incident.</h1>
          <p>
            Your report has been sent for review. Submission does not mean the case will be published. Our review process may ask for clarification and will separate reported facts from assumptions before anything is considered for the public Incident Library.
          </p>
          <div className="incident-submit-actions">
            <Link className="primary-button" href="/incidents">Return to Incident Library</Link>
            <Link className="secondary-button" href="/learn">Continue Learning</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell incident-submit-page">
      <Link href="/incidents" className="back-link"><ArrowLeft size={17} /> Back to Incident Library</Link>
      <section className="incident-submit-hero">
        <p className="eyebrow">INCIDENT LIBRARY</p>
        <h1>Submit an Incident for Review</h1>
        <p>Tell us what happened. We review submissions before any incident can become a public educational case.</p>
      </section>

      <section className="incident-submit-safety">
        <ShieldAlert size={22} aria-hidden="true" />
        <div>
          <strong>Protect your sensitive information</strong>
          <p>Do not enter passwords, PINs, OTPs, recovery codes, full bank-card numbers, account credentials, or other secrets. Do not upload private financial records through this public form.</p>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="incident-submit-form">
        <div className="form-section">
          <p className="eyebrow">01 · THE INCIDENT</p>
          <h2>What happened?</h2>
          <label>Incident category *<select name="category" required defaultValue=""><option value="" disabled>Select a category</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <div className="form-grid">
            <label>Date of incident<input name="incident_date" type="date" /></label>
            <label>Country<input name="country" defaultValue="Nigeria" /></label>
            <label>State / region<input name="state_region" placeholder="e.g. Cross River" /></label>
          </div>
          <label>Describe what happened *<textarea name="what_happened" required minLength={20} rows={7} placeholder="Explain the incident in your own words. Include the sequence of events and what you observed."></textarea></label>
          <label>What warning signs did you notice?<textarea name="warning_signs" rows={4} placeholder="For example: an unexpected link, pressure to act quickly, an unfamiliar app, a changed payment account, or an unusual login."></textarea></label>
          <label>What happened afterwards?<textarea name="what_happened_after" rows={4}></textarea></label>
          <label>What action did you take?<textarea name="actions_taken" rows={4} placeholder="For example: contacted your bank, changed a password, blocked a card, reported the account, or preserved screenshots."></textarea></label>
        </div>

        <div className="form-section">
          <p className="eyebrow">02 · FINANCIAL IMPACT</p>
          <h2>Was money involved?</h2>
          <div className="form-grid">
            <label>Amount involved (optional)<input name="amount_involved" type="number" min="0" step="0.01" placeholder="e.g. 250000" /></label>
            <label>Currency<select name="amount_currency" defaultValue="NGN"><option>NGN</option><option>USD</option><option>GBP</option><option>EUR</option><option>Other</option></select></label>
          </div>
        </div>

        <div className="form-section">
          <p className="eyebrow">03 · EVIDENCE</p>
          <h2>Do you have evidence?</h2>
          <p className="form-note">You can tell us what exists without sending secrets or private financial documents through this form.</p>
          <div className="radio-row"><label><input type="radio" name="evidence_available" value="yes" /> Yes</label><label><input type="radio" name="evidence_available" value="no" defaultChecked /> No</label></div>
          <label>Evidence description (optional)<textarea name="evidence_description" rows={4} placeholder="Describe the type of evidence, such as screenshots, transaction records, messages, or device alerts. Do not paste passwords, PINs, OTPs or full account numbers."></textarea></label>
        </div>

        <div className="form-section">
          <p className="eyebrow">04 · CONTACT</p>
          <h2>How can we follow up?</h2>
          <p className="form-note">Contact details are optional unless you want us to ask questions about the report.</p>
          <div className="form-grid">
            <label>Name (optional)<input name="reporter_name" /></label>
            <label>Email (optional)<input name="reporter_email" type="email" /></label>
            <label>Phone (optional)<input name="reporter_phone" type="tel" /></label>
          </div>
          <label className="check-label"><input type="checkbox" name="consent_to_follow_up" value="yes" /> I agree that VERIFY BEFORE YOU TRUST may contact me to clarify this report.</label>
        </div>

        <div className="form-section consent-section">
          <p className="eyebrow">05 · REVIEW & CONSENT</p>
          <h2>Before you submit</h2>
          <ul>
            <li>Submitting a report does not guarantee publication.</li>
            <li>Reports may be reviewed, edited and anonymized for educational use.</li>
            <li>Reported information, confirmed facts, hypotheses and unknowns will be kept distinct where possible.</li>
            <li>Sensitive evidence should remain private and may be requested through a separate secure process if needed.</li>
          </ul>
          <label className="check-label required-consent"><input type="checkbox" name="consent_to_anonymized_publication" value="yes" required /> I understand that, if the report is suitable for publication, VERIFY BEFORE YOU TRUST may create an anonymized educational case from it. *</label>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="submit-incident-button" type="submit" disabled={loading}>{loading ? "Submitting…" : "Submit Incident for Review"}</button>
      </form>

      <style jsx>{`
        .incident-submit-page{max-width:980px;margin:0 auto;padding:38px 22px 80px}.back-link{display:inline-flex;align-items:center;gap:7px;color:#6b5a20;text-decoration:none;font-weight:800;margin-bottom:28px}.incident-submit-hero{margin-bottom:26px}.eyebrow{letter-spacing:.08em;font-size:.78rem;font-weight:900;color:#a97800;margin:0 0 9px}.incident-submit-hero h1{font-size:clamp(2rem,5vw,3.6rem);line-height:1.03;margin:0 0 14px;color:#24211d}.incident-submit-hero>p:last-child{font-size:1.1rem;line-height:1.65;max-width:720px;color:#625d55}.incident-submit-safety{display:flex;gap:14px;align-items:flex-start;background:#fff6dc;border:1px solid #ead39a;border-radius:16px;padding:18px;margin:25px 0 28px}.incident-submit-safety svg{color:#a97800;flex:none;margin-top:2px}.incident-submit-safety strong{display:block;margin-bottom:5px}.incident-submit-safety p{margin:0;color:#5f584b;line-height:1.55}.incident-submit-form{display:grid;gap:18px}.form-section{background:#fff;border:1px solid #e2ded4;border-radius:18px;padding:24px}.form-section h2{margin:0 0 18px;font-size:1.35rem}.form-section label{display:flex;flex-direction:column;gap:7px;font-weight:800;color:#39352f;margin:0 0 17px}.form-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:15px}.form-grid label:last-child:nth-child(3){grid-column:1/-1}
        input,select,textarea{font:inherit;border:1px solid #cbc5b9;border-radius:11px;background:#fffdf8!important;padding:12px 13px;color:#27241f!important;-webkit-text-fill-color:#27241f!important;caret-color:#27241f!important;opacity:1!important;appearance:auto;-webkit-appearance:auto;pointer-events:auto;user-select:text}
        textarea{resize:vertical;line-height:1.5;min-height:110px}
        input::placeholder,textarea::placeholder{color:#777168!important;-webkit-text-fill-color:#777168!important;opacity:1!important}
        input:focus,select:focus,textarea:focus{outline:3px solid rgba(194,145,0,.25)!important;border-color:#bd8a00!important;box-shadow:0 0 0 1px #bd8a00 inset}
        .form-note{color:#6a655d;line-height:1.55;margin-top:-7px}.radio-row{display:flex;gap:24px;margin:0 0 18px}.radio-row label,.check-label{display:flex!important;flex-direction:row!important;align-items:flex-start;gap:9px;font-weight:700!important}.radio-row input,.check-label input{margin-top:3px;flex:none}.consent-section ul{margin:0 0 18px;padding-left:22px;color:#575149;line-height:1.7}.form-error{margin:0;background:#fff0f0;border:1px solid #e2a7aa;color:#8f1d25;border-radius:11px;padding:12px 14px;font-weight:800}.submit-incident-button{border:0;border-radius:12px;padding:15px 20px;background:#b4232d;color:white;font:inherit;font-weight:900;cursor:pointer}.submit-incident-button:disabled{opacity:.6;cursor:wait}.incident-submit-success{max-width:720px;margin:80px auto;text-align:center;background:#fff;border:1px solid #e2ded4;border-radius:20px;padding:42px 26px}.incident-submit-success>svg{color:#a97800}.incident-submit-success h1{font-size:2rem}.incident-submit-success p:not(.eyebrow){color:#625d55;line-height:1.65}.incident-submit-actions{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:25px}.primary-button,.secondary-button{display:inline-flex;padding:12px 16px;border-radius:10px;text-decoration:none;font-weight:900}.primary-button{background:#b4232d;color:white}.secondary-button{border:1px solid #cfc7b8;color:#3e3931;background:#fff}
        @media(max-width:700px){.incident-submit-page{padding:24px 15px 55px}.form-section{padding:19px 16px}.form-grid{grid-template-columns:1fr}.form-grid label:last-child:nth-child(3){grid-column:auto}.incident-submit-hero h1{font-size:2.25rem}}
      `}</style>
    </main>
  );
}
