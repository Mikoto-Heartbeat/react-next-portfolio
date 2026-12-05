import TransitionLink from "@/components/transition/TransitionLink";
import { ArrowUpRight } from "lucide-react";
import { About } from "@/components/About";
import { ExpandSection } from "@/components/ExpandSection";
import { Hero } from "@/components/Hero";
import { ParallaxBand } from "@/components/ParallaxBand";
import { navItems } from "@/data/portfolio";
import styles from "./page.module.css";

// Home 以外の各ページへの導線（TransitionLink でモザイク遷移を挟む）
const pageLinks = navItems.filter((item) => item.href !== "/");

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExpandSection />
      <About />
      <ParallaxBand />
      <section className={styles.explore} aria-labelledby="explore-title">
        <div className="wrap">
          <div className="eyebrow" id="explore-title">
            Explore
          </div>
          <ul className={styles.list}>
            {pageLinks.map((item) => (
              <li key={item.href}>
                <TransitionLink href={item.href} className={styles.link}>
                  <span>{item.label}</span>
                  <ArrowUpRight aria-hidden size={20} strokeWidth={1.6} />
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
