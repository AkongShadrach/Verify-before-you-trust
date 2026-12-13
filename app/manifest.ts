import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") ?? "")
    .split(":")[0]
    .toLowerCase();

  const isPiHost =
    hostname === "verify-before-you-trust-pi.vercel.app" ||
    hostname === "pi.verifybeforeyoutrust.com";

  const configuredPublicHost = process.env.CYBAKONG_PUBLIC_HOST
    ?.trim()
    .toLowerCase();

  const vercelDeploymentHost = process.env.VERCEL_URL?.trim().toLowerCase();
  const isCybaKongHost =
    !isPiHost &&
    (hostname === "verify-before-you-trust-cybakong.vercel.app" ||
      (Boolean(configuredPublicHost) && hostname === configuredPublicHost) ||
      (Boolean(vercelDeploymentHost) && hostname === vercelDeploymentHost));

  if (isCybaKongHost || isPiHost) {
    return {
      id: "/",
      name: "CybaKong",
      short_name: "CybaKong",
      description:
        "Practical cybersecurity learning through guided lessons, realistic simulations and challenges.",
      start_url: "/",
      scope: "/",
      display: "standalone",
      orientation: "portrait-primary",
      background_color: "#071426",
      theme_color: "#071426",
      categories: ["education", "productivity"],
      icons: [
        {
          src: "/cybertrust-shield-v2.webp",
          sizes: "192x192",
          type: "image/webp",
          purpose: "any",
        },
        {
          src: "/cybakong-icon-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "any",
        },
      ],
    };
  }

  return {
    id: "/",
    name: "Verify Before You Trust",
    short_name: "VBYT",
    description: "Cybersecurity awareness, guidance and response.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#071426",
    theme_color: "#071426",
    icons: [
      {
        src: "/logo-icon.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
