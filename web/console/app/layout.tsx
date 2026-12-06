import type { Metadata, Viewport } from "next";
import { ConsoleShell } from "../components/ConsoleShell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "S.K Console", template: "%s | S.K Console" },
  description: "S.K Clothing staff console",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ConsoleShell>{children}</ConsoleShell>
      </body>
    </html>
  );
}
