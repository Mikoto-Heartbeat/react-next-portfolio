"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { photos } from "@/data/portfolio";
import {
  clamp,
  easeInOutCubic,
  prefersReducedMotion,
  useScrollFrame,
  type ScrollState,
} from "@/hooks/useScrollFrame";
import styles from "./ExpandSection.module.css";

export function ExpandSection() {
  const rootRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  const update = useCallback(({ vh }: ScrollState) => {
    const root = rootRef.current;
    const media = mediaRef.current;
    const img = imgRef.current;
    const head = headRef.current;
    const copy = copyRef.current;
    if (!root || !media || !img || !head || !copy) return;

    if (prefersReducedMotion()) {
      media.style.clipPath = "inset(0)";
      copy.style.opacity = "1";
      head.style.display = "none";
      return;
    }

    // p: セクション内のスクロール進行度（0〜1）
    const rect = root.getBoundingClientRect();
    const p = clamp(-rect.top / (rect.height - vh));
    // e: 写真が広がる進行度（前半62%で広がり切る）
    const e = easeInOutCubic(clamp(p / 0.62));

    const small = window.innerWidth <= 900;
    const insetY = (small ? 30 : 26) * (1 - e);
    const insetX = (small ? 8 : 30) * (1 - e);
    media.style.clipPath = `inset(${insetY}% ${insetX}% round ${28 * (1 - e)}px)`;
    img.style.transform = `scale(${1.55 - 0.55 * e})`;

    head.style.opacity = String(1 - clamp(e * 2.2));
    head.style.transform = `translate3d(0, ${-e * 120}px, 0)`;

    const c = clamp((p - 0.58) / 0.25);
    copy.style.opacity = String(c);
    copy.style.transform = `translate3d(0, ${(1 - c) * 50}px, 0)`;
  }, []);

  useScrollFrame(update);

  return (
    <section ref={rootRef} className={styles.expand}>
      <div className={styles.sticky}>
        <div ref={headRef} className={styles.head}>
          <span className="eyebrow">Philosophy</span>
          <h2>
            小さな一歩が、
            <br />
            大きな知能になる。
          </h2>
        </div>

        <div ref={mediaRef} className={styles.media}>
          <div ref={imgRef} className={styles.img}>
            {failed ? null : (
              <Image
                src={photos.circuit.src}
                alt={photos.circuit.alt}
                fill
                sizes="100vw"
                className={styles.photo}
                onError={() => setFailed(true)}
              />
            )}
          </div>
        </div>

        <div ref={copyRef} className={`wrap ${styles.copy}`}>
          <div className={styles.big}>
            Research × Engineering
            <br />
            for real-world impact.
          </div>
          <p>
            モデルの精度だけでなく、レイテンシ、コスト、運用のしやすさまで。技術と人の間をつなぐ設計を大切にしています。
          </p>
        </div>
      </div>
    </section>
  );
}
