import TransitionLink from "@/components/transition/TransitionLink";
import { ArrowUpRight } from "lucide-react";
import { About } from "@/components/About";
import { ExpandSection } from "@/components/ExpandSection";
import { Hero } from "@/components/Hero";
import { ParallaxBand } from "@/components/ParallaxBand";
import { Reveal } from "@/components/Reveal";
import { navItems } from "@/data/portfolio";
import styles from "./page.module.css";

// Home 以外の各ページへの導線（TransitionLink でモザイク遷移を挟む）
const pageLinks = navItems.filter((item) => item.href !== "/");

// 各ページの日本語の補足（導線の一覧にだけ表示する）
const pageNotes: Record<string, string> = {
  "/traits": "人柄と、それを裏づける経験",
  "/works": "企業プロジェクトと自作アプリ",
  "/skills": "使える技術と学んでいること",
  "/activities": "学校行事や課外での活動",
  "/contact": "お問い合わせ・各種リンク",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExpandSection />
      <About />
      <ParallaxBand />
      <section className={styles.explore} aria-labelledby="explore-title">
        <div className="wrap">
          <Reveal>
            <div className="eyebrow">Explore</div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="title" id="explore-title">
              もっと、
              <br />
              知ってもらうために。
            </h2>
          </Reveal>
          <ul className={styles.list}>
            {pageLinks.map((item, i) => (
              <li key={item.href}>
                <Reveal delay={i < 3 ? ((i + 1) as 1 | 2 | 3) : 3}>
                  <TransitionLink href={item.href} className={styles.link}>
                    <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.label}>{item.label}</span>
                    <span className={styles.note}>{pageNotes[item.href]}</span>
                    <span className={styles.arrow} aria-hidden>
                      <ArrowUpRight size={20} strokeWidth={1.8} />
                    </span>
                  </TransitionLink>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
