"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

export default function RootAdminNavLink() {
  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();

    async function checkRoot() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || cancelled) return;
      const { data: isRoot } = await supabase.rpc("is_root_admin");
      if (cancelled || isRoot !== true) return;

      const addLink = () => {
        const panel = document.querySelector<HTMLElement>(".header-account-panel");
        if (!panel || panel.querySelector("[data-root-admin-link]") || panel.querySelector("a[href=\"/admin\"]")) return;

        const link = document.createElement("a");
        link.href = "/admin";
        link.className = "header-account-link";
        link.setAttribute("role", "menuitem");
        link.setAttribute("data-root-admin-link", "true");
        link.innerHTML = '<span aria-hidden="true" style="font-size:17px;line-height:1">⚙</span><span>Admin Control Center</span>';
        const settings = Array.from(panel.querySelectorAll("a.header-account-link")).find((item) => item.getAttribute("href")?.startsWith("/security-hub/settings"));
        if (settings) settings.insertAdjacentElement("beforebegin", link);
        else panel.appendChild(link);
      };

      addLink();
      const observer = new MutationObserver(addLink);
      observer.observe(document.body, { childList: true, subtree: true });
      return () => observer.disconnect();
    }

    let cleanup: (() => void) | undefined;
    void checkRoot().then((dispose) => { cleanup = dispose; });
    return () => { cancelled = true; cleanup?.(); };
  }, []);

  return null;
}
