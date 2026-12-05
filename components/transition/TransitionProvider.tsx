"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

export type TransitionPhase = "idle" | "covering" | "revealing";

type TransitionContextValue = {
  navigate: (href: string) => void;
  phase: TransitionPhase;
  /** Mosaic が覆い終えたときに呼ぶ */
  onCovered: () => void;
  /** Mosaic が抜け終えたときに呼ぶ */
  onRevealed: () => void;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

// pathname が変わらないまま覆い続けないためのフェイルセーフ
const COVER_TIMEOUT_MS = 1500;
// 抜けアニメが何らかの理由で完了しなかった場合に idle へ戻す保険
const REVEAL_TIMEOUT_MS = 700;

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhaseState] = useState<TransitionPhase>("idle");
  // 二重 push を防ぐため、最新の phase を同期的に参照できるよう ref にも持つ
  const phaseRef = useRef<TransitionPhase>("idle");
  const pendingHrefRef = useRef<string | null>(null);
  const pushedRef = useRef(false);
  const coverTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const prevPathRef = useRef(pathname);

  const setPhase = useCallback((next: TransitionPhase) => {
    phaseRef.current = next;
    setPhaseState(next);
  }, []);

  const clearTimers = useCallback(() => {
    if (coverTimerRef.current !== null) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  const startReveal = useCallback(() => {
    if (phaseRef.current !== "covering") return;
    if (coverTimerRef.current !== null) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    setPhase("revealing");
    // 抜けが完了しなくても必ずモザイクを消す
    revealTimerRef.current = window.setTimeout(() => {
      revealTimerRef.current = null;
      pendingHrefRef.current = null;
      setPhase("idle");
    }, REVEAL_TIMEOUT_MS);
  }, [setPhase]);

  const navigate = useCallback(
    (href: string) => {
      if (phaseRef.current !== "idle") return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) {
        router.push(href);
        return;
      }
      pendingHrefRef.current = href;
      pushedRef.current = false;
      setPhase("covering");
      // 覆い開始から 1.5s 経っても pathname が変わらなければ強制的に抜けへ
      coverTimerRef.current = window.setTimeout(() => {
        coverTimerRef.current = null;
        // 覆いアニメが完了しなかった場合でも遷移自体は実行しておく
        if (!pushedRef.current) {
          pushedRef.current = true;
          router.push(href);
        }
        startReveal();
      }, COVER_TIMEOUT_MS);
    },
    [router, setPhase, startReveal],
  );

  const onCovered = useCallback(() => {
    if (phaseRef.current !== "covering" || pushedRef.current) return;
    const href = pendingHrefRef.current;
    if (!href) return;
    pushedRef.current = true;
    router.push(href);
  }, [router]);

  const onRevealed = useCallback(() => {
    if (phaseRef.current !== "revealing") return;
    clearTimers();
    pendingHrefRef.current = null;
    setPhase("idle");
  }, [clearTimers, setPhase]);

  // pathname が変わったら新ページが描画されたとみなし、抜けに移る
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;
    startReveal();
  }, [pathname, startReveal]);

  // アンマウント時にタイマーを片付ける
  useEffect(() => clearTimers, [clearTimers]);

  const value = useMemo(
    () => ({ navigate, phase, onCovered, onRevealed }),
    [navigate, phase, onCovered, onRevealed],
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
    </TransitionContext.Provider>
  );
}

function useTransitionContext(): TransitionContextValue {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error("TransitionProvider の内側で使ってください");
  }
  return ctx;
}

export function useTransitionNav(): {
  navigate: (href: string) => void;
  phase: TransitionPhase;
} {
  const { navigate, phase } = useTransitionContext();
  return { navigate, phase };
}

/** MosaicTransition 専用：アニメ完了の通知口 */
export function useTransitionInternals() {
  return useTransitionContext();
}
