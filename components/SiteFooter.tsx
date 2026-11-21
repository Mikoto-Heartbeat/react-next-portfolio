import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { profile } from "@/data/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <Link className={styles.brand} href="/">
          <Image
            src="/images/mikoto-logo-transparent.png"
            alt={`${profile.name}のロゴ`}
            width={1226}
            height={493}
            sizes="6rem"
          />
        </Link>
        <p>© {new Date().getFullYear()} {profile.subname}</p>
        <a href="https://github.com/Mikoto-Heartbeat" target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </Container>
    </footer>
  );
}
