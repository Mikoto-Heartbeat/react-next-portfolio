import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_JP, Sora } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role} Portfolio`,
  description: `AIエンジニア ${profile.nameJa}のポートフォリオ。LLM、マルチモーダル、MLOps。`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" className={`${sora.variable} ${noto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
