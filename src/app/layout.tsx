import type { Metadata } from "next";
import { Geist, Geist_Mono, Yomogi } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const yomogi = Yomogi({
  variable: "--font-yomogi",
  weight: "400",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "ore-no-blog",
    template: "%s | ore-no-blog",
  },
  description: "俺のブログが俺によって運営されています！",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable} ${yomogi.variable}`}>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
