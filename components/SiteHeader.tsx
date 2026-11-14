"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { Container } from "@/components/Container";
import styles from "./SiteHeader.module.css";

const navigation = [
  { href: "/", label: "Home", caption: "ホーム" },
  { href: "/works", label: "Works", caption: "作品" },
  { href: "/profile", label: "About", caption: "プロフィール" },
  { href: "/blog", label: "Journal", caption: "記録" },
  { href: "/#contact", label: "Contact", caption: "連絡先" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <Container className={styles.inner}>
          <Link className={styles.brand} href="/" aria-label={`${profile.name} — Home`}>
            <span className={styles.brandName}>{profile.subname}</span>
            <span className={styles.brandMeta}>IT STUDENT / KYOTO</span>
          </Link>
          <nav className={styles.topNav} aria-label="メインナビゲーション">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </nav>
          <button
            ref={triggerRef}
            className={styles.menuTrigger}
            type="button"
            aria-expanded={open}
            aria-controls="global-menu"
            onClick={() => setOpen((current) => !current)}
          >
            <span>{open ? "CLOSE" : "MENU"}</span>
            <span className={styles.menuGlyph} aria-hidden="true">
              {open ? <span className={styles.closeGlyph}>×</span> : <><i /><i /></>}
            </span>
          </button>
        </Container>
      </header>

      <div
        id="global-menu"
        ref={menuRef}
        className={`${styles.menuOverlay} ${open ? styles.menuOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-label="サイトメニュー"
      >
        <div className={styles.menuBackdrop} aria-hidden="true" />
        <Container className={styles.menuContent}>
          <div className={styles.menuIntro}>
            <p className={styles.menuEyebrow}>PORTFOLIO / NAVIGATION</p>
            <p className={styles.menuStatement}>{profile.role}</p>
            <p className={styles.menuNote}>{profile.introduction}</p>
          </div>
          <nav className={styles.menuNav} aria-label="サイト">
            {navigation.map((item, index) => (
              <Link
                className={`${styles.menuLink} ${pathname === item.href ? styles.current : ""}`}
                href={item.href}
                key={item.href}
                onClick={closeMenu}
                tabIndex={open ? 0 : -1}
              >
                <span className={styles.menuIndex}>0{index + 1}</span>
                <span className={styles.menuLabel}>{item.label}</span>
                <span className={styles.menuCaption}>{item.caption}</span>
                <span className={styles.menuArrow} aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
          <div className={styles.menuBottom}>
            <span>{profile.name}</span>
            <span>{profile.location} · JAPAN</span>
          </div>
        </Container>
        <button
          ref={closeRef}
          className={styles.closeButton}
          type="button"
          onClick={closeMenu}
          aria-label="メニューを閉じる"
          tabIndex={open ? 0 : -1}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </>
  );
}
