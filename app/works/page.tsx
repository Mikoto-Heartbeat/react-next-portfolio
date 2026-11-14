import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { WorksExplorer } from "@/components/WorksExplorer";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "作品",
  description: "授業や自主学習で制作した作品を掲載します。",
};

export default async function WorksPage() {
  const works = await getWorks();

  return (
    <div className={styles.page}>
      <Container>
        <header className={styles.header}>
          <p className={styles.eyebrow}>SELECTED WORKS / 01</p>
          <h1>作品と、<em>その過程。</em></h1>
          <p>授業や自主学習で制作した作品と、制作中に工夫した点を紹介します。</p>
        </header>
        <WorksExplorer works={works} />
      </Container>
    </div>
  );
}
