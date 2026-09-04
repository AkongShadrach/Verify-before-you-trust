"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

export default function SecurityHubProfileAvatarSync() {
  useEffect(() => {
    const supabase = createClient();
    let active = true;
    let avatarUrl: string | null = null;
    let syncing = false;

    function applyAvatar() {
      if (!avatarUrl) return;
      document.querySelectorAll<HTMLElement>(".header-account-avatar, .mobile-account-avatar").forEach((element) => {
        const current = element.querySelector<HTMLImageElement>("img[data-profile-avatar]");
        if (current?.src === avatarUrl) return;
        element.textContent = "";
        const image = document.createElement("img");
        image.src = avatarUrl!;
        image.alt = "";
        image.dataset.profileAvatar = "true";
        image.style.width = "100%";
        image.style.height = "100%";
        image.style.display = "block";
        image.style.objectFit = "cover";
        element.appendChild(image);
      });
    }

    async function syncAvatar() {
      if (syncing) return;
      syncing = true;
      const { data: { user } } = await supabase.auth.getUser();
      if (!active || !user) { syncing = false; return; }
      const { data: profile } = await supabase
        .from("profiles")
        .select("avatar_url")
        .eq("id", user.id)
        .maybeSingle();
      if (active) {
        avatarUrl = profile?.avatar_url || null;
        applyAvatar();
      }
      syncing = false;
    }

    void syncAvatar();
    const observer = new MutationObserver(() => applyAvatar());
    observer.observe(document.body, { childList: true, subtree: true });
    const handleProfileChanged = () => { void syncAvatar(); };
    window.addEventListener("vbt-profile-changed", handleProfileChanged);
    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener("vbt-profile-changed", handleProfileChanged);
    };
  }, []);

  return null;
}
