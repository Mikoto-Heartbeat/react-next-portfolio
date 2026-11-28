import Image from "next/image";
import Link from "next/link";
import styles from "./NavMenu.module.css";

const navigation = [
  { href: "/", label: "ホーム" },
  { href: "/profile", label: "プロフィール" },
  { href: "/works", label: "作品" },
  { href: "/blog", label: "ブログ" },
] as const;

export function NavMenu() {
  return (
    <aside className={styles.sidenav}>
      <Link className={styles.brand} href="/" aria-label="中村命音 ホーム">
        <Image
          className={styles.brandLogo}
          src="/images/mikoto-logo-transparent.png"
          alt=""
          width={1226}
          height={493}
          sizes="(max-width: 47.99rem) 0px, 7rem"
        />
        <span className={styles.brandName}>MIKOTO NAKAMURA</span>
      </Link>
      <nav aria-label="メインナビゲーション">
        <ul className={styles.list}>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link className={styles.link} href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
