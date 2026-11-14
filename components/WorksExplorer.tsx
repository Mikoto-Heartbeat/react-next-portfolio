"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Work } from "@/types/work";
import { MediaImage } from "./MediaImage";
import styles from "./WorksExplorer.module.css";

type WorksExplorerProps = { works: Work[] };

function categoryOf(work: Work) {
  return work.category?.trim() || "Other";
}

export function WorksExplorer({ works }: WorksExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...new Set(works.map(categoryOf))],
    [works],
  );
  const visibleWorks = selectedCategory === "All"
    ? works
    : works.filter((work) => categoryOf(work) === selectedCategory);

  return (
    <div className={styles.explorer}>
      <div className={styles.filters} role="group" aria-label="作品カテゴリで絞り込む">
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.filter} ${selectedCategory === category ? styles.selected : ""}`}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category === "All" ? "すべて" : category}
          </button>
        ))}
      </div>
      <p className={styles.resultCount} role="status" aria-live="polite">
        {String(visibleWorks.length).padStart(2, "0")} PROJECT{visibleWorks.length === 1 ? "" : "S"}
      </p>

      {visibleWorks.length ? (
        <div className={styles.grid}>
          {visibleWorks.map((work, index) => (
            <article className={styles.card} key={work.id}>
              <Link className={styles.visual} href={`/works/${work.slug}`}>
                {work.thumbnail ? (
                  <MediaImage
                    className={styles.image}
                    fallbackClassName={styles.imageFallback}
                    src={work.thumbnail.url}
                    alt={`${work.title}のサムネイル`}
                    width={work.thumbnail.width}
                    height={work.thumbnail.height}
                    sizes="(max-width: 48rem) 100vw, (max-width: 72rem) 50vw, 40vw"
                  />
                ) : (
                  <span className={styles.placeholder} aria-label={`${work.title}のビジュアル`} />
                )}
                <span className={styles.cardIndex}>{String(index + 1).padStart(2, "0")}</span>
                {work.mediaType === "video" ? <span className={styles.videoBadge}>▶ VIDEO</span> : null}
              </Link>
              <div className={styles.meta}>
                <span>{categoryOf(work)}</span>
                {work.year ? <span>{work.year}</span> : null}
              </div>
              <h2><Link href={`/works/${work.slug}`}>{work.title}</Link></h2>
              <p className={styles.description}>{work.description}</p>
              <Link className={styles.viewLink} href={`/works/${work.slug}`}>
                VIEW PROJECT <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>このカテゴリの作品はまだありません。</p>
      )}
    </div>
  );
}
