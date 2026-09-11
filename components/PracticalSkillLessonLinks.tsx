"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const lessonLinks: Record<string, string> = {
  "Account Security": "/knowledge/password-security-explained",
  "Account & Credential Protection": "/knowledge/password-security-explained",
  "Data & Recovery Security": "/knowledge/account-recovery-explained",
  "Device & Mobile Security": "/knowledge/device-security-explained",
  "Malware & Device Safety": "/knowledge/device-security-explained",
  "Scam & Social Engineering": "/knowledge/social-engineering-explained",
  "Social Engineering & Impersonation": "/knowledge/social-engineering-explained",
  "Phishing & Impersonation": "/knowledge/social-engineering-explained",
  "Financial Security": "/knowledge/verify-before-paying",
  "Financial & Payment Safety": "/knowledge/verify-before-paying",
  "Network & Internet Security": "/knowledge/network-internet-security-explained",
  "Network & Browsing Safety": "/knowledge/network-internet-security-explained",
  "Privacy & Personal Data": "/knowledge/privacy-settings-explained",
  "Digital Asset Security": "/knowledge/crypto-recovery-phrase",
  "Crypto & Digital Asset Safety": "/knowledge/crypto-recovery-phrase",
  "Incident Response & Readiness": "/knowledge/incident-first-response",
  "Identity Protection": "/knowledge/sensitive-information-explained",
};

const lessonNotes: Record<string, string> = {
  "Incident Response & Readiness": "Know what to do when you suspect an account, device, payment, or other security incident.",
  "Privacy & Personal Data": "Learn how to protect personal information and make safer decisions about what you share.",
  "Crypto & Digital Asset Safety": "Learn how to protect wallets, recovery phrases, transactions, and digital assets from loss or theft.",
  "Phishing & Impersonation": "Learn how to recognise deceptive messages, links, and impersonation attempts before responding.",
  "Account & Credential Protection": "Strengthen passwords, MFA, recovery methods, and other protections around your important accounts.",
  "Network & Browsing Safety": "Learn how to verify networks, websites, links, downloads, and other internet destinations before trusting them.",
  "Network & Internet Security": "Learn how to verify networks, websites, links, downloads, and other internet destinations before trusting them.",
  "Financial & Payment Safety": "Learn how to verify recipients, payment details, transaction amounts, and requests before approving them.",
  "Financial Security": "Learn how to verify recipients, payment details, transaction amounts, and requests before approving them.",
  "Social Engineering & Impersonation": "Learn how to recognise pressure, urgency, impersonation, and manipulation before taking action.",
};

function cleanCategoryName(value: string) {
  return value.replace(/\s*[—-]\s*\d+%\s*$/, "").trim();
}

export default function PracticalSkillLessonLinks() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/security-hub/practical") return;

    const enhance = () => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>(".card"));
      const practiceCard = cards.find((card) => {
        const text = card.textContent ?? "";
        return text.includes("Practice next") || text.includes("Areas to strengthen");
      });
      if (!practiceCard) return;

      const priorityItems = Array.from(practiceCard.querySelectorAll<HTMLLIElement>("li"))
        .map((item) => cleanCategoryName(item.textContent ?? ""))
        .filter(Boolean);
      if (!priorityItems.length) return;

      // Reuse the existing final skills card so the visual position stays the same.
      const existingSkillsCard = cards.find((card) => card.textContent?.includes("Skills to strengthen"));
      const targetCard = existingSkillsCard ?? practiceCard;

      if (targetCard.dataset.practicalStrengthsReady === "true") return;
      targetCard.dataset.practicalStrengthsReady = "true";
      targetCard.style.display = "block";
      targetCard.style.padding = "1.5rem";
      targetCard.innerHTML = "";

      const heading = document.createElement("strong");
      heading.style.display = "flex";
      heading.style.alignItems = "center";
      heading.style.gap = "0.5rem";
      heading.style.color = "var(--blue2)";
      heading.style.fontSize = "1.35rem";

      // Restore the Lucide-style ShieldCheck icon that was used on the original card.
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("width", "28");
      icon.setAttribute("height", "28");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "2");
      icon.setAttribute("stroke-linecap", "round");
      icon.setAttribute("stroke-linejoin", "round");
      icon.setAttribute("aria-hidden", "true");
      icon.style.flexShrink = "0";

      const shieldPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      shieldPath.setAttribute("d", "M20 13c0 5-3.5 7.5-8 8.5C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 7-3 2.5 1.8 5 3 7 3a1 1 0 0 1 1 1z");
      const checkPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      checkPath.setAttribute("d", "m9 12 2 2 4-4");
      icon.append(shieldPath, checkPath);

      heading.append(icon);
      heading.append(document.createTextNode("Skills to strengthen"));
      targetCard.appendChild(heading);

      const intro = document.createElement("p");
      intro.textContent = "These are the areas that need the most attention based on your practical security result.";
      intro.style.marginTop = "0.7rem";
      intro.style.color = "#5f6f78";
      intro.style.lineHeight = "1.55";
      targetCard.appendChild(intro);

      const list = document.createElement("div");
      list.style.display = "grid";
      list.style.gap = "1.2rem";
      list.style.marginTop = "1.15rem";

      priorityItems.forEach((title) => {
        const item = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = title;
        name.style.display = "block";
        name.style.color = "var(--blue2)";
        name.style.fontSize = "1.05rem";
        name.style.lineHeight = "1.35";

        const note = document.createElement("p");
        note.textContent = lessonNotes[title] ?? `Build stronger habits around ${title.toLowerCase()} through the lesson below.`;
        note.style.margin = "0.3rem 0 0";
        note.style.color = "#5f6f78";
        note.style.lineHeight = "1.5";

        const href = lessonLinks[title];
        if (href) {
          const link = document.createElement("a");
          link.href = href;
          link.textContent = `Learn more about ${title} →`;
          link.setAttribute("aria-label", `Learn more about ${title}`);
          link.style.display = "inline-flex";
          link.style.marginTop = "0.4rem";
          link.style.fontWeight = "800";
          link.style.color = "#b8860b";
          link.style.textDecoration = "none";
          link.style.lineHeight = "1.35";
          link.addEventListener("mouseenter", () => { link.style.textDecoration = "underline"; });
          link.addEventListener("mouseleave", () => { link.style.textDecoration = "none"; });
          item.append(name, note, link);
        } else {
          item.append(name, note);
        }
        list.appendChild(item);
      });

      targetCard.appendChild(list);
    };

    enhance();
    const observer = new MutationObserver(enhance);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
