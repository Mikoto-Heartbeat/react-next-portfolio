import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { BRAND_LOGO_SRC } from "@/lib/brand";
import styles from "./SiteHeader.module.css";

const navigation = [
  { href: "/", label: "ホーム" },
  { href: "/profile", label: "プロフィール" },
  { href: "/works", label: "作品" },
  { href: "/blog", label: "ブログ" },
] as const;

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/">
          <Image
            src={BRAND_LOGO_SRC}
            alt="命音テック・オービットロゴ、ホームへ"
            width={1536}
            height={1024}
            sizes="(max-width: 36rem) 6.5rem, 9.5rem"
          />
        </Link>
        <nav aria-label="メインナビゲーション">
          <ul className={styles.navigation}>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link className={styles.navigationLink} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
