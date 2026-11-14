import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdaptiveWorkVideo } from "@/components/AdaptiveWorkVideo";
import { Container } from "@/components/Container";
import { MediaImage } from "@/components/MediaImage";
import { RichTextBody } from "@/components/RichTextBody";
import { getWorkBySlug, getWorks } from "@/lib/works";
import styles from "./page.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) return { title: "作品が見つかりません" };
  return { title: work.title, description: work.description };
}

export default async function DetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [work, works] = await Promise.all([getWorkBySlug(slug), getWorks()]);
  if (!work) notFound();

  const currentIndex = works.findIndex((item) => item.slug === work.slug);
  const previous = currentIndex > 0 ? works[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 && currentIndex < works.length - 1
    ? works[currentIndex + 1]
    : undefined;
  const desktopVideoSrc = work.desktopVideo?.url;
  const hasVideo = work.mediaType === "video" && Boolean(desktopVideoSrc);

  return (
    <article className={styles.page}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <Container>
        <header className={styles.header}>
          <Link className={styles.backLink} href="/works">
            <span aria-hidden="true">←</span> 作品一覧へ戻る
          </Link>
          <p className={styles.eyebrow}>SELECTED WORK / PROJECT</p>
          <div className={styles.meta}>
            <span>{work.category ?? "Project"}</span>
            {work.year ? <span>{work.year}</span> : null}
          </div>
          <h1>{work.title}</h1>
          <p className={styles.description}>{work.description}</p>
        </header>

        {(hasVideo || work.thumbnail) ? (
          <figure className={styles.mediaFrame}>
            {hasVideo ? (
              <AdaptiveWorkVideo
                desktopSrc={desktopVideoSrc ?? ""}
                mobileSrc={work.mobileVideo?.url}
                poster={work.thumbnail?.url}
                title={`${work.title}の制作動画`}
              />
            ) : work.thumbnail ? (
              <MediaImage
                className={styles.thumbnail}
                fallbackClassName={styles.missingThumbnail}
                src={work.thumbnail.url}
                alt={`${work.title}のメインビジュアル`}
                width={work.thumbnail.width}
                height={work.thumbnail.height}
                priority
                sizes="(max-width: 48rem) calc(100vw - 2.5rem), 70rem"
              />
            ) : null}
            <figcaption>
              {hasVideo ? "PROJECT FILM" : "PROJECT IMAGE"}
              {work.year ? <span>{work.year}</span> : null}
            </figcaption>
          </figure>
        ) : null}

        <div className={styles.content}>
          <p className={styles.contentLabel}>ABOUT THIS PROJECT</p>
          <RichTextBody content={work.content} />
        </div>

        <nav className={styles.projectNavigation} aria-label="前後の作品">
          {previous ? (
            <Link className={styles.projectNavLink} href={`/works/${previous.slug}`} rel="prev">
              <span className={styles.projectNavLabel}>← PREVIOUS</span>
              <span className={styles.projectNavTitle}>{previous.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link className={`${styles.projectNavLink} ${styles.nextLink}`} href={`/works/${next.slug}`} rel="next">
              <span className={styles.projectNavLabel}>NEXT →</span>
              <span className={styles.projectNavTitle}>{next.title}</span>
            </Link>
          ) : <span />}
        </nav>
      </Container>
    </article>
  );
}
