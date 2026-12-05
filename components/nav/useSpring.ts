"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";

type SpringOptions = {
  /** ばね定数（60fps の1フレームあたり）。大きいほど速く目標へ向かう */
  stiffness: number;
  /** 1フレームあたりの速度残存率（0〜1）。小さいほど早く止まる */
  damping: number;
  /** prefers-reduced-motion のとき true。set で即座に目標へ移動する */
  reduced: boolean;
};

type SpringListener = (pos: number, vel: number) => void;

type SetOptions = {
  /** true なら補間せず即座に目標へ移動する（初期配置やレイアウト切替用） */
  immediate?: boolean;
};

// 停止判定の閾値（px と px/フレーム）
const REST_DELTA = 0.05;
const REST_VELOCITY = 0.05;
// タブ復帰時などの大きな dt で発散しないよう上限を設ける（フレーム数）
const MAX_DT = 4;
const FRAME_MS = 1000 / 60;

/**
 * rAF で動くスプリング。値は React の state を経由せず subscribe で通知するので、
 * 移動中に再レンダーは発生しない。
 * 半陰的オイラー法: vel += (target - pos) * k * dt; vel *= damping^dt; pos += vel * dt
 * dt は 60fps の1フレームを 1 とした単位。
 */
export function useSpring({ stiffness, damping, reduced }: SpringOptions) {
  const state = useRef({
    pos: 0,
    vel: 0,
    target: 0,
    initialized: false,
    raf: 0,
    last: 0,
  });
  const listeners = useRef(new Set<SpringListener>());
  const params = useRef({ stiffness, damping, reduced });

  useEffect(() => {
    params.current = { stiffness, damping, reduced };
  }, [stiffness, damping, reduced]);

  const emit = useCallback(() => {
    const { pos, vel } = state.current;
    listeners.current.forEach((cb) => cb(pos, vel));
  }, []);

  // rAF コールバックは自分自身を再登録するので、ref に入れて参照する
  const tickRef = useRef<(now: number) => void>(() => {});

  useEffect(() => {
    tickRef.current = (now: number) => {
      const s = state.current;
      const { stiffness: k, damping: d } = params.current;
      const dt = Math.min((now - s.last) / FRAME_MS, MAX_DT);
      s.last = now;

      s.vel += (s.target - s.pos) * k * dt;
      s.vel *= Math.pow(d, dt);
      s.pos += s.vel * dt;

      if (Math.abs(s.vel) < REST_VELOCITY && Math.abs(s.target - s.pos) < REST_DELTA) {
        // 十分近づいたら目標へ吸着して rAF を止める
        s.pos = s.target;
        s.vel = 0;
        s.raf = 0;
        emit();
        return;
      }

      emit();
      s.raf = requestAnimationFrame((t) => tickRef.current(t));
    };
  }, [emit]);

  const set = useCallback(
    (target: number, opts?: SetOptions) => {
      const s = state.current;
      s.target = target;

      if (opts?.immediate || params.current.reduced || !s.initialized) {
        // 初回・reduced-motion・明示指定のときは瞬間移動
        s.initialized = true;
        if (s.raf) cancelAnimationFrame(s.raf);
        s.raf = 0;
        s.pos = target;
        s.vel = 0;
        emit();
        return;
      }

      if (!s.raf) {
        s.last = performance.now();
        s.raf = requestAnimationFrame((t) => tickRef.current(t));
      }
    },
    [emit],
  );

  const subscribe = useCallback((cb: SpringListener) => {
    listeners.current.add(cb);
    // 登録直後に現在値を渡して表示を同期する
    cb(state.current.pos, state.current.vel);
    return () => {
      listeners.current.delete(cb);
    };
  }, []);

  // アンマウント時に rAF を止める
  useEffect(() => {
    const s = state.current;
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, []);

  return useMemo(() => ({ set, subscribe }), [set, subscribe]);
}
