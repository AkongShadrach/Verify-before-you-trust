import "./globals.css";
import "./admin-polish.css";
import { Header, Footer } from "@/components/ui";
import { BackToTop } from "@/components/BackToTopButton";
import { Analytics } from "@vercel/analytics/next";
import SecurityHubPreferencesSync from "@/components/SecurityHubPreferencesSync";
import SecurityAuthActivityTracker from "@/components/SecurityAuthActivityTracker";
import SecurityHubProfileAvatarSync from "@/components/SecurityHubProfileAvatarSync";

export const metadata = {
  title: "VERIFY BEFORE YOU TRUST",
  description: "Cybersecurity Awareness, Guidance & Response",
  icons: {
    // Use the real PNG logo directly. The previous SVG favicon wrapped
    // an external PNG, which can be ignored by some mobile browsers.
    icon: "/logo-icon.png?v=20260904",
    shortcut: "/logo-icon.png?v=20260904",
    apple: "/logo-icon.png?v=20260904",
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
        {children}
        <BackToTop />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
