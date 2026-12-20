import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "CybaKong",
    short_name: "CybaKong",
    description:
      "Practical cybersecurity learning, realistic simulations and guided challenges.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#071426",
    theme_color: "#0B1F3A",
    icons: [
      {
        src: "/cybakong-icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
