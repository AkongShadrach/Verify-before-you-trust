import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import WatchEpisodeLibrary from "@/components/WatchEpisodeLibrary";

export const metadata = {
  title: "Watch Episodes | VERIFY BEFORE YOU TRUST",
  description: "Watch video episodes from VERIFY BEFORE YOU TRUST about cybersecurity awareness, scams, digital deception and safer online decisions.",
};

export default function WatchPage() {
  return (
    <main className="homepage-main">
      <section className="section" style={{ minHeight: "72vh", background: "linear-gradient(180deg,#111916 0%,#0c100e 100%)", color: "#f8faf8", paddingTop: "clamp(56px,8vw,100px)" }}>
        <div style={{ maxWidth: 1050, margin: "0 auto" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#f4b400", textDecoration: "none", fontWeight: 800, marginBottom: 28 }}><ArrowLeft size={17} /> Back to homepage</Link>
          <div className="eyebrow" style={{ color: "#f4b400" }}>WATCH • LEARN • STAY SAFE</div>
          <h1 style={{ fontSize: "clamp(2.4rem,6vw,4.8rem)", lineHeight: 1.02, letterSpacing: "-.045em", margin: "12px 0 20px", color: "#f8faf8", textShadow: "0 2px 18px rgba(0,0,0,.28)" }}>VERIFY BEFORE YOU TRUST TV</h1>
          <p style={{ maxWidth: 720, color: "#bdc8c0", fontSize: "1.08rem", lineHeight: 1.8 }}>A video-first learning space for practical cybersecurity awareness, real-world scam scenarios and safer digital decisions across Nigeria and Africa.</p>
          <WatchEpisodeLibrary />
          <div style={{ marginTop: 28, padding: "20px 22px", borderLeft: "3px solid #f4b400", background: "rgba(255,255,255,.035)", color: "#bdc8c0", lineHeight: 1.7 }}>
            <strong style={{ color: "#f8faf8" }}>Episode library:</strong> New video episodes will be added to this page and the homepage carousel as they are published.
          </div>
        </div>
      </section>
    </main>
  );
}
