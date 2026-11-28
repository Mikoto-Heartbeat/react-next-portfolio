import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import styles from "./migration.module.css";

const stories = [
  {
    number: "01",
    title: "広い空",
    type: "掌編小説",
    tags: ["Horror", "非日常", "800文字"],
    excerpt: "広い空は真っ青な私のキャンバス。なんだって描ける。私は空を仰ぎ続ける。",
  },
  {
    number: "02",
    title: "最後のチェリー",
    type: "掌編小説",
    tags: ["非日常", "恋愛", "フルーツシリーズ"],
    excerpt: "日が暮れる。僕は半ズボンに、クマの顔がついたスリッパを履いていた。",
  },
  {
    number: "03",
    title: "雨宿りの場所はどこにもない",
    type: "短編小説",
    tags: ["日常", "友愛", "学園生活"],
    excerpt: "光と音の中、彼女は雨宿りの場所を探していた。",
  },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <Container className={styles.heroInner}>
          <div className={styles.heroImage}>
            <Image
              src="/images/hero-landscape.jpg"
              alt="霧の中に浮かぶ山並み"
              fill
              preload
              sizes="(max-width: 48rem) 100vw, 70vw"
            />
          </div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>時々 命音 — TOKIDOKI MIKOTO</p>
            <h1 id="home-title">
              Writing Novel
              <br />
              that feels <em>human.</em>
            </h1>
            <p>
              物語を描く物語家、時々命音の展示サイト。
              小説執筆、イラスト、作曲。もう一つの感動が波紋となって伝わり、交わります。
            </p>
            <div className={styles.heroActions}>
              <Link href="/works">作品を見る</Link>
              <Link href="#contact">コンタクト</Link>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.works} aria-labelledby="works-title">
        <Container>
          <header className={styles.sectionHeading}>
            <p className={styles.eyebrow}>Selected Works</p>
            <h2 id="works-title">Novels</h2>
          </header>
          <div className={styles.storyList}>
            {stories.map((story) => (
              <article className={styles.story} key={story.number}>
                <div className={styles.storyMedia} aria-hidden="true">
                  <Image
                    src={story.number === "01" ? "/images/work-mountain.jpg" : story.number === "02" ? "/images/sample-blog-02.jpg" : "/images/work-mist.jpg"}
                    alt=""
                    fill
                    sizes="(max-width: 48rem) 100vw, 46vw"
                  />
                </div>
                <div className={styles.storyCopy}>
                  <span className={styles.storyNumber}>{story.number}</span>
                  <h3>{story.title}</h3>
                  <p className={styles.storyType}>{story.type}</p>
                  <p>{story.excerpt}</p>
                  <ul className={styles.tags}>
                    {story.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <Link className={styles.readLink} href="/books">Reading Now →</Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.quote} aria-label="作家紹介">
        <Container className={styles.quoteInner}>
          <p>
            はじめまして、時々命音です。<br />
            読み方は、<strong>TOKIDOKI MIKOTO</strong>。
          </p>
          <span>MY PEN NAME</span>
        </Container>
      </section>

      <section className={styles.profile} aria-labelledby="profile-title">
        <Container className={styles.profileGrid}>
          <div>
            <p className={styles.eyebrow}>About</p>
            <h2 id="profile-title">物語に浸ることをこよなく好む。</h2>
            <p>小説はミステリやサスペンスをよく読みます。日常の中にスパイス程度でファンタジーを入れるのが好きです。</p>
            <dl className={styles.stats}>
              <div><dt>8+</dt><dd>Years in Writing</dd></div>
              <div><dt>120+</dt><dd>Number of posts</dd></div>
              <div><dt>3</dt><dd>Creative fields</dd></div>
            </dl>
          </div>
          <div className={styles.profileMedia}>
            <Image src="/images/work-mist.jpg" alt="霧の中の風景" fill sizes="(max-width: 48rem) 100vw, 42vw" />
          </div>
        </Container>
      </section>

      <section className={styles.question} aria-labelledby="question-title">
        <Container>
          <p className={styles.eyebrow}>Question</p>
          <h2 id="question-title">よくある質問</h2>
          <div className={styles.faq}>
            <article><span>01</span><h3>小説の公募やコンテストに応募したことはありますか？</h3><p>オレンジ文庫の新人賞に応募したことがあります。</p></article>
            <article><span>02</span><h3>創作をしている友人や仲間はいますか？</h3><p>います。学校やイベントで出会った人と感想を交換しています。</p></article>
            <article><span>03</span><h3>好きな小説を３つ教えてください。</h3><p>ハヤブサ消防団、告白、地雷グリコです。</p></article>
          </div>
          <Link className={styles.readLink} href="/question">「小説を書く人に100の質問」へ →</Link>
        </Container>
      </section>

      <section className={styles.contact} id="contact" aria-labelledby="contact-title">
        <Container>
          <p className={styles.eyebrow}>Contact</p>
          <h2 id="contact-title">Let&apos;s build<br />something <em>together.</em></h2>
          <p>お仕事のご相談、小説の感想など、お気軽にご連絡ください。</p>
          <a className={styles.mail} href="mailto:mikoto4226@gmail.com">mikoto4226@gmail.com</a>
        </Container>
      </section>
    </>
  );
}
