"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

export default function AccountMenuEnhancer() {
  useEffect(() => {
    let cancelled = false;
    let observer: MutationObserver | null = null;
    const supabase = createClient();

    async function setup() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || cancelled) return;
      const { data: allowed } = await supabase.rpc("is_root_admin");
      if (cancelled || allowed !== true) return;

      const addLink = () => {
        const panel = document.querySelector<HTMLElement>(".header-account-panel");
        if (!panel || panel.querySelector("[data-control-center-link]")) return;
        const link = document.createElement("a");
        link.href = "/admin";
        link.className = "header-account-link";
        link.setAttribute("role", "menuitem");
        link.setAttribute("data-control-center-link", "true");
        link.innerHTML = '<span aria-hidden="true" style="font-size:17px;line-height:1">⚙</span><span>Admin Control Center</span>';
        const settings = panel.querySelector('a[href^="/security-hub/settings"]');
        if (settings) settings.insertAdjacentElement("beforebegin", link);
        else panel.appendChild(link);
      };

      addLink();
      observer = new MutationObserver(addLink);
      observer.observe(document.body, { childList: true, subtree: true });
    }

    void setup();
    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  return null;
}
