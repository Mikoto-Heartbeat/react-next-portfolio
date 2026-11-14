import Link from "next/link";
import { Container } from "@/components/Container";
import { FeaturedWorks } from "@/components/FeaturedWorks";
import { HeroMedia } from "@/components/HeroMedia";
import { PostCard } from "@/components/PostCard";
import { profile } from "@/data/profile";
import { getPosts } from "@/lib/posts";
import { getHeroMedia } from "@/lib/site-settings";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export default async function HomePage() {
  const [familyName, givenName] = profile.subname.split(" ");
  const [works, posts, heroMedia] = await Promise.all([
    getWorks(),
    getPosts(),
    getHeroMedia(),
  ]);

  return (
    <>
      <section className={styles.hero} id="home" aria-labelledby="home-title">
        <HeroMedia media={heroMedia} />
        <Container className={styles.heroContent}>
          <p className={styles.heroEyebrow}>IT STUDENT / PORTFOLIO</p>
          <h1 id="home-title" aria-label={`${profile.subname} portfolio`}>
            <span>{familyName}</span>
            <span>{givenName}</span>
            <em>Portfolio</em>
          </h1>
          <p className={styles.heroEnglish}>{profile.name}</p>
          <div className={styles.heroBottom}>
            <div className={styles.heroStatement}>
              <div className={styles.slideCount}>
                <span>{profile.role}</span><i /><span>{profile.location}</span>
              </div>
              <p>{profile.introduction}</p>
            </div>
            <Link className={styles.exploreLink} href="/works">
              <span>作品を見る</span>
              <span className={styles.circleArrow} aria-hidden="true">→</span>
            </Link>
          </div>
        </Container>
        <a className={styles.scrollCue} href="#about">
          <span className={styles.scrollLine} aria-hidden="true" />
          <span>SCROLL</span>
        </a>
      </section>

      <section className={styles.statementSection} id="about">
        <Container>
          <p className={styles.sectionEyebrow}>PROFILE</p>
          <div className={styles.statementGrid}>
            <h2>学習内容と、<br /><em>これまでの経験。</em></h2>
            <div className={styles.statementBody}>
              <p className={styles.statementName}>{profile.name} <span>— {profile.subname}</span></p>
              <p className={styles.statementRole}>{profile.role}</p>
              <p className={styles.statementCopy}>{profile.introduction}</p>
              <ul className={styles.skillList} aria-label="学習中の技術">
                {profile.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
              <Link className={styles.textLink} href="/profile">
                プロフィールを見る <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <FeaturedWorks works={works} />

      <section className={styles.journalSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>JOURNAL</p>
              <h2>学習と制作の記録</h2>
            </div>
            <Link className={styles.textLink} href="/blog">
              すべての記事 <span aria-hidden="true">↗</span>
            </Link>
          </header>
          <div className={styles.postGrid}>
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.id} post={post} headingLevel="h3" />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.contactSection} id="contact">
        <Container className={styles.contactInner}>
          <p className={styles.sectionEyebrow}>GITHUB</p>
          <h2>制作物と、<br /><em>学習の記録。</em></h2>
          <p>GitHubに、制作したWebサイトと学習記録をまとめています。</p>
          <a href={profile.links[0].href} target="_blank" rel="noreferrer">
            GitHubでつながる <span aria-hidden="true">↗</span>
          </a>
        </Container>
      </section>
    </>
  );
}
