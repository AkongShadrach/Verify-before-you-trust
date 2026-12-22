import type { ReactNode } from "react";
import { headers } from "next/headers";
import CybaKongPublicSessionGate from "@/components/pi/CybaKongPublicSessionGate";

export default async function PiLayout({ children }: { children: ReactNode }) {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") || "").split(":")[0].toLowerCase();
  const configuredPublicHost = (
    process.env.CYBAKONG_PUBLIC_HOST ||
    process.env.NEXT_PUBLIC_CYBAKONG_PUBLIC_HOST ||
    ""
  ).trim().toLowerCase();
  const isPiHost = hostname === "pi.verifybeforeyoutrust.com" ||
    hostname === (process.env.PI_APP_HOST || "").trim().toLowerCase();
  const isPublicHost = !isPiHost && (
    hostname === "cybakong.verifybeforeyoutrust.com" ||
    hostname.endsWith(".vercel.app") ||
    Boolean(configuredPublicHost && hostname === configuredPublicHost)
  );

  return (
    <CybaKongPublicSessionGate enabled={isPublicHost}>
      {children}
    </CybaKongPublicSessionGate>
  );
}
