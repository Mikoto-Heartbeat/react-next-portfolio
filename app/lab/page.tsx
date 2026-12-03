import type { Metadata } from "next";
import Link from "next/link";
import { FutureSelf } from "@/components/lab/FutureSelf";
import { profile } from "@/data/portfolio";
import styles from "./lab.module.css";

export const metadata: Metadata = {
  title: `Lab — ${profile.name}`,
  description: "AIが1年後の自分になって返信する、体験型のデモ。",
};

const uses = [
  {
    no: "01",
    title: "会話生成",
    text: "入力した出来事に、1年後の自分として返信します。記録が増えるほど、口調や踏み込み方が変わります。",
  },
  {
    no: "02",
    title: "過去ログの要約",
    text: "毎回の記録を短い要約に畳み込み、次の返信の記憶として渡します。ログが増えても文脈が崩れません。",
  },
  {
    no: "03",
    title: "価値観の抽出",
    text: "文章から「大切にしていること」を取り出し、人格の軸にします。右のパネルで見えるのがその結果です。",
  },
];

export default function LabPage() {
  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <div className={`wrap ${styles.barInner}`}>
          <Link href="/" className={styles.back}>
            ← Portfolio
          </Link>
          <span className={styles.badge}>LAB 01</span>
        </div>
      </header>

      <main className="wrap">
        <section className={styles.intro}>
          <div className={`eyebrow ${styles.eyebrow}`}>Future Self</div>
          <h1 className={styles.title}>
            1年後の自分から、
            <br />
            返信が届く。
          </h1>
          <p className={styles.lead}>
            今日の出来事や悩みを書くと、AIが「1年後のあなた」になって返事をくれます。書くたびに記録が溜まり、未来の自分は少しずつ、あなたらしくなっていきます。
          </p>
        </section>

        <FutureSelf />

        <section className={styles.how} aria-labelledby="how">
          <h2 id="how" className={styles.howTitle}>
            How it works
          </h2>
          <div className={styles.grid}>
            {uses.map((u) => (
              <div key={u.no} className={styles.card}>
                <span>{u.no}</span>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="wrap">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </div>
  );
}
