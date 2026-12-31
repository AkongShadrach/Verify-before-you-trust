import "./globals.css";
import "./cybakong-auth.css";
import "./cybakong-ai-coach.css";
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
import PwaServiceWorker from "@/components/PwaServiceWorker";

export async function generateMetadata() {
  const requestHeaders = await headers();
  const hostname = (requestHeaders.get("host") ?? "").split(":")[0].toLowerCase();
  const isCyberTrustPiHost =
    hostname === "verify-before-you-trust-pi.vercel.app" ||
    hostname === "pi.verifybeforeyoutrust.com";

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

  const configuredPublicHost = process.env.CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
  const isCybaKongPublicHost =
    !isCyberTrustPiHost &&
    (hostname === "cybakong.verifybeforeyoutrust.com" ||
      hostname.endsWith(".vercel.app") ||
      (Boolean(configuredPublicHost) && hostname === configuredPublicHost));

  if (isCybaKongPublicHost) {
    return {
      metadataBase: new URL(`https://${hostname}`),
      title: "CybaKong | Practical Cybersecurity Learning",
      description: "Learn cybersecurity through practical lessons, realistic simulations and guided challenges.",
      icons: {
        icon: [{ url: "/cybakong-icon.png", type: "image/png" }],
        apple: [{ url: "/cybakong-icon.png", type: "image/png" }],
      },
      appleWebApp: {
        capable: true,
        statusBarStyle: "black-translucent",
        title: "CybaKong",
      },
      openGraph: {
        title: "CybaKong | Practical Cybersecurity Learning",
        description: "Learn cybersecurity through practical lessons, realistic simulations and guided challenges.",
        siteName: "CybaKong",
        type: "website",
      },
    };
  }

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
    hostname === "pi.verifybeforeyoutrust.com";
  const configuredPublicHost = process.env.CYBAKONG_PUBLIC_HOST?.trim().toLowerCase();
  const isCybaKongPublicHost =
    !isCyberTrustPiHost &&
    (hostname === "cybakong.verifybeforeyoutrust.com" ||
      hostname.endsWith(".vercel.app") ||
      (Boolean(configuredPublicHost) && hostname === configuredPublicHost));

  return (
    <html lang="en">
      <body className={isCybaKongPublicHost ? "cybakong-public-host" : undefined}>
        {isCybaKongPublicHost && <PwaServiceWorker />}
        {!isCyberTrustPiHost && !isCybaKongPublicHost && (
          <>
            <SecurityHubPreferencesSync />
            <SecurityAuthActivityTracker />
            <SecurityHubProfileAvatarSync />
            <Header />
            <IncidentNavStyles />
          </>
        )}
        {children}
        {!isCyberTrustPiHost && !isCybaKongPublicHost && <BackToTop />}
        {!isCyberTrustPiHost && !isCybaKongPublicHost && <RouteAwareFooter />}
        {!isCyberTrustPiHost && !isCybaKongPublicHost && <Analytics />}
      </body>
    </html>
  );
}
