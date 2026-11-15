import type { Thumbnail } from "@/types/media";

export type Work = {
  id: string;
  slug: string;
  title: string;
  description: string;
  // 初期データは段落配列、CMS移行後はHTML文字列。表示はRichTextBodyが担当します。
  content: string | string[];
  thumbnail?: Thumbnail;
  thumbnailAlt?: string;
  category?: string;
  year?: number;
  sortOrder?: number;
  mediaType?: "image" | "video";
  desktopVideo?: { url: string };
  mobileVideo?: { url: string };
};
