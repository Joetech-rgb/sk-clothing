import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { PageContainer, SiteFooter, SiteHeader } from "@sk/ui";
import { AccountLink } from "../components/AccountLink";
import { BottomTabBar } from "../components/BottomTabBar";
import { CartLink } from "../components/CartLink";
import { InstallPrompt } from "../components/InstallPrompt";
import { Logo } from "../components/Logo";
import { ServiceWorkerRegister } from "../components/ServiceWorkerRegister";
import { Splash } from "../components/Splash";
import { SPLASH_KEY } from "../lib/splash";
import "./globals.css";

// Self-hosted by Next at build time: no request to Google when a customer opens the site.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: { default: "S.K Clothing", template: "%s | S.K Clothing" },
  description: "S.K Clothing online store",
  appleWebApp: { capable: true, title: "S.K Clothing", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f1e54",
};

const NAV = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Track order", href: "/orders" },
  { label: "Investors", href: "/investors" },
] as const;

// Runs before the first paint, so a splash that already played this session never flashes again.
const SPLASH_GUARD = `try{var s=sessionStorage.getItem(${JSON.stringify(SPLASH_KEY)});var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(s||r){document.documentElement.setAttribute("data-splash","skip")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SPLASH_GUARD }} />
        <noscript>
          <style>{".splash{display:none}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col pb-16 md:pb-0">
        <Splash />
        <SiteHeader
          shopName={<Logo />}
          nav={NAV}
          linkAs={Link}
          actions={
            <>
              <AccountLink />
              <CartLink />
            </>
          }
        />
        <main id="main" className="flex-1">
          <PageContainer>{children}</PageContainer>
        </main>
        <SiteFooter>
          <p className="font-display text-lg">S.K Clothing</p>
          <p className="mt-1 text-white/80">Clothing and accessories, delivered to your door.</p>
        </SiteFooter>
        <BottomTabBar />
        <ServiceWorkerRegister />
        <InstallPrompt />
      </body>
    </html>
  );
}
