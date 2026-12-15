"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export default function PwaServiceWorker() {
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error) => {
        console.error("CybaKong service worker registration failed:", error);
      });
    }

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) return;

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setInstallEvent(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const installCybaKong = async () => {
    if (!installEvent || installing) return;
    setInstalling(true);
    try {
      await installEvent.prompt();
      await installEvent.userChoice;
      setInstallEvent(null);
    } catch (error) {
      console.error("CybaKong installation prompt failed:", error);
    } finally {
      setInstalling(false);
    }
  };

  if (!installEvent) return null;

  return (
    <aside
      role="dialog"
      aria-label="Install CybaKong"
      style={{
        position: "fixed",
        top: "10px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 2147483000,
        width: "min(420px, calc(100vw - 24px))",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 13px",
        border: "1px solid rgba(83,198,189,.42)",
        borderRadius: "14px",
        background: "linear-gradient(135deg, #102c3b, #071a27)",
        boxShadow: "0 12px 34px rgba(0,0,0,.38)",
        color: "#edf7f8",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <img
        src="/cybakong-icon.png"
        alt=""
        width="42"
        height="42"
        style={{ flex: "0 0 42px", borderRadius: "10px", objectFit: "cover" }}
      />
      <div style={{ minWidth: 0, flex: 1 }}>
        <strong style={{ display: "block", fontSize: "14px", lineHeight: 1.3, color: "#58c8bd", fontWeight: 800 }}>
          Install CybaKong
        </strong>
        <span style={{ display: "block", marginTop: "3px", color: "#a9bdcb", fontSize: "11px", lineHeight: 1.4 }}>
          Add the app to your device for quick, easy access.
        </span>
      </div>
      <button
        type="button"
        onClick={installCybaKong}
        disabled={installing}
        style={{
          flex: "0 0 auto",
          minHeight: "38px",
          padding: "0 12px",
          border: 0,
          borderRadius: "9px",
          background: "#58c8bd",
          color: "#06212b",
          fontSize: "12px",
          fontWeight: 800,
          cursor: installing ? "wait" : "pointer",
          opacity: installing ? 0.7 : 1,
        }}
      >
        {installing ? "Opening…" : "Install"}
      </button>
      <button
        type="button"
        aria-label="Dismiss install prompt"
        onClick={() => setInstallEvent(null)}
        style={{
          alignSelf: "flex-start",
          padding: "0 2px",
          border: 0,
          background: "transparent",
          color: "#9fb3c1",
          fontSize: "19px",
          lineHeight: 1,
          cursor: "pointer",
        }}
      >
        ×
      </button>
    </aside>
  );
}
