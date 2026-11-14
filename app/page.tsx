import Link from "next/link";
import { Container } from "@/components/Container";
import { HeroMedia } from "@/components/HeroMedia";
import { PostCard } from "@/components/PostCard";
import { WorkCard } from "@/components/WorkCard";
import { profile } from "@/data/profile";
import { getPosts } from "@/lib/posts";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export default async function HomePage() {
  const works = (await getWorks()).slice(0, 2);
  const posts = (await getPosts()).slice(0, 3);

  return (
    <>
      <section className={styles.hero}>
        <Container>
          <div className={styles.heroTopline}>
            <p>PERSONAL PORTFOLIO <span>2026</span></p>
            <p>{profile.location} / JAPAN</p>
          </div>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.role}>{profile.role}</p>
              <h1>
                技術で、
                <br />
                <span>おもしろい</span>
                <br />
                をつくる。
              </h1>
              <p className={styles.heroEnglish}>
                Ideas become real, one experiment at a time.
              </p>
              <p className={styles.introduction}>{profile.introduction}</p>
              <nav className={styles.pageLinks} aria-label="主要ページ">
                <Link className={styles.primaryLink} href="/works">
                  制作物を見る <span aria-hidden="true">↘</span>
                </Link>
                <Link className={styles.secondaryLink} href="/profile">
                  プロフィール <span aria-hidden="true">↗</span>
                </Link>
              </nav>
            </div>
            <div className={styles.heroArtwork}>
              <HeroMedia media={profile.heroMedia} />
              <span className={styles.artworkSeal} aria-hidden="true">
                M
              </span>
            </div>
          </div>
          <div className={styles.heroBottomline}>
            <span>SCROLL TO EXPLORE</span>
            <span aria-hidden="true">↓</span>
            <span>01 — 03</span>
          </div>
        </Container>
      </section>

      <section className={styles.statementSection} id="about">
        <Container>
          <p className={styles.sectionEyebrow}>A LITTLE ABOUT ME</p>
          <div className={styles.statementGrid}>
            <h2>
              学びを、
              <br />
              <span>かたちにする。</span>
            </h2>
            <div>
              <p>
                {profile.name} — {profile.subname}
              </p>
              <p className={styles.statementCopy}>
                {profile.introduction}
                技術を学ぶだけで終わらせず、誰かに届く体験へ育てていきます。
              </p>
              <ul className={styles.skillList} aria-label="学習中の技術">
                {profile.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <Link className={styles.lightLink} href="/profile">
                もっと知る <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.worksSection} id="works">
        <Container>
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>SELECTED WORKS / 01</p>
              <h2>つくったもの</h2>
            </div>
            <Link className={styles.sectionLink} href="/works">
              すべての作品 <span aria-hidden="true">↗</span>
            </Link>
          </header>
          <div className={styles.workGrid}>
            {works.map((work) => (
              <WorkCard
                key={work.id}
                work={work}
                headingLevel="h3"
              />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.postsSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>NOTES / 02</p>
              <h2>考えたこと、記録。</h2>
            </div>
            <Link className={styles.sectionLink} href="/blog">
              すべての記事 <span aria-hidden="true">↗</span>
            </Link>
          </header>
          <div className={styles.postGrid}>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} headingLevel="h3" />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.contactSection}>
        <Container className={styles.contactInner}>
          <p className={styles.sectionEyebrow}>LET&apos;S CONNECT</p>
          <h2>
            次のアイデアを、
            <br />
            一緒に。
          </h2>
          <p>学びながらつくる過程を、これからも発信していきます。</p>
          <Link href={profile.links[0].href} target="_blank" rel="noreferrer">
            GitHubでつながる <span aria-hidden="true">↗</span>
          </Link>
        </Container>
      </section>
    </>
  );
}
