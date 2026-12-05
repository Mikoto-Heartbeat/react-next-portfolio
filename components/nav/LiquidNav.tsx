"use client";

import TransitionLink from "@/components/transition/TransitionLink";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import {
  ArrowUp,
  AtSign,
  CalendarDays,
  GitBranch,
  House,
  LayoutGrid,
  Mail,
  Menu,
  Sparkles,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { navItems, profile, type NavHref } from "@/data/portfolio";
import { useSpring } from "./useSpring";
import styles from "./LiquidNav.module.css";

const ICONS: Record<NavHref, LucideIcon> = {
  "/": House,
  "/traits": Sparkles,
  "/works": LayoutGrid,
  "/skills": Wrench,
  "/activities": CalendarDays,
  "/contact": Mail,
};

const PANEL_ID = "liquid-nav-panel";
const MOBILE_QUERY = "(max-width: 768px)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
// ブロブ変形の基準となる速度上限（px/フレーム）
const VELOCITY_CAP = 28;
// アイコンからポインターが離れてから、ブロブを現在ページへ戻すまでの猶予（ms）
const HOVER_RELEASE_DELAY = 450;
// PC の閉状態（上端 72px の円）と開状態のクリップ
const CLIP_CIRCLE = "inset(0px 0px calc(100% - 72px) 0px round 36px)";
const CLIP_FULL = "inset(0px 0px calc(0% - 0px) 0px round 36px)";

const githubHref = profile.socials.find((s) => s.label === "GITHUB")?.href;

/** matchMedia を購読する（SSR 時は false） */
function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function isCurrent(pathname: string, href: NavHref) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavLinkProps = {
  href: NavHref;
  className: string;
  ariaLabel: string;
  current: boolean;
  onPointerEnter: (e: React.PointerEvent<HTMLAnchorElement>) => void;
  onPointerLeave: (e: React.PointerEvent<HTMLAnchorElement>) => void;
  onPointerDown: (e: React.PointerEvent<HTMLAnchorElement>) => void;
  onPointerCancel: () => void;
  onFocus: (e: React.FocusEvent<HTMLAnchorElement>) => void;
  onBlur: () => void;
  children: ReactNode;
};

/**
 * ページ内リンクの生成はここ1か所に集約する。
 * Task 5 で TransitionLink（モザイク遷移付き）に差し替え済み。
 */
function NavLink({ href, ariaLabel, current, children, ...rest }: NavLinkProps) {
  return (
    <TransitionLink
      href={href}
      aria-label={ariaLabel}
      aria-current={current ? "page" : undefined}
      {...rest}
    >
      {children}
    </TransitionLink>
  );
}

export function LiquidNav() {
  const pathname = usePathname();
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const reduced = useMediaQuery(REDUCED_QUERY);
  const [open, setOpen] = useState(false);

  const shapeRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const anchorRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef(new Map<NavHref, HTMLLIElement>());
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const openRef = useRef(open);

  // ブロブの目標を決めるための一時状態（再レンダーを避けるため ref で持つ）
  const hoverRef = useRef<NavHref | null>(null);
  const focusRef = useRef<NavHref | null>(null);
  const tapRef = useRef<NavHref | null>(null);
  const pathnameRef = useRef(pathname);
  const isMobileRef = useRef(isMobile);
  // hover 解除を遅らせるタイマー（隙間を通過しただけで戻らないようにする）
  const hoverReleaseRef = useRef<number | null>(null);

  const cancelHoverRelease = useCallback(() => {
    if (hoverReleaseRef.current !== null) {
      window.clearTimeout(hoverReleaseRef.current);
      hoverReleaseRef.current = null;
    }
  }, []);

  // アンマウント時にタイマーを破棄する
  useEffect(() => cancelHoverRelease, [cancelHoverRelease]);

  const spring = useSpring({ stiffness: 0.05, damping: 0.78, reduced });

  const currentHref = navItems.find((item) => isCurrent(pathname, item.href))?.href ?? null;

  /** トラック内でのアイコン中心座標（PC は Y、モバイルは X） */
  const measure = useCallback((href: NavHref | null) => {
    const track = trackRef.current;
    const el = href ? itemRefs.current.get(href) : undefined;
    if (!track || !el) return null;
    const t = track.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return isMobileRef.current ? r.left - t.left + r.width / 2 : r.top - t.top + r.height / 2;
  }, []);

  /** hover → tap → focus → 現在ページ の優先順で目標を決めてばねに渡す */
  const retarget = useCallback(
    (immediate = false) => {
      const current =
        navItems.find((item) => isCurrent(pathnameRef.current, item.href))?.href ?? null;
      const target = hoverRef.current ?? tapRef.current ?? focusRef.current ?? current;
      const pos = measure(target);
      const visible = pos !== null;

      for (const el of [coreRef.current, glowRef.current]) {
        if (el) el.style.opacity = visible ? "1" : "0";
      }
      if (visible) spring.set(pos, { immediate });

      // 現在ページの背景（選択中アイコンの #D7FFF3 背景）は固定位置に置く
      const anchor = anchorRef.current;
      const anchorPos = measure(current);
      if (anchor) {
        anchor.style.opacity = anchorPos === null ? "0" : "1";
        if (anchorPos !== null) {
          anchor.style.transform = isMobileRef.current
            ? `translate3d(${anchorPos}px, 0, 0)`
            : `translate3d(0, ${anchorPos}px, 0)`;
        }
      }
    },
    [measure, spring],
  );

  // ばねの値を DOM の transform に直接反映する（React の再レンダーなし）
  useEffect(() => {
    return spring.subscribe((pos, vel) => {
      const t = Math.min(Math.abs(vel) / VELOCITY_CAP, 1);
      const stretch = 1 + 0.25 * t;
      const squash = 1 - 0.1 * t;
      const mobile = isMobileRef.current;
      const sx = mobile ? squash : stretch;
      const sy = mobile ? stretch : squash;
      const transform = mobile
        ? `translate3d(${pos}px, 0, 0) scale(${sx}, ${sy})`
        : `translate3d(0, ${pos}px, 0) scale(${sx}, ${sy})`;
      if (coreRef.current) coreRef.current.style.transform = transform;
      if (glowRef.current) glowRef.current.style.transform = transform;
    });
  }, [spring]);

  // ページ遷移したら一時的なタップ目標を捨て、現在ページへ向かわせる
  useEffect(() => {
    pathnameRef.current = pathname;
    tapRef.current = null;
    retarget();
  }, [pathname, retarget]);

  // レイアウト（PC/モバイル）の切替やサイズ変化では瞬間移動で位置を合わせ直す
  useEffect(() => {
    isMobileRef.current = isMobile;
    const track = trackRef.current;
    if (!track) return;
    const ro = new ResizeObserver(() => retarget(true));
    ro.observe(track);
    return () => ro.disconnect();
  }, [isMobile, retarget]);

  // PC の形成アニメ：円 → 横伸び → 縦伸び → アイコン fade-in
  useEffect(() => {
    const shape = shapeRef.current;
    const content = contentRef.current;
    if (!shape || !content) return;

    const mm = gsap.matchMedia();
    mm.add(
      { desktop: "(min-width: 769px)", reduce: REDUCED_QUERY },
      (ctx) => {
        const { desktop, reduce } = ctx.conditions ?? {};
        if (!desktop) {
          // モバイルは常時表示なので GSAP の状態を持たない
          timelineRef.current = null;
          return;
        }

        if (reduce) {
          // reduced-motion：タイムラインを作らず状態を即時に切り替える
          timelineRef.current = null;
          gsap.set(shape, {
            clipPath: openRef.current ? CLIP_FULL : CLIP_CIRCLE,
            scaleX: 1,
            scaleY: 1,
          });
          gsap.set(content, { autoAlpha: openRef.current ? 1 : 0 });
          return;
        }

        const tl = gsap.timeline({ paused: true });
        tl.fromTo(
          shape,
          { clipPath: CLIP_CIRCLE, scaleX: 1, scaleY: 1 },
          { scaleX: 1.35, scaleY: 0.85, duration: 0.2, ease: "power2.out" },
        )
          .to(shape, {
            clipPath: CLIP_FULL,
            scaleX: 1,
            scaleY: 1,
            duration: 0.45,
            ease: "power3.inOut",
          })
          .fromTo(
            content,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.25, ease: "power1.out" },
            "-=0.1",
          );
        // 切替時点の開閉状態に合わせて初期位置を決める
        tl.progress(openRef.current ? 1 : 0);
        timelineRef.current = tl;
      },
    );

    return () => {
      timelineRef.current = null;
      mm.revert();
    };
  }, []);

  // 開閉状態の変化をタイムラインへ伝える
  useEffect(() => {
    openRef.current = open;
    const tl = timelineRef.current;
    if (tl) {
      if (open) tl.play();
      else tl.reverse();
    } else if (!window.matchMedia(MOBILE_QUERY).matches) {
      // reduced-motion の PC は即時切替
      gsap.set(shapeRef.current, { clipPath: open ? CLIP_FULL : CLIP_CIRCLE });
      gsap.set(contentRef.current, { autoAlpha: open ? 1 : 0 });
    }
    if (open) retarget(true);
  }, [open, retarget]);

  // Esc で閉じて Menu ボタンへフォーカスを戻す
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtnRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <nav className={styles.nav} aria-label="メインナビゲーション" data-open={open}>
      <div ref={shapeRef} className={styles.shape} aria-hidden="true" />

      <button
        ref={menuBtnRef}
        type="button"
        className={styles.menuBtn}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <div ref={contentRef} id={PANEL_ID} className={styles.content}>
        <div ref={trackRef} className={styles.track}>
          {/* グローは gooey の閾値で消えるためフィルタ層の外に置く */}
          <span ref={glowRef} className={`${styles.blob} ${styles.blobGlow}`} aria-hidden="true" />
          <div className={styles.gooLayer} aria-hidden="true">
            <span ref={anchorRef} className={`${styles.blob} ${styles.anchor}`} />
            <span ref={coreRef} className={`${styles.blob} ${styles.blobCore}`} />
          </div>

          <ul className={styles.links}>
            {navItems.map((item) => {
              const Icon = ICONS[item.href];
              const current = item.href === currentHref;
              return (
                <li
                  key={item.href}
                  ref={(el) => {
                    if (el) itemRefs.current.set(item.href, el);
                    else itemRefs.current.delete(item.href);
                  }}
                >
                  <NavLink
                    href={item.href}
                    className={styles.link}
                    ariaLabel={item.label}
                    current={current}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      // 別アイコンへ移ったら解除予約を取り消して即追従
                      cancelHoverRelease();
                      hoverRef.current = item.href;
                      retarget();
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType !== "mouse") return;
                      // 少し離れただけでは戻さず、猶予後も触れていなければ戻す
                      cancelHoverRelease();
                      hoverReleaseRef.current = window.setTimeout(() => {
                        hoverReleaseRef.current = null;
                        hoverRef.current = null;
                        retarget();
                      }, HOVER_RELEASE_DELAY);
                    }}
                    onPointerDown={(e) => {
                      // タッチ／ペンのタップ時のみブロブを移動する
                      if (e.pointerType === "mouse") return;
                      tapRef.current = item.href;
                      retarget();
                    }}
                    onPointerCancel={() => {
                      tapRef.current = null;
                      retarget();
                    }}
                    onFocus={(e) => {
                      // マウスクリックによるフォーカスでは追従させない
                      if (!e.currentTarget.matches(":focus-visible")) return;
                      focusRef.current = item.href;
                      retarget();
                    }}
                    onBlur={() => {
                      focusRef.current = null;
                      retarget();
                    }}
                  >
                    <Icon aria-hidden="true" />
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>

        <ul className={styles.sub}>
          {githubHref && (
            <li>
              <a
                href={githubHref}
                target="_blank"
                rel="noreferrer"
                className={styles.subLink}
                aria-label="GitHub"
              >
                <GitBranch aria-hidden="true" />
              </a>
            </li>
          )}
          <li>
            <a href={`mailto:${profile.email}`} className={styles.subLink} aria-label="メール">
              <AtSign aria-hidden="true" />
            </a>
          </li>
          <li>
            <button
              type="button"
              className={styles.subLink}
              aria-label="ページの先頭へ戻る"
              onClick={scrollToTop}
            >
              <ArrowUp aria-hidden="true" />
            </button>
          </li>
        </ul>
      </div>

      <svg className={styles.svg} aria-hidden="true" focusable="false">
        <defs>
          <filter id="goo" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
    </nav>
  );
}
