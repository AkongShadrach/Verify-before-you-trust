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
  "/business",
  "/community",
  "/consultancy",
  "/crypto",
  "/crypto/troubleshooting",
  "/assistant",
  "/learn",
  "/protect",
  "/safety",
  "/privacy",
  "/tools",
  "/forum",
  "/team",
  "/team/andrew-arikpo",
  "/team/jesse-mathias",
  "/team/rachel-akong",
  "/team/shadrach-akong",
  "/secure-accounts",
  "/incidents",
  "/incidents/submit",
  "/sponsor",
  "/knowledge/individual-security",
  "/verify/bank-transfer",
  "/verify/email",
  "/verify/investment",
  "/verify/job-offer",
  "/verify/online-seller",
  "/verify/payment",
  "/verify/social-media",
  "/verify/whatsapp",
  "/verify/crypto-recovery-phrase",
  "/verify/crypto-transaction-verification",
  "/verify/business-account-security",
  "/verify/payment-fraud",
  "/verify/incident-first-response",
  "/verify/evidence-preservation",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}