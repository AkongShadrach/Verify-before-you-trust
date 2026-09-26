"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HeartHandshake, ShieldCheck, School, Megaphone, BookOpen, Laptop } from "lucide-react";
import { supabase } from "@/lib/supabase";

const supportTypes = [
  "Financial sponsorship",
  "School / community outreach",
  "Educational materials",
  "Technology / equipment",
  "Programme or event sponsorship",
  "Other support",
];

export default function SponsorPage() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".sponsor-support-grid article")
    );

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target as HTMLElement;
            card.classList.add("is-visible");
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );

    cards.forEach((card, index) => {
      card.style.setProperty("--reveal-delay", `${index * 140}ms`);
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      full_name: String(data.get("full_name") || "").trim(),
      organization: String(data.get("organization") || "").trim() || null,
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim() || null,
      support_type: String(data.get("support_type") || "").trim(),
      amount_or_budget: String(data.get("amount_or_budget") || "").trim() || null,
      intended_support: String(data.get("intended_support") || "").trim(),
      message: String(data.get("message") || "").trim(),
      consent: data.get("consent") === "on",
    };

    try {
      if (!supabase) throw new Error("Database connection is not configured.");
      const { error } = await supabase.from("sponsor_inquiries").insert(payload);
      if (error) throw error;
      form.reset();
      setMessage("Thank you. Your sponsorship enquiry has been received. Our team will review it and contact you.");
    } catch (error) {
      console.error("Sponsor enquiry error:", error);
      const details =
        error && typeof error === "object" && "message" in error
          ? String((error as { message?: unknown }).message || "")
          : "";
      setMessage(
        details
          ? `We could not submit your enquiry: ${details}`
          : "We could not submit your enquiry right now. Please try again shortly."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="sponsor-page">
      <section className="sponsor-hero">
        <div className="sponsor-glow sponsor-glow-one" aria-hidden="true" />
        <div className="sponsor-glow sponsor-glow-two" aria-hidden="true" />
        <div className="sponsor-hero-content">
          <div className="eyebrow">SUPPORT THE MISSION</div>
          <div className="sponsor-mark"><HeartHandshake size={34} /></div>
          <h1>Become a Sponsor.</h1>
          <p>
            Help us take practical cybersecurity education to more people,
            communities and organizations across Nigeria and Africa.
          </p>
          <div className="sponsor-hero-actions">
            <a href="#sponsor-form" className="button primary">TELL US HOW YOU CAN HELP →</a>
            <Link href="/" className="button secondary">BACK TO HOME</Link>
          </div>
        </div>
      </section>

      <section className="section sponsor-intro">
        <div className="section-heading">
          <small>MORE THAN FUNDING</small>
          <h2>Support the work. Expand the reach.</h2>
          <p>
            Sponsorship is different from a partnership. A sponsor may simply
            want to help us keep building, fund an outreach programme, equip a
            community, support educational resources or contribute another
            form of practical support.
          </p>
        </div>

        <div className="sponsor-support-grid">
          <article><School size={28}/><h3>Reach schools</h3><p>Help us bring cybersecurity awareness to students, teachers and school communities.</p></article>
          <article><Megaphone size={28}/><h3>Expand outreach</h3><p>Support community campaigns and awareness programmes that can reach more people.</p></article>
          <article><BookOpen size={28}/><h3>Build education</h3><p>Help create practical learning materials, simulations and resources.</p></article>
          <article><Laptop size={28}/><h3>Strengthen the platform</h3><p>Support technology, tools and infrastructure that help us scale safely.</p></article>
        </div>
      </section>

      <section id="sponsor-form" className="section sponsor-form-section">
        <div className="sponsor-form-shell">
          <div className="sponsor-form-copy">
            <div className="eyebrow">BECOME A SPONSOR</div>
            <h2>Tell us what support looks like for you.</h2>
            <p>
              There is no single way to support this mission. Tell us what you
              have in mind and we will have a conversation about the most
              useful way to move forward.
            </p>
            <div className="sponsor-safety">
              <ShieldCheck size={22}/>
              <span>Never send passwords, PINs, OTPs, recovery phrases or private keys through this form.</span>
            </div>
          </div>

          <form className="sponsor-form" onSubmit={submit}>
            <label>Full name<input name="full_name" required maxLength={120} autoComplete="name" /></label>
            <label>Organization <span>(optional)</span><input name="organization" maxLength={180} /></label>
            <label>Email address<input type="email" name="email" required maxLength={254} autoComplete="email" /></label>
            <label>Phone number <span>(optional)</span><input name="phone" maxLength={40} autoComplete="tel" /></label>
            <label>How would you like to support us?
              <select name="support_type" required defaultValue="">
                <option value="" disabled>Select a support type</option>
                {supportTypes.map(type => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label>Amount / budget <span>(optional — for financial support)</span><input name="amount_or_budget" maxLength={120} placeholder="e.g. ₦500,000 or Open to discussion" /></label>
            <label>What would you like to support?<textarea name="intended_support" required minLength={10} maxLength={5000} rows={5} placeholder="Tell us about the school, community, programme, resources or area you would like to support." /></label>
            <label>Your message<textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Anything else you would like us to know?" /></label>
            <label className="consent"><input type="checkbox" name="consent" required /><span>I agree that VERIFY BEFORE YOU TRUST may contact me about this sponsorship enquiry.</span></label>
            <button className="button primary sponsor-submit" type="submit" disabled={busy}>{busy ? "Submitting…" : "BECOME A SPONSOR →"}</button>
            {message && <div className="sponsor-message" role="status">{message}</div>}
          </form>
        </div>
      </section>

      <style jsx>{`
        .sponsor-page{
          position:relative;
          overflow:hidden;
          background:
            radial-gradient(circle at 8% 18%, rgba(18,97,141,.10), transparent 25%),
            radial-gradient(circle at 92% 34%, rgba(244,180,0,.12), transparent 24%),
            linear-gradient(180deg,#edf4f6 0%,#e3ecef 48%,#d9e7eb 100%);
          min-height:100vh;
        }
        .sponsor-page::before{
          content:"";
          position:absolute;
          width:520px;
          height:520px;
          left:-300px;
          top:760px;
          border-radius:50%;
          border:1px solid rgba(196,135,0,.14);
          box-shadow:
            0 0 0 34px rgba(196,135,0,.035),
            0 0 0 72px rgba(196,135,0,.025);
          pointer-events:none;
        }
        .sponsor-page::after{
          content:"";
          position:absolute;
          width:420px;
          height:420px;
          right:-260px;
          top:1120px;
          border-radius:50%;
          background:radial-gradient(circle,rgba(18,97,141,.10),transparent 68%);
          pointer-events:none;
        }
        .sponsor-hero{position:relative;overflow:hidden;min-height:560px;display:flex;align-items:center;background:radial-gradient(circle at 78% 22%,rgba(244,180,0,.18),transparent 24%),radial-gradient(circle at 15% 80%,rgba(20,105,140,.32),transparent 30%),linear-gradient(135deg,#0b2924,#0b4a60 70%,#0b3145);color:#fff}
        .sponsor-hero:before{content:"";position:absolute;inset:18px;border:1px solid rgba(244,180,0,.32);border-radius:30px;pointer-events:none}
        .sponsor-glow{position:absolute;border-radius:50%;filter:blur(2px);background:rgba(244,180,0,.15);animation:sponsorFloat 7s ease-in-out infinite}
        .sponsor-glow-one{width:260px;height:260px;right:-80px;top:-70px}.sponsor-glow-two{width:180px;height:180px;left:-60px;bottom:-50px;animation-delay:-3s}
        .sponsor-hero-content{position:relative;z-index:2;max-width:900px;margin:0 auto;padding:90px 24px;text-align:center}
        .sponsor-hero .eyebrow{color:#f4b400}.sponsor-mark{width:76px;height:76px;border:1px solid rgba(244,180,0,.65);border-radius:22px;display:grid;place-items:center;margin:20px auto;color:#f4b400;background:rgba(244,180,0,.08);box-shadow:0 0 40px rgba(244,180,0,.12)}
        .sponsor-hero h1{font-size:clamp(3.3rem,9vw,7rem);line-height:.9;letter-spacing:-.06em;margin:0;color:#fff}.sponsor-hero p{max-width:720px;margin:26px auto 0;color:#dbe9ed;font-size:clamp(1.05rem,2.4vw,1.35rem);line-height:1.75}
        .sponsor-hero-actions{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:32px}.sponsor-hero-actions .button.primary,.sponsor-submit{background:#c98700;border-color:#c98700;color:#fff}.sponsor-hero-actions .button.secondary{color:#fff;border-color:rgba(255,255,255,.45)}
        .sponsor-intro{
          position:relative;
          max-width:1180px;
          padding-top:96px;
          padding-bottom:112px;
        }
        .sponsor-intro .section-heading{
          position:relative;
          max-width:880px;
          margin-bottom:42px;
        }
        .sponsor-intro .section-heading small{
          display:inline-block;
          color:#16705a;
          font-weight:900;
          letter-spacing:.16em;
          margin-bottom:14px;
        }
        .sponsor-intro .section-heading h2{
          font-size:clamp(2.5rem,6vw,5rem);
          line-height:.98;
          letter-spacing:-.055em;
          max-width:760px;
          margin:0;
        }
        .sponsor-intro .section-heading p{
          max-width:790px;
          margin-top:24px;
          color:#5f7078;
          font-size:1.14rem;
          line-height:1.8;
        }
        .sponsor-support-grid{
          position:relative;
          display:grid;
          grid-template-columns:repeat(2,1fr);
          gap:18px;
          margin-top:34px;
        }
        .sponsor-support-grid article{
          position:relative;
          opacity:0;
          transform:translateY(28px) scale(.985);
          transition:
            opacity .42s cubic-bezier(.22,.8,.28,1),
            transform .42s cubic-bezier(.22,.8,.28,1),
            box-shadow .25s ease,
            border-color .25s ease;
          transition-delay:var(--reveal-delay,0ms);
          overflow:hidden;
          min-height:220px;
          display:flex;
          flex-direction:column;
          justify-content:flex-start;
          background:
            radial-gradient(circle at 94% 8%,rgba(244,180,0,.16),transparent 28%),
            linear-gradient(145deg,#f9fcfc 0%,#eef5f5 58%,#fff7df 100%);
          border:1px solid rgba(11,61,92,.13);
          border-top:5px solid #c98700;
          border-radius:28px;
          padding:32px;
          box-shadow:
            0 24px 55px rgba(11,61,92,.10),
            inset 0 1px 0 rgba(255,255,255,.95);
          transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease;
        }
        .sponsor-support-grid article::before{
          content:"";
          position:absolute;
          width:170px;
          height:170px;
          right:-85px;
          bottom:-95px;
          border-radius:50%;
          border:1px solid rgba(18,97,141,.13);
          box-shadow:0 0 0 24px rgba(18,97,141,.025);
          pointer-events:none;
        }
        .sponsor-support-grid article.is-visible{
          opacity:1;
          transform:translateY(0) scale(1);
        }
        .sponsor-support-grid article.is-visible:hover{
          transform:translateY(-5px);
          border-color:rgba(196,135,0,.38);
          box-shadow:0 30px 68px rgba(11,61,92,.15),inset 0 1px 0 rgba(255,255,255,.95);
        }
        .sponsor-support-grid svg{
          width:34px;
          height:34px;
          color:#bd8200;
          padding:11px;
          border-radius:16px;
          background:rgba(244,180,0,.12);
          border:1px solid rgba(196,135,0,.16);
          box-sizing:content-box;
        }
        .sponsor-support-grid h3{
          position:relative;
          z-index:1;
          margin:22px 0 9px;
          font-size:1.45rem;
          letter-spacing:-.025em;
        }
        .sponsor-support-grid p{
          position:relative;
          z-index:1;
          margin:0;
          color:#5b6c74;
          line-height:1.7;
          max-width:470px;
        }
        .sponsor-form-section{max-width:1200px}.sponsor-form-shell{display:grid;grid-template-columns:.85fr 1.15fr;gap:30px;background:linear-gradient(145deg,#10261f,#123d4d);border:1px solid rgba(244,180,0,.6);border-radius:30px;padding:34px;color:#fff;box-shadow:0 24px 60px rgba(7,30,28,.14)}.sponsor-form-copy{padding:18px 12px}.sponsor-form-copy .eyebrow{color:#f4b400}.sponsor-form-copy h2{color:#fff !important;font-size:clamp(2.3rem,5vw,4.3rem);line-height:.98;letter-spacing:-.05em}.sponsor-form-copy p{color:#cfe0e5;line-height:1.8;font-size:1.05rem}.sponsor-safety{display:flex;gap:10px;align-items:flex-start;margin-top:28px;padding:14px;border:1px solid rgba(244,180,0,.3);border-radius:14px;background:rgba(244,180,0,.07);color:#e8f0f2;line-height:1.55}.sponsor-safety svg{color:#f4b400;flex-shrink:0}
        .sponsor-form{background:#f8fbfc;border-radius:22px;padding:24px;color:#202b2f;display:grid;gap:15px}.sponsor-form label{display:grid;gap:7px;font-weight:800}.sponsor-form label span{font-weight:500;color:#68777d;font-size:.88rem}.sponsor-form input,.sponsor-form select,.sponsor-form textarea{width:100%;box-sizing:border-box;border:1px solid #cbd6da;border-radius:11px;padding:12px 13px;font:inherit;background:#fff;color:#202b2f}.sponsor-form textarea{resize:vertical}.sponsor-form .consent{display:flex;grid-template-columns:none;gap:10px;align-items:flex-start;font-weight:600}.sponsor-form .consent input{width:18px;margin-top:3px}.sponsor-submit{width:100%;margin-top:4px}.sponsor-message{padding:14px;border-radius:12px;background:#edf7ef;border:1px solid #a9c8af;color:#234f2a;font-weight:700;line-height:1.5}
        @media (prefers-reduced-motion: reduce){
          .sponsor-support-grid article{
            opacity:1;
            transform:none;
            transition:none;
          }
        }
        @keyframes sponsorFloat{0%,100%{transform:translate3d(0,0,0) scale(.95)}50%{transform:translate3d(-18px,18px,0) scale(1.08)}}
        @media(max-width:900px){
          .sponsor-support-grid{grid-template-columns:1fr}
          .sponsor-form-shell{grid-template-columns:1fr}
          .sponsor-hero{min-height:500px}
        }
        @media(max-width:560px){.sponsor-hero-content{padding:76px 20px}.sponsor-hero h1{font-size:clamp(3rem,15vw,5rem)}.sponsor-support-grid{grid-template-columns:1fr}.sponsor-form-shell{padding:18px;border-radius:24px}.sponsor-form{padding:18px}.sponsor-form-copy{padding:8px 4px}}
      `}</style>
    </main>
  );
}
