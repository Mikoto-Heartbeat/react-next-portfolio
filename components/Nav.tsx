"use client";

import { useCallback, useState } from "react";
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
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className={styles.cta}>
          Contact
        </a>
      </div>
    </nav>
  );
}
