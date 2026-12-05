"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type AnimationEvent,
} from "react";
import styles from "./GlitchLoader.module.css";

/** 初回訪問済みかを記録する sessionStorage のキー */
export const LOADER_STORAGE_KEY = "mn-loader-seen";

/** カウンタが 100% に達するまでの時間（ms） */
const COUNTER_MS = 2000;
/** どんな場合でもこの時刻（ページ読み込み開始からの ms）までに消す */
const HARD_LIMIT_MS = 3000;

/**
 * layout の <head> に置くインラインスクリプト。
 * HTML のパース中（初回ペイント前）に同期実行され、訪問済みなら
 * <html data-loader="off"> を付けて CSS でローダーを即非表示にする。
 */
export const loaderInlineScript = `(function(){try{if(sessionStorage.getItem(${JSON.stringify(
  LOADER_STORAGE_KEY,
)}))document.documentElement.setAttribute("data-loader","off")}catch(e){}})()`;

function readSeen(): boolean {
  try {
    return sessionStorage.getItem(LOADER_STORAGE_KEY) !== null;
  } catch {
    // sessionStorage が使えない環境では毎回表示する（3s で必ず消える）
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(LOADER_STORAGE_KEY, "1");
  } catch {
    // 書き込めなくても演出の終了には影響させない
  }
}

// sessionStorage は同一タブ内で外部から変化しないので購読は不要
const noopSubscribe = () => () => {};

export function GlitchLoader() {
  // SSR とハイドレーション時は「未訪問」として描画し、直後にクライアント値へ切り替える。
  // 訪問済みの場合でも、その間は <head> のスクリプトと CSS で非表示になっている。
  const seen = useSyncExternalStore(noopSubscribe, readSeen, () => false);
  const [done, setDone] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  const finish = useCallback(() => {
    markSeen();
    setDone(true);
  }, []);

  const active = !seen && !done;

  useEffect(() => {
    if (!active) return;

    // 3s の強制終了（ページ読み込み開始からの経過時間で計る）
    const timer = window.setTimeout(
      finish,
      Math.max(0, HARD_LIMIT_MS - performance.now()),
    );

    // 0% から 100% へのカウンタ。毎フレーム再レンダーしないよう DOM を直接書き換える。
    // CSS アニメーションは初回ペイントから始まるので、時間軸もページ読み込み開始に揃える。
    let raf = 0;
    const tick = () => {
      const progress = Math.min(1, performance.now() / COUNTER_MS);
      if (counterRef.current) {
        counterRef.current.textContent = String(Math.round(progress * 100));
      }
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [active, finish]);

  if (!active) return null;

  // ルート要素自身の退場アニメーションが終わったら演出完了
  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) finish();
  };

  return (
    <div
      className={styles.loader}
      aria-hidden="true"
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={styles.stage}>
        <p className={styles.title}>
          <span className={styles.base}>MIKOTO NAKAMURA</span>
          <span className={`${styles.slice} ${styles.sliceA}`}>
            MIKOTO NAKAMURA
          </span>
          <span className={`${styles.slice} ${styles.sliceB}`}>
            MIKOTO NAKAMURA
          </span>
        </p>
        <p className={styles.counter}>
          <span ref={counterRef}>0</span>
          <span className={styles.percent}>%</span>
        </p>
      </div>
    </div>
  );
}
