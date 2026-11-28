"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { navItems, profile } from "@/data/portfolio";
import { useScrollFrame, type ScrollState } from "@/hooks/useScrollFrame";
import styles from "./Nav.module.css";

export function Nav() {
  const [solid, setSolid] = useState(false);
  const update = useCallback(({ y }: ScrollState) => setSolid(y > 60), []);
  useScrollFrame(update);

  const [first, last] = profile.name.toUpperCase().split(" ");

  return (
    <nav className={solid ? `${styles.nav} ${styles.solid}` : styles.nav}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#top" className={styles.logo}>
          {first}
          <i>.</i>
          {last}
        </a>
        <ul className={styles.links}>
          {navItems.map((item) => (
            <li key={item.href}>
              {item.href.startsWith("#") ? (
                <a href={item.href}>{item.label}</a>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          ))}
        </ul>
        <Link href="/lab" className={`${styles.cta} ${styles.mobileLab}`}>
          Lab
        </Link>
        <a href="#contact" className={styles.cta}>
          Contact
        </a>
      </div>
    </nav>
  );
}
