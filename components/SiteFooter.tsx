import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import styles from "./SiteFooter.module.css";

const footerLinks = [
  { href: "/works", label: "Works" },
  { href: "/profile", label: "About" },
  { href: "/blog", label: "Journal" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/">
          <span className={styles.brandName}>{profile.subname}</span>
          <span className={styles.brandMeta}>PORTFOLIO / {year}</span>
        </Link>
        <p className={styles.note}>{profile.role}</p>
        <nav className={styles.footerNav} aria-label="フッターナビゲーション">
          {footerLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
        </nav>
        <a className={styles.github} href={profile.links[0].href} target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </Container>
      <Container className={styles.copyright}>
        <span>© {year} {profile.name}</span>
        <span>KYOTO · JAPAN</span>
      </Container>
    </footer>
  );
}
