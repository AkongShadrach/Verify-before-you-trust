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
      card.style.setProperty("--reveal-delay", `${index * 180}ms`);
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
          <article><span className="sponsor-card-icon sponsor-card-icon-gold"><School size={34} strokeWidth={2.6} color="#A96F00" /></span><h3>Reach schools</h3><p>Help us bring cybersecurity awareness to students, teachers and school communities.</p></article>
          <article><span className="sponsor-card-icon sponsor-card-icon-blue"><Megaphone size={34} strokeWidth={2.6} color="#176FA8" /></span><h3>Expand outreach</h3><p>Support community campaigns and awareness programmes that can reach more people.</p></article>
          <article><span className="sponsor-card-icon sponsor-card-icon-gold"><BookOpen size={34} strokeWidth={2.6} color="#A96F00" /></span><h3>Build education</h3><p>Help create practical learning materials, simulations and resources.</p></article>
          <article><span className="sponsor-card-icon sponsor-card-icon-green"><Laptop size={34} strokeWidth={2.6} color="#13856F" /></span><h3>Strengthen the platform</h3><p>Support technology, tools and infrastructure that help us scale safely.</p></article>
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
          max-width:none;
          overflow:hidden;
          padding:92px 40px 120px;
          background:
            radial-gradient(circle at 92% 12%,rgba(244,180,0,.24),transparent 25%),
            radial-gradient(circle at 6% 78%,rgba(44,190,173,.22),transparent 28%),
            linear-gradient(145deg,#07394f 0%,#07556a 48%,#0b3f50 100%);
          color:#fff;
        }
        .sponsor-intro::before{
          content:"";
          position:absolute;
          width:620px;
          height:620px;
          right:-300px;
          top:-180px;
          border-radius:50%;
          border:1px solid rgba(244,180,0,.28);
          box-shadow:
            0 0 0 36px rgba(244,180,0,.045),
            0 0 0 78px rgba(244,180,0,.025);
          pointer-events:none;
        }
        .sponsor-intro::after{
          content:"";
          position:absolute;
          width:330px;
          height:330px;
          left:-190px;
          bottom:-180px;
          border-radius:50%;
          border:1px solid rgba(55,207,185,.25);
          box-shadow:
            0 0 0 28px rgba(55,207,185,.045),
            0 0 0 58px rgba(55,207,185,.025);
          pointer-events:none;
        }
        .sponsor-intro .section-heading{
          position:relative;
          z-index:1;
          max-width:880px;
          margin:0 auto 44px;
        }
        .sponsor-intro .section-heading small{
          display:inline-block;
          color:#f4b400;
          font-weight:900;
          letter-spacing:.16em;
          margin-bottom:16px;
        }
        .sponsor-intro .section-heading h2{
          color:#fff;
          font-size:clamp(2.8rem,6vw,5.5rem);
          line-height:.94;
          letter-spacing:-.06em;
          max-width:780px;
          margin:0;
        }
        .sponsor-intro .section-heading p{
          max-width:800px;
          margin-top:26px;
          color:#d9e8ed;
          font-size:clamp(1.05rem,2.2vw,1.25rem);
          line-height:1.8;
        }
        .sponsor-support-grid{
          position:relative;
          z-index:1;
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:20px;
          max-width:1120px;
          margin:0 auto;
        }
        .sponsor-support-grid article{
          position:relative;
          overflow:hidden;
          min-height:225px;
          display:flex;
          flex-direction:column;
          justify-content:flex-start;
          opacity:0;
          transform:translateY(42px) scale(.975);
          transition:
            opacity .72s cubic-bezier(.16,1,.3,1),
            transform .72s cubic-bezier(.16,1,.3,1),
            box-shadow .25s ease,
            border-color .25s ease;
          transition-delay:var(--reveal-delay,0ms);
          border:1px solid rgba(255,255,255,.34);
          border-top:5px solid #f4b400;
          border-radius:28px;
          padding:34px;
          box-shadow:
            0 22px 55px rgba(1,25,39,.20),
            inset 0 1px 0 rgba(255,255,255,.72);
        }
        .sponsor-support-grid article:nth-child(1){
          background:
            radial-gradient(circle at 96% 100%,rgba(244,180,0,.25),transparent 34%),
            linear-gradient(145deg,#fffdf4 0%,#f5f3e9 100%);
        }
        .sponsor-support-grid article:nth-child(2){
          border-top-color:#4b9cff;
          background:
            radial-gradient(circle at 96% 100%,rgba(75,156,255,.23),transparent 34%),
            linear-gradient(145deg,#f7fbff 0%,#eaf3ff 100%);
        }
        .sponsor-support-grid article:nth-child(3){
          background:
            radial-gradient(circle at 96% 100%,rgba(244,180,0,.22),transparent 34%),
            linear-gradient(145deg,#fffdf6 0%,#f7f2df 100%);
        }
        .sponsor-support-grid article:nth-child(4){
          border-top-color:#39c4a5;
          background:
            radial-gradient(circle at 96% 100%,rgba(57,196,165,.25),transparent 34%),
            linear-gradient(145deg,#f5fffc 0%,#e4f8f3 100%);
        }
        .sponsor-support-grid article::before{
          content:"";
          position:absolute;
          width:230px;
          height:230px;
          right:-110px;
          bottom:-145px;
          border-radius:50%;
          border:1px solid rgba(12,89,113,.16);
          box-shadow:0 0 0 30px rgba(12,89,113,.035);
          pointer-events:none;
        }
        .sponsor-support-grid article.is-visible{
          opacity:1;
          transform:translateY(0) scale(1);
        }
        .sponsor-support-grid article.is-visible:hover{
          transform:translateY(-5px);
          border-color:rgba(244,180,0,.55);
          box-shadow:
            0 30px 68px rgba(1,25,39,.26),
            inset 0 1px 0 rgba(255,255,255,.85);
        }
        .sponsor-support-grid svg{
          position:relative;
          z-index:2;
          width:34px;
          height:34px;
          color:#a96f00 !important;
          stroke:#a96f00 !important;
          padding:11px;
          border-radius:18px;
          background:#fff1bd;
          border:1px solid rgba(196,135,0,.22);
          box-sizing:content-box;
          opacity:1 !important;
        }
        .sponsor-support-grid article:nth-child(1) svg{
          color:#a96f00 !important;
          stroke:#a96f00 !important;
        }
        .sponsor-support-grid article:nth-child(2) svg{
          color:#176fa8 !important;
          stroke:#176fa8 !important;
          background:#cde4ff;
          border-color:rgba(75,156,255,.22);
        }
        .sponsor-support-grid article:nth-child(3) svg{
          color:#a96f00 !important;
          stroke:#a96f00 !important;
        }
        .sponsor-support-grid article:nth-child(4) svg{
          color:#13856f !important;
          stroke:#13856f !important;
          background:#bdf0e4;
          border-color:rgba(57,196,165,.22);
        }
        .sponsor-support-grid svg *{
          stroke:currentColor !important;
          fill:none !important;
          opacity:1 !important;
        }
        .sponsor-card-icon{
          position:relative;
          z-index:10;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          width:56px;
          height:56px;
          flex:0 0 56px;
          border-radius:18px;
          opacity:1 !important;
          visibility:visible !important;
          background:#fff1bd !important;
          border:1px solid rgba(196,135,0,.28);
          box-shadow:0 8px 20px rgba(10,40,50,.08);
        }
        .sponsor-card-icon svg{
          display:block !important;
          opacity:1 !important;
          visibility:visible !important;
          color:inherit !important;
          stroke:currentColor !important;
          fill:none !important;
        }
        .sponsor-card-icon-gold{color:#a96f00 !important}
        .sponsor-card-icon-blue{
          color:#176fa8 !important;
          background:#cde4ff !important;
          border-color:rgba(75,156,255,.28);
        }
        .sponsor-card-icon-green{
          color:#13856f !important;
          background:#bdf0e4 !important;
          border-color:rgba(57,196,165,.28);
        }
        .sponsor-support-grid h3{
          position:relative;
          z-index:1;
          margin:22px 0 9px;
          color:#0d1820;
          font-size:1.5rem;
          letter-spacing:-.03em;
        }
        .sponsor-support-grid p{
          position:relative;
          z-index:1;
          margin:0;
          color:#60717a;
          line-height:1.7;
          max-width:500px;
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
        @media(max-width:560px){
          .sponsor-hero-content{padding:76px 20px}
          .sponsor-hero h1{font-size:clamp(3rem,15vw,5rem)}
          .sponsor-intro{padding:76px 20px 100px}
          .sponsor-intro .section-heading h2{font-size:clamp(2.65rem,12vw,4.2rem)}
          .sponsor-support-grid{grid-template-columns:1fr;gap:18px}
          .sponsor-support-grid article{min-height:210px;padding:30px}
          .sponsor-form-shell{padding:18px;border-radius:24px}
          .sponsor-form{padding:18px}
          .sponsor-form-copy{padding:8px 4px}
        }
      `}</style>
    </main>
  );
}
