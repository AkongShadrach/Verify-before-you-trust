"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/browser-client";

export default function SecurityHubProfileAvatarSync() {
  useEffect(() => {
    const supabase = createClient();
    let active = true;

    async function syncAvatar() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!active || !user) return;
      const { data: profile } = await supabase
        .from("profiles")
        .select("avatar_url")
        .eq("id", user.id)
        .maybeSingle();
      if (!active) return;

      const avatarUrl = profile?.avatar_url || null;
      const selectors = [".header-account-avatar", ".mobile-account-avatar"];
      document.querySelectorAll<HTMLElement>(selectors.join(",")).forEach((element) => {
        const existing = element.querySelector("img[data-profile-avatar]");
        if (existing) existing.remove();
        if (!avatarUrl) return;
        const image = document.createElement("img");
        image.src = avatarUrl;
        image.alt = "";
        image.dataset.profileAvatar = "true";
        image.style.width = "100%";
        image.style.height = "100%";
        image.style.display = "block";
        image.style.objectFit = "cover";
        element.textContent = "";
        element.appendChild(image);
      });
    }

    void syncAvatar();
    const handleProfileChanged = () => { void syncAvatar(); };
    window.addEventListener("vbt-profile-changed", handleProfileChanged);
    return () => {
      active = false;
      window.removeEventListener("vbt-profile-changed", handleProfileChanged);
    };
  }, []);

  return null;
}
