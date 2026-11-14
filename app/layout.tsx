import type { Metadata } from "next";
import type { ReactNode } from "react";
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
    `${profile.name}のポートフォリオ。学びながら制作したWeb作品と、試行錯誤の記録を掲載しています。`,
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja" data-scroll-behavior="smooth">
      <body>
        <a className="skipLink" href="#main-content">
          本文へ移動
        </a>
        <div className="siteFrame">
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
