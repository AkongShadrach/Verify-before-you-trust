import "./globals.css";
import { Header, Footer } from "@/components/ui";
import { BackToTop } from "@/components/BackToTopButton";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "VERIFY BEFORE YOU TRUST",
  description: "Cybersecurity Awareness, Guidance & Response",
  icons: {
    icon: "/logo-icon.png",
    shortcut: "/logo-icon.png",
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
        <Header />
        {children}
        <BackToTop />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}