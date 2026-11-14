import type { HeroMedia } from "@/types/media";

export const profile = {
  name: "中村 命音",
  subname: "Nakamura Mikoto",
  role: "Microsoftのシステムエンジニアを目指す学生",
  introduction:
    "企業プロジェクトや学校行事に参加し、Web制作とプログラミングの実践経験を積んでいます。",
  heroMedia: {
    type: "image",
    src: "/images/hero-landscape.jpg",
    alt: "霧の山並みと湖の風景",
  } as HeroMedia,
  location: "京都",
  skills: ["HTML", "CSS", "JavaScript", "Python", "XD"],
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
