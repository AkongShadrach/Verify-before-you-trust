"use client";

import { useEffect, useRef, useState } from "react";
import PublicPremiumGate from "@/components/cybakong/PublicPremiumGate";

export function useSecurityToolPremiumGate() {
  const [premiumRequired, setPremiumRequired] = useState(false);
  const premiumCardRef = useRef<HTMLElement>(null);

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
  onClose,
  description = "You have used your three free security tool checks for this month. Choose a CybaKong Premium plan to continue using the security tools, while keeping your saved progress and history.",
}: {
  cardRef: React.RefObject<HTMLElement | null>;
  onClose: () => void;
  onSuccess?: () => void;
  title?: string;
  description?: string;
}) {
  const [returnTo, setReturnTo] = useState("/pi/dashboard/tools/message-email-analyzer");

  useEffect(() => {
    setReturnTo(window.location.pathname + window.location.search);
  }, []);

  return (
    <PublicPremiumGate
      open
      onClose={onClose}
      returnTo={returnTo}
      message={description}
    />
  );
}
