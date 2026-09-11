"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const skillLessons: Record<string, string> = {
  "Personal Data Protection": "/knowledge/privacy-settings-explained",
  "Credential Protection": "/knowledge/password-security-explained",
  "Safe Recovery": "/knowledge/account-recovery-explained",
  "Crypto Wallet Safety": "/knowledge/crypto-recovery-phrase",
  "Transaction Verification": "/knowledge/verify-before-paying",
};

export default function PracticalSkillLessonLinks() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/security-hub/practical") return;

    const enhance = () => {
      const headings = Array.from(document.querySelectorAll<HTMLElement>("strong, h2, h3, p"));

      headings.forEach((heading) => {
        const title = heading.textContent?.trim();
        if (!title || !skillLessons[title]) return;

        const progressContainer = heading.closest(".card") || heading.parentElement?.parentElement;
        if (!progressContainer || progressContainer.querySelector(`[data-practical-lesson-link="${title}"]`)) return;

        const href = skillLessons[title];
        const link = document.createElement("a");
        link.href = href;
        link.textContent = `Learn more about ${title} →`;
        link.setAttribute("aria-label", `Learn more about ${title}`);
        link.dataset.practicalLessonLink = title;
        link.style.display = "inline-flex";
        link.style.marginTop = "0.55rem";
        link.style.fontSize = "0.92rem";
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

        progressContainer.appendChild(link);
      });
    };

    enhance();
    const observer = new MutationObserver(enhance);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
