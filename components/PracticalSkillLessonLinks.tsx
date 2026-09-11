"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function PracticalSkillLessonLinks() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/security-hub/practical") return;

    const reconcilePracticeAreas = () => {
      const cards = Array.from(document.querySelectorAll<HTMLElement>(".card"));

      // The detailed skill scores use a different taxonomy from the practical
      // category scores above. To avoid showing two competing definitions of
      // "what to strengthen", keep the category-based result as the single
      // source of truth for the user's next focus areas.
      const skillCard = cards.find((card) =>
        card.textContent?.includes("Skills to strengthen")
      );
      if (skillCard) {
        skillCard.style.display = "none";
      }

      const practiceCard = cards.find((card) =>
        card.textContent?.includes("Practice next")
      );
      if (!practiceCard) return;

      const heading = practiceCard.querySelector("strong");
      if (heading) {
        const textNode = Array.from(heading.childNodes).find(
          (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
        );
        if (textNode) {
          textNode.textContent = " Areas to strengthen";
        }
      }

      if (!practiceCard.querySelector("[data-practical-focus-note]")) {
        const note = document.createElement("p");
        note.dataset.practicalFocusNote = "true";
        note.textContent =
          "These are the same practical security areas identified above as needing the most attention.";
        note.style.margin = "0.65rem 0 0";
        note.style.color = "#5f6f78";
        note.style.fontSize = "0.92rem";
        note.style.lineHeight = "1.5";
        const list = practiceCard.querySelector("ul");
        practiceCard.insertBefore(note, list || null);
      }
    };

    reconcilePracticeAreas();
    const observer = new MutationObserver(reconcilePracticeAreas);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
