"use client";

import { useCallback, useRef } from "react";
import { useScrollFrame, type ScrollState } from "@/hooks/useScrollFrame";
import styles from "./ScrollProgress.module.css";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  const update = useCallback(({ y, vh }: ScrollState) => {
    const bar = barRef.current;
    if (!bar) return;
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  }, []);

  useScrollFrame(update);

  return <div ref={barRef} className={styles.bar} aria-hidden="true" />;
}
