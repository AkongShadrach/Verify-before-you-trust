"use client";

import { useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    Pi?: {
      init: (config: { version: "2.0"; sandbox?: boolean }) => void;
    };
  }
}

export default function PiSdkProvider() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  function initializePiSdk() {
    try {
      if (!window.Pi) {
        throw new Error("Pi SDK did not expose its browser interface.");
      }

      // Testnet development stays in sandbox mode unless explicitly changed
      // for a future production deployment.
      window.Pi.init({
        version: "2.0",
        sandbox: process.env.NEXT_PUBLIC_PI_SANDBOX !== "false",
      });

      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <Script
        src="https://sdk.minepi.com/pi-sdk.js"
        strategy="afterInteractive"
        onLoad={initializePiSdk}
        onError={() => setStatus("error")}
      />
      <span className="pi-sdk-status" role="status" aria-live="polite">
        {status === "ready"
          ? "Pi SDK initialized"
          : status === "error"
            ? "Pi SDK could not be initialized. Open this page in Pi Browser and try again."
            : "Loading Pi development tools…"}
      </span>
    </>
  );
}
