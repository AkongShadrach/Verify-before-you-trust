import "./globals.css";
import "./admin-polish.css";
import { Header, Footer } from "@/components/ui";
import { BackToTop } from "@/components/BackToTopButton";
import { Analytics } from "@vercel/analytics/next";
import SecurityHubPreferencesSync from "@/components/SecurityHubPreferencesSync";
import SecurityAuthActivityTracker from "@/components/SecurityAuthActivityTracker";
import SecurityHubProfileAvatarSync from "@/components/SecurityHubProfileAvatarSync";

export const metadata = {
  title: "Verify Before You Trust",
  description: "Cybersecurity Awareness, Guidance & Response",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "64x64" },
    ],
    shortcut: "/favicon.svg",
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
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="64x64" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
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
