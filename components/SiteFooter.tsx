import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/">
          {profile.name}
        </Link>
        <p>© {new Date().getFullYear()} {profile.subname}</p>
        <a href="https://github.com/Mikoto-Heartbeat" target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </Container>
    </footer>
  );
}
