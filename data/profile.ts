import type { HeroMedia } from "@/types/media";

export const profile = {
  name: "中村 命音",
  subname: "Nakamura Mikoto",
  role: "AI開発を学び、Microsoftのエンジニアを目指す学生",
  introduction:
    "学ぶことが好きで、企業プロジェクトやアプリ制作にも自分から飛び込みます。試して、考えて、形にする。その繰り返しを楽しみながら、次の技術を吸収しています。",
  heroMedia: {
    type: "image",
    src: "/images/hero-landscape.jpg",
    alt: "霧の中に浮かぶ山並み",
  } as HeroMedia,
  location: "京都",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "データベース",
    "Adobe XD",
  ],
  learningGoals: [
    "Microsoftの音声AIプロジェクトで、誰一人取り残さないアイデアを企画",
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
