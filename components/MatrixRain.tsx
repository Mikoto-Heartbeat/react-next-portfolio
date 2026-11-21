"use client";

import { useEffect, useRef } from "react";
import styles from "./MatrixRain.module.css";

const glyphs =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const fontSize = 15;
    let columns = 0;
    let drops: number[] = [];
    let frameId = 0;
    let lastDraw = 0;

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      columns = Math.ceil(width / fontSize);
      drops = Array.from(
        { length: columns },
        (_, index) => (index % 5 === 0 ? 0 : -Math.random() * 40),
      );
    };

    const draw = (now: number) => {
      if (!reducedMotion.matches && now - lastDraw < 70) {
        frameId = window.requestAnimationFrame(draw);
        return;
      }
      lastDraw = now;

      context.fillStyle = "rgba(8, 12, 10, 0.09)";
      context.fillRect(0, 0, window.innerWidth, window.innerHeight);
      context.font = `${fontSize}px "SFMono-Regular", Consolas, monospace`;
      context.textBaseline = "top";

      for (let index = 0; index < drops.length; index += 1) {
        const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = index * fontSize;
        const y = drops[index] * fontSize;

        context.fillStyle =
          Math.random() > 0.94
            ? "rgba(188, 255, 207, 0.62)"
            : "rgba(74, 178, 112, 0.38)";
        context.fillText(glyph, x, y);

        if (y > window.innerHeight && Math.random() > 0.975) {
          drops[index] = -Math.random() * 20;
        } else {
          drops[index] += 1;
        }
      }

      if (!reducedMotion.matches) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    frameId = window.requestAnimationFrame(draw);

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.rain}
      aria-hidden="true"
    />
  );
}
