import "./globals.css";
import { headers } from "next/headers";
import "./security-area-cards.css";
import "./admin-polish.css";
import { Header } from "@/components/ui";
import RouteAwareFooter from "@/components/RouteAwareFooter";
import { BackToTop } from "@/components/BackToTopButton";
import { Analytics } from "@vercel/analytics/next";
import SecurityHubPreferencesSync from "@/components/SecurityHubPreferencesSync";
import SecurityAuthActivityTracker from "@/components/SecurityAuthActivityTracker";
import SecurityHubProfileAvatarSync from "@/components/SecurityHubProfileAvatarSync";
import IncidentNavStyles from "@/components/IncidentNavStyles";

export async function generateMetadata() {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") ?? "").split(":")[0].toLowerCase();
  const isCyberTrustPiHost =
    hostname === "verify-before-you-trust-pi.vercel.app" ||
    hostname === "pi.verifybeforeyoutrust.com" ||
    (hostname.startsWith("verify-before-you-trust-") && hostname.endsWith("-shadrachakong-5429s-projects.vercel.app")) ||
    hostname === "verify-before-you-trust-git-93982a-shadrachakong-5429s-projects.vercel.app";

  const shared = {
    metadataBase: new URL(
      isCyberTrustPiHost
        ? "https://pi.verifybeforeyoutrust.com"
        : "https://verifybeforeyoutrust.com"
    ),
    description: isCyberTrustPiHost
      ? "Practical cybersecurity learning and digital safety with CybaKong."
      : "Cybersecurity Awareness, Guidance & Response",
  };

  if (isCyberTrustPiHost) {
    return {
      ...shared,
      title: "CybaKong | Practical Cybersecurity",
      icons: {
        icon: [
          { url: "/cybertrust-shield-v2.webp", type: "image/webp" },
        ],
        shortcut: "/cybertrust-shield-v2.webp",
        apple: "/cybertrust-shield-v2.webp",
      },
      openGraph: {
        title: "CybaKong | Practical Cybersecurity",
        description: shared.description,
        url: "https://pi.verifybeforeyoutrust.com",
        siteName: "CybaKong",
        images: [{ url: "/cybertrust-shield-v2.webp", alt: "CybaKong shield" }],
        type: "website",
      },
    };
  }

  return {
    ...shared,
    title: "Verify Before You Trust",
    openGraph: {
      title: "Verify Before You Trust",
      description: shared.description,
      url: "https://verifybeforeyoutrust.com",
      siteName: "VERIFY BEFORE YOU TRUST",
      images: [
        {
          url: "/profile-logo.png",
          alt: "VERIFY BEFORE YOU TRUST profile logo",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: "Verify Before You Trust",
      description: shared.description,
      images: ["/profile-logo.png"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon" },
        { url: "/logo-icon.png", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: "/logo-icon.png",
    },
  };
}

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") ?? "").split(":")[0].toLowerCase();
  const isCyberTrustPiHost =
    hostname === "verify-before-you-trust-pi.vercel.app" ||
    hostname === "pi.verifybeforeyoutrust.com" ||
    (hostname.startsWith("verify-before-you-trust-") && hostname.endsWith("-shadrachakong-5429s-projects.vercel.app")) ||
    hostname === "verify-before-you-trust-git-93982a-shadrachakong-5429s-projects.vercel.app";

  return (
    <html lang="en">
      <body>
        {!isCyberTrustPiHost && (
          <>
            <SecurityHubPreferencesSync />
            <SecurityAuthActivityTracker />
            <SecurityHubProfileAvatarSync />
            <Header />
            <IncidentNavStyles />
          </>
        )}
        {children}
        {!isCyberTrustPiHost && <BackToTop />}
        {!isCyberTrustPiHost && <RouteAwareFooter />}
        {!isCyberTrustPiHost && <Analytics />}
      </body>
    </html>
  );
}
