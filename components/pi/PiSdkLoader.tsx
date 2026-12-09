"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    __cybakongPiSdkInitialized?: boolean;
  }
}

export default function PiSdkLoader() {
  function initializePiSdk() {
    try {
      if (!window.Pi) throw new Error("Pi SDK is not available yet.");
      if (!window.__cybakongPiSdkInitialized) {
        window.Pi.init({
          version: "2.0",
          sandbox: process.env.NEXT_PUBLIC_PI_SANDBOX !== "false",
        });
        window.__cybakongPiSdkInitialized = true;
      }
      if (typeof window.Pi.createPayment !== "function") {
        throw new Error("Pi payment functions are not available.");
      }
      window.dispatchEvent(new Event("cybakong:pi-sdk-ready"));
    } catch (error) {
      console.error("[CybaKong] Pi SDK initialisation failed:", error);
    }
  }

  const isPublicHost = typeof window !== "undefined" && (() => {
    const hostname = window.location.hostname.toLowerCase();
    const configuredPublicHost = process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
    const configuredPiHost = process.env.NEXT_PUBLIC_PI_APP_HOST?.trim().toLowerCase();
    const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
      hostname === "verify-before-you-trust-pi.vercel.app" ||
      Boolean(configuredPiHost && hostname === configuredPiHost);
    return !isPiHost && (
      hostname.endsWith(".vercel.app") ||
      Boolean(configuredPublicHost && hostname === configuredPublicHost)
    );
  })();

  useEffect(() => {
    if (!isPublicHost && window.Pi) initializePiSdk();
  }, [isPublicHost]);

  if (isPublicHost) return null;

  return (
    <Script
      src="https://sdk.minepi.com/pi-sdk.js"
      strategy="afterInteractive"
      onLoad={initializePiSdk}
      onError={() => console.error("[CybaKong] Pi SDK script failed to load in the dashboard.")}
    />
  );
}
