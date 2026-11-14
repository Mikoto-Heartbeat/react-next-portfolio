import "server-only";
import type { MicroCMSImage, MicroCMSListContent } from "microcms-js-sdk";
import { profile } from "@/data/profile";
import { getMicroCMSClient } from "@/lib/microcms";
import type { HeroMedia } from "@/types/media";

type CMSFile = { url: string };
type CMSSiteSettings = {
  heroMediaType?: "image" | "video";
  heroImage?: MicroCMSImage;
  heroImageAlt?: string;
  heroVideoDesktop?: CMSFile;
  heroVideoMobile?: CMSFile;
  heroPoster?: MicroCMSImage;
  heroVideoTitle?: string;
} & MicroCMSListContent;

function isCMSConfigured() {
  return Boolean(
    process.env.MICROCMS_SERVICE_DOMAIN?.trim() ||
      process.env.MICROCMS_API_KEY?.trim(),
  );
}

export async function getHeroMedia(): Promise<HeroMedia | null> {
  if (!isCMSConfigured()) return profile.heroMedia;

  const client = getMicroCMSClient();
  const response = await client.getList<CMSSiteSettings>({
    endpoint: "site-settings",
    queries: { limit: 1, orders: "-updatedAt" },
    customRequestInit: { cache: "no-store" },
  });
  const settings = response.contents[0];
  if (!settings) return profile.heroMedia;

  if (
    settings.heroMediaType === "video" &&
    settings.heroVideoDesktop?.url &&
    settings.heroPoster?.url
  ) {
    return {
      type: "video",
      src: settings.heroVideoDesktop.url,
      mobileSrc: settings.heroVideoMobile?.url,
      poster: settings.heroPoster.url,
      title: settings.heroVideoTitle || "ポートフォリオの背景映像",
    };
  }

  if (settings.heroMediaType === "image" && settings.heroImage?.url) {
    return {
      type: "image",
      src: settings.heroImage.url,
      alt: settings.heroImageAlt || "ポートフォリオのメインビジュアル",
    };
  }

  return profile.heroMedia;
}
