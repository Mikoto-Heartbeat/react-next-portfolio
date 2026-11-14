import Image from "next/image";
import type { HeroMedia as HeroMediaConfig } from "@/types/media";
import styles from "./HeroMedia.module.css";

type HeroMediaProps = {
  media: HeroMediaConfig | null;
};

export function HeroMedia({ media }: HeroMediaProps) {
  if (!media || media.type === "image") {
    return (
      <div className={styles.backdrop}>
        <Image
          className={styles.image}
          src={media?.src ?? "/images/hero-landscape.jpg"}
          alt={media?.alt ?? ""}
          fill
          priority
          sizes="100vw"
        />
      </div>
    );
  }

  return (
    <div className={styles.backdrop}>
      <video
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster={media.poster}
        aria-label={media.title}
      >
        {media.mobileSrc ? (
          <source src={media.mobileSrc} media="(max-width: 48rem)" />
        ) : null}
        <source src={media.src} />
      </video>
    </div>
  );
}