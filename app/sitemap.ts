import type { MetadataRoute } from "next";

const baseUrl = "https://verifybeforeyoutrust.com";

const publicRoutes = [
  "/",
  "/about",
  "/verify",
  "/analyzer",
  "/link-checker",
  "/emergency",
  "/assessment",
  "/simulations",
  "/knowledge",
  "/book",
  "/business",
  "/community",
  "/consultancy",
  "/crypto",
  "/crypto/troubleshooting",
  "/assistant",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return publicRoutes.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
