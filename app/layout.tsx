import "./globals.css";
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

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SecurityHubPreferencesSync />
        <SecurityAuthActivityTracker />
        <SecurityHubProfileAvatarSync />
        <Header />
        <IncidentNavStyles />
        {children}
        <BackToTop />
        <RouteAwareFooter />
        <Analytics />
      </body>
    </html>
  );
}
