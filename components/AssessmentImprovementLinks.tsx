"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const lessonLinks: Record<string, string> = {
  "Account Security": "/knowledge/password-security-explained",
  "Data & Recovery Security": "/knowledge/account-recovery-explained",
  "Device & Mobile Security": "/knowledge/device-security-explained",
  "Scam & Social Engineering": "/knowledge/social-engineering-explained",
  "Financial Security": "/knowledge/verify-before-paying",
  "Network & Internet Security": "/knowledge/network-internet-security-explained",
  "Privacy & Personal Data": "/knowledge/privacy-settings-explained",
  "Digital Asset Security": "/knowledge/crypto-recovery-phrase",
  "Incident Response & Readiness": "/knowledge/incident-first-response",
  "Identity Protection": "/knowledge/sensitive-information-explained",
};

export default function AssessmentImprovementLinks() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/security-hub/assessment") return;

    const enhance = () => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>(".card"));
      const plan = cards.find((card) => {
        const eyebrow = card.querySelector(".eyebrow");
        return eyebrow?.textContent?.trim().toUpperCase() === "IMPROVEMENT PLAN";
      });

      const list = plan?.querySelector("ol");
      if (!list) return;

      Array.from(list.querySelectorAll<HTMLLIElement>(":scope > li")).forEach((item) => {
        if (item.dataset.lessonLinkAdded === "true") return;

        const title = item.querySelector("strong")?.textContent?.replace(/:$/, "").trim();
        if (!title) return;

        const href = lessonLinks[title];
        if (!href) return;

        const link = document.createElement("a");
        link.href = href;
        link.textContent = `Learn more about ${title} →`;
        link.setAttribute("aria-label", `Learn more about ${title}`);
        link.style.display = "inline-flex";
        link.style.marginTop = "0.45rem";
        link.style.fontWeight = "800";
        link.style.color = "#b8860b";
        link.style.textDecoration = "none";
        link.style.lineHeight = "1.35";

        link.addEventListener("mouseenter", () => {
          link.style.textDecoration = "underline";
        });
        link.addEventListener("mouseleave", () => {
          link.style.textDecoration = "none";
        });

        item.appendChild(document.createElement("br"));
        item.appendChild(link);
        item.dataset.lessonLinkAdded = "true";
      });
    };

    enhance();

    const observer = new MutationObserver(enhance);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
