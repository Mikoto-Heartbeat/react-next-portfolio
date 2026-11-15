import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { WorkCard } from "@/components/WorkCard";
import { getWorks } from "@/lib/works";
import styles from "@/app/content-pages.module.css";

export const metadata: Metadata = {
  title: "作品",
  description: "授業や自主学習で制作した作品を掲載します。",
};

export default async function WorksPage() {
  const works = await getWorks();

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <p className={styles.overline}>02 / WORKSHOP</p>
        <h1>作品</h1>
        <p>手を動かして形にしたもの。工夫したこと、つまずいたことも含めて記録しています。</p>
      </header>

      {works.length ? <>
        <p className={styles.count}>BUILD LOG <span>{String(works.length).padStart(2, "0")}</span></p>
        <div className={styles.list}>
          {works.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      </> : <p className={styles.empty}>最初の制作を準備しています。</p>}
    </Container>
  );
}
