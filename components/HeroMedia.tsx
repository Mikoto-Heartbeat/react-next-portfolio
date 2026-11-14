import type { HeroMedia as HeroMediaConfig } from "@/types/media";
import { MediaImage } from "./MediaImage";
import styles from "./HeroMedia.module.css";

type HeroMediaProps = {
  media: HeroMediaConfig | null;
};

export function HeroMedia({ media }: HeroMediaProps) {
  if (media?.type === "image") {
    return (
      <div className={styles.frame}>
        <MediaImage
          className={styles.image}
          fallbackClassName={styles.missingImage}
          src={media.src}
          alt={media.alt}
          fill
          priority
          sizes="(max-width: 48rem) 100vw, 46vw"
        />
      </div>
    );
  }

  if (media?.type === "video") {
    return (
      <div className={`${styles.frame} ${styles.videoFrame}`}>
        <video
          className={styles.video}
          controls
          playsInline
          preload="metadata"
          poster={media.poster}
          aria-label={media.title}
        >
          <source src={media.src} />
          お使いのブラウザーでは動画を再生できません。
        </video>
      </div>
    );
  }

  return (
    <div className={`${styles.frame} ${styles.artwork}`} aria-label="ビジュアル">
      <span className={styles.artworkIndex}>01 / 2026</span>
      <span className={styles.orbit} aria-hidden="true" />
      <span className={styles.initial} aria-hidden="true">
        M
      </span>
      <span className={styles.artworkCaption}>IDEAS IN MOTION</span>
      <span className={styles.artworkNote}>KYOTO · JAPAN</span>
    </div>
  );
}
