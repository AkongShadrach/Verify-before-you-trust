"use client";

import { useEffect, useRef, useState } from "react";
import PremiumCheckout from "@/components/pi/PremiumCheckout";

export function useSecurityToolPremiumGate() {
  const [premiumRequired, setPremiumRequired] = useState(false);
  const premiumCardRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!premiumRequired) return;
    const frame = window.requestAnimationFrame(() => premiumCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
    return () => window.cancelAnimationFrame(frame);
  }, [premiumRequired]);
  return { premiumRequired, setPremiumRequired, premiumCardRef };
}

export default function SecurityToolPremiumCard({
  cardRef, onClose, onSuccess,
  title = "Unlock unlimited security tool checks.",
  description = "You have used your three free security tool checks for this month. Upgrade to CybaKong Premium to continue using the security tools, while keeping your saved progress and history.",
}: {
  cardRef: React.RefObject<HTMLElement | null>;
  onClose: () => void;
  onSuccess?: () => void;
  title?: string;
  description?: string;
}) {
  return (
    <div ref={cardRef as React.RefObject<HTMLDivElement>} role="presentation"
      style={{ position: "fixed", inset: 0, zIndex: 1200, display: "grid", placeItems: "center", padding: 12, background: "rgba(3,15,25,.84)", backdropFilter: "blur(8px)", overflowY: "auto" }}>
      <section role="dialog" aria-modal="true" aria-labelledby="ct-security-premium-title"
        style={{ width: "min(100%,620px)", maxHeight: "94dvh", overflowY: "auto", padding: "clamp(18px,4vw,28px)", border: "1px solid rgba(95,220,205,.38)", borderRadius: 20, background: "linear-gradient(155deg,#0b2635 0%,#102f40 55%,#0b2230 100%)", color: "#eefafa", boxShadow: "0 28px 90px rgba(0,0,0,.5)" }}>
        <span style={{ color: "#83e0d5", fontSize: 11, fontWeight: 900, letterSpacing: ".14em" }}>CYBAKONG PREMIUM</span>
        <h2 id="ct-security-premium-title" style={{ margin: "12px 0 8px", color: "#f3fbfb", fontSize: 24 }}>{title}</h2>
        <p style={{ margin: "0 0 16px", color: "#b7cdd2", lineHeight: 1.7, fontSize: 14 }}>{description}</p>
        <PremiumCheckout onClose={onClose} onSuccess={() => onSuccess?.()} />
      </section>
    </div>
  );
}
