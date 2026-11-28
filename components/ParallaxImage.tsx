"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { Photo } from "@/data/portfolio";
import {
  clamp,
  prefersReducedMotion,
  useScrollFrame,
  type ScrollState,
} from "@/hooks/useScrollFrame";
import styles from "./ParallaxImage.module.css";

type ParallaxImageProps = {
  photo: Photo;
  /** 動く量（%）。大きいほど大きく動く */
  amount?: number;
  /** 枠に対する写真の高さ（%）。動かす余白になる */
  extent?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function ParallaxImage({
  photo,
  amount = 10,
  extent = 130,
  sizes,
  priority = false,
  className,
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  const update = useCallback(
    ({ vh }: ScrollState) => {
      const frame = frameRef.current;
      const inner = innerRef.current;
      if (!frame || !inner || prefersReducedMotion()) return;

      const rect = frame.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > vh + 200) return;

      // -1（画面の下）〜 0（中央）〜 1（画面の上）
      const d = clamp(
        (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2),
        -1,
        1,
      );
      const scale = 1.04 + Math.abs(d) * 0.26;
      inner.style.transform = `translate3d(0, ${-d * amount}%, 0) scale(${scale})`;
    },
    [amount],
  );

  useScrollFrame(update);

  return (
    <div
      ref={frameRef}
      className={className ? `${styles.frame} ${className}` : styles.frame}
    >
      <div
        ref={innerRef}
        className={styles.inner}
        style={{ top: `${-(extent - 100) / 2}%`, height: `${extent}%` }}
      >
        {failed ? null : (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            className={styles.image}
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
