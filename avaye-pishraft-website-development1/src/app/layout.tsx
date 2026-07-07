import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/shell";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "آوای پیشرفت | Avaye Pishraft",
    template: "%s | آوای پیشرفت",
  },
  description:
    "روایتی مستند و بصری از دستاوردهای علمی، صنعتی، فرهنگی و اجتماعی ایران — A documentary visual journey through Iran's scientific, industrial and cultural achievements.",
  keywords: ["ایران", "پیشرفت", "دستاورد", "علم", "فناوری", "Iran", "progress", "achievements"],
  authors: [{ name: "Mohammad Mahdi Rezaiean" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1512" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable} suppressHydrationWarning>
      <body className="antialiased">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
