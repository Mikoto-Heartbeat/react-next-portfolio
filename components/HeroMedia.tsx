"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroMedia as HeroMediaConfig } from "@/types/media";
import styles from "./HeroMedia.module.css";

type HeroMediaProps = {
  media: HeroMediaConfig | null;
};

const fallbackPoster = "/images/hero-landscape.jpg";

export function HeroMedia({ media }: HeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  const getActiveSource = useCallback(() => {
    if (!media || media.type !== "video") return "";
    return window.matchMedia("(max-width: 48rem)").matches && media.mobileSrc
      ? media.mobileSrc
      : media.src;
  }, [media]);

  const playVideo = useCallback(async (force = false) => {
    if (!force && userPaused.current) return;
    const video = videoRef.current;
    const source = getActiveSource();
    if (!video || !source) return;

    if (!video.currentSrc.endsWith(source)) {
      video.src = source;
      video.load();
    }

    try {
      await video.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, [getActiveSource]);

  useEffect(() => {
    if (!media || media.type !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    let visible = false;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        timer = window.setTimeout(() => void playVideo(), 350);
      } else {
        window.clearTimeout(timer);
        video.pause();
        setPlaying(false);
      }
    }, { rootMargin: "120px" });

    const handleVisibility = () => {
      if (document.hidden) {
        video.pause();
        setPlaying(false);
      } else if (visible) {
        void playVideo();
      }
    };

    const handleResize = () => {
      if (visible) void playVideo();
    };

    observer.observe(video);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      video.pause();
    };
  }, [media, playVideo]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      void playVideo(true);
    } else {
      userPaused.current = true;
      video.pause();
      setPlaying(false);
    }
  };

  if (media?.type === "image") {
    return (
      <div className={styles.backdrop} aria-label={media.alt}>
        <Image
          className={styles.image}
          src={media.src}
          alt={media.alt}
          fill
          priority
          sizes="100vw"
        />
      </div>
    );
  }

  if (media?.type === "video") {
    return (
      <div className={styles.backdrop}>
        <Image
          className={`${styles.poster} ${ready ? styles.posterReady : ""}`}
          src={media.poster}
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <video
          ref={videoRef}
          className={`${styles.video} ${ready ? styles.videoReady : ""}`}
          muted
          loop
          playsInline
          preload="none"
          poster={media.poster}
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
        />
        <button
          className={styles.motionControl}
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "背景動画を一時停止" : "背景動画を再生"}
          aria-pressed={playing}
        >
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
          <span>{playing ? "PAUSE" : "PLAY"}</span>
        </button>
      </div>
    );
  }

  return (
    <div className={styles.backdrop}>
      <Image
        className={styles.image}
        src={fallbackPoster}
        alt="霧の山並みと湖の風景"
        fill
        priority
        sizes="100vw"
      />
    </div>
  );
}
