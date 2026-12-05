"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useTransitionInternals } from "./TransitionProvider";
import styles from "./MosaicTransition.module.css";

// マスの分割数（PC は 12×8、≤768px は 6×10）
const GRID_PC = { cols: 12, rows: 8 };
const GRID_SP = { cols: 6, rows: 10 };

// 覆い・抜けそれぞれ約0.45s（1マスの尺 + stagger の総量）
const CELL_DURATION = 0.2;
const STAGGER_AMOUNT = 0.25;

function getGrid() {
  return window.matchMedia("(max-width: 768px)").matches ? GRID_SP : GRID_PC;
}

// 約1/6 のマスに 16 進文字列を出す（位置がまばらに見えるよう素数で散らす）
function hasHex(index: number) {
  return (index * 7 + 3) % 6 === 0;
}

function randomHex() {
  return `0x${Math.floor(Math.random() * 0x10000)
    .toString(16)
    .padStart(4, "0")}`;
}

export default function MosaicTransition() {
  const { phase, onCovered, onRevealed } = useTransitionInternals();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay || phase === "idle") return;

    const { cols, rows } = getGrid();
    const cells = overlay.querySelectorAll<HTMLElement>("[data-cell]");
    const hexes = overlay.querySelectorAll<HTMLElement>("[data-hex]");
    const stagger = {
      grid: [rows, cols] as [number, number],
      from: "center" as const,
      amount: STAGGER_AMOUNT,
    };

    const ctx = gsap.context(() => {
      if (phase === "covering") {
        // 覆うたびに文字列を差し替える
        hexes.forEach((el) => {
          el.textContent = randomHex();
        });
        gsap.to(cells, {
          scale: 1,
          duration: CELL_DURATION,
          ease: "power2.out",
          stagger,
          onComplete: onCovered,
        });
        // 16 進文字列は一瞬だけ点灯させる
        gsap.fromTo(
          hexes,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.08,
            yoyo: true,
            repeat: 1,
            delay: 0.12,
            stagger: { each: 0.025, from: "random" },
          },
        );
      } else {
        gsap.set(hexes, { opacity: 0 });
        gsap.to(cells, {
          scale: 0,
          duration: CELL_DURATION,
          ease: "power2.in",
          stagger,
          onComplete: onRevealed,
        });
      }
    }, overlay);

    return () => ctx.kill();
  }, [phase, onCovered, onRevealed]);

  if (phase === "idle") return null;

  // phase が idle 以外になるのはクライアントでのクリック後だけなので window を参照してよい
  const { cols, rows } = getGrid();
  const count = cols * rows;

  return (
    <div
      ref={overlayRef}
      className={styles.overlay}
      style={{ "--cols": cols, "--rows": rows } as React.CSSProperties}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={styles.cell} data-cell="">
          {hasHex(i) && <span className={styles.hex} data-hex="" />}
        </div>
      ))}
    </div>
  );
}
