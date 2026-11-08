"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/ui";

const immersiveGameRoutes = [
  /^\/missions\/experience(?:\/|$)/,
  /^\/competition\/matches\/[^/]+(?:\/|$)/,
  /^\/competition\/communities\/intercommunity\/match\/[^/]+(?:\/|$)/,
  /^\/competition\/communities\/intercommunity\/watch\/[^/]+(?:\/|$)/,
];

export default function RouteAwareFooter() {
  const pathname = usePathname() || "/";
  const isImmersiveGame = immersiveGameRoutes.some((route) => route.test(pathname));
  const isCyberTrust = pathname === "/pi" || pathname.startsWith("/pi/");

  if (isImmersiveGame || isCyberTrust) return null;
  return <Footer />;
}
