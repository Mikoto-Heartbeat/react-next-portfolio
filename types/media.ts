export type Thumbnail = {
  url: string;
  width: number;
  height: number;
};

export type HeroMedia =
  | { type: "image"; src: string; alt: string }
  | {
      type: "video";
      src: string;
      mobileSrc?: string;
      poster: string;
      title: string;
    };

export type VideoAsset = { url: string };
