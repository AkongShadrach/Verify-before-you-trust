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

export const metadata = {
  metadataBase: new URL("https://verifybeforeyoutrust.com"),
  title: "Verify Before You Trust",
  description: "Cybersecurity Awareness, Guidance & Response",
  openGraph: {
    title: "Verify Before You Trust",
    description: "Cybersecurity Awareness, Guidance & Response",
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
    description: "Cybersecurity Awareness, Guidance & Response",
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
