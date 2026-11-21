"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./InitialLoadingExperience.module.css";

const exitDuration = 680;
const minimumLoadingDuration = 1850;
const completePause = 220;

type InitialLoadingExperienceProps = {
  children: ReactNode;
};

function waitForImage(image: HTMLImageElement): Promise<void> {
  if (image.complete) return Promise.resolve();

  return new Promise((resolve) => {
    const finish = () => {
      image.removeEventListener("load", finish);
      image.removeEventListener("error", finish);
      resolve();
    };

    image.addEventListener("load", finish, { once: true });
    image.addEventListener("error", finish, { once: true });

    if (image.complete) finish();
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
      if (image.loading !== "lazy") return true;
      const bounds = image.getBoundingClientRect();
      return bounds.top < window.innerHeight && bounds.bottom > 0;
    })
    .map(waitForImage);

  return Promise.all([pageLoaded, fontsLoaded, ...imagesLoaded]).then(
    () => undefined,
  );
}

function wait(duration: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, duration));
}

function progressAt(elapsed: number): number {
  if (elapsed < 340) {
    const t = elapsed / 340;
    return 56 * (1 - (1 - t) ** 3);
  }
  if (elapsed < 600) return 56;
  if (elapsed < 1450) {
    const t = (elapsed - 600) / 850;
    return 56 + 27 * t ** 1.45;
  }
  if (elapsed < 1640) return 83;
  if (elapsed < 1930) {
    const t = (elapsed - 1640) / 290;
    return 83 + 12 * (1 - (1 - t) ** 3);
  }
  return 95;
}

export function InitialLoadingExperience({
  children,
}: InitialLoadingExperienceProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isBlocking, setIsBlocking] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    let active = true;
    let frameId = 0;
    let exitTimer = 0;
    const startedAt = performance.now();
    let lastProgress = -1;

    const updateProgress = (now: number) => {
      if (!active) return;
      const nextProgress = Math.floor(progressAt(now - startedAt));
      if (nextProgress !== lastProgress) {
        lastProgress = nextProgress;
        setProgress(nextProgress);
      }
      if (now - startedAt < 1930) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    frameId = window.requestAnimationFrame(updateProgress);

    const finishLoading = async () => {
      await Promise.all([
        waitForVisibleContent(),
        wait(minimumLoadingDuration),
      ]);
      if (!active) return;

      window.cancelAnimationFrame(frameId);
      setProgress(100);
      await wait(completePause);
      if (!active) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        setIsVisible(false);
        setIsBlocking(false);
        return;
      }

      setIsLeaving(true);
      exitTimer = window.setTimeout(() => {
        if (!active) return;
        setIsVisible(false);
        setIsBlocking(false);
      }, exitDuration);
    };

    void finishLoading();

    return () => {
      active = false;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(exitTimer);
    };
  }, []);

  const progressStyle = {
    "--progress": progress / 100,
  } as CSSProperties;

  return (
    <>
      <div
        className={styles.screen}
        data-visible={isVisible}
        data-leaving={isLeaving}
        aria-hidden={!isVisible}
        inert={!isVisible}
      >
        <div className={styles.logoStage}>
          <Image
            className={styles.logo}
            src="/images/mikoto-logo-transparent.png"
            alt="命音のロゴ"
            width={1226}
            height={493}
            sizes="(max-width: 48rem) 90vw, 44vw"
            preload
          />
        </div>
        <div className={styles.loaderContent}>
          <div className={styles.progressRow}>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="ページを読み込んでいます"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              style={progressStyle}
            >
              <span className={styles.progressLine} />
            </div>
            <span className={styles.percentage} aria-hidden="true">
              {String(progress).padStart(2, "0")}
            </span>
          </div>
          <p className={styles.screenReaderStatus} role="status" aria-live="polite">
            {progress === 100
              ? "読み込みが完了しました。"
              : `ページを読み込んでいます。${progress}`}
          </p>
        </div>
      </div>

      <div className="siteFrame" inert={isBlocking} aria-hidden={isBlocking}>
        {children}
      </div>
    </>
  );
}
