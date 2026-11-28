import { useEffect } from "react";

export type ScrollState = { y: number; vh: number };
type Listener = (state: ScrollState) => void;

// スクロール／リサイズのリスナーをアプリ全体で1つにまとめ、
// requestAnimationFrame で1フレームに1回だけ各コンポーネントへ通知します。
const listeners = new Set<Listener>();
let queued = false;

function flush() {
  queued = false;
  const state: ScrollState = { y: window.scrollY, vh: window.innerHeight };
  listeners.forEach((listener) => listener(state));
}

function queue() {
  if (queued) return;
  queued = true;
  window.requestAnimationFrame(flush);
}

/** listener は useCallback などで参照を安定させて渡してください。 */
export function useScrollFrame(listener: Listener) {
  useEffect(() => {
    if (listeners.size === 0) {
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue);
    }
    listeners.add(listener);
    queue();

    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        window.removeEventListener("scroll", queue);
        window.removeEventListener("resize", queue);
      }
    };
  }, [listener]);
}

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
