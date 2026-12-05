"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { X } from "lucide-react";
import { traitNameById, type Project } from "@/data/portfolio";
import { FutureSelf } from "@/components/lab/FutureSelf";
import TransitionLink from "@/components/transition/TransitionLink";
import styles from "./CaseStudyPanel.module.css";

type CaseStudyPanelProps = {
  project: Project | null;
  /** 開いたカードの位置。FLIP の起点になる */
  originRect: DOMRect | null;
  onClose(): void;
};

/** フォーカス可能な要素のセレクタ（Tab の循環に使う） */
const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** originRect から、最終配置（panel の現在の矩形）までの差分を transform で表す */
function flipFrom(origin: DOMRect, panel: HTMLElement) {
  const rect = panel.getBoundingClientRect();
  return {
    x: origin.left - rect.left,
    y: origin.top - rect.top,
    scaleX: origin.width / rect.width,
    scaleY: origin.height / rect.height,
  };
}

export function CaseStudyPanel({ project, originRect, onClose }: CaseStudyPanelProps) {
  if (!project) return null;
  // 作品ごとに作り直し、開閉の状態を持ち越さない
  return (
    <Panel key={project.id} project={project} originRect={originRect} onClose={onClose} />
  );
}

function Panel({
  project,
  originRect,
  onClose,
}: {
  project: Project;
  originRect: DOMRect | null;
  onClose(): void;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);
  const pathname = usePathname();
  const [openedAt] = useState(pathname);

  // 開く：全画面の最終配置で描画してから、カードの位置から FLIP で広げる
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !content || !backdrop) return;

    // body のスクロールを止める（閉じたら元に戻す）
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => closeRef.current?.focus({ preventScroll: true }),
    });
    if (prefersReduced() || !originRect) {
      // reduced-motion 時は FLIP せず、フェードのみ
      tl.fromTo([backdrop, panel], { opacity: 0 }, { opacity: 1, duration: 0.25 });
    } else {
      tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
        .fromTo(
          panel,
          { ...flipFrom(originRect, panel), transformOrigin: "0 0" },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.5, ease: "power3.inOut" },
          0,
        )
        // 伸縮中は中身が歪むので、広がり終わってから見せる
        .fromTo(content, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.4);
    }

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow;
    };
  }, [originRect]);

  // 閉じる：開いたときの逆再生でカードの位置へ戻してから onClose
  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const panel = panelRef.current;
    const content = contentRef.current;
    const backdrop = backdropRef.current;
    if (!panel || !content || !backdrop) {
      onClose();
      return;
    }
    const tl = gsap.timeline({ onComplete: onClose });
    if (prefersReduced() || !originRect) {
      tl.to([backdrop, panel], { opacity: 0, duration: 0.2 });
    } else {
      tl.to(content, { opacity: 0, duration: 0.15 })
        .to(panel, {
          ...flipFrom(originRect, panel),
          transformOrigin: "0 0",
          duration: 0.45,
          ease: "power3.inOut",
        })
        .to(backdrop, { opacity: 0, duration: 0.3 }, "<0.15");
    }
  }, [onClose, originRect]);

  // ページを移ったら、アニメーションを待たずに即閉じる（ロックも解除される）
  useEffect(() => {
    if (pathname !== openedAt) onClose();
  }, [pathname, openedAt, onClose]);

  // Esc で閉じる／Tab をパネル内で循環させる
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        requestClose();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panel.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [requestClose]);

  return createPortal(
    <div className={styles.root}>
      {/* 背景クリックで閉じる */}
      <div ref={backdropRef} className={styles.backdrop} onClick={requestClose} />
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          onClick={requestClose}
          aria-label="ケーススタディを閉じる"
        >
          <X size={22} aria-hidden="true" />
        </button>

        <div ref={contentRef} className={styles.content}>
          <div className={styles.photo}>
            <Image
              src={project.photo.src}
              alt={project.photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1100px"
              className={styles.photoImg}
            />
          </div>

          <div className={styles.body}>
            <div className={styles.num}>{project.num} / Case study</div>
            <h2 id={titleId} className={styles.title}>
              {project.title}
            </h2>
            <div className={styles.jp}>{project.jp}</div>

            <dl className={styles.story}>
              <div>
                <dt>課題</dt>
                <dd>{project.caseStudy.challenge}</dd>
              </div>
              <div>
                <dt>工夫</dt>
                <dd>{project.caseStudy.approach}</dd>
              </div>
              <div>
                <dt>結果</dt>
                <dd>{project.caseStudy.result}</dd>
              </div>
            </dl>

            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className={styles.traits}>
              <span className={styles.traitsLabel}>この作品が裏付ける特性</span>
              <div className={styles.traitLinks}>
                {project.traits.map((id) => (
                  <TransitionLink key={id} href="/traits">
                    # {traitNameById[id]}
                  </TransitionLink>
                ))}
              </div>
            </div>

            {project.demo === "future-self" && (
              <div className={styles.demo}>
                <FutureSelf />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
