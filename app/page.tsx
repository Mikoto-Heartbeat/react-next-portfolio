import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import { formatDate } from "@/lib/format-date";
import { getPosts } from "@/lib/posts";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export default async function HomePage() {
  const [works, posts] = await Promise.all([getWorks(), getPosts()]);
  const featuredWorks = works.slice(0, 2);
  const recentPosts = posts.slice(0, 3);

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <Container className={styles.heroFrame}>
          <div className={styles.heroTopline}>
            <span>MIKOTO NAKAMURA / PORTFOLIO</span>
            <span>KYOTO · JAPAN</span>
          </div>
          <div className={styles.heroMain}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>
                <span className={styles.liveDot} /> AI開発専攻 / STUDENT
              </p>
              <h1 id="home-title">
                <span>気になったら、</span>
                <span className={styles.lastLine}>試してみる。</span>
              </h1>
              <p className={styles.intro}>
                学ぶだけで終わらせたくない。
                <br />
                アプリ開発と企業プロジェクトに飛び込み、学んだことを形にします。
              </p>
              <Link className={styles.heroAction} href="#projects">
                <span>制作の現場へ</span>
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
            <aside className={styles.heroAside}>
              <Image
                className={styles.heroLogo}
                src="/images/mikoto-logo.png"
                alt="命音のポートフォリオロゴ"
                width={1536}
                height={1024}
                preload
                sizes="(max-width: 48rem) 90vw, 44vw"
              />
              <div
                className={styles.progressPanel}
                role="group"
                aria-label="クイックダイアリーの夜機能を開発中"
              >
                <div className={styles.progressTop}>
                  <span>クイックダイアリー</span>
                  <span>IN PROGRESS</span>
                </div>
                <div className={styles.pathLine} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <p className={styles.progressStatus}>夜機能</p>
                <div className={styles.progressBottom}>
                  <span>日記入力を実装中</span>
                  <span>NIGHT FEATURE</span>
                </div>
              </div>
            </aside>
          </div>
          <div className={styles.heroBottom}>
            <span>SCROLL TO FOLLOW THE WORK</span>
            <span>01 — 05</span>
          </div>
        </Container>
      </section>

      <section className={styles.statement} aria-labelledby="statement-title">
        <Container className={styles.statementGrid}>
          <p className={styles.sectionIndex}>01 / STANCE</p>
          <div>
            <h2 id="statement-title">
              学びを、<br className={styles.mobileBreak} />つくる力に変える。
            </h2>
            <p className={styles.statementText}>
              {profile.introduction}
            </p>
            <Link className={styles.inlineLink} href="/profile">
              考え方とプロフィール <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <span className={styles.stamp} aria-hidden="true">
            TRY
            <br />
            LEARN
            <br />
            MAKE
          </span>
        </Container>
      </section>

      <section
        id="projects"
        className={styles.projects}
        aria-labelledby="projects-title"
      >
        <Container>
          <header className={styles.sectionHead}>
            <p className={styles.sectionIndex}>02 / SELECTED BUILDS</p>
            <div className={styles.sectionHeadRight}>
              <h2 id="projects-title">手を動かしたもの</h2>
              <Link className={styles.inlineLink} href="/works">
                すべての制作物 <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </header>
          {featuredWorks.length ? (
            <div className={styles.projectList}>
              {featuredWorks.map((work, index) => (
                <article className={styles.project} key={work.id}>
                  <Link
                    className={styles.projectImage}
                    href={`/works/${work.slug}`}
                    aria-label={`${work.title}の詳細`}
                  >
                    {work.thumbnail ? (
                      <Image
                        src={work.thumbnail.url}
                        alt={work.thumbnailAlt ?? `${work.title}の制作イメージ`}
                        width={work.thumbnail.width}
                        height={work.thumbnail.height}
                        sizes="(max-width: 48rem) 100vw, 52vw"
                      />
                    ) : (
                      <span
                        className={styles.imageFallback}
                        aria-hidden="true"
                      />
                    )}
                    <span className={styles.imageNumber}>
                      BUILD / {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.imageArrow} aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                  <div className={styles.projectInfo}>
                    <p className={styles.projectMeta}>
                      <span>{work.category ?? "PROJECT"}</span>
                      <span>{work.year ?? "IN PROGRESS"}</span>
                    </p>
                    <h3>
                      <Link href={`/works/${work.slug}`}>{work.title}</Link>
                    </h3>
                    <p className={styles.projectDescription}>
                      {work.description}
                    </p>
                    <Link
                      className={styles.projectMore}
                      href={`/works/${work.slug}`}
                    >
                      何を考え、どうつくったか <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className={styles.empty}>次の制作を準備しています。</p>
          )}
          <div className={styles.activityLog}>
            <div className={styles.activityHeading}>
              <div>
                <p className={styles.sectionIndex}>03 / PROJECTS & INITIATIVES</p>
                <h3>企画も、機能も、自分から。</h3>
              </div>
              <p>
                アプリの外でも、企業プロジェクトやサークル制作に参加し、考えたことを形にしています。
              </p>
            </div>
            <ol className={styles.activityList}>
              {profile.learningGoals.map((activity, index) => (
                <li key={activity}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{activity}</p>
                  <span aria-hidden="true">↗</span>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className={styles.toolkit} aria-labelledby="toolkit-title">
        <Container className={styles.toolkitGrid}>
          <div>
            <p className={styles.sectionIndex}>04 / CURRENT TOOLKIT</p>
            <h2 id="toolkit-title">
              使いながら、
              <br />
              自分のものにする。
            </h2>
            <p className={styles.toolkitNote}>
              知っている技術の数より、何を形にするために使ったか。
            </p>
          </div>
          <ul className={styles.skillList}>
            {profile.skills.map((skill, index) => (
              <li key={skill}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{skill}</span>
                <span aria-hidden="true">↗</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.journal} aria-labelledby="journal-title">
        <Container>
          <header className={styles.sectionHead}>
            <p className={styles.sectionIndex}>05 / FIELD NOTES</p>
            <div className={styles.sectionHeadRight}>
              <h2 id="journal-title">途中経過も、残す。</h2>
              <Link className={styles.inlineLink} href="/blog">
                記録をすべて読む <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </header>
          {recentPosts.length ? (
            <ol className={styles.notes}>
              {recentPosts.map((post) => (
                <li key={post.id}>
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  <span aria-hidden="true">↗</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className={styles.empty}>制作の記録を準備しています。</p>
          )}
        </Container>
      </section>

      <section className={styles.next} aria-labelledby="next-title">
        <Container className={styles.nextInner}>
          <p className={styles.sectionIndex}>NEXT DESTINATION</p>
          <p className={styles.nextCaption}>
            アプリを作る。企業プロジェクトで試す。
            <br />
            その経験を積み重ねて、次へ進む。
          </p>
          <h2 id="next-title">
            Microsoft<span>へ。</span>
          </h2>
          <p className={styles.nextText}>
            目指すのはMicrosoftのエンジニア。
            <br />
            まずは目の前の課題を、動くものに変えていく。
          </p>
          <a
            className={styles.nextLink}
            href={profile.links[0]?.href ?? "#"}
            target="_blank"
            rel="noreferrer"
          >
            GitHubで制作を見る <span aria-hidden="true">↗</span>
          </a>
          <span className={styles.nextMark} aria-hidden="true">
            命音
          </span>
        </Container>
      </section>
    </>
  );
}
