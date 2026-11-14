"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRAND_LOGO_SRC } from "@/lib/brand";
import styles from "./InitialLoadingExperience.module.css";

const exitDuration = 500;
const sessionStorageKey = "initial-loading-experience-shown";

type InitialLoadingExperienceProps = {
  children: ReactNode;
};

function waitForImage(image: HTMLImageElement): Promise<void> {
  if (image.complete) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const finish = () => {
      image.removeEventListener("load", finish);
      image.removeEventListener("error", finish);
      resolve();
    };

    image.addEventListener("load", finish, { once: true });
    image.addEventListener("error", finish, { once: true });

    if (image.complete) {
      finish();
    }
  });
}

function waitForVisibleContent(): Promise<void> {
  const pageLoaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          window.addEventListener("load", () => resolve(), { once: true });
        });
  const fontsLoaded = document.fonts?.ready ?? Promise.resolve();
  const imagesLoaded = Array.from(document.images)
    .filter((image) => {
      if (image.loading !== "lazy") {
        return true;
      }

      const bounds = image.getBoundingClientRect();
      return bounds.top < window.innerHeight && bounds.bottom > 0;
    })
    .map(waitForImage);
  return Promise.all([pageLoaded, fontsLoaded, ...imagesLoaded]).then(
    () => undefined,
  );
}

export function InitialLoadingExperience({
  children,
}: InitialLoadingExperienceProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isBlocking, setIsBlocking] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);
  const shouldShowRef = useRef<boolean | null>(null);

  useEffect(() => {
    if (shouldShowRef.current === null) {
      try {
        shouldShowRef.current =
          window.sessionStorage.getItem(sessionStorageKey) !== "true";
        if (shouldShowRef.current) {
          window.sessionStorage.setItem(sessionStorageKey, "true");
        }
      } catch (error) {
        console.warn("Could not access session storage for the loading screen.", error);
        shouldShowRef.current = true;
      }
    }

    if (!shouldShowRef.current) {
      setIsVisible(false);
      setIsBlocking(false);
      return;
    }

    let exitTimer: number | undefined;
    let isActive = true;

    void waitForVisibleContent().then(() => {
      if (!isActive) {
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reducedMotion) {
        setIsVisible(false);
        setIsBlocking(false);
      } else {
        setIsLeaving(true);
        exitTimer = window.setTimeout(
          () => {
            setIsVisible(false);
            setIsBlocking(false);
          },
          exitDuration,
        );
      }
    });

    return () => {
      isActive = false;
      if (exitTimer !== undefined) {
        window.clearTimeout(exitTimer);
      }
    };
  }, []);

  return (
    <>
      <div
        className={styles.screen}
        data-visible={isVisible}
        data-leaving={isLeaving}
        aria-hidden={!isVisible}
        inert={!isVisible}
      >
        <div className={styles.logoFrame}>
          <Image
            className={styles.logo}
            src={BRAND_LOGO_SRC}
            alt="命音テック・オービットロゴ"
            width={1536}
            height={1024}
            loading="eager"
          />
        </div>
        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="ページを読み込んでいます"
        >
          <span className={styles.progressLine} />
        </div>
        <p className={styles.screenReaderStatus} role="status" aria-live="polite">
          サイトを読み込んでいます。
        </p>
      </div>
      <div
        className="siteFrame"
        inert={isBlocking}
        aria-hidden={isBlocking}
      >
        {children}
      </div>
    </>
  );
}
