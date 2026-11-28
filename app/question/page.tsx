import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { questionChapters } from "@/data/questions";
import styles from "./question.module.css";

export const metadata: Metadata = {
  title: "小説を書く人に100の質問",
  description: "時々命音の創作と日常を100の質問で紹介します。",
};

export default function QuestionPage() {
  return (
    <div className={styles.page} id="top">
      <header className={styles.hero}>
        <Container>
          <p className={styles.eyebrow}>A writer&apos;s 100 questions</p>
          <h1>小説を書く人に<br />100の質問</h1>
          <p>物語を書くこと、好きなもの、これからのこと。</p>
          <div className={styles.count}><strong>100</strong><span>questions</span></div>
        </Container>
      </header>

      <Container>
        <nav className={styles.nav} aria-label="質問カテゴリー">
          {questionChapters.map((chapter) => (
            <a href={`#${chapter.id}`} key={chapter.id}>
              <span>{chapter.number}</span>{chapter.title}
            </a>
          ))}
        </nav>

        {questionChapters.map((chapter) => (
          <section className={styles.chapter} id={chapter.id} key={chapter.id}>
            <header className={styles.chapterHeading}>
              <p>Chapter {chapter.number}</p>
              <h2>{chapter.title}</h2>
              <span>{chapter.subtitle}</span>
            </header>
            <div className={styles.grid}>
              {chapter.questions.map((question) => (
                <article className={styles.card} key={question.number}>
                  <span className={styles.number}>{String(question.number).padStart(2, "0")}</span>
                  <h3>{question.prompt}</h3>
                  <p><small>Answer</small>{question.answer.join(" ")}</p>
                </article>
              ))}
            </div>
            <a className={styles.returnLink} href="#top">章を選び直す ↑</a>
          </section>
        ))}
      </Container>
    </div>
  );
}
