import "server-only";
import type { MicroCMSImage, MicroCMSListContent } from "microcms-js-sdk";
import { sampleWorks } from "@/data/sample-works";
import { getMicroCMSClient } from "@/lib/microcms";
import { isCMSNotFound } from "@/lib/cms-errors";
import type { Work } from "@/types/work";

type CMSFile = { url: string };
type CMSWork = {
  title: string;
  description?: string;
  content?: string;
  thumbnail?: MicroCMSImage;
  category?: string;
  year?: number;
  sortOrder?: number;
  mediaType?: "image" | "video";
  desktopVideo?: CMSFile;
  mobileVideo?: CMSFile;
} & MicroCMSListContent;

function toWork(item: CMSWork): Work {
  const image = item.thumbnail;
  const thumbnail = image?.url && image.width && image.height
    ? { url: image.url, width: image.width, height: image.height }
    : undefined;
  return {
    id: item.id,
    slug: item.id,
    title: item.title,
    description: item.description ?? "",
    content: item.content ?? "",
    thumbnail,
    category: item.category,
    year: item.year,
    sortOrder: item.sortOrder,
    mediaType: item.mediaType ?? "image",
    desktopVideo: item.desktopVideo,
    mobileVideo: item.mobileVideo,
  };
}

function isCMSConfigured() {
  return Boolean(
    process.env.MICROCMS_SERVICE_DOMAIN?.trim() ||
      process.env.MICROCMS_API_KEY?.trim(),
  );
}

function sortWorks(works: Work[]) {
  return [...works].sort((a, b) => {
    if (a.sortOrder === undefined && b.sortOrder === undefined) return 0;
    if (a.sortOrder === undefined) return 1;
    if (b.sortOrder === undefined) return -1;
    return a.sortOrder - b.sortOrder;
  });
}

export async function getWorks(): Promise<Work[]> {
  if (!isCMSConfigured()) return sortWorks(sampleWorks);

  const client = getMicroCMSClient();
  const response = await client.getList<CMSWork>({
    endpoint: "works",
    queries: { limit: 100, orders: "-publishedAt" },
    customRequestInit: { cache: "no-store" },
  });
  return sortWorks(response.contents.map(toWork));
}

export async function getWorkBySlug(slug: string): Promise<Work | undefined> {
  if (!isCMSConfigured()) {
    return sampleWorks.find((work) => work.slug === slug);
  }

  const client = getMicroCMSClient();
  try {
    const item = await client.getListDetail<CMSWork>({
      endpoint: "works",
      contentId: encodeURIComponent(slug),
      customRequestInit: { cache: "no-store" },
    });
    return toWork(item);
  } catch (error) {
    if (!isCMSNotFound(error)) throw error;
    await client.getList<CMSWork>({
      endpoint: "works",
      queries: { limit: 0 },
      customRequestInit: { cache: "no-store" },
    });
    return undefined;
  }
}
