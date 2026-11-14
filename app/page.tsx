import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HeroMedia } from "@/components/HeroMedia";
import { profile } from "@/data/profile";
import { formatDate } from "@/lib/format-date";
import { getPosts } from "@/lib/posts";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export default async function HomePage() {
  const works = (await getWorks()).slice(0, 2);
  const posts = (await getPosts()).slice(0, 3);
  const featuredWork = works[0];
  const otherWorks = works.slice(1);

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <HeroMedia media={profile.heroMedia} />
        <div className={styles.heroShade} aria-hidden="true" />
        <Container className={styles.heroContent}>
          <p className={styles.heroEyebrow}>
            PORTFOLIO <span /> {profile.subname}
          </p>
          <h1 id="home-title">
            Web制作を、
            <br />
            設計から公開まで。
          </h1>
          <p className={styles.heroDescription}>{profile.role}</p>
          <Link className={styles.heroLink} href="/works">
            制作したものを見る <span aria-hidden="true">↓</span>
          </Link>
          <p className={styles.heroFootnote}>
            KYOTO, JAPAN <span /> WEB / APPLICATION
          </p>
        </Container>
        <p className={styles.scrollLabel} aria-hidden="true">
          SCROLL TO EXPLORE
        </p>
      </section>

      <section className={styles.aboutSection} aria-labelledby="about-title">
        <Container className={styles.aboutLayout}>
          <div className={styles.sectionLabel}>
            <p>01 / ABOUT</p>
            <h2 id="about-title">プロフィール</h2>
          </div>
          <div className={styles.aboutCopy}>
            <p className={styles.aboutLead}>{profile.introduction}</p>
            <p className={styles.aboutDetail}>
              Webサイトやアプリの制作を通して、企画から実装、公開までを学んでいます。
              制作の過程で考えたことや、試したことも記録しています。
            </p>
            <Link className={styles.textLink} href="/profile">
              詳しいプロフィール <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Container>
      </section>

      <section className={styles.worksSection} aria-labelledby="works-title">
        <Container>
          <header className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>
              <p>02 / SELECTED WORKS</p>
              <h2 id="works-title">制作したもの</h2>
            </div>
            <Link className={styles.textLink} href="/works">
              すべての作品 <span aria-hidden="true">↗</span>
            </Link>
          </header>
          {featuredWork ? (
            <article className={styles.featuredWork}>
              <Link className={styles.workVisual} href={`/works/${featuredWork.slug}`}>
                {featuredWork.thumbnail ? (
                  <Image
                    className={styles.workImage}
                    src={featuredWork.thumbnail.url}
                    alt={`${featuredWork.title}のサムネイル`}
                    width={featuredWork.thumbnail.width}
                    height={featuredWork.thumbnail.height}
                    sizes="(max-width: 48rem) 100vw, 58vw"
                  />
                ) : (
                  <span className={styles.workPlaceholder} aria-hidden="true" />
                )}
              </Link>
              <div className={styles.workDetails}>
                <p className={styles.workMeta}>
                  <span>WORK 01</span>
                  {featuredWork.category ? <span>{featuredWork.category}</span> : null}
                  {featuredWork.year ? <span>{featuredWork.year}</span> : null}
                </p>
                <h3>{featuredWork.title}</h3>
                <p className={styles.workDescription}>{featuredWork.description}</p>
                <Link className={styles.textLink} href={`/works/${featuredWork.slug}`}>
                  制作内容を読む <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ) : (
            <p className={styles.emptyMessage}>作品を準備しています。</p>
          )}
          {otherWorks.length > 0 ? (
            <ul className={styles.otherWorks}>
              {otherWorks.map((work, index) => (
                <li key={work.id}>
                  <span className={styles.otherWorkIndex}>
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <Link href={`/works/${work.slug}`}>{work.title}</Link>
                  <span className={styles.otherWorkDescription}>{work.description}</span>
                  <span className={styles.otherWorkArrow} aria-hidden="true">
                    ↗
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </section>

      <section className={styles.postsSection} aria-labelledby="journal-title">
        <Container className={styles.postsLayout}>
          <header className={styles.sectionHeader}>
            <div className={styles.sectionLabel}>
              <p>03 / JOURNAL</p>
              <h2 id="journal-title">制作の記録</h2>
            </div>
            <Link className={styles.textLink} href="/blog">
              すべての記事 <span aria-hidden="true">↗</span>
            </Link>
          </header>
          {posts.length > 0 ? (
            <ol className={styles.postList}>
              {posts.map((post) => (
                <li key={post.id}>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <div>
                    <h3>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p>{post.description}</p>
                  </div>
                  <Link
                    className={styles.postArrow}
                    href={`/blog/${post.slug}`}
                    aria-label={`${post.title}を読む`}
                  >
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.emptyMessage}>記事を準備しています。</p>
          )}
        </Container>
      </section>

      <section className={styles.contactSection} aria-labelledby="contact-title">
        <Container className={styles.contactInner}>
          <p className={styles.sectionEyebrow}>BLOG / PROCESS NOTES</p>
          <h2 id="contact-title">制作過程の記録</h2>
          <p>試したことや、エラーの解決方法をブログに記録しています。</p>
          <Link className={styles.textLink} href="/blog">
            ブログを読む <span aria-hidden="true">↗</span>
          </Link>
        </Container>
      </section>
    </>
  );
}
