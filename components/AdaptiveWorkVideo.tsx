"use client";

import { useEffect, useRef } from "react";
import styles from "./AdaptiveWorkVideo.module.css";

type AdaptiveWorkVideoProps = {
  desktopSrc: string;
  mobileSrc?: string;
  poster?: string;
  title: string;
};

export function AdaptiveWorkVideo({ desktopSrc, mobileSrc, poster, title }: AdaptiveWorkVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let visible = false;

    const updateSource = () => {
      const useMobile = window.matchMedia("(max-width: 48rem)").matches;
      const source = useMobile && mobileSrc ? mobileSrc : desktopSrc;
      if (!video.src.endsWith(source)) {
        video.src = source;
        video.load();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) updateSource();
    }, { rootMargin: "160px" });
    const onResize = () => {
      if (visible) updateSource();
    };

    observer.observe(video);
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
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
