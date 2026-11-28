"use client";

import { useEffect, useRef } from "react";
import styles from "./AdaptiveWorkVideo.module.css";

type AdaptiveWorkVideoProps = {
  desktopSrc: string;
  mobileSrc?: string;
  poster?: string;
  title: string;
};

export function AdaptiveWorkVideo({
  desktopSrc,
  mobileSrc,
  poster,
  title,
}: AdaptiveWorkVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const viewport = window.matchMedia("(max-width: 48rem)");
    let isNearViewport = false;

    const loadSource = () => {
      if (!isNearViewport) {
        return;
      }

      const source = viewport.matches && mobileSrc ? mobileSrc : desktopSrc;
      if (video.getAttribute("src") === source) {
        return;
      }

      video.src = source;
      video.load();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        loadSource();
      },
      { rootMargin: "160px" },
    );

    observer.observe(video);
    viewport.addEventListener("change", loadSource);

    return () => {
      observer.disconnect();
      viewport.removeEventListener("change", loadSource);
      video.pause();
    };
  }, [desktopSrc, mobileSrc]);

  return (
    <video
      ref={videoRef}
      className={styles.video}
      controls
      playsInline
      preload="none"
      poster={poster ?? "/images/hero-landscape.jpg"}
      aria-label={title}
    >
      お使いのブラウザーでは動画を再生できません。
    </video>
  );
}
