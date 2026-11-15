import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/posts";
import styles from "@/app/content-pages.module.css";

export const metadata: Metadata = {
  title: "ブログ",
  description: "授業で学んだ内容、制作記録、試したことを掲載します。",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <p className={styles.overline}>04 / FIELD NOTES</p>
        <h1>ブログ</h1>
        <p>
          授業で学んだ内容、制作中に起きた問題、試したことを記録します。
        </p>
      </header>

      {posts.length ? <>
        <p className={styles.count}>NOTES <span>{String(posts.length).padStart(2, "0")}</span></p>
        <div className={styles.list}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </> : <p className={styles.empty}>制作の記録を準備しています。</p>}
    </Container>
  );
}
