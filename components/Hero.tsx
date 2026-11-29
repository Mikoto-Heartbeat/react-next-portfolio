"use client";

import { useCallback, useEffect, useRef } from "react";
import { profile } from "@/data/portfolio";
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

  // Vanta.js の波を背景に描画（クライアントのみ・アンマウントで破棄）
  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;
    let effect: { destroy: () => void } | undefined;
    let cancelled = false;

    (async () => {
      try {
        const [THREE, { default: WAVES }] = await Promise.all([
          import("three"),
          import("vanta/dist/vanta.waves.min"),
        ]);
        if (cancelled) return;
        effect = WAVES({
          el,
          THREE,
          mouseControls: false,
          touchControls: false,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0x064a50,
          shininess: 45,
          waveHeight: 28,
          waveSpeed: prefersReducedMotion() ? 0 : 0.8,
          zoom: 0.75,
        });
      } catch {
        // 失敗時はCSSのグラデーション背景のまま
      }
    })();

    return () => {
      cancelled = true;
      effect?.destroy();
    };
  }, []);

  const update = useCallback(({ y, vh }: ScrollState) => {
    const media = mediaRef.current;
    const inner = innerRef.current;
    if (!media || !inner || prefersReducedMotion()) return;

    // 波はスクロールに合わせて大きくズームしながら下へ流れる
    const p = clamp(y / vh);
    media.style.transform = `translate3d(0, ${p * 14}vh, 0) scale(${1 + p * 0.45})`;
    inner.style.transform = `translate3d(0, ${-p * 90}px, 0)`;
    inner.style.opacity = String(1 - p * 1.5);
  }, []);

  useScrollFrame(update);

  return (
    <header className={styles.hero} id="top">
      <div ref={mediaRef} className={styles.media} aria-hidden="true" />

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
