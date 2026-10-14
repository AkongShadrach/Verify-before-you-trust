"use client";

import { useState } from "react";
import { Gamepad2, Share2, Copy, MessageCircle, Check } from "lucide-react";

type ChallengeFriendProps = { compact?: boolean };

const invitation = "⚔️ I've entered the VERIFY BEFORE YOU TRUST Cybersecurity Adventure!\n\n🎮 Think you can outsmart a scammer?\n\nTest your skills, spot the red flags and see how well you can protect yourself from online fraud.\n\n🔥 I challenge you to beat the game!\n\n🛡️ Play here: https://www.verifybeforeyoutrust.com/adventure\n\nThink. Check. Verify. Stay Safe.";
const challengeUrl = "https://www.verifybeforeyoutrust.com/adventure";

export default function ChallengeFriend({ compact = false }: ChallengeFriendProps) {
  const [copied, setCopied] = useState(false);

  async function shareChallenge() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Challenge a Friend | Verify Before You Trust", text: invitation, url: challengeUrl });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(invitation)}`, "_blank", "noopener,noreferrer");
  }

  async function copyChallenge() {
    try {
      await navigator.clipboard.writeText(invitation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("Copy this challenge invitation:", invitation);
    }
  }

  return (
    <section aria-label="Challenge a friend" style={{ margin: compact ? "14px 0" : "22px 0", padding: compact ? "18px" : "24px", borderRadius: 18, border: "1px solid rgba(242,190,74,.42)", background: "linear-gradient(135deg, #10232b 0%, #07171e 72%, #1b2a2b 100%)", color: "#f5f7f6", boxShadow: "0 12px 32px rgba(0,0,0,.16)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
        <div aria-hidden="true" style={{ flex: "0 0 auto", width: 48, height: 48, display: "grid", placeItems: "center", borderRadius: 14, color: "#f2be4a", background: "rgba(242,190,74,.13)", border: "1px solid rgba(242,190,74,.28)" }}><Gamepad2 size={27} strokeWidth={2.2}/></div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <p style={{ margin: 0, color: "#f2be4a", fontSize: 11, fontWeight: 900, letterSpacing: ".13em", textTransform: "uppercase" }}>Bring on the challenge</p>
          <h2 style={{ margin: "5px 0 4px", fontSize: compact ? 19 : 22, lineHeight: 1.2, color: "#fff" }}>⚔️ Challenge a Friend</h2>
          <p style={{ margin: 0, color: "#c3d0d0", fontSize: 14, lineHeight: 1.55 }}>Think you can spot a scam? Challenge your friends and find out!</p>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 17 }}>
        <button type="button" onClick={shareChallenge} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 9, minHeight: 46, padding: "12px 17px", border: "1px solid #f2be4a", borderRadius: 12, background: "linear-gradient(135deg,#f6d36f,#d99a27)", color: "#172126", fontSize: 13, fontWeight: 900, cursor: "pointer" }}><span aria-hidden="true" style={{ fontSize: 25, lineHeight: 1 }}>⚔️</span> CHALLENGE A FRIEND <Share2 size={16}/></button>
        <a href={`https://wa.me/?text=${encodeURIComponent(invitation)}`} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 46, padding: "11px 14px", border: "1px solid rgba(255,255,255,.2)", borderRadius: 12, background: "rgba(255,255,255,.06)", color: "#f5f7f6", fontSize: 13, fontWeight: 800, textDecoration: "none" }}><MessageCircle size={17}/> WhatsApp</a>
        <button type="button" onClick={copyChallenge} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 46, padding: "11px 14px", border: "1px solid rgba(255,255,255,.2)", borderRadius: 12, background: "rgba(255,255,255,.06)", color: "#f5f7f6", fontSize: 13, fontWeight: 800, cursor: "pointer" }}>{copied ? <Check size={17}/> : <Copy size={17}/>} {copied ? "Invitation copied!" : "Copy invitation"}</button>
      </div>
      <p style={{ margin: "12px 0 0", color: "#91a7a8", fontSize: 11, lineHeight: 1.5 }}>Share the challenge. Compare instincts. Help someone spot the next scam.</p>
    </section>
  );
}
