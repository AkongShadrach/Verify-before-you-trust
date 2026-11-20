"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    __cybakongPiSdkInitialized?: boolean;
    Pi?: {
      init: (config: { version: "2.0"; sandbox?: boolean }) => void;
      createPayment?: (...args: unknown[]) => void;
    };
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

  useEffect(() => {
    if (window.Pi) initializePiSdk();
  }, []);

  return (
    <Script
      src="https://sdk.minepi.com/pi-sdk.js"
      strategy="afterInteractive"
      onLoad={initializePiSdk}
      onError={() => console.error("[CybaKong] Pi SDK script failed to load in the dashboard.")}
    />
  );
}
