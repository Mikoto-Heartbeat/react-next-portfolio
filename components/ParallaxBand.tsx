"use client";

import { useCallback, useRef } from "react";
import { photos, quote } from "@/data/portfolio";
import {
  clamp,
  prefersReducedMotion,
  useScrollFrame,
  type ScrollState,
} from "@/hooks/useScrollFrame";
import { ParallaxImage } from "./ParallaxImage";
import { Reveal } from "./Reveal";
import styles from "./ParallaxBand.module.css";

export function ParallaxBand() {
  const rootRef = useRef<HTMLElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);

  const update = useCallback(({ vh }: ScrollState) => {
    const root = rootRef.current;
    const ghost = ghostRef.current;
    if (!root || !ghost || prefersReducedMotion()) return;

    // 大きな輪郭文字をスクロールに合わせて横へ流す
    const rect = root.getBoundingClientRect();
    const d = clamp(
      (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2),
      -1,
      1,
    );
    ghost.style.transform = `translate3d(${-d * 320 - 120}px, 0, 0)`;
  }, []);

  useScrollFrame(update);

  return (
    <section ref={rootRef} className={styles.band}>
      <ParallaxImage
        photo={photos.globe}
        amount={16}
        extent={144}
        sizes="100vw"
        className={styles.bg}
      />
      <div ref={ghostRef} className={styles.ghost} aria-hidden="true">
        {quote.ghost}
      </div>
      <div className={`wrap ${styles.content}`}>
        <Reveal>
          <blockquote className={styles.quote}>
            {quote.lead}
            <b>{quote.strong}</b>
            <br />
            {quote.rest}
          </blockquote>
        </Reveal>
        <Reveal delay={1}>
          <cite className={styles.cite}>— {quote.cite}</cite>
        </Reveal>
      </div>
    </section>
  );
}
