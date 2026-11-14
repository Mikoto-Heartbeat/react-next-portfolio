import type { HeroMedia } from "@/types/media";

export const profile = {
  name: "中村 命音",
  subname: "Nakamura Mikoto",
  role: "Microsoftのシステムエンジニアを目指す学生",
  introduction:
    "企業プロジェクト、学校行事など積極的に参加し、技術と経験を吸収します。",
  heroMedia: {
    type: "image",
    src: "/images/hero-landscape.jpg",
    alt: "霧の中に浮かぶ山並み",
  } as HeroMedia,
  location: "京都",
  skills: ["HTML", "CSS", "JavaScript", "Python", "Xd"],
  learningGoals: [
    "企業プロジェクトでNKE社の新規事業戦略に挑戦",
    "サークル活動でサークル紹介サイトのサークル編集機能を担当",
    "自分で制作したWebサイトを公開し、改善を続ける",
  ],
  links: [
    {
      label: "GitHub",
      href: "https://github.com/Mikoto-Heartbeat",
    },
  ],
} as const;
