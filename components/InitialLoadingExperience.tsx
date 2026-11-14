"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import styles from "./InitialLoadingExperience.module.css";

const logoSrc = "/images/orbit-logo.png";
const revealDelay = 180;
const fadeDuration = 240;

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

  return Promise.all([pageLoaded, fontsLoaded, ...imagesLoaded]).then(() => undefined);
}

export function InitialLoadingExperience({
  children,
}: InitialLoadingExperienceProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isBlocking, setIsBlocking] = useState(false);

  useEffect(() => {
    let hasShown = false;
    let isReady = false;
    let fadeTimer: number | undefined;

    const revealTimer = window.setTimeout(() => {
      if (!isReady) {
        hasShown = true;
        setIsBlocking(true);
        setIsVisible(true);
      }
    }, revealDelay);

    void waitForVisibleContent().then(() => {
      isReady = true;
      window.clearTimeout(revealTimer);

      if (hasShown) {
        setIsVisible(false);
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reducedMotion) {
          setIsBlocking(false);
        } else {
          fadeTimer = window.setTimeout(
            () => setIsBlocking(false),
            fadeDuration,
          );
        }
      }
    });

    return () => {
      window.clearTimeout(revealTimer);
      if (fadeTimer !== undefined) {
        window.clearTimeout(fadeTimer);
      }
    };
  }, []);

  return (
    <>
      <div
        className={styles.screen}
        data-visible={isVisible}
        aria-hidden={!isVisible}
        inert={!isVisible}
      >
        <div className={styles.logoFrame}>
          <Image
            className={styles.logo}
            src={logoSrc}
            alt="命音テック・オービットロゴ"
            width={1536}
            height={1024}
            loading="eager"
          />
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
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
