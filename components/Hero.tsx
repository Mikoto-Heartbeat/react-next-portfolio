"use client";

import { useCallback, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import type { VantaEffect } from "vanta/dist/vanta.waves.min";
import { profile } from "@/data/portfolio";
import {
  clamp,
  prefersReducedMotion,
  useScrollFrame,
  type ScrollState,
} from "@/hooks/useScrollFrame";
import TransitionLink from "@/components/transition/TransitionLink";
import styles from "./Hero.module.css";

const WAVE_BASE_Y = -8;

/**
 * Vanta WAVES は初期状態だと、頂点ごとにほぼランダムな高さ（高周波の項を格子間隔で
 * 評価するため）＋フラットシェーディングで、三角形のカクカクした面になる。
 * 毎フレームの更新後に、位置の連続した滑らかな波へ高さを上書きし、
 * スムースシェーディングに切り替えて「波」に見せる。
 */
function smoothWaves(effect: VantaEffect, speed: number, height: number) {
  const plane = effect.plane;
  const original = effect.onUpdate?.bind(effect);
  if (!plane || !original) return;
  plane.material.flatShading = false;
  plane.material.needsUpdate = true;

  // 三角形の向き（巻き方向）がランダムなため、全て上向きにそろえる。
  // そうしないと頂点法線が打ち消し合ってスムースシェーディングが崩れる。
  const { index, attributes } = plane.geometry;
  if (index) {
    const p = attributes.position.array;
    const idx = index.array;
    for (let i = 0; i < idx.length; i += 3) {
      const a = idx[i] * 3;
      const b = idx[i + 1] * 3;
      const c = idx[i + 2] * 3;
      const upY =
        (p[b + 2] - p[a + 2]) * (p[c] - p[a]) -
        (p[b] - p[a]) * (p[c + 2] - p[a + 2]);
      if (upY < 0) {
        const tmp = idx[i + 1];
        idx[i + 1] = idx[i + 2];
        idx[i + 2] = tmp;
      }
    }
    index.needsUpdate = true;
  }

  effect.onUpdate = () => {
    original();
    const pos = plane.geometry.attributes.position;
    const arr = pos.array;
    const t = (effect.t ?? 0) * speed;
    for (let i = 0; i < arr.length; i += 3) {
      const x = arr[i];
      const z = arr[i + 2];
      // 一方向に進む平行な波（筋）に、ゆるい横うねりを重ねる
      const main = Math.sin(t * 0.03 - x * 0.07 + z * 0.012);
      const cross = Math.sin(t * 0.011 + x * 0.015 + z * 0.035);
      const swell = (Math.pow(main + 1, 2) / 4) * 0.85 + (cross + 1) * 0.08;
      arr[i + 1] = WAVE_BASE_Y + swell * height;
    }
    pos.needsUpdate = true;
    plane.geometry.computeVertexNormals();
  };
}

export function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  // Vanta.js の波を背景に描画（クライアントのみ・アンマウントで破棄）
  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;
    let effect: VantaEffect | undefined;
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
          color: 0x0a6f77,
          shininess: 80,
          waveHeight: 28,
          waveSpeed: prefersReducedMotion() ? 0 : 0.8,
          zoom: 0.55,
        });
        smoothWaves(effect, prefersReducedMotion() ? 0 : 1.4, 36);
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
          Curious enough
          <br />
          to <em>build it.</em>
        </h1>
        <p className={styles.sub}>{profile.heroLead}</p>
        <div className={styles.row}>
          <TransitionLink href="/works" className={`${styles.btn} ${styles.primary}`}>
            View Works
            <ArrowRight size={18} aria-hidden="true" />
          </TransitionLink>
          <TransitionLink href="/contact" className={`${styles.btn} ${styles.ghost}`}>
            Get in touch
          </TransitionLink>
        </div>
      </div>

      <div className={styles.cue}>SCROLL</div>
    </header>
  );
}
