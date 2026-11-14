export type Thumbnail = {
  url: string;
  width: number;
  height: number;
};

export type HeroMedia =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string; title: string };
