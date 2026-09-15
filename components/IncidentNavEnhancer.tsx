"use client";

import { useEffect } from "react";

export default function IncidentNavEnhancer() {
  useEffect(() => {
    const addLink = (container: Element | null, mobile = false) => {
      if (!container || container.querySelector('[data-vbt-incidents-nav="true"]')) return;
      const link = document.createElement("a");
      link.href = "/incidents";
      link.textContent = "Incidents";
      link.setAttribute("data-vbt-incidents-nav", "true");
      link.className = mobile ? "mobile-nav-item" : "nav-link";
      if (mobile) {
        link.innerHTML = '<span class="mobile-nav-item-main"><span aria-hidden="true">⚠</span><span>Incidents</span></span><span class="mobile-nav-arrow" aria-hidden="true">›</span>';
      }
      const children = Array.from(container.children);
      const before = children.find((child) => {
        const text = child.textContent?.trim();
        return text === "Tools";
      });
      if (before) container.insertBefore(link, before);
      else container.appendChild(link);
    };

    const desktop = document.querySelector(".main-nav");
    const mobile = document.querySelector(".mobile-nav-primary");
    addLink(desktop);
    addLink(mobile, true);
  }, []);

  return null;
}
