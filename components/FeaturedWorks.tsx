"use client";

import Link from "next/link";
import { useState } from "react";
import type { Work } from "@/types/work";
import { MediaImage } from "./MediaImage";
import styles from "./FeaturedWorks.module.css";

type FeaturedWorksProps = {
  works: Work[];
};

export function FeaturedWorks({ works }: FeaturedWorksProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (works.length === 0) {
    return (
      <section className={styles.section} aria-labelledby="selected-works-title">
        <p className={styles.eyebrow}>SELECTED WORKS</p>
        <h2 id="selected-works-title">作品を準備しています。</h2>
      </section>
    );
  }

  const work = works[activeIndex % works.length];
  const move = (offset: number) => {
    setActiveIndex((current) => (current + offset + works.length) % works.length);
  };
  const count = (value: number) => String(value).padStart(2, "0");

  return (
    <section className={styles.section} aria-labelledby="selected-works-title">
      <div className={styles.sectionTop}>
        <div>
          <p className={styles.eyebrow}>WORKS / WEB &amp; APPLICATIONS</p>
          <h2 id="selected-works-title">制作したWebサイトとアプリ</h2>
        </div>
        <Link className={styles.allWorks} href="/works">
          すべての作品 <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className={styles.showcase} role="group" aria-roledescription="carousel" aria-label="注目の作品">
        <Link className={styles.visual} href={`/works/${work.slug}`} key={work.id}>
          {work.thumbnail ? (
            <MediaImage
              className={styles.image}
              fallbackClassName={styles.missingImage}
              src={work.thumbnail.url}
              alt={`${work.title}のメインビジュアル`}
              width={work.thumbnail.width}
              height={work.thumbnail.height}
              priority
              sizes="(max-width: 48rem) 100vw, 68vw"
            />
          ) : (
            <div className={styles.imageFallback} role="img" aria-label={`${work.title}のビジュアル`} />
          )}
          <span className={styles.visualTag}>{work.category ?? "PROJECT"}</span>
          {work.mediaType === "video" ? (
            <span className={styles.videoMark} aria-label="動画作品">▶ VIDEO</span>
          ) : null}
          <span className={styles.visualIndex}>{count(activeIndex + 1)} <i /> {count(works.length)}</span>
        </Link>

        <div className={styles.details} aria-live="polite" aria-atomic="true">
          <div className={styles.workMeta}>
            <span>{work.category ?? "Selected project"}</span>
            {work.year ? <span>{work.year}</span> : null}
          </div>
          <h3>{work.title}</h3>
          <p>{work.description}</p>
          <Link className={styles.projectLink} href={`/works/${work.slug}`}>
            VIEW PROJECT <span aria-hidden="true">↗</span>
          </Link>
          <div className={styles.controls}>
            <span className={styles.counter}>{count(activeIndex + 1)} <i /> {count(works.length)}</span>
            <button type="button" onClick={() => move(-1)} aria-label="前の作品へ">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="次の作品へ">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
