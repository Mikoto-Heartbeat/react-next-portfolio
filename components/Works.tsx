"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, traitNameById, type Project } from "@/data/portfolio";
import TransitionLink from "./transition/TransitionLink";
import { CaseStudyPanel } from "./works/CaseStudyPanel";
import { ParallaxImage } from "./ParallaxImage";
import { Reveal } from "./Reveal";
import styles from "./Sections.module.css";

/** ハッシュで飛んできた作品を光らせる時間（ms） */
const HIGHLIGHT_MS = 1600;

export function Works() {
  const [active, setActive] = useState<{ project: Project; rect: DOMRect } | null>(
    null,
  );
  // パネルを開いたボタン。閉じたらここへフォーカスを戻す
  const openerRef = useRef<HTMLElement | null>(null);

  const open = (project: Project) => (e: MouseEvent<HTMLButtonElement>) => {
    const card = e.currentTarget.closest("article");
    if (!card) return;
    openerRef.current = e.currentTarget;
    setActive({ project, rect: card.getBoundingClientRect() });
  };

  // React Compiler が自動でメモ化するので useCallback は使わない
  const close = () => {
    setActive(null);
    openerRef.current?.focus({ preventScroll: true });
  };

  // マウント時と hashchange で、ハッシュの作品へスクロールして一瞬ハイライトする
  useEffect(() => {
    let timer: number | undefined;
    let lit: HTMLElement | null = null;

    const focusHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!projects.some((p) => p.id === id)) return;
      const el = document.getElementById(id);
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });

      // 連続で飛んできたときは前のハイライトを消してからやり直す
      window.clearTimeout(timer);
      lit?.classList.remove(styles.highlight);
      void el.offsetWidth; // アニメーションを最初から再生させる
      el.classList.add(styles.highlight);
      lit = el;
      timer = window.setTimeout(() => {
        el.classList.remove(styles.highlight);
        lit = null;
      }, HIGHLIGHT_MS);
    };

    focusHash();
    window.addEventListener("hashchange", focusHash);
    return () => {
      window.removeEventListener("hashchange", focusHash);
      window.clearTimeout(timer);
      lit?.classList.remove(styles.highlight);
    };
  }, []);

  return (
    <section className={styles.works} id="works">
      <div className="wrap">
        <div className={styles.worksHead}>
          <Reveal>
            <div className="eyebrow">Selected Works</div>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="title">Projects</h2>
          </Reveal>
        </div>

        {projects.map((project, index) => (
          <article
            key={project.id}
            id={project.id}
            className={
              index % 2 === 1 ? `${styles.work} ${styles.flip}` : styles.work
            }
          >
            <Reveal className={styles.workMedia}>
              <ParallaxImage
                photo={project.photo}
                amount={14}
                sizes="(max-width: 900px) 100vw, 700px"
                className={styles.workFrame}
              />
            </Reveal>

            <Reveal delay={1}>
              <div className={styles.num}>{project.num}</div>
              {/* この作品が裏付けている人柄の特徴（クリックで Traits ページへ） */}
              <div className={styles.traitTags}>
                {project.traits.map((id) => (
                  <TransitionLink key={id} href="/traits">
                    # {traitNameById[id]}
                  </TransitionLink>
                ))}
              </div>
              <h3 className={styles.workTitle}>{project.title}</h3>
              <div className={styles.jp}>{project.jp}</div>
              <p className={styles.workText}>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <button
                type="button"
                aria-haspopup="dialog"
                className={styles.more}
                onClick={open(project)}
              >
                Case study <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </Reveal>
          </article>
        ))}
      </div>

      <CaseStudyPanel
        project={active?.project ?? null}
        originRect={active?.rect ?? null}
        onClose={close}
      />
    </section>
  );
}
