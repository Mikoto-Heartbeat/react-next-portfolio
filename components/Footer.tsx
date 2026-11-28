import { profile } from "@/data/portfolio";
import styles from "./Sections.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerInner}`}>
        <span>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </span>
        <span>
          Photos by{" "}
          <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">
            Unsplash
          </a>{" "}
          contributors
        </span>
      </div>
    </footer>
  );
}
