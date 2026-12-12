import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_JP, Sora } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/Footer";
import { GlitchLoader, loaderInlineScript } from "@/components/GlitchLoader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { LiquidNav } from "@/components/nav/LiquidNav";
import MosaicTransition from "@/components/transition/MosaicTransition";
import { TransitionProvider } from "@/components/transition/TransitionProvider";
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
  // 子ページは template で「ページ名 | Mikoto Nakamura」になる
  title: {
    default: "Mikoto Nakamura — Portfolio",
    template: "%s | Mikoto Nakamura",
  },
  description: `${profile.nameJa}のポートフォリオ。企業プロジェクト・自作アプリ・学校行事を通じて、好奇心で挑戦し過集中で形にする学生エンジニア。`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // <head> のスクリプトが data-loader 属性を付けるため、html の属性差分は警告対象外にする
    <html
      lang="ja"
      className={`${sora.variable} ${noto.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* 訪問済みなら初回ペイント前にローダーを非表示にする */}
        <script dangerouslySetInnerHTML={{ __html: loaderInlineScript }} />
      </head>
      <body>
        <GlitchLoader />
        <ScrollProgress />
        {/* ページ遷移のモザイク演出。内部リンクは TransitionLink 経由でここを通る */}
        <TransitionProvider>
          <MosaicTransition />
          <LiquidNav />
          <main id="main">{children}</main>
          <Footer />
        </TransitionProvider>
        {/* Vercel Speed Insights でパフォーマンス指標を計測する */}
        <SpeedInsights />
      </body>
    </html>
  );
}
