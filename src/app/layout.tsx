import type { Metadata } from "next";
import "./globals.css";
import RevealOnScroll from "@/src/components/layout/RevealOnScroll";
import { siteConfig } from "@/src/config/site";
import ScrollProgress from "@/src/components/layout/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "EL Hatab | Outdoor Furniture",
    template: "%s | EL Hatab",
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full">
        <RevealOnScroll />
        {children}
        <ScrollProgress />
      </body>
    </html>
  );
}
