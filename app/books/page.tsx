import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import styles from "./books.module.css";

export const metadata: Metadata = {
  title: "小説を読む",
  description: "時々命音が書いた短編小説を読むページです。",
};

const stories = [
  { id: "section1", number: "01", title: "広い空", type: "掌編小説" },
  { id: "section2", number: "02", title: "バス停前のかぐや姫", type: "短編小説" },
  { id: "section3", number: "03", title: "最後のチェリー", type: "掌編小説" },
  { id: "section4", number: "04", title: "雨宿りの場所はどこにもない", type: "短編小説" },
];

export default function BooksPage() {
  return (
    <div className={styles.page} id="top">
      <header className={styles.hero}>
        <Container>
          <p className={styles.eyebrow}>Reading Novel Section</p>
          <h1>物語を読む。</h1>
          <p>物語の中に流れる時間を、ゆっくりお楽しみください。</p>
        </Container>
      </header>

      <main>
        <nav className={styles.index} aria-label="作品一覧">
          <Container>
            <header className={styles.indexHeading}>
              <p className={styles.eyebrow}>Select a story</p>
              <h2>読みたい物語から</h2>
            </header>
            <div className={styles.indexGrid}>
              {stories.map((story) => (
                <a href={`#${story.id}`} className={styles.indexCard} key={story.id}>
                  <span>{story.number}</span>
                  <strong>{story.title}</strong>
                  <small>{story.type}</small>
                  <b aria-hidden="true">↓</b>
                </a>
              ))}
            </div>
          </Container>
        </nav>

        {stories.map((story) => (
          <section className={styles.story} id={story.id} key={story.id}>
            <Container className={styles.storyInner}>
              <header>
                <p className={styles.eyebrow}>SHORT STORY {story.number}</p>
                <h2>{story.title}</h2>
              </header>
              {story.id === "section1" ? (
                <div className={styles.novelBody}>
                  <p>広い空は真っ青な私のキャンバス。なんだって描ける。私は空を仰ぎ続ける。</p>
                  <p>マーカーのキャップを外して、赤を滑らせた。絵を描いていると、邪魔が入ったりする。せっかくいい感じだったのに。飛行機はキャンバスの真ん中あたりを通過して、一本の線はスーッと繋がった。</p>
                  <p>私の芸術品には目立ちたがり屋な奴らがやってくる。群れでみせる鳥たちの大コーラス。鳥たちの群れがキャンバスからはみ出して溢れている。</p>
                  <p>隙間から覗く空の色は黄金色に移ろい、次第に深く沈んでいく。私の絵も空の色と一緒に沈んでいく。</p>
                  <p>彼女が私を屋上にある物置に押し込んで、マーカーと一緒に段ボールにしまった。窓から見える広い空だけが私と外をつなげる。</p>
                  <p>私はこうやって空を見上げて、空想することしかできない。彼女が子供だった時みたいに。彼女は成長して変わっていく。私は変われないまま。</p>
                  <p>明日も私は、広くて狭い空を見上げるのだろう。</p>
                  <p className={styles.end}>了</p>
                </div>
              ) : (
                <div className={styles.novelBody}>
                  <p>物語本文は現在、表示用のサンプル本文に置き換えています。</p>
                  <p>作品の本文、画像、公開設定はCMSや作品データへ移すことができます。</p>
                </div>
              )}
              <Link className={styles.back} href="#top">作品一覧へ戻る ↑</Link>
            </Container>
          </section>
        ))}
      </main>
    </div>
  );
}
