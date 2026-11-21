import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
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
        <Link className={styles.brand} href="/" aria-label="中村命音 ホーム">
          <Image
            className={styles.brandLogo}
            src="/images/mikoto-logo-transparent.png"
            alt=""
            width={1226}
            height={493}
            sizes="(max-width: 36rem) 6rem, 7rem"
          />
          <span className={styles.brandName}>MIKOTO NAKAMURA</span>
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
