import type { Metadata } from "next";
import type { ReactNode } from "react";
import { InitialLoadingExperience } from "@/components/InitialLoadingExperience";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import "./globals.css";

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
    "中村命音のポートフォリオ。Webサイトやアプリの制作物、学習と制作の記録を掲載しています。",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body>
        <script
          id="initial-loading-session"
          dangerouslySetInnerHTML={{
            __html: `try {
  if (window.sessionStorage.getItem("initial-loading-experience-shown") === "true") {
    document.documentElement.dataset.initialLoadingSeen = "true";
  }
} catch (error) {
  console.warn("Could not check the initial loading screen session.", error);
}`,
          }}
        />
        <InitialLoadingExperience>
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
