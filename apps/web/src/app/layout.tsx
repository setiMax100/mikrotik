import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wifihave Serylogo - Platform Voucher WiFi",
  description: "Platform SaaS manajemen penjualan voucher WiFi dengan sistem referral dan offline-first",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="min-h-screen bg-surface antialiased">
        {children}
      </body>
    </html>
  );
}
