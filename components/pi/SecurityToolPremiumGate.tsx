"use client";

import { useEffect, useRef, useState } from "react";
import PremiumCheckout from "@/components/pi/PremiumCheckout";

export function useSecurityToolPremiumGate() {
  const [premiumRequired, setPremiumRequired] = useState(false);
  const premiumCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!premiumRequired) return;
    const frame = window.requestAnimationFrame(() => {
      premiumCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [premiumRequired]);

  return { premiumRequired, setPremiumRequired, premiumCardRef };
}

export default function SecurityToolPremiumCard({
  cardRef,
  onClose,
  onSuccess,
}: {
  cardRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onSuccess: () => void;
}) {
  return (
    <section ref={cardRef} className="ct-security-tool-premium-card" role="status" aria-live="polite">
      <span className="ct-eyebrow">CYBAKONG PREMIUM</span>
      <h2>Unlock unlimited security tool checks.</h2>
      <p>You have used your three free security tool checks for this month. Upgrade to Premium to continue using all five tools, while keeping your saved progress and history.</p>
      <PremiumCheckout onClose={onClose} onSuccess={onSuccess} />
      <style jsx>{`
        .ct-security-tool-premium-card{scroll-margin-block:24px;margin:24px 0;padding:24px;border:1px solid #55c8bd;border-radius:18px;background:linear-gradient(145deg,#153d48,#0c2531);box-shadow:0 16px 40px rgba(0,0,0,.24);color:#eefafa}
        .ct-security-tool-premium-card .ct-eyebrow{color:#83e0d5;font-size:11px;font-weight:850;letter-spacing:.14em}
        .ct-security-tool-premium-card h2{margin:12px 0 8px;color:#f3fbfb;font-size:22px}
        .ct-security-tool-premium-card p{margin:0 0 18px;color:#b7cdd2;line-height:1.7;font-size:14px}
      `}</style>
    </section>
  );
}
