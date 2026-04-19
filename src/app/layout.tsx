import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { I18nProvider } from "@/lib/i18n/context";
import { PWARegister } from "@/components/PWARegister";
import { AppBoot } from "@/components/AppBoot";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Blue Wave Hub | Curaçao FIFA World Cup 2026",
  description:
    "The ultimate fan hub for Curaçao's historic first FIFA World Cup 2026 appearance. Live scores, squad, formations, news and more.",
  keywords: [
    "Curaçao", "World Cup 2026", "FIFA", "Group E", "Blue Wave", "football", "soccer"
  ],
  openGraph: {
    title: "Blue Wave Hub | Curaçao World Cup 2026",
    description: "The smallest nation to qualify. Follow every moment of Curaçao's historic World Cup journey.",
    type: "website",
    locale: "en_US",
    siteName: "Blue Wave Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blue Wave Hub | Curaçao World Cup 2026",
    description: "Follow Curaçao's historic World Cup 2026 journey with live scores, squad news, formations & more.",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Blue Wave Hub",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#003DA5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/stadium.png" />
      </head>
      <body>
        <div className="app-bg" />
        <I18nProvider>
          <AppBoot>
            <AppShell>
              <Navbar />
              <main className="page-wrapper">{children}</main>
              <PWARegister />
            </AppShell>
          </AppBoot>
        </I18nProvider>
      </body>
    </html>
  );
}
