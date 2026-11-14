import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/">
          <span>{profile.name}</span>
          <span>PORTFOLIO / {new Date().getFullYear()}</span>
        </Link>
        <p>学びを、かたちに。</p>
        <a
          className={styles.github}
          href={profile.links[0].href}
          target="_blank"
          rel="noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </Container>
      <Container className={styles.copyright}>
        © {new Date().getFullYear()} {profile.name}
      </Container>
    </footer>
  );
}
