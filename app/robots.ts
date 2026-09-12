import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/security-hub/", "/api/"],
    },
    sitemap: "https://verifybeforeyoutrust.com/sitemap.xml",
    host: "https://verifybeforeyoutrust.com",
  };
}
