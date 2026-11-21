import type { Metadata } from "next";
import type { ReactNode } from "react";
import { WDXL_Lubrifont_JP_N } from "next/font/google";
import { InitialLoadingExperience } from "@/components/InitialLoadingExperience";
import { MatrixRain } from "@/components/MatrixRain";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import "./globals.css";

const wdxlFont = WDXL_Lubrifont_JP_N({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// 標準教材は要求時に表示します。SDK内部のcatchに静的生成の制御を渡しません。
export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: profile.name,
    template: `%s | ${profile.name}`,
  },
  description:
    "AI開発を学ぶ中村命音のポートフォリオ。アプリ制作、企業プロジェクト、学びと試作の記録を掲載しています。",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja" className={wdxlFont.className}>
      <body>
        <InitialLoadingExperience>
          <MatrixRain />
          <a className="skipLink" href="#main-content">
            本文へ移動
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </InitialLoadingExperience>
      </body>
    </html>
  );
}
