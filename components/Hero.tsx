"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { photos, profile } from "@/data/portfolio";
import {
  clamp,
  prefersReducedMotion,
  useScrollFrame,
  type ScrollState,
} from "@/hooks/useScrollFrame";
import styles from "./Hero.module.css";

export function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  const update = useCallback(({ y, vh }: ScrollState) => {
    const media = mediaRef.current;
    const inner = innerRef.current;
    if (!media || !inner || prefersReducedMotion()) return;

    // 写真はスクロールに合わせて大きくズームしながら下へ流れる
    const p = clamp(y / vh);
    media.style.transform = `translate3d(0, ${p * 14}vh, 0) scale(${1 + p * 0.45})`;
    inner.style.transform = `translate3d(0, ${-p * 90}px, 0)`;
    inner.style.opacity = String(1 - p * 1.5);
  }, []);

  useScrollFrame(update);

  return (
    <header className={styles.hero} id="top">
      <div ref={mediaRef} className={styles.media}>
        {failed ? null : (
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            priority
            sizes="100vw"
            className={styles.image}
            onError={() => setFailed(true)}
          />
        )}
      </div>

      <div ref={innerRef} className={`wrap ${styles.inner}`}>
        <span className={`eyebrow ${styles.eyebrow}`}>
          {profile.role} — Portfolio {profile.year}
        </span>
        <h1 className={styles.heading}>
          Crafting AI
          <br />
          that feels <em>human.</em>
        </h1>
        <p className={styles.sub}>{profile.heroLead}</p>
        <div className={styles.row}>
          <a href="#works" className={`${styles.btn} ${styles.primary}`}>
            View Works →
          </a>
          <a href="#contact" className={`${styles.btn} ${styles.ghost}`}>
            Get in touch
          </a>
        </div>
      </div>

      <div className={styles.cue}>SCROLL</div>
    </header>
  );
}
