"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./MediaImage.module.css";

type MediaImageProps = {
  src: string;
  alt: string;
  className: string;
  fallbackClassName?: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
};

export function MediaImage({
  src,
  alt,
  className,
  fallbackClassName,
  width,
  height,
  fill,
  priority,
  sizes,
}: MediaImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div
        className={`${styles.fallback} ${fallbackClassName ?? ""}`}
        role="img"
        aria-label={`${alt}（画像を読み込めませんでした）`}
      >
        <span>画像を読み込めませんでした</span>
      </div>
    );
  }

  return (
    <Image
      className={className}
      src={src}
      alt={alt}
      width={width}
      height={height}
      fill={fill}
      priority={priority}
      sizes={sizes}
      onError={() => setFailedSrc(src)}
    />
  );
}
